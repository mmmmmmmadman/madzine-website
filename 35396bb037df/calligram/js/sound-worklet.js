// Calligram Video — 聲音合成 AudioWorklet（照搬 HORITOMO sound_render.synth）
//
// 每個音高一個 voice（同音同八度）；純正弦（無泛音、無濾波），相位依絕對時間連續。
// 包絡：升餘弦 attack 1 ms，指數衰減（時間常數 tau = LEN / 6，整長 = 6 tau），
//       最後 1/3 段升餘弦淡出到 0。
// 同音重觸發：新包絡在 attack 期間與舊包絡交叉淡化（env = rc * new + (1 - rc) * env_old），
//       與 synth() 的 envL[s0:s0+n] = rc * new * gl + (1 - rc) * envL[s0:s0+n] 逐樣本相同。
// 與 synth() 唯一的結構差異：envL/envR 是每個 voice 的環形緩衝（即時串流），不是整段陣列；
//       讀出後清零，寫入時機為事件時間前（主執行緒以 LOOKAHEAD 提前送達）。
//
// 事件格式（Float64Array，每 4 個一組）：audioTime(s), midi, ampL, ampR
//   ampL/ampR 已含 open_ * amp * equal-power pan（見 sound.js）。

const TWO_PI = Math.PI * 2;
const ATTACK = 0.001;          // s，sound_render 預設 1 ms
const LEN_MAX_S = 0.2;         // LEN 上限 200 ms（sound_sim_core LEN_MAX）
const AHEAD_MAX_S = 0.12;      // 事件最多提前多久寫入環形緩衝

function nextPow2(n) { let p = 1; while (p < n) p <<= 1; return p; }

class HitSynth extends AudioWorkletProcessor {
  constructor(options) {
    super();
    const sr = sampleRate;
    this.sr = sr;
    this.ringSize = nextPow2(Math.ceil((LEN_MAX_S + AHEAD_MAX_S) * sr) + 512);
    this.mask = this.ringSize - 1;
    this.voices = new Map();   // midi -> { envL, envR, ph, w, until }
    this.pending = [];         // [s0, midi, l, r]，依 s0 排序
    this.late = 0;
    this.lastReport = 0;
    const po = (options && options.processorOptions) || {};
    this.setLen(po.len_ms || 10);
    if (po.events) this.addEvents(po.events);
    this.port.onmessage = (e) => {
      const d = e.data;
      if (d.len_ms !== undefined) this.setLen(d.len_ms);
      if (d.ev) this.addEvents(d.ev);
    };
  }

  /** sound_render.synth 的 env 表：att（升餘弦開頭）、eDec（指數衰減 x 尾段淡出） */
  setLen(lenMs) {
    if (!Number.isFinite(lenMs)) return;
    const len = Math.min(Math.max(lenMs, 2), 200) / 1000;
    const tau = len / 6.0;
    const hitLen = 6.0 * tau;
    const L = Math.floor(hitLen * this.sr);          // int(HIT_LEN * SR)
    const att = new Float32Array(L), eDec = new Float32Array(L);
    const fadeLen = hitLen / 3.0;
    for (let i = 0; i < L; i++) {
      const tt = i / this.sr;
      att[i] = tt < ATTACK ? 0.5 - 0.5 * Math.cos(Math.PI * tt / ATTACK) : 1.0;
      const tail = tt > hitLen - fadeLen ? 0.5 + 0.5 * Math.cos(Math.PI * (tt - (hitLen - fadeLen)) / fadeLen) : 1.0;
      eDec[i] = Math.exp(-tt / tau) * tail;
    }
    this.L = L; this.att = att; this.eDec = eDec;
  }

  addEvents(ev) {
    const p = this.pending;
    let sorted = true;
    for (let i = 0; i + 3 < ev.length; i += 4) {
      const s0 = Math.round(ev[i] * this.sr);
      const m = ev[i + 1] | 0, l = ev[i + 2], r = ev[i + 3];
      if (!Number.isFinite(s0) || !Number.isFinite(l) || !Number.isFinite(r)) continue;   // NaN 在入口攔截
      if (p.length && p[p.length - 1][0] > s0) sorted = false;
      p.push([s0, m, l, r]);
    }
    if (!sorted) p.sort((a, b) => a[0] - b[0]);
  }

  voice(m, cf) {
    let v = this.voices.get(m);
    if (v === undefined) {
      const f = 440.0 * Math.pow(2.0, (m - 69) / 12.0);
      const w = TWO_PI * f / this.sr;
      // 相位 = 2 pi f t_abs（synth 的 sin(2 pi fm t_abs)），t_abs 以 context 起點為 0
      let ph = (w * cf) % TWO_PI;
      v = { envL: new Float32Array(this.ringSize), envR: new Float32Array(this.ringSize), ph, w, until: 0 };
      this.voices.set(m, v);
    }
    return v;
  }

  /** synth() 的一個 hit：env[s0+i] = rc*new + (1-rc)*env_old */
  writeHit(s0, m, l, r, cf) {
    const v = this.voice(m, cf);
    const L = this.L, att = this.att, eDec = this.eDec, mask = this.mask;
    const eL = v.envL, eR = v.envR;
    for (let i = 0; i < L; i++) {
      const idx = (s0 + i) & mask;
      const rc = att[i], nw = eDec[i];
      eL[idx] = rc * nw * l + (1 - rc) * eL[idx];
      eR[idx] = rc * nw * r + (1 - rc) * eR[idx];
    }
    if (s0 + L > v.until) v.until = s0 + L;
  }

  process(_inputs, outputs) {
    const out = outputs[0];
    const oL = out[0], oR = out.length > 1 ? out[1] : out[0];
    const n = oL.length;
    const cf = currentFrame;
    oL.fill(0); if (oR !== oL) oR.fill(0);

    // 環形緩衝可容納的事件才寫入；遲到事件移到現在（即時版特有，計數回報）
    const p = this.pending;
    const reach = cf + this.ringSize - this.L - 2 * n;
    let k = 0;
    while (k < p.length && p[k][0] < reach) {
      let [s0, m, l, r] = p[k];
      if (s0 < cf) { s0 = cf; this.late++; }
      this.writeHit(s0, m, l, r, cf);
      k++;
    }
    if (k) p.splice(0, k);

    const mask = this.mask;
    for (const v of this.voices.values()) {
      let ph = v.ph;
      const w = v.w;
      if (cf >= v.until) {
        ph += w * n;
        while (ph >= TWO_PI) ph -= TWO_PI;     // phase wrap 用 while
        v.ph = ph;
        continue;
      }
      const eL = v.envL, eR = v.envR;
      for (let i = 0; i < n; i++) {
        const idx = (cf + i) & mask;
        const s = Math.sin(ph);
        oL[i] += s * eL[idx];
        if (oR !== oL) oR[i] += s * eR[idx];
        eL[idx] = 0; eR[idx] = 0;
        ph += w;
        while (ph >= TWO_PI) ph -= TWO_PI;
      }
      v.ph = ph;
    }

    if (cf - this.lastReport >= this.sr) {
      this.lastReport = cf;
      this.port.postMessage({ late: this.late, pending: p.length });
    }
    return true;
  }
}

registerProcessor("calligram-hit-synth", HitSynth);
