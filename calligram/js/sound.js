// Calligram Video — 聲音（照搬 HORITOMO_3D/animation 的 sound_events.triggers + sound_render.synth
// + sound_sim_core.simulate 的規則；合成在 sound-worklet.js）
//
// 照搬的規則：
//   * 每個字（node）速度由下往上穿越門檻時觸發（停在門檻上不重觸發，須降到 <= thr 再上升）
//   * 1 ms grid：穿越時刻以前後兩 frame 速度線性內插，落在第一個 > thr 的 grid 點
//   * refractory 預設 0（REFRACT；> 0 時限制同音最短間隔）
//   * 同一 grid 點同一音高的多個穿越合併為一個 hit，取最快的那個字（strength / pan / level）
//   * F Lydian：TONIC_MIDI 65（F4），高度名次 -> 0..27 度，加粗細 shift 0..8（hysteresis 0.75）-> 0..35 度（F4..F9）
//   * DEG_LO/DEG_HI：0..35 線性攤到所選最低..最高度（四捨五入到最近的度），預設 0..35 = 不變
//   * 純正弦一音高一 voice、升餘弦 attack 1 ms、指數衰減、整長 = 6 x 衰減時間常數（LEN 預設 10 ms，2..200）
//   * strength = clip((s/thr - 1)/1.5, 0, 1)^0.6；amp = (0.25+0.75 s)(0.2+0.8 level)(f/F4)^-0.55 / sqrt(conc)
//     open = 0.35+0.65 s；pan = equal power，螢幕 x -> (x+1) pi/4
//   * PCT：門檻倍率 = 0.86944 x PCT/100（25..300，預設 100）
//
// 未照搬：colour coolness（音色）— HORITOMO v4 起 synth 已不使用 cool；此處字無顏色，同樣不用。
//
// 即時版允許的偏差（每項在程式對應處也有註解）：
//   [D1] 門檻：HORITOMO = 整段 clip 速度 p80 x 倍率；此處 = 固定參考速度 REF_SPEED x PCT/100 x 0.86944
//   [D2] 粗細 shift：HORITOMO 以整段 clip（settle 後）平均粗細的 p3..p97 正規化；
//        此處以最近 30 s（HORITOMO clip 長度）平均粗細的 p3..p97，每 0.5 s 重算（因果）
//   [D3] 高度名次：HORITOMO 每 frame 對所有 live node 排名（本來就是單 frame）；此處相同，
//        用 counting sort 分桶後在桶內精確計數，避免每 frame 排序 16384 個
//   [D4] level：HORITOMO th_ref = 整段 clip 粗細 p90；此處 = 當下 frame 字高 p90（直方圖近似）
//   [D5] -1 dBFS 峰值正規化（離線）-> 固定 master gain + DynamicsCompressor 當 limiter + WaveShaper 天花板
//   [D6] 只有當下受輸入力（觸控推力或傾斜力）的字可以發聲；速度只取物理速度向量長度
//        （不含 drift / pulse / page / lifecycle 動畫）
//   [D7] 穿越時刻落在目前 frame 之後的 grid 點（frame 間最後不到 1 ms）時，用目前 frame 速度，不等下一 frame
//   [D8] 事件以 LOOKAHEAD 延遲送進 worklet；遲到的事件移到當下（worklet 計數）

export const LYDIAN = [0, 2, 4, 6, 7, 9, 11];
export const TONIC_MIDI = 65;
export const N_DEG = 28;
export const SHIFT_MAX = 8;
export const SHIFT_HYST = 0.75;
export const GRID_MS = 1;                  // GRID = 0.001 s
export const REFRACT = 0.0;                // s，REFRACT_DEFAULT
export const THR_MULT_DEFAULT = 0.86944;
const ROLL = 0.55;
export const DEG_SPAN = N_DEG - 1 + SHIFT_MAX;   // 35
export const DEG_MIN = -21, DEG_MAX = 35;        // F1..F9
export const LEN_MIN = 2, LEN_MAX = 200, LEN_DEFAULT = 150; // HORITOMO default is 10; web default set by user
export const DEG_LO_DEFAULT = 11;                         // C6 (F Lydian degree 11 above F4); user-set default
export const PCT_MIN = 25, PCT_MAX = 300, PCT_DEFAULT = 100;
export const VOLUME_MIN = 0, VOLUME_MAX = 1, VOLUME_DEFAULT = 1;

