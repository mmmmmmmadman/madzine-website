// Calligram Video web — control panel
// Mirrors src/ui.rs: Card / LevelSelector; numeric settings are rotary knobs (src/ui.rs ThinSlider
// ranges / steps / decimals), on/off settings are checkboxes.
// Camera cards (flip, keystone, mask overlay) are dropped; the Camera card only drives engine.camera
// (on / off, person overlay, face push); touch + tilt remain the other inputs.
// The panel only edits engine.params; rendering and physics stay in engine.js.

import { defaultParams } from "./engine.js";
import { defaultCameraParams } from "./camera.js";
import { requestTilt, tiltNeedsPermission, tiltSupported, startTilt, stopTilt } from "./input.js";
import { LANGS, getLang, setLang, t } from "./i18n.js";
import { DEG_MIN, DEG_MAX, DEG_SPAN, LEN_MIN, LEN_MAX, LEN_DEFAULT, DEG_LO_DEFAULT, PCT_MIN, PCT_MAX, PCT_DEFAULT,
  VOLUME_MIN, VOLUME_MAX, VOLUME_DEFAULT, midiOfDegree } from "./sound.js";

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

// Persisted sound.params (sound.js ranges and defaults; degrees are F Lydian steps from F4)
const SOUND_RANGES = {
  deg_lo: [DEG_MIN, DEG_MAX, DEG_LO_DEFAULT],
  deg_hi: [DEG_MIN, DEG_MAX, DEG_SPAN],
  len_ms: [LEN_MIN, LEN_MAX, LEN_DEFAULT],
  pct: [PCT_MIN, PCT_MAX, PCT_DEFAULT],
  volume: [VOLUME_MIN, VOLUME_MAX, VOLUME_DEFAULT],
};
// Persisted engine.camera.params (on / off itself is not kept: the camera needs a tap + permission)
const CAMERA_RANGES = {
  personOpacity: [0.0, 1.0],
  faceStrength: [0.0, 4.0],
  faceScale: [0.5, 2.0],
};

const soundDefaults = () => Object.fromEntries(Object.entries(SOUND_RANGES).map(([k, r]) => [k, r[2]]));

// note name of an F Lydian degree (F Lydian = F G A B C D E, all natural notes), e.g. 0 -> "F4"
const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
function noteName(deg) {
  const midi = midiOfDegree(Math.round(deg));
  return NOTE_NAMES[midi % 12] + String(Math.floor(midi / 12) - 1);
}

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

function applySettings(params, ui, sound, cam, saved) {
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
  if (typeof u.sound_enabled === "boolean") ui.sound_enabled = u.sound_enabled;
  const s = saved.sound || {};
  if (sound) {
    for (const [key, [lo, hi]] of Object.entries(SOUND_RANGES)) {
      const v = s[key];
      if (typeof v === "number" && Number.isFinite(v)) sound.params[key] = Math.min(Math.max(v, lo), hi);
    }
    for (const key of ["deg_lo", "deg_hi", "len_ms", "pct"]) sound.params[key] = Math.round(sound.params[key]);
    if (sound.params.deg_hi < sound.params.deg_lo) sound.params.deg_hi = sound.params.deg_lo;
  }
  const c = saved.camera || {};
  if (cam) {
    for (const [key, [lo, hi]] of Object.entries(CAMERA_RANGES)) {
      const v = c[key];
      if (typeof v === "number" && Number.isFinite(v)) cam.params[key] = Math.min(Math.max(v, lo), hi);
    }
    if (typeof c.showPerson === "boolean") cam.params.showPerson = c.showPerson;
  }
}

let saveTimer = 0;
function scheduleSave(params, ui, sound, cam) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const out = { params: { level_auto: params.level_auto }, ui: { ...ui } };
      for (const key of Object.keys(PARAM_RANGES)) out.params[key] = params[key];
      if (sound) {
        out.sound = {};
        for (const key of Object.keys(SOUND_RANGES)) out.sound[key] = sound.params[key];
      }
      if (cam) {
        out.camera = { showPerson: cam.params.showPerson };
        for (const key of Object.keys(CAMERA_RANGES)) out.camera[key] = cam.params[key];
      }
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

