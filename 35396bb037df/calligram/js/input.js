// 輸入：指標/觸控 → engine.setPointer；陀螺儀 → engine.setTilt
// 不含任何 UI 元素；iOS 權限按鈕在 ui.js，呼叫 requestTilt()

export function attachPointer(engine, canvas) {
  const toUv = (e) => {
    const r = canvas.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    const [u, v] = toUv(e);
    engine.setPointer(e.pointerId, u, v);
  });
  canvas.addEventListener("pointermove", (e) => {
    // 滑鼠未按下時不推（觸控只有按下時才有 move）
    if (e.pointerType === "mouse" && e.buttons === 0) return;
    const [u, v] = toUv(e);
    engine.setPointer(e.pointerId, u, v);
  });
  const end = (e) => engine.clearPointer(e.pointerId);
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("lostpointercapture", end);
}

// ===== 陀螺儀 =====
// 以啟用後第一筆讀數為中立姿勢；之後與中立的差 → sin → [-1,1]
// 裝置座標：gamma（左右，右側下傾為正）→ x；beta（前後）→ y（上緣往下傾 = 字往上）
// 螢幕旋轉時依 screen.orientation.angle 把向量轉回螢幕座標

let tiltListening = false;
let tiltBase = null;      // 中立姿勢（模組層級：listener 只註冊一次，重複 startTilt 仍共用）
let tiltEnabled = false; // ui.js 的 Tilt Input checkbox；false 時忽略事件並歸零

export function tiltNeedsPermission() {
  return typeof DeviceOrientationEvent !== "undefined" &&
    typeof DeviceOrientationEvent.requestPermission === "function";
}

export function tiltSupported() {
  return typeof DeviceOrientationEvent !== "undefined";
}

/** 必須在使用者手勢（click/tap）內呼叫（iOS）；回傳是否成功開始監聽 */
export async function requestTilt(engine) {
  if (!tiltSupported()) return false;
  if (tiltNeedsPermission()) {
    try {
      const res = await DeviceOrientationEvent.requestPermission();
      if (res !== "granted") return false;
    } catch (_) {
      return false;
    }
  }
  startTilt(engine);
  return true;
}

export function startTilt(engine) {
  const deg = Math.PI / 180;
  const clamp = (a) => Math.max(-90, Math.min(90, a));
  const angle = () => (screen.orientation && screen.orientation.angle) || window.orientation || 0;

  // 重新校正（ui.js 再按一次按鈕或旋轉螢幕時）
  engine.recalibrateTilt = () => { tiltBase = null; };
  tiltEnabled = true;
  tiltBase = null;
  if (!tiltListening) {
    window.addEventListener("orientationchange", () => { tiltBase = null; });
    window.addEventListener("deviceorientation", (e) => {
      if (!tiltEnabled || e.beta == null || e.gamma == null) return;
      if (tiltBase === null) tiltBase = { beta: e.beta, gamma: e.gamma };
      const dx = Math.sin(clamp(e.gamma - tiltBase.gamma) * deg);
      const dy = -Math.sin(clamp(e.beta - tiltBase.beta) * deg);
      // 裝置座標 → 螢幕座標：旋轉 -angle
      const a = -angle() * deg;
      const x = dx * Math.cos(a) - dy * Math.sin(a);
      const y = dx * Math.sin(a) + dy * Math.cos(a);
      engine.setTilt(x, y);
    });
    tiltListening = true;
  }
}

/** 停用陀螺儀輸入（listener 保留，只是忽略事件），並把力歸零 */
export function stopTilt(engine) {
  tiltEnabled = false;
  engine.setTilt(0, 0);
}
