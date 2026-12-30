// Calligram Video web — control panel
// Mirrors src/ui.rs: Card / ThinSlider / LevelSelector; on/off settings are checkboxes.
// Camera cards (flip, keystone, mask overlay) are dropped; touch + tilt replace the camera input.
// The panel only edits engine.params; rendering and physics stay in engine.js.

import { defaultParams } from "./engine.js";
import { requestTilt, tiltNeedsPermission, tiltSupported, startTilt, stopTilt } from "./input.js";

const STORAGE_KEY = "calligram_video_web.settings.v1";
const PAGE_DURATION_SEC = 60.0; // engine.js PAGE_DURATION_SEC
const IDLE_FADE_MS = 3000;

// Persisted engine params with their valid ranges (same ranges as the sliders / src/ui.rs).
const PARAM_RANGES = {
  sentence_count: [1, 20],
  level: [0, 10],
  display_h_min: [0.01, 3.0],
  display_h_max: [0.1, 20.0],
  drift_magnitude: [0.0, 3.0],
  rot_magnitude: [0.0, 3.14],
  pulse_magnitude: [0.0, 2.0],
  min_screen_px: [0.0, 200.0],
  push_strength: [0.0, 20.0],
  push_range: [0.02, 0.30],
  spring_k: [0.5, 30.0],
  damping: [0.5, 15.0],
  mask_smoothing: [0.0, 0.98],
  lifespan_min: [0.3, 10.0],
  lifespan_max: [0.5, 20.0],
  fade_ratio: [0.01, 0.49],
  touch_gain: [0.0, 30.0],
  touch_radius: [0.02, 0.40],
  tilt_strength: [0.0, 10.0],
};

// ============================================================
// persistence (localStorage, every access wrapped)
// ============================================================

function loadSettings() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    return obj && typeof obj === "object" ? obj : null;
  } catch (_) {
    return null;
  }
}

function applySettings(params, ui, saved) {
  if (!saved) return;
  const p = saved.params || {};
  for (const [key, [lo, hi]] of Object.entries(PARAM_RANGES)) {
    const v = p[key];
    if (typeof v === "number" && Number.isFinite(v)) params[key] = Math.min(Math.max(v, lo), hi);
  }
  params.sentence_count = Math.round(params.sentence_count);
  params.level = Math.round(params.level);
  if (typeof p.level_auto === "boolean") params.level_auto = p.level_auto;
  if (params.lifespan_max < params.lifespan_min + 0.05) params.lifespan_max = params.lifespan_min + 0.05;
  const u = saved.ui || {};
  if (typeof u.panel_visible === "boolean") ui.panel_visible = u.panel_visible;
  if (typeof u.tilt_enabled === "boolean") ui.tilt_enabled = u.tilt_enabled;
}

let saveTimer = 0;
function scheduleSave(params, ui) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const out = { params: { level_auto: params.level_auto }, ui: { ...ui } };
      for (const key of Object.keys(PARAM_RANGES)) out.params[key] = params[key];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(out));
    } catch (_) {
      // private mode / storage disabled: settings simply are not kept
    }
  }, 300);
}

// ============================================================
// DOM helpers
// ============================================================