// [D1] 參考速度（NDC/s）：headless 量測（60 fps、16384 字）三個觸控情境（慢拖 / 快拖 / 按住）中
// 「當下受推力且速度 > 0」的字速度合併後的 p80 = 0.0578。只用慢拖 p80（0.49）時快拖的受力字
// 速度最大 0.31 < 門檻 0.43，快拖完全無聲；整段 clip p80 約 4.5e-6（幾乎全是靜止字）無意義。
export const REF_SPEED = 0.0578;

// [D5] 固定 master gain（取代 -1 dBFS 正規化）與 limiter 設定
// HORITOMO 的 strength 取穿越那一個 1 ms grid 點的速度，必然只略高於門檻 -> strength 近 0，
// 單一 hit 峰值約 -20..-30 dB，HORITOMO 靠整段 -1 dBFS 正規化補回。即時版無整段可量：
// 以 headless 慢拖情境（REF_SPEED 量測同一組輸入）limiter 前峰值約 -6 dBFS 定此固定值；
// 更密 / 更強的情況由 limiter 壓住（壓力測試見報告）。
const MASTER_GAIN = 5.6;
const LOOKAHEAD = 0.05;          // s [D8]
const THICK_WINDOW = 30;         // s [D2]
const THICK_RECOMPUTE = 0.5;     // s [D2]

const F_LOW = 440.0 * Math.pow(2.0, (TONIC_MIDI - 69) / 12.0);
const CAND_CAP = 16384;
const RANK_BINS = 4096;
const LEVEL_BINS = 2048;

export function midiOfDegree(d) {
  const o = Math.floor(d / 7);
  return TONIC_MIDI + 12 * o + LYDIAN[d - 7 * o];
}

/** numpy / Python round（四捨六入五成雙） */
function roundHalfEven(x) {
  const r = Math.round(x);
  return (Math.abs(x % 1) === 0.5 && r % 2 !== 0) ? r - 1 : r;
}

function clampNum(v, lo, hi, def) {
  return Number.isFinite(v) ? Math.min(Math.max(v, lo), hi) : def;
}

/** numpy.percentile（linear）於已排序陣列 */
function pctSorted(a, n, p) {
  if (n === 0) return 0;
  const pos = (p / 100) * (n - 1);
  const i = Math.floor(pos), f = pos - i;
  return i + 1 < n ? a[i] * (1 - f) + a[i + 1] * f : a[i];
}

export class Sound {
  constructor() {
    this.params = { deg_lo: DEG_LO_DEFAULT, deg_hi: DEG_SPAN, len_ms: LEN_DEFAULT, pct: PCT_DEFAULT, volume: VOLUME_DEFAULT };
    this.enabled = false;
    this.capture = null;         // 測試用：非 null 時把 hit 存進陣列（不需 AudioContext）
    this.ctx = null;
    this.node = null;
    this.gain = null;
    this.limiter = null;
    this.ready = null;
    this.error = null;
    this.triggersPerSec = 0;
    this.lateEvents = 0;
    this._sent = { len_ms: NaN, volume: NaN };
    this._off = NaN;             // ctx.currentTime - performance.now()/1000

    // 每 frame 的候選（穿越門檻的字）
    this.cIdx = new Int32Array(CAND_CAP);
    this.cPrev = new Float32Array(CAND_CAP);
    this.cCur = new Float32Array(CAND_CAP);
    this.cN = 0;
    this.thr = 0;
    // 高度名次 counting sort
    this.binStart = new Int32Array(RANK_BINS + 1);
    this.binFill = new Int32Array(RANK_BINS);
    this.order = new Int32Array(CAND_CAP);
    this.levelHist = new Int32Array(LEVEL_BINS);
    // [D2] 平均粗細視窗
    this.mtT = new Float64Array(8192);
    this.mtV = new Float64Array(8192);
    this.mtSort = new Float64Array(8192);
    this.resetState();
  }