// Knob — compact rotary control: dial (270° arc + pointer) on the left, label and value on the right.
// Drag on the dial vertically (mouse, pen or touch): up = more. Full range = KNOB_DRAG_PX of travel,
// Shift = ten times finer. Double tap / double click resets to `def`. Arrows / Page / Home / End keys.
// Only the dial is touch-action: none, so a swipe on the label, value or gaps still scrolls the panel.
const KNOB_DRAG_PX = 200;
const KNOB_FINE = 0.1;
const DOUBLE_TAP_MS = 450; // first release -> second press (Windows default double-click time 500 ms)
const TAP_SLOP = 4;
const SVG_NS = "http://www.w3.org/2000/svg";
// 44 x 44 dial, radius 17, arc from -135° to +135° (0° = top, clockwise)
const KNOB_ARC = "M 9.98 34.02 A 17 17 0 1 1 34.02 34.02";

function svg(tag, attrs) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v);
  return e;
}

// unit: optional () => string shown after the value (re-read on every render, so it follows the language)
// format: optional (value) => string that replaces the numeric read-out (e.g. a note name)
function knob({ label, min, max, step, decimals, def, unit, format, get, set, onChange }) {
  const root = el("div", "cv-knob");
  const dial = el("div", "cv-knob-dial");
  dial.tabIndex = 0;
  dial.setAttribute("role", "slider");
  dial.setAttribute("aria-label", label);
  dial.setAttribute("aria-valuemin", String(min));
  dial.setAttribute("aria-valuemax", String(max));
  const face = svg("svg", { viewBox: "0 0 44 44", width: "44", height: "44", "aria-hidden": "true" });
  const track = svg("path", { d: KNOB_ARC, class: "cv-knob-track", pathLength: "100" });
  const arc = svg("path", { d: KNOB_ARC, class: "cv-knob-arc", pathLength: "100" });
  const pointer = svg("line", { x1: "22", y1: "14", x2: "22", y2: "3", class: "cv-knob-pointer" });
  face.append(track, arc, pointer);
  dial.appendChild(face);
  root.appendChild(dial);
  const text = el("div", "cv-knob-text");
  text.appendChild(el("span", "cv-knob-label", label));
  const valueEl = el("span", "cv-knob-value", "");
  text.appendChild(valueEl);
  root.appendChild(text);

  const span = Math.max(max - min, 1e-6);
  const quantize = (raw) => {
    let v = step > 0 ? Math.round(raw / step) * step : raw;
    v = Math.min(Math.max(v, min), max);
    return Number(v.toFixed(Math.max(decimals, 4)));
  };
  const render = () => {
    const v = get();
    const frac = Math.min(Math.max((v - min) / span, 0), 1);
    arc.setAttribute("stroke-dasharray", `${(frac * 100).toFixed(2)} 200`);
    pointer.setAttribute("transform", `rotate(${(-135 + frac * 270).toFixed(2)} 22 22)`);
    const shown = format ? format(v) : unit ? `${v.toFixed(decimals)} ${unit()}` : v.toFixed(decimals);
    valueEl.textContent = shown;
    dial.setAttribute("aria-valuenow", v.toFixed(decimals));
    dial.setAttribute("aria-valuetext", shown);
  };
  const commit = (v) => {
    const q = quantize(v);
    if (q !== get()) {
      set(q);
      onChange();
    }
    render();
  };

  let active = null; // { id, x0, y0, lastY, raw, moved, downAt }
  let lastTap = null; // { time, x, y }
  dial.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    active = { id: e.pointerId, x0: e.clientX, y0: e.clientY, lastY: e.clientY, raw: get(), moved: false,
      downAt: performance.now() };
    try { dial.setPointerCapture(e.pointerId); } catch (_) { /* pointer already gone */ }
    dial.classList.add("active");
    if (e.pointerType === "mouse") dial.focus({ preventScroll: true });
    e.preventDefault();
  });
  dial.addEventListener("pointermove", (e) => {
    if (!active || active.id !== e.pointerId) return;
    if (!active.moved && Math.max(Math.abs(e.clientX - active.x0), Math.abs(e.clientY - active.y0)) > TAP_SLOP) {
      active.moved = true;
    }
    const dy = active.lastY - e.clientY;
    active.lastY = e.clientY;
    if (!active.moved || dy === 0) return;
    const scale = (span / KNOB_DRAG_PX) * (e.shiftKey ? KNOB_FINE : 1);
    active.raw = Math.min(Math.max(active.raw + dy * scale, min), max);
    commit(active.raw);
  });
  const endGesture = (e, isUp) => {
    if (!active || active.id !== e.pointerId) return;
    const tap = isUp && !active.moved;
    const downAt = active.downAt;
    active = null;
    dial.classList.remove("active");
    if (!tap) { lastTap = null; return; }
    if (lastTap && downAt - lastTap.time < DOUBLE_TAP_MS &&
        Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 24) {
      lastTap = null;
      commit(def);
    } else {
      lastTap = { time: performance.now(), x: e.clientX, y: e.clientY };
    }
  };
  dial.addEventListener("pointerup", (e) => endGesture(e, true));
  dial.addEventListener("pointercancel", (e) => endGesture(e, false));
  dial.addEventListener("lostpointercapture", (e) => endGesture(e, false));
  // iOS Safari: block the native pan / zoom at the touch-event level as well.
  dial.addEventListener("touchmove", (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  dial.addEventListener("dblclick", (e) => e.preventDefault());
  dial.addEventListener("keydown", (e) => {
    const k = e.key;
    let d = 0;
    if (k === "ArrowRight" || k === "ArrowUp") d = 1;
    else if (k === "ArrowLeft" || k === "ArrowDown") d = -1;
    else if (k === "PageUp") d = 10;
    else if (k === "PageDown") d = -10;
    else if (k === "Home") { commit(min); e.preventDefault(); return; }
    else if (k === "End") { commit(max); e.preventDefault(); return; }
    else if (k === "Delete" || k === "Backspace") { commit(def); e.preventDefault(); return; }
    else return;
    e.preventDefault();
    commit(get() + d * (step > 0 ? step : span / 100));
  });

  render();
  return { root, render };
}

// grid of knobs inside a card (column count follows the card width)
function knobGrid() {
  return el("div", "cv-knobs");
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
  const snd = engine.sound || null;
  const cam = engine.camera || null;
  // sound_enabled = the user's on / off choice; audio itself only starts inside a tap (browser rule)
  const ui = { panel_visible: isWide, tilt_enabled: !tiltNeedsPermission(), sound_enabled: false };
  applySettings(params, ui, snd, cam, loadSettings());

  const widgets = []; // objects with render()
  const changed = () => scheduleSave(params, ui, snd, cam);
  const refreshAll = () => { for (const w of widgets) w.render(); };

  // ---------- translated text (re-applied on language change) ----------
  const texts = []; // { node, key, attr }
  const bind = (node, key, attr) => {
    if (!node) return node;
    texts.push({ node, key, attr });
    if (attr) node.setAttribute(attr, t(key));
    else node.textContent = t(key);
    return node;
  };
  const tcard = (id, key) => {
    const c = card(id, t(key));
    bind(c.querySelector(".cv-card-title"), key);
    return c;
  };
  const tbutton = (key, onClick) => bind(button(t(key), onClick), key);
  const tcheckbox = (key, onToggle) => {
    const cb = checkbox(t(key), onToggle);
    bind(cb.root.querySelector(".cv-check-text"), key);
    return cb;
  };

  // addKnob(grid, labelKey, key, min, max, step, decimals, opts)
  // key: engine.params field (null when opts.get / opts.set are given). opts.def: reset value
  // (defaults to defaultParams()[key]); opts.after: runs after every change, before saving;
  // opts.unitKey: i18n key of a unit shown after the value; opts.format: (value) => read-out text.
  // A later section (e.g. Sound) only needs: const g = knobGrid(); addKnob(g, ...); card.appendChild(g).
  const defaults = defaultParams();
  const addKnob = (grid, labelKey, key, min, max, step, decimals, opts = {}) => {
    const w = knob({
      label: t(labelKey), min, max, step, decimals,
      def: opts.def !== undefined ? opts.def : defaults[key],
      unit: opts.unitKey ? () => t(opts.unitKey) : null,
      format: opts.format || null,
      get: opts.get || (() => params[key]),
      set: opts.set || ((v) => { params[key] = v; }),
      onChange: () => { if (opts.after) opts.after(); changed(); },
    });
    widgets.push(w);
    bind(w.root.querySelector(".cv-knob-label"), labelKey);
    bind(w.root.querySelector(".cv-knob-dial"), labelKey, "aria-label");
    grid.appendChild(w.root);
    return w;
  };

  // ---------- show / hide button ----------
  const toggleBtn = el("button", "", "");
  toggleBtn.id = "cv-toggle";
  toggleBtn.type = "button";
  bind(toggleBtn, "toggle.title", "title");

  // ---------- panel ----------
  const panel = el("div", "");
  panel.id = "cv-panel";
  panel.setAttribute("role", "region");
  bind(panel, "panel.aria", "aria-label");
  // header row (language, shares its row with the show / hide button) + cards flowing in columns
  const header = el("div", "cv-header");
  const flow = el("div", "cv-flow");
  panel.append(header, flow);
  const cards = {};

  // Language — three always-visible buttons, each name in its own language
  const langButtons = [];
  {
    bind(header.appendChild(el("span", "cv-header-label", "")), "language.title");
    const row = el("div", "cv-lang");
    row.setAttribute("role", "radiogroup");
    bind(row, "language.title", "aria-label");
    for (const { code, label } of LANGS) {
      const b = el("button", "", label);
      b.type = "button";
      b.lang = code;
      b.setAttribute("role", "radio");
      b.addEventListener("click", () => applyLang(code));
      langButtons.push({ b, code });
      row.appendChild(b);
    }
    header.appendChild(row);
  }

  // Composition
  {
    const c = tcard("composition", "composition.title");
    const g = knobGrid();
    addKnob(g, "composition.sentences", "sentence_count", 1, 20, 1, 0);
    addKnob(g, "composition.minPx", "min_screen_px", 0, 200, 1, 0);
    c.appendChild(g);
    bind(c.appendChild(el("span", "cv-sub-label", "")), "composition.level");
    const lv = levelSelector(params, changed);
    widgets.push(lv);
    bind(lv.root.querySelector(".cv-level-auto"), "composition.auto");
    bind(lv.root, "composition.level", "aria-label");
    c.appendChild(lv.root);
    cards.composition = c;
  }

  // Animation
  {
    const c = tcard("animation", "animation.title");
    const g = knobGrid();
    addKnob(g, "animation.zoomMin", "display_h_min", 0.01, 3.0, 0.01, 2);
    addKnob(g, "animation.zoomMax", "display_h_max", 0.1, 20.0, 0.1, 2);
    addKnob(g, "animation.drift", "drift_magnitude", 0.0, 3.0, 0.05, 2);
    addKnob(g, "animation.rotation", "rot_magnitude", 0.0, 3.14, 0.05, 2);
    addKnob(g, "animation.pulse", "pulse_magnitude", 0.0, 2.0, 0.01, 2);
    c.appendChild(g);
    cards.animation = c;
  }

  // Glyph Lifecycle
  {
    const c = tcard("lifecycle", "lifecycle.title");
    const keepOrder = () => {
      if (params.lifespan_max < params.lifespan_min + 0.05) {
        params.lifespan_max = Number((params.lifespan_min + 0.05).toFixed(2));
      }
      refreshAll();
    };
    const g = knobGrid();
    addKnob(g, "lifecycle.min", "lifespan_min", 0.3, 10.0, 0.1, 1, { after: keepOrder, unitKey: "unit.seconds" });
    addKnob(g, "lifecycle.max", "lifespan_max", 0.5, 20.0, 0.1, 1, { after: keepOrder, unitKey: "unit.seconds" });
    addKnob(g, "lifecycle.fade", "fade_ratio", 0.01, 0.49, 0.01, 2);
    c.appendChild(g);
    cards.lifecycle = c;
  }

  // Touch + Repulse (replaces Camera + Person Repulse)
  {
    const c = tcard("touch", "touch.title");
    const g = knobGrid();
    addKnob(g, "touch.pushStrength", "push_strength", 0.0, 20.0, 0.1, 1);
    addKnob(g, "touch.pushRange", "push_range", 0.02, 0.30, 0.005, 3);
    addKnob(g, "touch.gain", "touch_gain", 0.0, 30.0, 0.5, 1);
    addKnob(g, "touch.radius", "touch_radius", 0.02, 0.40, 0.005, 3);
    addKnob(g, "touch.spring", "spring_k", 0.5, 30.0, 0.1, 1);
    addKnob(g, "touch.damping", "damping", 0.5, 15.0, 0.1, 1);
    addKnob(g, "touch.tracking", null, 0.05, 1.0, 0.01, 2, {
      def: Number((1 - defaults.mask_smoothing).toFixed(4)),
      get: () => Number((1 - params.mask_smoothing).toFixed(4)),
      set: (v) => { params.mask_smoothing = Math.min(Math.max(1 - v, 0), 0.98); },
    });
    c.appendChild(g);
    cards.touch = c;
  }

  // Display Info
  const info = {};
  {
    const c = tcard("info", "info.title");
    for (const k of ["window", "sentences", "atlas", "page", "elapsed", "glyphs", "cpu"]) {
      const r = infoRow(t("info." + k));
      bind(r.row.querySelector(".cv-info-label"), "info." + k);
      info[k] = r.value;
      c.appendChild(r.row);
    }
    cards.info = c;
  }

  // Tilt
  const tiltCard = tcard("tilt", "tilt.title");
  const tiltStatus = el("p", "cv-note", "");
  let tiltStatusKey = "";
  const setTiltStatus = (key) => { tiltStatusKey = key; tiltStatus.textContent = t(key); };
  const recalBtn = tbutton("tilt.recalibrate", () => {
    if (engine.recalibrateTilt) engine.recalibrateTilt();
    setTiltStatus("tilt.neutral");
  });
  let lastTiltEvent = 0;
  let tiltEnabledAt = performance.now();
  let tiltState = "off"; // off | waiting | denied | unsupported
  window.addEventListener("deviceorientation", (e) => {
    if (e.beta != null && e.gamma != null) lastTiltEvent = performance.now();
  });
  const tiltCheck = tcheckbox("tilt.input", async (on) => {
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
      setTiltStatus("tilt.denied");
    } else if (tiltState === "unsupported") {
      setTiltStatus("tilt.unsupported");
    } else if (!ui.tilt_enabled) {
      setTiltStatus(tiltNeedsPermission() ? "tilt.tapToAllow" : "tilt.off");
    } else if (performance.now() - lastTiltEvent < 1500) {
      setTiltStatus(tiltStatusKey === "tilt.neutral" ? "tilt.neutral" : "tilt.receiving");
    } else if (performance.now() - tiltEnabledAt < 3000) {
      setTiltStatus("tilt.waiting");
    } else {
      setTiltStatus("tilt.none");
    }
  };
  // row 1: checkbox + recalibrate; row 2: strength knob + status text beside it
  const tiltRow = el("div", "cv-buttons");
  tiltRow.append(tiltCheck.root, recalBtn);
  tiltCard.appendChild(tiltRow);
  const tiltGrid = knobGrid();
  addKnob(tiltGrid, "tilt.strength", "tilt_strength", 0.0, 10.0, 0.1, 1);
  tiltStatus.classList.add("cv-knobs-note");
  tiltGrid.appendChild(tiltStatus);
  tiltCard.appendChild(tiltGrid);
  cards.tilt = tiltCard;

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
    const c = tcard("display", "display.title");
    const fsCheck = tcheckbox("display.fullscreen", (on) => { if (on) fs.enter(); else fs.exit(); });
    const row = el("div", "cv-buttons");
    row.appendChild(fsCheck.root);
    c.appendChild(row);
    if (!fs.supported()) {
      fsCheck.setDisabled(true);
      const standalone = window.navigator.standalone === true ||
        window.matchMedia("(display-mode: standalone)").matches;
      c.appendChild(bind(el("p", "cv-note", ""), standalone ? "display.standalone" : "display.noFullscreen"));
    }
    const syncFs = () => {
      fsCheck.set(fs.active());
      // same as the desktop app: entering fullscreen hides the panel
      if (fs.active()) setPanelVisible(false);
    };
    document.addEventListener("fullscreenchange", syncFs);
    document.addEventListener("webkitfullscreenchange", syncFs);

    row.appendChild(tbutton("display.reset", () => {
      Object.assign(params, defaultParams());
      if (snd) Object.assign(snd.params, soundDefaults());
      if (cam) { Object.assign(cam.params, defaultCameraParams()); renderCamera(); }
      refreshAll();
      changed();
    }));
    c.appendChild(bind(el("p", "cv-note cv-keys", ""), "display.keys"));
    cards.display = c;
  }

  // Sound — grid: [on / off][volume] / [lowest][highest] / [length][threshold], status line below
  const soundStatus = el("p", "cv-note", "");
  let renderSound = () => {};
  if (snd) {
    const c = tcard("sound", "sound.title");
    const running = () => !!(snd.enabled && snd.ctx && snd.ctx.state === "running");
    // must run synchronously inside the tap: iOS only lets an AudioContext start in a user gesture
    const startSound = () => {
      // iPhone: "playback" keeps the sound on when the silent switch is set
      try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (_) { /* ignored */ }
      snd.error = null;
      let p;
      try { p = snd.enable(); } catch (e) { p = Promise.reject(e); }
      Promise.resolve(p).then(renderSound, () => {
        ui.sound_enabled = false;
        soundCheck.set(false);
        snd.disable();
        renderSound();
        changed();
      });
      renderSound();
    };
    const soundCheck = tcheckbox("sound.play", (on) => {
      ui.sound_enabled = on;
      if (on) startSound();
      else { snd.disable(); renderSound(); }
      changed();
    });
    // the on / off choice is kept across reloads, but audio waits for the first tap anywhere
    const onGesture = (e) => {
      if (!ui.sound_enabled || running() || soundCheck.root.contains(e.target)) return;
      startSound();
    };
    for (const type of ["pointerup", "touchend", "keydown"]) {
      window.addEventListener(type, onGesture, { capture: true, passive: true });
    }
    const keepOrder = (changedKey) => () => {
      const P = snd.params;
      if (P.deg_hi < P.deg_lo) {
        if (changedKey === "deg_lo") P.deg_hi = P.deg_lo;
        else P.deg_lo = P.deg_hi;
      }
      refreshAll();
    };
    const soundKnob = (g, labelKey, key, min, max, step, decimals, opts = {}) => addKnob(g, labelKey, null,
      min, max, step, decimals, {
        def: SOUND_RANGES[key][2],
        get: () => snd.params[key],
        set: (v) => { snd.params[key] = v; },
        ...opts,
      });
    const g = knobGrid();
    g.appendChild(soundCheck.root);
    soundKnob(g, "sound.volume", "volume", VOLUME_MIN, VOLUME_MAX, 0.01, 2);
    soundKnob(g, "sound.lowest", "deg_lo", DEG_MIN, DEG_MAX, 1, 0, { format: noteName, after: keepOrder("deg_lo") });
    soundKnob(g, "sound.highest", "deg_hi", DEG_MIN, DEG_MAX, 1, 0, { format: noteName, after: keepOrder("deg_hi") });
    soundKnob(g, "sound.length", "len_ms", LEN_MIN, LEN_MAX, 1, 0, { unitKey: "unit.milliseconds" });
    soundKnob(g, "sound.threshold", "pct", PCT_MIN, PCT_MAX, 1, 0, { unitKey: "unit.percent" });
    c.appendChild(g);
    c.appendChild(soundStatus);
    renderSound = () => {
      if (snd.error) soundStatus.textContent = `${t("sound.error")} ${snd.error}`;
      else if (!ui.sound_enabled) soundStatus.textContent = t("sound.off");
      else if (!running()) soundStatus.textContent = t("sound.tapToStart");
      else soundStatus.textContent = t("sound.rate").replace("{n}", snd.triggersPerSec.toFixed(1));
    };
    soundCheck.set(ui.sound_enabled);
    renderSound();
    cards.sound = c;
  }

  // Camera — grid: [on / off][show person] / [opacity][face push] / [face size], status line below.
  // On / off is never restored on reload: start() needs a tap and the permission prompt.
  const cameraStatus = el("p", "cv-note", "");
  let renderCamera = () => {};
  if (cam) {
    const c = tcard("camera", "camera.title");
    const camDefaults = defaultCameraParams();
    const camCheck = tcheckbox("camera.enable", (on) => {
      // start() must stay synchronous inside this tap (iOS Safari getUserMedia / video.play rule)
      if (on) cam.start();
      else cam.stop();
      renderCamera();
    });
    const personCheck = tcheckbox("camera.showPerson", (on) => {
      cam.params.showPerson = on;
      changed();
    });
    const camKnob = (g, labelKey, key, min, max, step, decimals) => addKnob(g, labelKey, null,
      min, max, step, decimals, {
        def: camDefaults[key],
        get: () => cam.params[key],
        set: (v) => { cam.params[key] = v; },
      });
    const g = knobGrid();
    g.append(camCheck.root, personCheck.root);
    camKnob(g, "camera.opacity", "personOpacity", 0.0, 1.0, 0.01, 2);
    camKnob(g, "camera.faceStrength", "faceStrength", 0.0, 4.0, 0.05, 2);
    camKnob(g, "camera.faceScale", "faceScale", 0.5, 2.0, 0.05, 2);
    c.appendChild(g);
    c.appendChild(cameraStatus);
    renderCamera = () => {
      const s = cam.status;
      camCheck.set(s === "starting" || s === "loading" || s === "running");
      personCheck.set(!!cam.params.showPerson);
      cameraStatus.textContent = t(s === "error" ? "camera.error." + (cam.error || "unknown") : "camera.status." + s);
    };
    // single callback slot on engine.camera: keep whatever was there before
    const prevOnStatus = cam.onStatus;
    cam.onStatus = (status, error) => {
      if (prevOnStatus) { try { prevOnStatus(status, error); } catch (e) { console.error(e); } }
      renderCamera();
    };
    renderCamera();
    cards.camera = c;
  }

  // phone-first order; the CSS columns balance the cards top to bottom
  for (const id of ["tilt", "display", "sound", "camera", "composition", "animation", "lifecycle", "touch", "info"]) {
    if (cards[id]) flow.appendChild(cards[id]);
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
    toggleBtn.textContent = t(v ? "toggle.hide" : "toggle.show");
    toggleBtn.setAttribute("aria-expanded", v ? "true" : "false");
    if (v) updateInfo();
    wake();
    changed();
  }
  toggleBtn.addEventListener("click", () => setPanelVisible(!ui.panel_visible));

  // a press outside the panel (and outside the button) only closes it: the whole gesture
  // (down / move / up) is kept from the canvas so it does not push glyphs. Window capture
  // runs before the canvas listeners; stopPropagation (not stopImmediate) still lets the
  // other window listeners (e.g. the sound start on pointerup / touchend) see the tap.
  const swallowed = new Set(); // pointerIds of closing gestures
  let closedAt = -Infinity;
  window.addEventListener("pointerdown", (e) => {
    if (!ui.panel_visible || panel.contains(e.target) || toggleBtn.contains(e.target)) return;
    swallowed.add(e.pointerId);
    closedAt = performance.now();
    e.stopPropagation();
    setPanelVisible(false);
  }, { capture: true });
  const swallowRest = (e) => {
    if (!swallowed.has(e.pointerId)) return;
    if (e.type !== "pointermove") swallowed.delete(e.pointerId);
    e.stopPropagation();
  };
  for (const type of ["pointermove", "pointerup", "pointercancel"]) {
    window.addEventListener(type, swallowRest, { capture: true });
  }
  window.addEventListener("pointerdown", wake, { passive: true });
  window.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") wake(); }, { passive: true });

  // ---------- keys / double click (desktop) ----------
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "f" || e.key === "F" || e.key === "F11") { e.preventDefault(); fs.toggle(); }
    else if (e.key === "h" || e.key === "H") { e.preventDefault(); setPanelVisible(!ui.panel_visible); }
  });
  canvas.addEventListener("dblclick", () => {
    // the closing tap plus a quick second tap is not a double click
    if (performance.now() - closedAt < 800) return;
    fs.toggle();
  });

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
    if (ui.panel_visible) { updateInfo(); renderTilt(); renderSound(); }
  }, 250);

  // ---------- ?stats readout (visible with the panel hidden) ----------
  if (new URLSearchParams(location.search).has("stats")) {
    const s = el("pre", "");
    s.id = "cv-stats";
    document.body.appendChild(s);
    setInterval(() => {
      const snd = engine.sound;
      const trig = snd && snd.enabled ? `  Triggers ${snd.triggersPerSec.toFixed(1)}/s` : "";
      s.textContent = `Glyphs ${engine.instanceCount}  Frame CPU ${engine.frameMs.toFixed(2)} ms${trig}`;
    }, 250);
  }

  // ---------- language ----------
  function renderLangButtons() {
    for (const { b, code } of langButtons) {
      const sel = code === getLang();
      b.classList.toggle("selected", sel);
      b.setAttribute("aria-checked", sel ? "true" : "false");
    }
  }
  function applyLang(code) {
    setLang(code);
    for (const { node, key, attr } of texts) {
      if (attr) node.setAttribute(attr, t(key));
      else node.textContent = t(key);
    }
    toggleBtn.textContent = t(ui.panel_visible ? "toggle.hide" : "toggle.show");
    if (tiltStatusKey) tiltStatus.textContent = t(tiltStatusKey);
    renderSound();
    renderCamera();
    refreshAll(); // knob values with a translated unit
    renderLangButtons();
  }
  renderLangButtons();

  setPanelVisible(ui.panel_visible);
}