function el(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function card(id, title) {
  const c = el("section", "cv-card");
  c.dataset.card = id;
  c.appendChild(el("h2", "cv-card-title", title));
  return c;
}

function infoRow(label) {
  const row = el("div", "cv-info");
  row.appendChild(el("span", "cv-info-label", label));
  const value = el("span", "cv-info-value", "");
  row.appendChild(value);
  return { row, value };
}

// ThinSlider — src/ui.rs thin_slider_f32
// Mouse / pen: press jumps to the pointer and drags (same as egui).
// Touch: value follows horizontal drag; a vertical swipe scrolls the panel and restores the start value.
function thinSlider({ label, min, max, step, decimals, get, set, onChange }) {
  const root = el("div", "cv-slider");
  const head = el("div", "cv-slider-head");
  head.appendChild(el("span", "cv-slider-label", label));
  const valueEl = el("span", "cv-slider-value", "");
  head.appendChild(valueEl);
  root.appendChild(head);

  const track = el("div", "cv-track");
  track.tabIndex = 0;
  track.setAttribute("role", "slider");
  track.setAttribute("aria-label", label);
  track.setAttribute("aria-valuemin", String(min));
  track.setAttribute("aria-valuemax", String(max));
  const fill = el("div", "cv-track-fill");
  const handle = el("div", "cv-track-handle");
  track.appendChild(fill);
  track.appendChild(handle);
  root.appendChild(track);

  const span = Math.max(max - min, 1e-6);
  const quantize = (raw) => {
    let v = step > 0 ? Math.round(raw / step) * step : raw;
    v = Math.min(Math.max(v, min), max);
    return Number(v.toFixed(Math.max(decimals, 4)));
  };
  const render = () => {
    const v = get();
    const frac = Math.min(Math.max((v - min) / span, 0), 1) * 100;
    fill.style.width = frac + "%";
    handle.style.left = frac + "%";
    valueEl.textContent = v.toFixed(decimals);
    track.setAttribute("aria-valuenow", v.toFixed(decimals));
  };
  const commit = (v) => {
    const q = quantize(v);
    if (q !== get()) {
      set(q);
      onChange();
    }
    render();
  };
  const fromPointer = (e) => {
    const r = track.getBoundingClientRect();
    const frac = Math.min(Math.max((e.clientX - r.left) / Math.max(r.width, 1), 0), 1);
    return min + frac * span;
  };

  let active = null; // { id, touch, startValue }
  track.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    active = { id: e.pointerId, touch: e.pointerType === "touch", startValue: get() };
    if (!active.touch) {
      track.setPointerCapture(e.pointerId);
      commit(fromPointer(e));
      e.preventDefault();
    }
  });
  track.addEventListener("pointermove", (e) => {
    if (!active || active.id !== e.pointerId) return;
    commit(fromPointer(e));
  });
  track.addEventListener("pointerup", (e) => {
    if (!active || active.id !== e.pointerId) return;
    commit(fromPointer(e));
    active = null;
  });
  track.addEventListener("pointercancel", (e) => {
    if (!active || active.id !== e.pointerId) return;
    if (active.touch) commit(active.startValue); // browser took the gesture as a scroll
    active = null;
  });
  track.addEventListener("keydown", (e) => {
    const k = e.key;
    let d = 0;
    if (k === "ArrowRight" || k === "ArrowUp") d = 1;
    else if (k === "ArrowLeft" || k === "ArrowDown") d = -1;
    else if (k === "PageUp") d = 10;
    else if (k === "PageDown") d = -10;
    else if (k === "Home") { commit(min); e.preventDefault(); return; }
    else if (k === "End") { commit(max); e.preventDefault(); return; }
    else return;
    e.preventDefault();
    commit(get() + d * (step > 0 ? step : span / 100));
  });

  render();
  return { root, render };
}

// LevelSelector — Auto + 0..10, pick-one cells
function levelSelector(params, onChange) {
  const root = el("div", "cv-level");
  root.setAttribute("role", "radiogroup");
  root.setAttribute("aria-label", "Level");
  const cells = [];
  const addCell = (label, choice, extraCls) => {
    const b = el("button", extraCls || "", label);
    b.type = "button";
    b.setAttribute("role", "radio");
    b.addEventListener("click", () => {
      if (choice === "auto") params.level_auto = true;
      else { params.level_auto = false; params.level = choice; }
      render();
      onChange();
    });
    cells.push({ b, choice });
    root.appendChild(b);
  };
  addCell("Auto", "auto", "cv-level-auto");
  for (let i = 0; i <= 10; i++) addCell(String(i), i);
  const render = () => {
    for (const { b, choice } of cells) {
      const sel = choice === "auto" ? params.level_auto : !params.level_auto && params.level === choice;
      b.classList.toggle("selected", sel);
      b.setAttribute("aria-checked", sel ? "true" : "false");
    }
  };
  render();
  return { root, render };
}

// Checkbox — box + tick, label on the right
function checkbox(label, onToggle) {
  const root = el("label", "cv-check");
  const input = document.createElement("input");
  input.type = "checkbox";
  root.appendChild(input);
  root.appendChild(el("span", "cv-check-box"));
  root.appendChild(el("span", "cv-check-text", label));
  input.addEventListener("change", () => onToggle(input.checked));
  return {
    root,
    input,
    set(checked) { input.checked = checked; },
    setDisabled(d) { input.disabled = d; root.classList.toggle("disabled", d); },
  };
}

function button(label, onClick) {
  const b = el("button", "cv-button", label);
  b.type = "button";
  b.addEventListener("click", onClick);
  return b;
}

// ============================================================
// fullscreen (standard + webkit prefix; iPhone Safari has neither)
// ============================================================