  resetState() {
    this.mtHead = 0; this.mtN = 0; this.mtLastPush = -1e9; this.mtLastRecalc = -1e9;
    this.mtLo = NaN; this.mtHi = NaN;
    this.shift = null;
    this.hitT = [];              // 最近 6 tau 內的 hit 時間（conc）
    this.lastHit = new Map();    // midi -> 最後 hit 時間（REFRACT > 0 時用）
    this.lastK = -1; this.lastKMidis = new Set();
    this.rateT0 = NaN; this.rateCount = 0; this.triggersPerSec = 0;
  }

  /** engine 用：此 frame 是否要做觸發偵測 */
  get active() { return this.capture !== null || (this.enabled && this.node !== null); }

  /** 參數（夾在 sound_sim_core 的範圍內） */
  p() {
    const P = this.params;
    let lo = Math.round(clampNum(P.deg_lo, DEG_MIN, DEG_MAX, 0));
    let hi = Math.round(clampNum(P.deg_hi, DEG_MIN, DEG_MAX, DEG_SPAN));
    if (lo > hi) { const t = lo; lo = hi; hi = t; }
    return {
      lo, hi,
      len: clampNum(P.len_ms, LEN_MIN, LEN_MAX, LEN_DEFAULT),
      pct: clampNum(P.pct, PCT_MIN, PCT_MAX, PCT_DEFAULT),
      vol: clampNum(P.volume, VOLUME_MIN, VOLUME_MAX, VOLUME_DEFAULT),
    };
  }

  /** [D1] 門檻（NDC/s） */
  threshold() { return REF_SPEED * THR_MULT_DEFAULT * (this.p().pct / 100.0); }

  // ===== Web Audio =====

