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
    engine.start();
  } catch (e) {
    status.textContent = "load failed: " + e.message;
    console.error(e);
  }
}

boot();
