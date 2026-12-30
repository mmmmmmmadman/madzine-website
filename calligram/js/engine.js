// Calligram Video — web engine（對等 src/main.rs build_instances + render）
// 相機改為：指標/觸控 → 640×360 mask（同 EMA + box blur + sample_mask_grad 推力）
//          陀螺儀 → 對所有字加均勻力；兩者相加，spring 拉回原位
//          相機（camera.js）→ 鏡像人像畫在字的後面；臉橢圓寫入同一張 mask
// UI 不在此檔，見 ui.js

import { Camera, SEG_SIZE } from "./camera.js";

const CANVAS_W = 1920.0;
const CANVAS_H = 1080.0;
const PAGE_DURATION_SEC = 60.0;
const INSTANCE_CAPACITY = 16384;
const MASK_W = 640;
const MASK_H = 360;
const BLUR_RADIUS = 12;
// Rust 的 EMA 每個相機 frame（~30fps）跑一次；這裡每個 render frame 跑，以時間換算回 30fps 手感
const MASK_REF_FPS = 30;
const FLOATS_PER_INSTANCE = 12; // m0.xy m1.xy | pos.xy opacity pad | uv.xyzw

/** 對等 RenderParams::default()；touch_* / tilt_* 為 web 新增 */
export function defaultParams() {
  return {
    sentence_count: 5,
    level: 9,
    level_auto: false,
    display_h_min: 0.11,
    display_h_max: 2.5,
    drift_magnitude: 0.95,
    rot_magnitude: 0.0,
    pulse_magnitude: 0.54,
    min_screen_px: 5.0,
    push_strength: 4.0,
    push_range: 0.10,
    spring_k: 6.0,
    damping: 4.0,
    mask_smoothing: 0.85,
    lifespan_min: 2.0,
    lifespan_max: 6.0,
    fade_ratio: 0.15,
    // web 新增
    touch_radius: 0.12,   // 觸點半徑（mask 高度比例）
    touch_gain: 10.0,     // 觸控推力倍數：指尖 blob 遠小於相機中的人體，同 push_strength 下推力太弱
    tilt_strength: 3.0,   // 傾斜 90° 時的力（NDC/s²）；spring_k=6 時穩態位移 = 力/6
  };
}

// ===== 純函式（對等 main.rs helpers）=====

// 32-bit 整數 hash → [0,1)。Rust 用 SplitMix64；分布相同，數值不同
function hashToUnit(a, b) {
  let h = (Math.imul(a | 0, 0x9E3779B1) ^ Math.imul(b | 0, 0x85EBCA77)) >>> 0;
  h ^= h >>> 16; h = Math.imul(h, 0x7FEB352D) >>> 0;
  h ^= h >>> 15; h = Math.imul(h, 0x846CA68B) >>> 0;
  h ^= h >>> 16;
  return (h >>> 8) / 16777216;
}

function fadeEnvelope(age, fadeRatio) {
  const r = Math.min(Math.max(fadeRatio, 0.001), 0.49);
  if (age < r) return age / r;
  if (age > 1.0 - r) return Math.max((1.0 - age) / r, 0.0);
  return 1.0;
}

/** 2-pass separable box blur（sliding window），對等 box_blur_2pass */
function boxBlur2Pass(buf, scratch, w, h, r) {
  for (let y = 0; y < h; y++) {
    const row = y * w;
    let sum = 0, count = 0;
    for (let x = 0; x <= r; x++) if (x < w) { sum += buf[row + x]; count++; }
    for (let x = 0; x < w; x++) {
      scratch[row + x] = sum / Math.max(count, 1);
      const add = x + r + 1, sub = x - r;
      if (add < w) { sum += buf[row + add]; count++; }
      if (sub >= 0) { sum -= buf[row + sub]; count--; }
    }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0, count = 0;
    for (let y = 0; y <= r; y++) if (y < h) { sum += scratch[y * w + x]; count++; }
    for (let y = 0; y < h; y++) {
      buf[y * w + x] = sum / Math.max(count, 1);
      const add = y + r + 1, sub = y - r;
      if (add < h) { sum += scratch[add * w + x]; count++; }
      if (sub >= 0) { sum -= scratch[sub * w + x]; count--; }
    }
  }
}

