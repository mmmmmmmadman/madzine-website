import { Engine, loadData } from "./engine.js";
import { attachPointer } from "./input.js";
import { setupUi } from "./ui.js";
import { sound } from "./sound.js";

async function boot() {
  const canvas = document.getElementById("view");
  const status = document.getElementById("status");
  try {
    const data = await loadData("assets/");
    const engine = new Engine(canvas, data);
    engine.sound = sound;          // 預設關閉；sound.enable() 須在使用者手勢內呼叫
    window.calligramSound = sound; // debug
    attachPointer(engine, canvas);
    setupUi(engine, canvas);
    window.calligram = engine; // debug
    status.remove();
    // 測試用：?cam=1 → 第一次點擊時開相機（正式 UI 由 ui.js 呼叫 engine.camera.start()）
    if (new URLSearchParams(location.search).get("cam") === "1") {
      window.addEventListener("pointerdown", () => engine.camera.start(), { once: true, capture: true });
    }
    engine.start();
  } catch (e) {
    status.textContent = "load failed: " + e.message;
    console.error(e);
  }
}

boot();