const fs = {
  supported() {
    const d = document, root = d.documentElement;
    return !!((d.fullscreenEnabled && root.requestFullscreen) ||
      (d.webkitFullscreenEnabled && root.webkitRequestFullscreen));
  },
  active() { return !!(document.fullscreenElement || document.webkitFullscreenElement); },
  enter() {
    const root = document.documentElement;
    try {
      if (root.requestFullscreen) return root.requestFullscreen().catch(() => {});
      if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
    } catch (_) { /* ignored */ }
  },
  exit() {
    try {
      if (document.exitFullscreen) return document.exitFullscreen().catch(() => {});
      if (document.webkitExitFullscreen) document.webkitExitFullscreen();
    } catch (_) { /* ignored */ }
  },
  toggle() { if (fs.active()) fs.exit(); else fs.enter(); },
};

// ============================================================
// main
// ============================================================

export function setupUi(engine, canvas) {
  const params = engine.params;
  const isWide = window.matchMedia("(min-width: 1150px) and (min-height: 860px)").matches;
  const ui = { panel_visible: isWide, tilt_enabled: !tiltNeedsPermission() };
  applySettings(params, ui, loadSettings());

  const widgets = []; // objects with render()
  const changed = () => scheduleSave(params, ui);
  const refreshAll = () => { for (const w of widgets) w.render(); };

  const slider = (label, key, min, max, step, decimals, opts = {}) => {
    const w = thinSlider({
      label, min, max, step, decimals,
      get: opts.get || (() => params[key]),
      set: opts.set || ((v) => { params[key] = v; }),
      onChange: () => { if (opts.after) opts.after(); changed(); },
    });
    widgets.push(w);
    return w.root;
  };

  // ---------- show / hide button ----------
  const toggleBtn = el("button", "", "");
  toggleBtn.id = "cv-toggle";
  toggleBtn.type = "button";
  toggleBtn.title = "Show or hide the controls (key H)";

  // ---------- panel ----------
  const panel = el("div", "");
  panel.id = "cv-panel";
  panel.setAttribute("role", "region");
  panel.setAttribute("aria-label", "Controls");
  const colA = el("div", "cv-col");
  const colB = el("div", "cv-col");
  const colC = el("div", "cv-col");
  panel.append(colA, colB, colC);

  // Composition
  {
    const c = card("composition", "Composition");
    c.appendChild(slider("Sentences Shown", "sentence_count", 1, 20, 1, 0));
    c.appendChild(el("span", "cv-slider-label", "Level"));
    const lv = levelSelector(params, changed);
    widgets.push(lv);
    c.appendChild(lv.root);
    c.appendChild(slider("Minimum Screen Pixels", "min_screen_px", 0, 200, 1, 0));
    colA.appendChild(c);
  }

  // Animation
  {
    const c = card("animation", "Animation");
    c.appendChild(slider("Zoom Minimum", "display_h_min", 0.01, 3.0, 0.01, 2));
    c.appendChild(slider("Zoom Maximum", "display_h_max", 0.1, 20.0, 0.1, 2));
    c.appendChild(slider("Drift Magnitude", "drift_magnitude", 0.0, 3.0, 0.05, 2));
    c.appendChild(slider("Rotation Magnitude", "rot_magnitude", 0.0, 3.14, 0.05, 2));
    c.appendChild(slider("Pulse Magnitude", "pulse_magnitude", 0.0, 2.0, 0.01, 2));
    colA.appendChild(c);
  }

  // Glyph Lifecycle
  {
    const c = card("lifecycle", "Glyph Lifecycle (Fade)");
    const keepOrder = () => {
      if (params.lifespan_max < params.lifespan_min + 0.05) {
        params.lifespan_max = Number((params.lifespan_min + 0.05).toFixed(2));
      }
      refreshAll();
    };
    c.appendChild(slider("Lifespan Minimum (seconds)", "lifespan_min", 0.3, 10.0, 0.1, 1, { after: keepOrder }));
    c.appendChild(slider("Lifespan Maximum (seconds)", "lifespan_max", 0.5, 20.0, 0.1, 1, { after: keepOrder }));
    c.appendChild(slider("Fade Ratio (in/out)", "fade_ratio", 0.01, 0.49, 0.01, 2));
    colB.appendChild(c);
  }

  // Touch + Repulse (replaces Camera + Person Repulse)
  {
    const c = card("touch", "Touch + Repulse");
    c.appendChild(slider("Push Strength", "push_strength", 0.0, 20.0, 0.1, 1));
    c.appendChild(slider("Push Range", "push_range", 0.02, 0.30, 0.005, 3));
    c.appendChild(slider("Touch Gain", "touch_gain", 0.0, 30.0, 0.5, 1));
    c.appendChild(slider("Touch Radius", "touch_radius", 0.02, 0.40, 0.005, 3));
    c.appendChild(slider("Spring (return rate)", "spring_k", 0.5, 30.0, 0.1, 1));
    c.appendChild(slider("Damping", "damping", 0.5, 15.0, 0.1, 1));
    c.appendChild(slider("Touch Tracking Speed", null, 0.05, 1.0, 0.01, 2, {
      get: () => Number((1 - params.mask_smoothing).toFixed(4)),
      set: (v) => { params.mask_smoothing = Math.min(Math.max(1 - v, 0), 0.98); },
    }));
    colB.appendChild(c);
  }

  // Display Info
  const info = {};
  {
    const c = card("info", "Display Info");
    for (const [k, label] of [
      ["window", "Window"], ["sentences", "Sentences"], ["atlas", "Atlas"],
      ["page", "Page"], ["elapsed", "Elapsed"], ["glyphs", "Glyphs"], ["cpu", "Frame CPU"],
    ]) {
      const r = infoRow(label);
      info[k] = r.value;
      c.appendChild(r.row);
    }
    colC.appendChild(c);
  }

  // Tilt
  const tiltCard = card("tilt", "Tilt");
  const tiltStatus = el("p", "cv-note", "");
  const recalBtn = button("Recalibrate Tilt", () => {
    if (engine.recalibrateTilt) engine.recalibrateTilt();
    tiltStatus.textContent = "Current position set as neutral.";
  });
  let lastTiltEvent = 0;
  let tiltEnabledAt = performance.now();
  let tiltState = "off"; // off | waiting | denied | unsupported
  window.addEventListener("deviceorientation", (e) => {
    if (e.beta != null && e.gamma != null) lastTiltEvent = performance.now();
  });
  const tiltCheck = checkbox("Tilt Input", async (on) => {
    if (on) {
      // iOS: requestTilt must run inside this tap; other platforms start immediately
      const ok = await requestTilt(engine);
      if (!ok) {
        tiltCheck.set(false);
        ui.tilt_enabled = false;
        tiltState = tiltSupported() ? "denied" : "unsupported";
      } else {
        ui.tilt_enabled = true;
        tiltState = "waiting";
        lastTiltEvent = 0;
        tiltEnabledAt = performance.now();
      }
    } else {
      stopTilt(engine);
      ui.tilt_enabled = false;
      tiltState = "off";
    }
    renderTilt();
    changed();
  });
  const renderTilt = () => {
    recalBtn.disabled = !ui.tilt_enabled;
    if (tiltState === "denied") {
      tiltStatus.textContent = "Permission denied. Allow Motion and Orientation Access in the browser settings, then reload.";
    } else if (tiltState === "unsupported") {
      tiltStatus.textContent = "This browser has no motion sensor access.";
    } else if (!ui.tilt_enabled) {
      tiltStatus.textContent = tiltNeedsPermission()
        ? "Tap Tilt Input to allow motion sensor access."
        : "Tilt Input is off.";
    } else if (performance.now() - lastTiltEvent < 1500) {
      if (!tiltStatus.textContent.startsWith("Current position")) tiltStatus.textContent = "Receiving motion sensor data.";
    } else if (performance.now() - tiltEnabledAt < 3000) {
      tiltStatus.textContent = "Waiting for motion sensor data.";
    } else {
      tiltStatus.textContent = "No motion sensor data on this device.";
    }
  };
  tiltCard.appendChild(tiltCheck.root);
  tiltCard.appendChild(slider("Tilt Strength", "tilt_strength", 0.0, 10.0, 0.1, 1));
  const tiltButtons = el("div", "cv-buttons");
  tiltButtons.appendChild(recalBtn);
  tiltCard.appendChild(tiltButtons);
  tiltCard.appendChild(tiltStatus);
  colC.appendChild(tiltCard);

  // start tilt per saved state (iOS cannot start without a tap)
  if (!tiltSupported()) {
    ui.tilt_enabled = false;
    tiltState = "unsupported";
    tiltCheck.setDisabled(true);
  } else if (tiltNeedsPermission()) {
    ui.tilt_enabled = false;
  } else if (ui.tilt_enabled) {
    startTilt(engine);
    tiltState = "waiting";
  }
  tiltCheck.set(ui.tilt_enabled);
  renderTilt();

  // Display (fullscreen / reset)
  {
    const c = card("display", "Display");
    const fsCheck = checkbox("Fullscreen", (on) => { if (on) fs.enter(); else fs.exit(); });
    c.appendChild(fsCheck.root);
    if (!fs.supported()) {
      fsCheck.setDisabled(true);
      const standalone = window.navigator.standalone === true ||
        window.matchMedia("(display-mode: standalone)").matches;
      c.appendChild(el("p", "cv-note", standalone
        ? "Running from the Home Screen without browser bars."
        : "Fullscreen is not available in this browser. On iPhone, use Share, then Add to Home Screen."));
    }
    const syncFs = () => {
      fsCheck.set(fs.active());
      // same as the desktop app: entering fullscreen hides the panel
      if (fs.active()) setPanelVisible(false);
    };
    document.addEventListener("fullscreenchange", syncFs);
    document.addEventListener("webkitfullscreenchange", syncFs);

    const row = el("div", "cv-buttons");
    row.appendChild(button("Reset to Defaults", () => {
      Object.assign(params, defaultParams());
      refreshAll();
      changed();
    }));
    c.appendChild(row);
    c.appendChild(el("p", "cv-note cv-keys", "Keys: H shows or hides the controls, F toggles fullscreen."));
    colC.appendChild(c);
  }

  document.body.appendChild(panel);
  document.body.appendChild(toggleBtn);

  // ---------- show / hide ----------
  let idleTimer = 0;
  const wake = () => {
    toggleBtn.classList.remove("idle");
    clearTimeout(idleTimer);
    if (!ui.panel_visible) idleTimer = setTimeout(() => toggleBtn.classList.add("idle"), IDLE_FADE_MS);
  };
  function setPanelVisible(v) {
    ui.panel_visible = v;
    panel.hidden = !v; // display: none — canvas receives every touch
    toggleBtn.textContent = v ? "Hide Controls" : "Show Controls";
    toggleBtn.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) updateInfo();
    wake();
    changed();
  }
  toggleBtn.addEventListener("click", () => setPanelVisible(!ui.panel_visible));
  window.addEventListener("pointerdown", wake, { passive: true });
  window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") wake(); }, { passive: true });

  // ---------- keys / double click (desktop) ----------
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "f" || e.key === "F" || e.key === "F11") { e.preventDefault(); fs.toggle(); }
    else if (e.key === "h" || e.key === "H") { e.preventDefault(); setPanelVisible(!ui.panel_visible); }
  });
  canvas.addEventListener("dblclick", () => fs.toggle());

  // ---------- Display Info ----------
  const meta = engine.data.meta;
  const atlasSide = `${meta.atlas.cols * meta.atlas.cell} × ${meta.atlas.rows * meta.atlas.cell}`;
  function updateInfo() {
    const t = Math.max(performance.now() - engine.startTime, 0) / 1000;
    const pages = Math.max(meta.page_count, 1);
    info.window.textContent = `${window.innerWidth} × ${window.innerHeight}`;
    info.sentences.textContent = String(meta.sentences.length);
    info.atlas.textContent = atlasSide;
    info.page.textContent = `${(Math.floor(t / PAGE_DURATION_SEC) % pages) + 1} / ${pages}`;
    info.elapsed.textContent = `${(t % PAGE_DURATION_SEC).toFixed(1)}s / ${PAGE_DURATION_SEC.toFixed(0)}s`;
    info.glyphs.textContent = String(engine.instanceCount);
    info.cpu.textContent = `${engine.frameMs.toFixed(2)} ms`;
  }
  setInterval(() => {
    if (ui.panel_visible) { updateInfo(); renderTilt(); }
  }, 250);

  // ---------- ?stats readout (visible with the panel hidden) ----------
  if (new URLSearchParams(location.search).has("stats")) {
    const s = el("pre", "");
    s.id = "cv-stats";
    document.body.appendChild(s);
    setInterval(() => {
      s.textContent = `Glyphs ${engine.instanceCount}  Frame CPU ${engine.frameMs.toFixed(2)} ms`;
    }, 250);
  }

  setPanelVisible(ui.panel_visible);
}