// ===== WebGL =====

const VS = `#version 300 es
layout(location=0) in vec2 a_pos;
layout(location=1) in vec2 a_uv;
layout(location=2) in vec4 i_m;      // col0.xy, col1.xy
layout(location=3) in vec4 i_posop;  // pos.xy（含位移）, opacity, pad
layout(location=4) in vec4 i_uv;     // u_min v_min u_max v_max
out vec2 v_uv;
out float v_op;
void main() {
  vec2 p = i_m.xy * a_pos.x + i_m.zw * a_pos.y + i_posop.xy;
  gl_Position = vec4(p, 0.0, 1.0);
  v_uv = vec2(mix(i_uv.x, i_uv.z, a_uv.x), mix(i_uv.y, i_uv.w, a_uv.y));
  v_op = i_posop.z;
}`;

const FS = `#version 300 es
precision mediump float;
uniform sampler2D u_atlas;
in vec2 v_uv;
in float v_op;
out vec4 o;
void main() {
  vec4 c = texture(u_atlas, v_uv);
  o = vec4(c.rgb, c.a * v_op);
}`;

// 鏡像人像：全螢幕三角帶（gl_VertexID），畫面 uv → 影像 uv（cover-fit + 水平鏡像）
const PERSON_VS = `#version 300 es
out vec2 v_suv;
void main() {
  vec2 q = vec2(float(gl_VertexID & 1), float(gl_VertexID >> 1));
  v_suv = vec2(q.x, 1.0 - q.y);           // 畫面 uv，v 向下
  gl_Position = vec4(q * 2.0 - 1.0, 0.0, 1.0);
}`;

const PERSON_FS = `#version 300 es
precision mediump float;
uniform sampler2D u_video;
uniform sampler2D u_mask;
uniform vec2 u_scale;     // cover 縮放（畫面 → 影像 uv）
uniform float u_opacity;
in vec2 v_suv;
out vec4 o;
void main() {
  vec2 vuv = vec2(0.5 - (v_suv.x - 0.5) * u_scale.x, 0.5 + (v_suv.y - 0.5) * u_scale.y);
  float m = texture(u_mask, vuv).r;
  float a = smoothstep(0.4, 0.8, m) * u_opacity;  // 軟邊
  o = vec4(texture(u_video, vuv).rgb, a);
}`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

async function loadImage(url) {
  const img = new Image();
  img.src = url;
  await img.decode();
  return img;
}

export async function loadData(base) {
  const [meta, bin, atlasImg] = await Promise.all([
    fetch(base + "meta.json").then((r) => { if (!r.ok) throw new Error("meta.json " + r.status); return r.json(); }),
    fetch(base + "placements.bin").then((r) => { if (!r.ok) throw new Error("placements.bin " + r.status); return r.arrayBuffer(); }),
    loadImage(base + "atlas.png"),
  ]);
  const n = meta.placement_count;
  const xs = new Uint16Array(bin, 0, n);
  const ys = new Uint16Array(bin, n * 2, n);
  const ss = new Uint8Array(bin, n * 4, n);
  // uv rect 依 atlas grid 計算（對等 atlas.rs 的 0.5px padding）
  const { cols, rows, cell } = meta.atlas;
  const W = cols * cell, H = rows * cell;
  const uv = new Float32Array(meta.atlas.n * 4);
  for (let i = 0; i < meta.atlas.n; i++) {
    const c = i % cols, r = Math.floor(i / cols);
    uv[i * 4 + 0] = (c * cell) / W + 0.5 / W;
    uv[i * 4 + 1] = (r * cell) / H + 0.5 / H;
    uv[i * 4 + 2] = ((c + 1) * cell) / W - 0.5 / W;
    uv[i * 4 + 3] = ((r + 1) * cell) / H - 0.5 / H;
  }
  return { meta, xs, ys, ss, uv, atlasImg };
}