  /** 必須在使用者手勢（click / touchend）的同步段內呼叫（iOS：AudioContext 只能在手勢內 resume） */
  enable() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { this.error = "no Web Audio"; return Promise.reject(new Error(this.error)); }
      this.ctx = new AC({ latencyHint: "interactive" });
    }
    const resumed = this.ctx.resume();
    if (!this.ready) {
      if (!this.ctx.audioWorklet) {
        this.error = "AudioWorklet unavailable (needs https or localhost)";
        return Promise.reject(new Error(this.error));
      }
      this.ready = this.buildGraph(this.ctx).then((g) => {
        Object.assign(this, g);
        this.node.port.onmessage = (e) => { if (e.data.late !== undefined) this.lateEvents = e.data.late; };
      }).catch((e) => { this.error = String(e); this.ready = null; throw e; });
    }
    this.resetState();
    this.enabled = true;
    return Promise.all([resumed, this.ready]);
  }

  disable() {
    this.enabled = false;
    this.triggersPerSec = 0;
    if (this.ctx && this.ctx.state === "running") this.ctx.suspend();
  }

  /** worklet -> master gain -> limiter -> destination；離線測試（OfflineAudioContext）共用 */
  async buildGraph(ctx, events) {
    await ctx.audioWorklet.addModule(new URL("./sound-worklet.js", import.meta.url));
    const P = this.p();
    const node = new AudioWorkletNode(ctx, "calligram-hit-synth", {
      numberOfInputs: 0, numberOfOutputs: 1, outputChannelCount: [2],
      processorOptions: { len_ms: P.len, events: events || null },
    });
    const gain = ctx.createGain();
    gain.gain.value = MASTER_GAIN * P.vol;
    // [D5] limiter：硬 knee、高 ratio、快 attack
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 0;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.001;
    limiter.release.value = 0.1;
    // [D5] 天花板：DynamicsCompressor 不是硬上限（壓力測試：57 音同時 / 500 hit/s 時仍到 +0.2..+2 dBFS），
    // 其後加 WaveShaper：|x| <= 0.8 恆等，0.8..1 以 tanh 軟膝到 0.93（-0.6 dBFS）；WaveShaper 對超出
    // [-1, 1] 的輸入取曲線端點，所以輸出絕不超過 -0.6 dBFS
    const ceiling = ctx.createWaveShaper();
    const N = 4097, curve = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      const x = (i / (N - 1)) * 2 - 1, ax = Math.abs(x);
      const y = ax <= 0.8 ? ax : 0.8 + 0.15 * Math.tanh((ax - 0.8) / 0.15);
      curve[i] = Math.sign(x) * y;
    }
    ceiling.curve = curve;
    ceiling.oversample = "2x";
    node.connect(gain).connect(limiter).connect(ceiling).connect(ctx.destination);
    this._sent = { len_ms: P.len, volume: P.vol };
    return { node, gain, limiter, ceiling };
  }

  // ===== engine hooks（每 frame）=====

  /** tPrev / t：clip 時間（s），t - tPrev = 物理積分 dt */
  frameBegin(tPrev, t) {
    this.cN = 0;
    this.tPrev = tPrev; this.tCur = t;
    this.thr = this.threshold();
    return this.thr * this.thr;
  }

  /** 由下往上穿越的字：instance index、上一 frame 與這一 frame 的物理速度 */
  candidate(idx, sPrev, sCur) {
    const n = this.cN;
    if (n >= CAND_CAP) return;
    this.cIdx[n] = idx; this.cPrev[n] = sPrev; this.cCur[n] = sCur;
    this.cN = n + 1;
  }

  /** inst：engine.instData（stride 12：o+2/o+3 = ch*(-sin,cos)、o+4 = x、o+5 = y）；sumCh：字高總和 */
  frameEnd(inst, count, sumCh, startTimeMs) {
    const t = this.tCur, tPrev = this.tPrev;
    const P = this.p();
    if (this.node) this.syncParams(P);
    if (!Number.isFinite(this.rateT0)) this.rateT0 = t;
    if (count <= 0) { this.updateRate(t); return; }

    // ---- 粗細 shift（sound_events.make_events），[D2] 視窗因果版 ----
    const mt = sumCh / count;
    if (Number.isFinite(mt)) this.pushThick(t, mt);
    if (t - this.mtLastRecalc >= THICK_RECOMPUTE || !Number.isFinite(this.mtLo)) this.recalcThick(t);
    const x = Math.min(Math.max((mt - this.mtLo) / Math.max(this.mtHi - this.mtLo, 1e-12), 0), 1);
    const cont = SHIFT_MAX * (1.0 - x);
    if (this.shift === null) this.shift = roundHalfEven(cont);
    else if (Math.abs(cont - this.shift) > SHIFT_HYST) this.shift = roundHalfEven(cont);

    if (this.cN === 0) { this.updateRate(t); return; }

    // ---- 穿越時刻 -> 1 ms grid 點與該點速度 ----
    const thr = this.thr, dtF = Math.max(t - tPrev, 1e-9);
    const nC = this.cN;
    const kArr = new Int32Array(nC), sArr = new Float64Array(nC);
    for (let c = 0; c < nC; c++) {
      const s0 = this.cPrev[c], s1 = this.cCur[c];
      const a = (thr - s0) / Math.max(s1 - s0, 1e-12);
      const tc = tPrev + Math.min(Math.max(a, 0), 1) * dtF;
      const k = Math.floor(tc * 1000 / GRID_MS + 1e-9) + 1;       // 第一個 sg > thr 的 grid 點
      const w = Math.min(Math.max((k * GRID_MS / 1000 - tPrev) / dtF, 0), 1);   // [D7]
      kArr[c] = k; sArr[c] = s0 + (s1 - s0) * w;
    }

    // ---- 高度名次 -> 0..27 度（sound_events：argsort(argsort(height)) / (n-1)），[D3] ----
    const rk = this.ranks(inst, count, nC);
    const span = P.hi - P.lo;
    const deflt = P.lo === 0 && P.hi === DEG_SPAN;

    // ---- 同 grid 點同音高合併（取最快） ----
    const best = new Map();    // k*1024 + (midi) -> candidate index
    for (let c = 0; c < nC; c++) {
      const d0 = count > 1 ? roundHalfEven((N_DEG - 1) * rk[c]) : 0;
      let d = d0 + this.shift;
      if (!deflt) d = P.lo + Math.floor(d * span / DEG_SPAN + 0.5);   // sound_sim_core.simulate
      const m = midiOfDegree(d);
      const key = kArr[c] * 1024 + m;
      const b = best.get(key);
      if (b === undefined || sArr[c] > sArr[b]) best.set(key, c);
      rk[c] = m;   // 重用：存 midi
    }
    // 跨 frame 同 grid 點（極少）：已送出的 (k, midi) 不重送
    const hits = [];
    for (const [key, c] of best) {
      const k = Math.floor(key / 1024), m = key - k * 1024;
      if (k === this.lastK && this.lastKMidis.has(m)) continue;
      hits.push([k, m, c]);
    }
    hits.sort((a, b) => a[0] - b[0]);
    if (hits.length === 0) { this.updateRate(t); return; }

    const chRef = this.levelRef(inst, count);
    const tau = P.len / 1000 / 6.0;
    const ev = new Float64Array(hits.length * 4);
    let ne = 0;
    // conc：hit 時間在 (te - 6 tau, te] 的 exp(-(te - ti)/tau) 總和（含同時刻的全部 hit）
    const kept = [];
    for (const h of hits) {
      const tk = h[0] * GRID_MS / 1000;
      if (REFRACT > 0) {
        const lt = this.lastHit.get(h[1]);
        if (lt !== undefined && tk - lt < REFRACT - 1e-9) continue;
        this.lastHit.set(h[1], tk);
      }
      kept.push(h);
      this.hitT.push(tk);
    }
    const ht = this.hitT;
    const tNewest = kept.length ? kept[kept.length - 1][0] * GRID_MS / 1000 : t;
    let cut = 0;
    while (cut < ht.length && ht[cut] <= tNewest - 6 * tau - 0.05) cut++;
    if (cut) ht.splice(0, cut);

    for (const [k, m, c] of kept) {
      const te = k * GRID_MS / 1000;
      let conc = 0;
      for (let j = ht.length - 1; j >= 0; j--) {
        const dtj = te - ht[j];
        if (dtj < 0) continue;                  // 同 frame 之後的 grid 點不算
        if (dtj >= 6 * tau) break;
        conc += Math.exp(-dtj / tau);
      }
      const s = sArr[c];
      const strength = Math.pow(Math.min(Math.max((s / thr - 1.0) / 1.5, 0), 1), 0.6);
      const o = this.cIdx[c] * 12;
      const ch = Math.hypot(inst[o + 2], inst[o + 3]);
      const level = Math.pow(Math.min(Math.max(ch / chRef, 0), 1.5), 0.7);     // [D4]
      const f = 440.0 * Math.pow(2.0, (m - 69) / 12.0);
      let amp = (0.25 + 0.75 * strength) * (0.2 + 0.8 * level) * Math.pow(f / F_LOW, -ROLL);
      amp /= Math.sqrt(Math.max(conc, 1.0));
      const open = 0.35 + 0.65 * strength;
      let xs = inst[o + 4];
      if (!Number.isFinite(xs)) xs = 0;
      const pan = (Math.min(Math.max(xs, -1), 1) + 1) * 0.25 * Math.PI;
      const g = open * amp;
      if (!Number.isFinite(g)) continue;
      ev[ne++] = te; ev[ne++] = m; ev[ne++] = g * Math.cos(pan); ev[ne++] = g * Math.sin(pan);
      this.rateCount++;
      if (this.capture) this.capture.push({ t: te, midi: m, strength, level, x: xs, l: g * Math.cos(pan), r: g * Math.sin(pan) });
    }
    const lastK = kept.length ? kept[kept.length - 1][0] : -1;
    if (lastK !== this.lastK) { this.lastK = lastK; this.lastKMidis.clear(); }
    for (const h of kept) if (h[0] === lastK) this.lastKMidis.add(h[1]);

    if (this.node && ne > 0) this.send(ev, ne, startTimeMs);
    this.updateRate(t);
  }

  updateRate(t) {
    if (t - this.rateT0 >= 1.0) {
      this.triggersPerSec = this.rateCount / (t - this.rateT0);
      this.rateCount = 0; this.rateT0 = t;
    }
  }

  /** clip 時間 -> AudioContext 時間（offset 以 EMA 追蹤），整批一個 postMessage [D8] */
  send(ev, ne, startTimeMs) {
    const ctx = this.ctx;
    const raw = ctx.currentTime - performance.now() / 1000;
    if (!Number.isFinite(this._off) || Math.abs(raw - this._off) > 0.1) this._off = raw;
    else this._off += 0.05 * (raw - this._off);
    const base = startTimeMs / 1000 + this._off + LOOKAHEAD;
    const out = new Float64Array(ne);
    for (let i = 0; i < ne; i += 4) {
      out[i] = ev[i] + base; out[i + 1] = ev[i + 1]; out[i + 2] = ev[i + 2]; out[i + 3] = ev[i + 3];
    }
    this.node.port.postMessage({ ev: out }, [out.buffer]);
  }

  syncParams(P) {
    if (P.len !== this._sent.len_ms) { this._sent.len_ms = P.len; this.node.port.postMessage({ len_ms: P.len }); }
    if (P.vol !== this._sent.volume) {
      this._sent.volume = P.vol;
      this.gain.gain.setTargetAtTime(MASTER_GAIN * P.vol, this.ctx.currentTime, 0.02);
    }
  }

  // ---- [D2] 平均粗細 30 s 視窗 p3..p97 ----
  pushThick(t, mt) {
    if (t - this.mtLastPush < 1 / 120) return;
    this.mtLastPush = t;
    const cap = this.mtT.length;
    this.mtT[this.mtHead] = t; this.mtV[this.mtHead] = mt;
    this.mtHead = (this.mtHead + 1) % cap;
    if (this.mtN < cap) this.mtN++;
  }

  recalcThick(t) {
    this.mtLastRecalc = t;
    const cap = this.mtT.length, a = this.mtSort;
    let n = 0;
    for (let j = 0; j < this.mtN; j++) {
      const i = (this.mtHead - 1 - j + cap) % cap;
      if (t - this.mtT[i] > THICK_WINDOW) break;
      a[n++] = this.mtV[i];
    }
    if (n === 0) return;
    const s = a.subarray(0, n).sort();
    this.mtLo = pctSorted(s, n, 3);
    this.mtHi = pctSorted(s, n, 97);
  }

  /** [D3] 候選字的高度名次 / (n-1)：y 分桶 counting sort，桶內精確比較（同值以 index 決定） */
  ranks(inst, count, nC) {
    let yMin = Infinity, yMax = -Infinity;
    for (let i = 0, o = 5; i < count; i++, o += 12) {
      const y = inst[o];
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
    const B = RANK_BINS;
    const sc = yMax > yMin ? (B - 1e-6) / (yMax - yMin) : 0;
    const start = this.binStart, fill = this.binFill, order = this.order;
    start.fill(0);
    for (let i = 0, o = 5; i < count; i++, o += 12) {
      const b = ((inst[o] - yMin) * sc) | 0;
      start[b + 1]++;
    }
    for (let b = 0; b < B; b++) start[b + 1] += start[b];
    fill.set(start.subarray(0, B));
    for (let i = 0, o = 5; i < count; i++, o += 12) {
      const b = ((inst[o] - yMin) * sc) | 0;
      order[fill[b]++] = i;
    }
    const rk = new Float64Array(nC);
    const den = Math.max(count - 1, 1);
    for (let c = 0; c < nC; c++) {
      const ic = this.cIdx[c];
      const y = inst[ic * 12 + 5];
      const b = ((y - yMin) * sc) | 0;
      let r = start[b];
      for (let q = start[b]; q < start[b + 1]; q++) {
        const j = order[q];
        const yj = inst[j * 12 + 5];
        if (yj < y || (yj === y && j < ic)) r++;
      }
      rk[c] = r / den;
    }
    return rk;
  }

  /** [D4] 當下 frame 字高 p90（直方圖，桶內線性內插） */
  levelRef(inst, count) {
    let lo = Infinity, hi = -Infinity;
    for (let i = 0, o = 2; i < count; i++, o += 12) {
      const ch = Math.sqrt(inst[o] * inst[o] + inst[o + 1] * inst[o + 1]);
      if (ch < lo) lo = ch;
      if (ch > hi) hi = ch;
    }
    if (!(hi > lo)) return Math.max(hi, 1e-12);
    const B = LEVEL_BINS, h = this.levelHist, sc = (B - 1e-6) / (hi - lo);
    h.fill(0);
    for (let i = 0, o = 2; i < count; i++, o += 12) {
      h[((Math.sqrt(inst[o] * inst[o] + inst[o + 1] * inst[o + 1]) - lo) * sc) | 0]++;
    }
    const target = 0.9 * (count - 1);
    let cum = 0;
    for (let b = 0; b < B; b++) {
      if (cum + h[b] > target) return lo + (b + (target - cum + 0.5) / h[b]) / sc;
      cum += h[b];
    }
    return hi;
  }
}

export const sound = new Sound();
