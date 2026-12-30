// 相機鏡像：前鏡頭 → 人像去背（selfie_segmenter）+ 臉框（blaze_face_short_range）
// 生命週期照 Visual Feedback Machine：單一隱藏 <video> 重複使用、running/startPending 防重入、
// generation 計數、play() 在 await 前同步呼叫、stop 釋放所有 track、每幀輪詢 videoWidth/readyState
// MediaPipe 只在 start() 時才 lazy 載入；模型載入後在 stop/start 之間保留
// 送進模型的是「未鏡像」畫面；鏡像與 cover-fit 由 engine.js 的繪製與座標轉換處理
// UI 不在此檔；ui.js 之後只需呼叫 start()/stop() 並讀 status/error、改 params

const TV_VERSION = "1.5.0";
const TV_BASE = `https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${TV_VERSION}`;
const MODEL_BASE = new URL("../assets/models/", import.meta.url).href;
const SEG_MODEL = MODEL_BASE + "selfie_segmenter.tflite";        // float16，square 256×256
const FACE_MODEL = MODEL_BASE + "blaze_face_short_range.tflite"; // float16
export const SEG_SIZE = 256;     // segmenter 輸入 = 256×256（模型本身是 256²，拉伸等同內部 resize）
const FACE_INPUT_W = 320;        // 臉偵測輸入寬（保持長寬比）
const FACE_EVERY = 2;            // 每 N 個相機幀跑一次臉偵測
const FACE_HOLD_MS = 300;        // 偵測不到臉時保留上一筆的時間
const MASK_TEMPORAL = 0.5;       // 人像 matte 的時間平滑（新值權重）
// mediapipe issue 6352（長時間 GPU 記憶體成長）：每 N 分鐘重建 task
const RECREATE_MS = 10 * 60 * 1000;

/** UI 可調參數（engine 每幀讀） */
export function defaultCameraParams() {
  return {
    showPerson: true,    // 是否畫出鏡像人像
    personOpacity: 1.0,  // 人像不透明度 0..1
    faceStrength: 1.5,   // 臉推力倍數（相對觸控推力；1 = 與觸控相同）
    faceScale: 1.0,      // 臉碰撞橢圓大小倍數（相對偵測框推算的頭部橢圓）
  };
}

function errorKey(err) {
  const n = err && err.name;
  if (n === "NotAllowedError" || n === "SecurityError") return "notAllowed";
  if (n === "NotFoundError" || n === "OverconstrainedError") return "notFound";
  if (n === "NotReadableError" || n === "AbortError") return "notReadable";
  return "unknown";
}

let visionPromise = null; // { mod, fileset }：整個頁面只載一次
function loadVision() {
  if (!visionPromise) {
    visionPromise = (async () => {
      const mod = await import(/* @vite-ignore */ `${TV_BASE}/vision_bundle.mjs`);
      const fileset = await mod.FilesetResolver.forVisionTasks(`${TV_BASE}/wasm`);
      return { mod, fileset };
    })();
    visionPromise.catch(() => { visionPromise = null; }); // 失敗可重試
  }
  return visionPromise;
}

/** GPU delegate 失敗則退回 CPU（mediapipe issue 6296） */
async function createTask(Cls, fileset, opts, preferGpu) {
  if (preferGpu) {
    try {
      const t = await Cls.createFromOptions(fileset, { ...opts, baseOptions: { ...opts.baseOptions, delegate: "GPU" } });
      return { task: t, delegate: "GPU" };
    } catch (e) {
      console.warn("[camera] GPU delegate failed, falling back to CPU:", e);
    }
  }
  const t = await Cls.createFromOptions(fileset, { ...opts, baseOptions: { ...opts.baseOptions, delegate: "CPU" } });
  return { task: t, delegate: "CPU" };
}