export class Engine {
  constructor(canvas, data) {
    this.canvas = canvas;
    this.data = data;
    this.params = defaultParams();

    const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, premultipliedAlpha: false });
    if (!gl) throw new Error("WebGL2 不可用");
    this.gl = gl;

    const prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VS));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FS));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    this.prog = prog;
    this.uAtlas = gl.getUniformLocation(prog, "u_atlas");

    // 鏡像人像 program
    const pp = gl.createProgram();
    gl.attachShader(pp, compile(gl, gl.VERTEX_SHADER, PERSON_VS));
    gl.attachShader(pp, compile(gl, gl.FRAGMENT_SHADER, PERSON_FS));
    gl.linkProgram(pp);
    if (!gl.getProgramParameter(pp, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(pp));
    this.personProg = pp;
    this.personU = {
      video: gl.getUniformLocation(pp, "u_video"),
      mask: gl.getUniformLocation(pp, "u_mask"),
      scale: gl.getUniformLocation(pp, "u_scale"),
      opacity: gl.getUniformLocation(pp, "u_opacity"),
    };
    this.emptyVao = gl.createVertexArray();
    const mkTex = () => {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      return t;
    };
    this.videoTex = mkTex();
    this.personMaskTex = mkTex();
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, SEG_SIZE, SEG_SIZE, 0, gl.RED, gl.UNSIGNED_BYTE, null);
    this.videoTexSeq = -1;
    this.personMaskSeq = -1;

    this.vao = gl.createVertexArray();
    gl.bindVertexArray(this.vao);
    // QUAD_VERTICES（render.rs），triangle strip
    const quad = new Float32Array([
      -0.5, -0.5, 0, 1,
       0.5, -0.5, 1, 1,
      -0.5,  0.5, 0, 0,
       0.5,  0.5, 1, 0,
    ]);
    const qb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qb);
    gl.bufferData(gl.ARRAY_BUFFER, quad, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 16, 8);

    this.instData = new Float32Array(INSTANCE_CAPACITY * FLOATS_PER_INSTANCE);
    this.instBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
    gl.bufferData(gl.ARRAY_BUFFER, this.instData.byteLength, gl.DYNAMIC_DRAW);
    const stride = FLOATS_PER_INSTANCE * 4;
    for (let k = 0; k < 3; k++) {
      gl.enableVertexAttribArray(2 + k);
      gl.vertexAttribPointer(2 + k, 4, gl.FLOAT, false, stride, k * 16);
      gl.vertexAttribDivisor(2 + k, 1);
    }
    gl.bindVertexArray(null);

    // atlas：linear、無 mipmap（對等 linear_sampler + 單一 mip）
    this.atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, data.atlasImg);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    // === 狀態 ===
    this.physics = new Map();      // key(s_idx, lv, seq) → [ox, oy, vx, vy]
    this.physicsScratch = new Map();
    this.lifecycle = new Map();    // key(s_slot, seq) → [birth, lifespan]

    // mask（觸控寫入）
    this.smoothedMask = new Float32Array(MASK_W * MASK_H);
    this.blurredMask = new Float32Array(MASK_W * MASK_H);
    this.blurScratch = new Float32Array(MASK_W * MASK_H);
    this.maskEnergy = 0;           // 粗估 mask 最大值；低於門檻 → 視為無 mask，跳過取樣
    this.pointers = new Map();     // pointerId → {u, v}（螢幕 [0,1]，v 向下）

    // 陀螺儀
    this.tilt = { x: 0, y: 0 };    // NDC 方向單位力（-1..1）

    this.startTime = performance.now();
    this.lastTime = this.startTime;
    this.frameMs = 0;              // build + upload CPU 時間（ms）
    this.instanceCount = 0;
    this.sound = null;             // sound.js 的 Sound（main.js 設定）；null = 無聲音

    // 相機鏡像（camera.js）；start() 須由 UI 在使用者手勢內呼叫
    this.camera = new Camera();
    this.camReady = false;         // 本幀是否有相機畫面
    this.camMs = 0;                // camera.update + 人像上傳/繪製的 CPU 時間（ms，EMA）
    this.maskMs = 0;               // updateMask 的 CPU 時間（ms，EMA）

    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(this.canvas.clientWidth * dpr));
    const h = Math.max(1, Math.round(this.canvas.clientHeight * dpr));
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
  }

  // ===== 輸入 API（ui.js / input 呼叫）=====
  setPointer(id, u, v) { this.pointers.set(id, { u, v }); }
  clearPointer(id) { this.pointers.delete(id); }
  /** x/y：-1..1，NDC 方向（y 向上） */
  setTilt(x, y) { this.tilt.x = x; this.tilt.y = y; }

  // ===== mask 更新：EMA（時間換算）+ 寫入觸點 + box blur =====
  updateMask(dt) {
    const hasPointers = this.pointers.size > 0;
    const faces = this.camReady ? this.camera.faces : null;
    const hasFaces = faces !== null && faces.length > 0;
    if (!hasPointers && !hasFaces && this.maskEnergy < 1e-3) {
      if (this.maskEnergy !== 0) {
        this.smoothedMask.fill(0);
        this.blurredMask.fill(0);
        this.maskEnergy = 0;
      }
      return false;
    }
    const alphaBase = Math.min(Math.max(this.params.mask_smoothing, 0), 0.99);
    const alpha = Math.pow(alphaBase, dt * MASK_REF_FPS);
    const beta = 1 - alpha;
    const m = this.smoothedMask;
    for (let i = 0; i < m.length; i++) m[i] *= alpha;
    this.maskEnergy *= alpha;

    // 觸點：raw mask = 圓形軟邊 blob（1 在中心 → 0 在半徑），等同相機中的亮區
    const rad = Math.max(2, this.params.touch_radius * MASK_H);
    for (const p of this.pointers.values()) {
      const cx = p.u * MASK_W, cy = p.v * MASK_H;
      const x0 = Math.max(0, Math.floor(cx - rad)), x1 = Math.min(MASK_W - 1, Math.ceil(cx + rad));
      const y0 = Math.max(0, Math.floor(cy - rad)), y1 = Math.min(MASK_H - 1, Math.ceil(cy + rad));
      for (let y = y0; y <= y1; y++) {
        const dy = (y - cy) / rad;
        for (let x = x0; x <= x1; x++) {
          const dx = (x - cx) / rad;
          const d2 = dx * dx + dy * dy;
          if (d2 >= 1) continue;
          const raw = 1 - d2 * d2; // 中心平坦、邊緣柔
          const i = y * MASK_W + x;
          // EMA 的 raw*beta 項；多指重疊取較大值，不疊加超過 1
          m[i] = Math.min(m[i] + raw * beta, Math.max(m[i], raw));
        }
      }
    }
    if (hasPointers) this.maskEnergy = Math.max(this.maskEnergy, 1);

    // 臉：鏡像 + cover-fit 到畫面 → 橢圓錐形（中心 amp → 邊緣 0），斜坡遍及整張臉，
    // 字在臉上任何位置都被往外推（「撞到臉彈開」）；力 ∝ amp²，故 amp = sqrt(faceStrength)
    if (hasFaces) {
      const cp = this.camera.params;
      const amp = Math.sqrt(Math.max(cp.faceStrength, 0));
      const ca = this.canvas.clientWidth / Math.max(this.canvas.clientHeight, 1);
      const [sx, sy] = this.camera.coverScale(ca);
      const fs = Math.max(cp.faceScale, 0);
      for (const f of faces) {
        const cx = (0.5 - (f.cx - 0.5) / sx) * MASK_W;
        const cy = (0.5 + (f.cy - 0.5) / sy) * MASK_H;
        const rx = Math.max(2, (f.rx * fs / sx) * MASK_W);
        const ry = Math.max(2, (f.ry * fs / sy) * MASK_H);
        const x0 = Math.max(0, Math.floor(cx - rx)), x1 = Math.min(MASK_W - 1, Math.ceil(cx + rx));
        const y0 = Math.max(0, Math.floor(cy - ry)), y1 = Math.min(MASK_H - 1, Math.ceil(cy + ry));
        for (let y = y0; y <= y1; y++) {
          const dy = (y - cy) / ry;
          for (let x = x0; x <= x1; x++) {
            const dx = (x - cx) / rx;
            const d2 = dx * dx + dy * dy;
            if (d2 >= 1) continue;
            const raw = amp * (1 - Math.sqrt(d2));
            const i = y * MASK_W + x;
            m[i] = Math.min(m[i] + raw * beta, Math.max(m[i], raw));
          }
        }
      }
      this.maskEnergy = Math.max(this.maskEnergy, amp);
    }

    this.blurredMask.set(m);
    boxBlur2Pass(this.blurredMask, this.blurScratch, MASK_W, MASK_H, BLUR_RADIUS);
    return true;
  }

  /** 對等 sample_mask_grad（identity warp、無 flip）：回傳 [gx, gy, eff] 到 out */
  sampleMaskGrad(ndcX, ndcY, rangeUv, out) {
    const mask = this.blurredMask;
    const read = (x, y) => {
      const u = (x + 1) * 0.5, v = (1 - y) * 0.5;
      const px = Math.round(u * MASK_W), py = Math.round(v * MASK_H);
      if (px < 0 || py < 0 || px >= MASK_W || py >= MASK_H) return 0;
      return mask[py * MASK_W + px];
    };
    const r = rangeUv * 2.0;
    const mc = read(ndcX, ndcY);
    const mr = read(ndcX + r, ndcY);
    const ml = read(ndcX - r, ndcY);
    const mu = read(ndcX, ndcY + r);
    const md = read(ndcX, ndcY - r);
    out[0] = (mr - ml) * 0.5;
    out[1] = (mu - md) * 0.5;
    out[2] = Math.max(mc, mr, ml, mu, md);
  }

  /** 對等 build_instances；寫入 this.instData，回傳 instance 數 */
  buildInstances(t, dt, maskActive) {
    const D = this.data;
    const p = this.params;
    const canvasAspect = CANVAS_W / CANVAS_H;
    const sentences = D.meta.sentences;
    const total = sentences.length;
    const nSent = Math.min(p.sentence_count, total);
    if (nSent === 0) return 0;

    const pageCount = D.meta.page_count;
    const pageIdx = pageCount === 0 ? 0 : Math.floor(t / PAGE_DURATION_SEC) % pageCount;
    const pageChars = D.meta.all_char_indices;
    const sentenceBase = (pageIdx * nSent) % total;

    const pushStrength = p.push_strength * p.touch_gain;
    const pushRange = Math.max(p.push_range, 0.005);
    const springK = p.spring_k;
    const dampFactor = Math.exp(-p.damping * dt);
    const tiltFx = this.tilt.x * p.tilt_strength;
    const tiltFy = this.tilt.y * p.tilt_strength;
    const tiltActive = tiltFx !== 0 || tiltFy !== 0;

    const lifespanMin = Math.max(p.lifespan_min, 0.1);
    const lifespanMax = Math.max(p.lifespan_max, lifespanMin + 0.01);
    const fadeRatio = Math.min(Math.max(p.fade_ratio, 0.001), 0.49);
    const tSeed = Math.floor(t * 1000) | 0;

    const prev = this.physics;
    const next = this.physicsScratch;
    next.clear();
    const out = this.instData;
    const uvTab = D.uv;
    const grad = [0, 0, 0];
    let count = 0;
    // 聲音觸發偵測（sound.js）：只在開啟時做；比較速度平方，sqrt 只對穿越門檻的字
    const snd = this.sound;
    const sndOn = snd !== null && snd.active;
    const thr2 = sndOn ? snd.frameBegin(t - dt, t) : 0;
    let sumCh = 0;

    outer:
    for (let sSlot = 0; sSlot < nSent; sSlot++) {
      const sIdx = (sentenceBase + sSlot) % total;
      const sen = sentences[sIdx];
      const phase = t * 0.15 + sSlot * 2.5;
      const imgAspect = sen.mask_w / sen.mask_h;

      const s = Math.sin(phase) * 0.5 + 0.5;
      const logMin = Math.log(p.display_h_min);
      const logMax = Math.log(p.display_h_max);
      const displayH = Math.exp(logMin + s * (logMax - logMin));
      const displayW = (displayH * imgAspect) / canvasAspect;

      const rot = Math.sin(phase * 0.3 + sSlot) * p.rot_magnitude;
      const cosR = Math.cos(rot), sinR = Math.sin(rot);
      const cx = Math.sin(phase * 0.4) * (displayW * p.drift_magnitude);
      const cy = Math.cos(phase * 0.6 + sSlot) * p.drift_magnitude;

      const lvRaw = p.level_auto
        ? Math.round((Math.sin(t * 0.07 + sSlot * 0.91) * 0.5 + 0.5) * 10.0)
        : p.level;
      const lv = Math.min(lvRaw, Math.max(sen.levels.length - 1, 0));
      const [off, n] = sen.levels[lv];
      if (n === 0) continue;

      const zoomRatio = (displayH * (CANVAS_H / 2.0)) / sen.mask_h;
      const minMaskSize = p.min_screen_px > 0 ? p.min_screen_px / zoomRatio : 0;
      const sentenceOffset = sIdx * 31;

      for (let seq = 0; seq < n; seq++) {
        const px = D.xs[off + seq], py = D.ys[off + seq], ps = D.ss[off + seq];
        const charIdx = pageChars[(sentenceOffset + seq) % pageChars.length];

        const nx = px / sen.mask_w - 0.5;
        const ny = -(py / sen.mask_h - 0.5);
        const renderSize = Math.max(ps, minMaskSize);
        const pulse = 1.0 + p.pulse_magnitude * Math.sin(t * 1.5 + px * 0.013 + py * 0.027);
        const cw = (renderSize / sen.mask_w) * displayW * pulse;
        const ch = (renderSize / sen.mask_h) * displayH * pulse;
        const posX = nx * displayW + cx;
        const posY = ny * displayH + cy;

        // === 物理：push（mask）+ tilt（均勻）+ spring，半隱式 Euler ===
        // 與 Rust 差異：輸入停止後不清空狀態，繼續積分讓字彈回原位
        const key = (sIdx * 16 + lv) * 1048576 + seq;
        let st = prev.get(key);
        if (st !== undefined || maskActive || tiltActive) {
          if (st === undefined) st = [0, 0, 0, 0];
          const v2Prev = st[2] * st[2] + st[3] * st[3];
          // 受輸入力：傾斜力非零，或觸控推力非零（只有這些字可以發聲）
          let forced = tiltActive;
          let fx = -st[0] * springK + tiltFx;
          let fy = -st[1] * springK + tiltFy;
          if (maskActive) {
            this.sampleMaskGrad(posX, posY, pushRange, grad);
            fx += -grad[0] * grad[2] * pushStrength;
            fy += -grad[1] * grad[2] * pushStrength;
            if (grad[2] > 0 && (grad[0] !== 0 || grad[1] !== 0)) forced = true;
          }
          st[2] = (st[2] + fx * dt) * dampFactor;
          st[3] = (st[3] + fy * dt) * dampFactor;
          st[0] += st[2] * dt;
          st[1] += st[3] * dt;
          if (sndOn && forced) {
            // 物理速度（只含 push / tilt / spring 積分的速度，不含 drift / pulse / page / lifecycle）
            const v2 = st[2] * st[2] + st[3] * st[3];
            if (v2Prev <= thr2 && v2 > thr2) snd.candidate(count, Math.sqrt(v2Prev), Math.sqrt(v2));
          }
          // 完全靜止且無輸入 → 丟掉狀態（省 Map 成本）
          const settled = !maskActive && !tiltActive &&
            Math.abs(st[0]) < 1e-4 && Math.abs(st[1]) < 1e-4 &&
            Math.abs(st[2]) < 1e-4 && Math.abs(st[3]) < 1e-4;
          if (!settled) next.set(key, st);
        }
        const dx = st ? st[0] : 0, dy = st ? st[1] : 0;

        // === Lifecycle ===
        const lcKey = sSlot * 1048576 + seq;
        let lc = this.lifecycle.get(lcKey);
        if (lc === undefined) {
          const h = hashToUnit(lcKey, 0x51ED);
          const life = lifespanMin + h * (lifespanMax - lifespanMin);
          lc = [t - h * life, life];
          this.lifecycle.set(lcKey, lc);
        }
        let age = (t - lc[0]) / Math.max(lc[1], 0.0001);
        if (age >= 1.0) {
          const h = hashToUnit(lcKey, tSeed);
          lc[0] = t;
          lc[1] = lifespanMin + h * (lifespanMax - lifespanMin);
          age = 0.0;
        }
        const alpha = fadeEnvelope(age, fadeRatio);
        if (sndOn) sumCh += ch;

        const o = count * FLOATS_PER_INSTANCE;
        out[o + 0] = cw * cosR;  out[o + 1] = cw * sinR;
        out[o + 2] = -ch * sinR; out[o + 3] = ch * cosR;
        out[o + 4] = posX + dx;  out[o + 5] = posY + dy;
        out[o + 6] = 0.9 * alpha; out[o + 7] = 0;
        const u4 = charIdx * 4;
        out[o + 8] = uvTab[u4]; out[o + 9] = uvTab[u4 + 1];
        out[o + 10] = uvTab[u4 + 2]; out[o + 11] = uvTab[u4 + 3];
        count++;
        if (count >= INSTANCE_CAPACITY) break outer;
      }
    }
    this.physics = next;
    this.physicsScratch = prev;
    if (sndOn) snd.frameEnd(out, count, sumCh, this.startTime);
    return count;
  }

  frame(now) {
    const t0 = performance.now();
    // rAF 時間戳可能早於建構時的 performance.now() → clamp，避免負的 t / dt
    const t = Math.max(now - this.startTime, 0) / 1000;
    const dt = Math.min(Math.max(now - this.lastTime, 0) / 1000, 1 / 30);
    this.lastTime = Math.max(now, this.lastTime);

    this.resize();
    const tc0 = performance.now();
    this.camReady = this.camera.update(now);
    const tc1 = performance.now();
    const maskActive = this.updateMask(dt);
    this.maskMs += (performance.now() - tc1 - this.maskMs) * 0.1;
    const n = this.buildInstances(t, dt, maskActive);
    this.instanceCount = n;

    const gl = this.gl;
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const tp0 = performance.now();
    this.drawPerson();
    this.camMs += (tc1 - tc0 + performance.now() - tp0 - this.camMs) * 0.1;
    if (n > 0) {
      gl.useProgram(this.prog);
      gl.bindVertexArray(this.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.instBuf);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.instData, 0, n * FLOATS_PER_INSTANCE);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
      gl.uniform1i(this.uAtlas, 0);
      gl.enable(gl.BLEND);
      gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
      gl.bindVertexArray(null);
    }
    this.frameMs = performance.now() - t0;
  }

  /** 鏡像人像（字的後面）：影像 RGB × 人像 matte，cover-fit、水平鏡像 */
  drawPerson() {
    const cam = this.camera;
    const cp = cam.params;
    if (!this.camReady || !cam.hasMask || !cp.showPerson || cp.personOpacity <= 0) return;
    const gl = this.gl;
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.videoTex);
    if (this.videoTexSeq !== cam.frameSeq) {
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cam.video);
      this.videoTexSeq = cam.frameSeq;
    }
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.personMaskTex);
    if (this.personMaskSeq !== cam.maskSeq) {
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, SEG_SIZE, SEG_SIZE, gl.RED, gl.UNSIGNED_BYTE, cam.mask);
      this.personMaskSeq = cam.maskSeq;
    }
    const ca = this.canvas.clientWidth / Math.max(this.canvas.clientHeight, 1);
    const [sx, sy] = cam.coverScale(ca);
    gl.useProgram(this.personProg);
    gl.uniform1i(this.personU.video, 1);
    gl.uniform1i(this.personU.mask, 2);
    gl.uniform2f(this.personU.scale, sx, sy);
    gl.uniform1f(this.personU.opacity, Math.min(Math.max(cp.personOpacity, 0), 1));
    gl.enable(gl.BLEND);
    gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindVertexArray(null);
    gl.activeTexture(gl.TEXTURE0);
  }

  start() {
    const loop = (now) => {
      this.frame(now);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
}