export class Camera {
  constructor() {
    this.params = defaultCameraParams();
    /** "off" | "starting"（等待權限）| "loading"（模型載入中）| "running" | "error" */
    this.status = "off";
    /** null | "insecure" | "unsupported" | "notAllowed" | "notFound" | "notReadable" | "model" | "ended" | "unknown" */
    this.error = null;
    /** status/error 改變時呼叫：(status, error) => void（UI 用） */
    this.onStatus = null;

    this.running = false;
    this.startPending = false;
    this.cameraGen = 0;
    this.video = null;
    this.videoStream = null;

    // 模型（stop 後保留）
    this.segmenter = null;
    this.detector = null;
    this.delegates = { segmenter: null, face: null };
    this.preferGpu = { segmenter: true, face: true };
    this.modelsPromise = null;
    this.tasksCreatedAt = 0;
    this.recreating = false;
    this.lastSegTs = 0;
    this.lastFaceTs = 0;

    // 每幀輸出（engine 讀）
    this.segCanvas = null;
    this.segCtx = null;
    this.faceCanvas = null;
    this.faceCtx = null;
    this.maskF = new Float32Array(SEG_SIZE * SEG_SIZE);
    this.mask = new Uint8Array(SEG_SIZE * SEG_SIZE); // 人像 matte，row 0 = 影像上緣，未鏡像
    this.pendingMask = null;   // GPU delegate：上一幀 clone 的 mask，下一幀讀回
    this.maskSeq = 0;         // 每次 mask 更新 +1（engine 判斷要不要重新上傳）
    this.hasMask = false;
    this.frameSeq = 0;         // 每個新的相機幀 +1（engine 判斷要不要重新上傳影像）
    this.videoW = 0;
    this.videoH = 0;
    /** 臉：未鏡像、影像正規化座標 [0,1]；cx/cy 中心、rx/ry 半徑（已含 faceScale 前的頭部推算） */
    this.faces = [];
    this.faceSeenAt = 0;
    this.lastVideoTime = -1;
    this.lastProcessAt = 0;
    this.camFrameCount = 0;
    this.lastResumeTry = 0;
    /** 計時（ms，EMA，每個相機幀）：seg = 畫到 canvas + 讀回上一幀 mask + segmentForVideo；face = 畫到 canvas + detectForVideo（每 FACE_EVERY 幀） */
    this.stats = { segMs: 0, faceMs: 0 };
  }

  setStatus(status, error = null) {
    if (this.status === status && this.error === error) return;
    this.status = status;
    this.error = error;
    if (this.onStatus) { try { this.onStatus(status, error); } catch (e) { console.error(e); } }
  }

  // 單一持久的隱藏 <video>，start/stop 之間重複使用
  getVideoElement() {
    if (!this.video) {
      const v = document.createElement("video");
      v.setAttribute("playsinline", "");
      v.playsInline = true;
      v.muted = true;
      v.autoplay = true;
      this.video = v;
    }
    return this.video;
  }

  /**
   * 必須在使用者手勢（click/tap/pointerdown）的同步段內呼叫（iOS Safari）。
   * 回傳 Promise（不必 await）；結果看 status / error。
   */
  start() {
    // 已在跑或還在等：不做（避免第二條 getUserMedia stream 外洩）
    if (this.running || this.startPending) return Promise.resolve();
    if (!window.isSecureContext) { this.setStatus("error", "insecure"); return Promise.resolve(); }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      this.setStatus("error", "unsupported");
      return Promise.resolve();
    }
    this.startPending = true;
    // stop() 會遞增；stop 之後才 resolve 的 start 不可把相機打開
    const gen = this.cameraGen = this.cameraGen + 1;
    this.setStatus("starting");
    // 同步段（仍在手勢內）：先對 video 呼叫 play()（Safari 手勢規則）
    const video = this.getVideoElement();
    try {
      const p0 = video.play();
      if (p0 && typeof p0.catch === "function") p0.catch(() => {});
    } catch (e) {}
    return this.startAsync(gen, video);
  }

  async startAsync(gen, video) {
    // getUserMedia 在第一個 await 之前同步發出
    const gumPromise = navigator.mediaDevices.getUserMedia({
      video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
    });
    // 模型與權限對話框平行載入
    const models = this.ensureModels();
    models.catch(() => {});
    try {
      try {
        this.videoStream = await gumPromise;
      } catch (constraintErr) {
        // 只有 constraint 失敗才退回；權限拒絕直接拋出，不再詢問
        if (constraintErr && constraintErr.name === "NotAllowedError") throw constraintErr;
        this.videoStream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      if (gen !== this.cameraGen) {
        // getUserMedia 等待中被 stop
        this.videoStream.getTracks().forEach((t) => t.stop());
        this.videoStream = null;
        return;
      }
      video.srcObject = this.videoStream;
      // 不 await：update() 會等 videoWidth/readyState；pending/rejected 的 play() 不可卡住啟動
      try {
        const p = video.play();
        if (p && typeof p.catch === "function") p.catch((err) => console.warn("[camera] video play() rejected:", err));
      } catch (err) {
        console.warn("[camera] video play() threw:", err);
      }
      for (const tr of this.videoStream.getVideoTracks()) {
        tr.addEventListener("ended", () => {
          if (gen === this.cameraGen && this.running) { this.stop(); this.setStatus("error", "ended"); }
        });
      }
      this.running = true;
      this.resetFrameState();
      this.setStatus(this.segmenter ? "running" : "loading");
    } catch (err) {
      console.error("[camera] start failed:", err && err.name, err && err.message);
      if (this.videoStream && gen === this.cameraGen) {
        this.videoStream.getTracks().forEach((t) => t.stop());
        this.videoStream = null;
      }
      if (gen === this.cameraGen) this.setStatus("error", errorKey(err));
      return;
    } finally {
      if (gen === this.cameraGen) this.startPending = false;
    }
    try {
      await models;
      if (gen === this.cameraGen && this.running) this.setStatus("running");
    } catch (err) {
      console.error("[camera] model load failed:", err);
      if (gen === this.cameraGen) { this.stop(); this.setStatus("error", "model"); }
    }
  }

  stop() {
    this.cameraGen++;
    this.startPending = false;
    this.running = false;
    if (this.videoStream) {
      this.videoStream.getTracks().forEach((t) => t.stop());
      this.videoStream = null;
    }
    if (this.video) {
      // 元素保留，下次 start 重用
      this.video.pause();
      this.video.srcObject = null;
    }
    this.resetFrameState();
    this.setStatus("off");
  }

  resetFrameState() {
    this.dropPendingMask();
    this.faces = [];
    this.hasMask = false;
    this.maskF.fill(0);
    this.videoW = 0;
    this.videoH = 0;
    this.lastVideoTime = -1;
    this.camFrameCount = 0;
  }

  ensureModels() {
    if (this.segmenter && this.detector) return Promise.resolve();
    if (!this.modelsPromise) {
      this.modelsPromise = this.createTasks().then(({ seg, face }) => {
        this.installTasks(seg, face);
      });
      this.modelsPromise.catch(() => { this.modelsPromise = null; });
    }
    return this.modelsPromise;
  }

  async createSeg() {
    const { mod, fileset } = await loadVision();
    return createTask(mod.ImageSegmenter, fileset, {
      baseOptions: { modelAssetPath: SEG_MODEL },
      runningMode: "VIDEO",
      outputConfidenceMasks: true,
      outputCategoryMask: false,
    }, this.preferGpu.segmenter);
  }

  async createFace() {
    const { mod, fileset } = await loadVision();
    return createTask(mod.FaceDetector, fileset, {
      baseOptions: { modelAssetPath: FACE_MODEL },
      runningMode: "VIDEO",
      minDetectionConfidence: 0.5,
    }, this.preferGpu.face);
  }

  async createTasks() {
    // 依序建立（不同時建兩個 GPU task）
    const seg = await this.createSeg();
    try {
      return { seg, face: await this.createFace() };
    } catch (e) {
      try { seg.task.close(); } catch (_) {}
      throw e;
    }
  }

  installTasks(seg, face) {
    const oldS = this.segmenter, oldF = this.detector;
    if (oldS !== seg.task) this.dropPendingMask(); // clone 屬於舊 task 的 GL context
    this.segmenter = seg.task;
    this.detector = face.task;
    this.delegates = { segmenter: seg.delegate, face: face.delegate };
    this.tasksCreatedAt = performance.now();
    this.lastSegTs = 0;
    this.lastFaceTs = 0;
    if (oldS && oldS !== seg.task) { try { oldS.close(); } catch (_) {} }
    if (oldF && oldF !== face.task) { try { oldF.close(); } catch (_) {} }
  }

  /** issue 6352 緩解：背景建好新 task 再替換、關閉舊的 */
  maybeRecreate(now) {
    if (this.recreating || !this.segmenter || now - this.tasksCreatedAt < RECREATE_MS) return;
    this.recreating = true;
    this.createTasks()
      .then(({ seg, face }) => this.installTasks(seg, face))
      .catch((e) => { console.warn("[camera] periodic recreate failed:", e); this.tasksCreatedAt = performance.now(); })
      .finally(() => { this.recreating = false; });
  }

  /** 執行期 GPU 失敗 → 改用 CPU 重建（issue 6296） */
  fallbackToCpu(which, err) {
    console.warn(`[camera] ${which} failed on ${this.delegates[which]}:`, err);
    if (this.delegates[which] !== "GPU" || this.recreating) return;
    this.preferGpu[which] = false;
    this.recreating = true;
    const old = which === "segmenter" ? this.segmenter : this.detector;
    if (which === "segmenter") this.dropPendingMask();
    if (which === "segmenter") this.segmenter = null; else this.detector = null;
    try { old.close(); } catch (_) {}
    (which === "segmenter" ? this.createSeg() : this.createFace())
      .then((t) => {
        if (which === "segmenter") this.installTasks(t, { task: this.detector, delegate: this.delegates.face });
        else this.installTasks({ task: this.segmenter, delegate: this.delegates.segmenter }, t);
      })
      .catch((e) => { console.error("[camera] CPU fallback failed:", e); this.stop(); this.setStatus("error", "model"); })
      .finally(() => { this.recreating = false; });
  }

  /** 讀回 mask（256²）→ 時間平滑 → Uint8（engine 上傳為 R8 貼圖） */
  consumeMask(m) {
    const f = m.getAsFloat32Array();
    if (m.width !== SEG_SIZE || m.height !== SEG_SIZE || f.length !== SEG_SIZE * SEG_SIZE) return;
    const mf = this.maskF, mu = this.mask;
    const k = this.hasMask ? MASK_TEMPORAL : 1;
    for (let i = 0; i < f.length; i++) {
      const x = mf[i] + (f[i] - mf[i]) * k;
      mf[i] = x;
      mu[i] = x <= 0 ? 0 : x >= 1 ? 255 : (x * 255 + 0.5) | 0;
    }
    this.hasMask = true;
    this.maskSeq++;
  }

  readPendingMask() {
    const pm = this.pendingMask;
    if (!pm) return;
    this.pendingMask = null;
    try { this.consumeMask(pm); } finally { try { pm.close(); } catch (_) {} }
  }

  dropPendingMask() {
    if (this.pendingMask) { try { this.pendingMask.close(); } catch (_) {} this.pendingMask = null; }
  }

  /** 遞增的 timestamp（ms）；VIDEO mode 要求嚴格遞增 */
  nextTs(last) {
    return Math.max(performance.now(), last + 1);
  }

  /**
   * engine 每幀呼叫。回傳是否有可用的相機畫面。
   * 只在有新的相機幀時跑模型。
   */
  update(now) {
    if (!this.running) return false;
    const v = this.video;
    // Safari：metadata 到之前 videoWidth 為 0；旋轉時會變 → 每幀讀
    const vw = v ? v.videoWidth : 0;
    const vh = v ? v.videoHeight : 0;
    if (v && v.paused && now - this.lastResumeTry > 1000) {
      // iOS 從背景回來時 video 可能被暫停
      this.lastResumeTry = now;
      try { const p = v.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
    }
    if (!vw || !vh || v.readyState < 2) return false;
    this.videoW = vw;
    this.videoH = vh;

    const ct = v.currentTime;
    const fresh = ct !== this.lastVideoTime || now - this.lastProcessAt > 100;
    if (!fresh) return true;
    this.lastVideoTime = ct;
    this.lastProcessAt = now;
    this.frameSeq++;
    if (!this.segmenter || !this.detector) return true; // 模型還在載
    this.maybeRecreate(now);
    this.camFrameCount++;

    // === segmenter：未鏡像影像拉伸到 256×256 ===
    if (!this.segCanvas) {
      this.segCanvas = document.createElement("canvas");
      this.segCanvas.width = SEG_SIZE;
      this.segCanvas.height = SEG_SIZE;
      this.segCtx = this.segCanvas.getContext("2d");
    }
    const t0 = performance.now();
    this.segCtx.drawImage(v, 0, 0, SEG_SIZE, SEG_SIZE);
    try {
      // 上一個相機幀的 GPU mask（clone）現在才讀回：GPU 已有一幀時間做完推論，readPixels 不必久等
      this.readPendingMask();
      const ts = this.lastSegTs = this.nextTs(this.lastSegTs);
      this.segmenter.segmentForVideo(this.segCanvas, ts, (res) => {
        // confidenceMasks[0]（不用 category mask，issue 6435）
        const m = res.confidenceMasks && res.confidenceMasks[0];
        if (!m) return;
        if (m.hasWebGLTexture() && !m.hasFloat32Array()) {
          // GPU delegate：callback 結束後 mask 失效 → clone（GPU 內複製，不等推論完成），下一幀讀
          this.pendingMask = m.clone();
        } else {
          this.consumeMask(m);
        }
      });
    } catch (err) {
      this.fallbackToCpu("segmenter", err);
      return true;
    }
    const t1 = performance.now();
    this.stats.segMs += (t1 - t0 - this.stats.segMs) * 0.1;

    // === 臉偵測：每 FACE_EVERY 幀；保持長寬比的小畫面 ===
    if (this.camFrameCount % FACE_EVERY === 0 && this.detector) {
      const fw = FACE_INPUT_W, fh = Math.max(1, Math.round((FACE_INPUT_W * vh) / vw));
      if (!this.faceCanvas) {
        this.faceCanvas = document.createElement("canvas");
        this.faceCtx = null;
      }
      if (this.faceCanvas.width !== fw || this.faceCanvas.height !== fh || !this.faceCtx) {
        this.faceCanvas.width = fw;
        this.faceCanvas.height = fh;
        this.faceCtx = this.faceCanvas.getContext("2d");
      }
      this.faceCtx.drawImage(v, 0, 0, fw, fh);
      try {
        const ts = this.lastFaceTs = this.nextTs(this.lastFaceTs);
        const r = this.detector.detectForVideo(this.faceCanvas, ts);
        const faces = [];
        for (const d of (r && r.detections) || []) {
          const b = d.boundingBox;
          if (!b || b.width <= 0 || b.height <= 0) continue;
          // blaze face 框 ≈ 眉毛到下巴；推算頭部橢圓：中心略上移、縱向放大
          const w = b.width / fw, h = b.height / fh;
          faces.push({
            cx: (b.originX + b.width * 0.5) / fw,
            cy: (b.originY + b.height * 0.5) / fh - h * 0.1,
            rx: w * 0.6,
            ry: h * 0.75,
          });
        }
        if (faces.length > 0) { this.faces = faces; this.faceSeenAt = now; }
        else if (now - this.faceSeenAt > FACE_HOLD_MS) this.faces = [];
      } catch (err) {
        this.fallbackToCpu("face", err);
      }
      this.stats.faceMs += (performance.now() - t1 - this.stats.faceMs) * 0.1;
    }
    return true;
  }

  /**
   * cover-fit：畫面 uv（[0,1]，v 向下）→ 影像 uv 的縮放。
   * 影像 uv = 0.5 ∓ (screen-0.5)*scale（x 取負號 = 鏡像）
   */
  coverScale(canvasAspect) {
    const va = this.videoW / this.videoH;
    return [Math.min(1, canvasAspect / va), Math.min(1, va / canvasAspect)];
  }
}
