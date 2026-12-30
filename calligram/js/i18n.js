// Calligram Video web — UI text in Traditional Chinese / English / Japanese.
// Language order: saved choice (localStorage) > navigator.language > English.
// Knob labels: "\n" marks the break of a two-line label (ui.css .cv-knob-label pre-line).

const LANG_KEY = "calligram_video_web.lang";

export const LANGS = [
  { code: "zh-TW", label: "中文" },
  { code: "en", label: "English" },
  { code: "ja", label: "日本語" },
];

const STRINGS = {
  "zh-TW": {
    "panel.aria": "控制面板",
    "toggle.show": "顯示控制面板",
    "toggle.hide": "隱藏控制面板",
    "toggle.title": "顯示或隱藏控制面板（H 鍵）",
    "language.title": "語言",

    "composition.title": "構成",
    "composition.sentences": "顯示句數",
    "composition.level": "層級",
    "composition.auto": "自動",
    "composition.minPx": "最小螢幕像素",

    "animation.title": "動畫",
    "animation.zoomMin": "縮放最小值",
    "animation.zoomMax": "縮放最大值",
    "animation.drift": "飄移幅度",
    "animation.rotation": "旋轉幅度",
    "animation.pulse": "脈動幅度",

    "lifecycle.title": "字的壽命（淡入淡出）",
    "lifecycle.min": "最短壽命",
    "lifecycle.max": "最長壽命",
    "lifecycle.fade": "淡入淡出比例",
    "unit.seconds": "秒",

    "touch.title": "觸控與推開",
    "touch.pushStrength": "推開強度",
    "touch.pushRange": "推開範圍",
    "touch.gain": "觸控強度",
    "touch.radius": "觸控半徑",
    "touch.spring": "回彈\n（回位速度）",
    "touch.damping": "阻尼",
    "touch.tracking": "觸控跟隨速度",

    "info.title": "顯示資訊",
    "info.window": "視窗",
    "info.sentences": "句數",
    "info.atlas": "字形圖集",
    "info.page": "頁",
    "info.elapsed": "經過時間",
    "info.glyphs": "字數",
    "info.cpu": "每幀 CPU 時間",

    "tilt.title": "傾斜",
    "tilt.input": "傾斜輸入",
    "tilt.strength": "傾斜強度",
    "tilt.recalibrate": "重新校正傾斜",
    "tilt.neutral": "已將目前角度設為基準。",
    "tilt.denied": "沒有取得權限。請在瀏覽器設定中允許動作與方向的存取，再重新載入頁面。",
    "tilt.unsupported": "這個瀏覽器無法使用動作感測器。",
    "tilt.tapToAllow": "點「傾斜輸入」即可允許使用動作感測器。",
    "tilt.off": "傾斜輸入已關閉。",
    "tilt.receiving": "正在接收動作感測器資料。",
    "tilt.waiting": "正在等待動作感測器資料。",
    "tilt.none": "這台裝置沒有傳來動作感測器資料。",

    "display.title": "顯示",
    "display.fullscreen": "全螢幕",
    "display.standalone": "正在從主畫面執行，不顯示瀏覽器的工具列。",
    "display.noFullscreen": "這個瀏覽器無法全螢幕顯示。在 iPhone 上，請點「分享」，再選「加入主畫面」。",
    "display.reset": "恢復預設值",
    "display.keys": "按鍵：H 顯示或隱藏控制面板，F 切換全螢幕。",
    "sound.title": "聲音",
    "sound.play": "播放聲音",
    "sound.volume": "音量",
    "sound.lowest": "最低音",
    "sound.highest": "最高音",
    "sound.length": "音的長度",
    "sound.threshold": "觸發門檻",
    "unit.milliseconds": "毫秒",
    "unit.percent": "%",
    "sound.off": "聲音已關閉。",
    "sound.tapToStart": "點一下畫面即可開始播放聲音。",
    "sound.rate": "每秒觸發 {n} 次",
    "sound.error": "無法播放聲音：",
    "camera.title": "相機",
    "camera.enable": "使用相機",
    "camera.showPerson": "顯示人像",
    "camera.opacity": "人像不透明度",
    "camera.faceStrength": "臉的推開強度",
    "camera.faceScale": "臉的範圍大小",
    "camera.status.off": "相機已關閉。",
    "camera.status.starting": "正在等待相機權限。",
    "camera.status.loading": "正在下載人像與臉部辨識模型（第一次約 14 MB）。",
    "camera.status.running": "相機運作中。",
    "camera.error.insecure": "相機只能在 https 連線的網頁上使用。",
    "camera.error.unsupported": "這個瀏覽器無法使用相機。",
    "camera.error.notAllowed": "沒有取得相機權限。請在瀏覽器的網站設定中允許使用相機，再重新載入頁面。",
    "camera.error.notFound": "找不到相機。",
    "camera.error.notReadable": "無法讀取相機。相機可能正被其他程式使用。",
    "camera.error.model": "辨識模型載入失敗。請確認網路連線後再試一次。",
    "camera.error.ended": "相機的連線中斷了。",
    "camera.error.unknown": "相機無法啟動。",
  },

  en: {
    "panel.aria": "Controls",
    "toggle.show": "Show Controls",
    "toggle.hide": "Hide Controls",
    "toggle.title": "Show or hide the controls (key H)",
    "language.title": "Language",

    "composition.title": "Composition",
    "composition.sentences": "Sentences Shown",
    "composition.level": "Level",
    "composition.auto": "Auto",
    "composition.minPx": "Minimum Screen Pixels",

    "animation.title": "Animation",
    "animation.zoomMin": "Zoom Minimum",
    "animation.zoomMax": "Zoom Maximum",
    "animation.drift": "Drift Magnitude",
    "animation.rotation": "Rotation Magnitude",
    "animation.pulse": "Pulse Magnitude",

    "lifecycle.title": "Glyph Lifecycle (Fade)",
    "lifecycle.min": "Lifespan\nMinimum",
    "lifecycle.max": "Lifespan\nMaximum",
    "lifecycle.fade": "Fade Ratio (in/out)",
    "unit.seconds": "seconds",

    "touch.title": "Touch + Repulse",
    "touch.pushStrength": "Push Strength",
    "touch.pushRange": "Push Range",
    "touch.gain": "Touch Gain",
    "touch.radius": "Touch Radius",
    "touch.spring": "Spring (return rate)",
    "touch.damping": "Damping",
    "touch.tracking": "Tracking Speed",

    "info.title": "Display Info",
    "info.window": "Window",
    "info.sentences": "Sentences",
    "info.atlas": "Atlas",
    "info.page": "Page",
    "info.elapsed": "Elapsed",
    "info.glyphs": "Glyphs",
    "info.cpu": "Frame CPU",

    "tilt.title": "Tilt",
    "tilt.input": "Tilt Input",
    "tilt.strength": "Tilt Strength",
    "tilt.recalibrate": "Recalibrate Tilt",
    "tilt.neutral": "Current position set as neutral.",
    "tilt.denied": "Permission denied. Allow Motion and Orientation Access in the browser settings, then reload.",
    "tilt.unsupported": "This browser has no motion sensor access.",
    "tilt.tapToAllow": "Tap Tilt Input to allow motion sensor access.",
    "tilt.off": "Tilt Input is off.",
    "tilt.receiving": "Receiving motion sensor data.",
    "tilt.waiting": "Waiting for motion sensor data.",
    "tilt.none": "No motion sensor data on this device.",

    "display.title": "Display",
    "display.fullscreen": "Fullscreen",
    "display.standalone": "Running from the Home Screen without browser bars.",
    "display.noFullscreen": "Fullscreen is not available in this browser. On iPhone, use Share, then Add to Home Screen.",
    "display.reset": "Reset to Defaults",
    "display.keys": "Keys: H shows or hides the controls, F toggles fullscreen.",
    "sound.title": "Sound",
    "sound.play": "Play Sound",
    "sound.volume": "Volume",
    "sound.lowest": "Lowest Pitch",
    "sound.highest": "Highest Pitch",
    "sound.length": "Note Length",
    "sound.threshold": "Threshold",
    "unit.milliseconds": "milliseconds",
    "unit.percent": "%",
    "sound.off": "Sound is off.",
    "sound.tapToStart": "Tap the screen to start the sound.",
    "sound.rate": "{n} triggers per second",
    "sound.error": "Sound could not start:",
    "camera.title": "Camera",
    "camera.enable": "Use Camera",
    "camera.showPerson": "Show Person",
    "camera.opacity": "Person Opacity",
    "camera.faceStrength": "Face Push Strength",
    "camera.faceScale": "Face Size",
    "camera.status.off": "Camera is off.",
    "camera.status.starting": "Waiting for camera permission.",
    "camera.status.loading": "Downloading the person and face models (about 14 MB the first time).",
    "camera.status.running": "Camera is running.",
    "camera.error.insecure": "The camera only works on a page served over https.",
    "camera.error.unsupported": "This browser has no camera access.",
    "camera.error.notAllowed": "Camera permission denied. Allow camera access for this site in the browser settings, then reload.",
    "camera.error.notFound": "No camera found.",
    "camera.error.notReadable": "The camera could not be read. Another program may be using it.",
    "camera.error.model": "The recognition models could not be loaded. Check the network connection and try again.",
    "camera.error.ended": "The camera was disconnected.",
    "camera.error.unknown": "The camera could not start.",
  },

  ja: {
    "panel.aria": "操作パネル",
    "toggle.show": "操作パネルを表示",
    "toggle.hide": "操作パネルを隠す",
    "toggle.title": "操作パネルの表示／非表示（H キー）",
    "language.title": "言語",

    "composition.title": "構成",
    "composition.sentences": "表示する\n文の数",
    "composition.level": "レベル",
    "composition.auto": "自動",
    "composition.minPx": "画面上の最小\nピクセル数",

    "animation.title": "アニメーション",
    "animation.zoomMin": "ズームの\n最小値",
    "animation.zoomMax": "ズームの\n最大値",
    "animation.drift": "漂う動きの\n大きさ",
    "animation.rotation": "回転の大きさ",
    "animation.pulse": "脈動の大きさ",

    "lifecycle.title": "文字の寿命（フェード）",
    "lifecycle.min": "寿命の最短",
    "lifecycle.max": "寿命の最長",
    "lifecycle.fade": "フェードの\n割合",
    "unit.seconds": "秒",

    "touch.title": "タッチと押しのけ",
    "touch.pushStrength": "押しのける\n強さ",
    "touch.pushRange": "押しのける\n範囲",
    "touch.gain": "タッチの強さ",
    "touch.radius": "タッチの半径",
    "touch.spring": "ばね\n（戻る速さ）",
    "touch.damping": "減衰",
    "touch.tracking": "タッチへの\n追従の速さ",

    "info.title": "表示情報",
    "info.window": "ウィンドウ",
    "info.sentences": "文の数",
    "info.atlas": "グリフアトラス",
    "info.page": "ページ",
    "info.elapsed": "経過時間",
    "info.glyphs": "文字数",
    "info.cpu": "1 フレームの CPU 時間",

    "tilt.title": "傾き",
    "tilt.input": "傾き入力",
    "tilt.strength": "傾きの強さ",
    "tilt.recalibrate": "傾きを再調整",
    "tilt.neutral": "今の角度を基準にしました。",
    "tilt.denied": "許可されませんでした。ブラウザの設定でモーションと画面の向きへのアクセスを許可してから、ページを再読み込みしてください。",
    "tilt.unsupported": "このブラウザではモーションセンサーを使えません。",
    "tilt.tapToAllow": "「傾き入力」をタップすると、モーションセンサーの使用を許可できます。",
    "tilt.off": "傾き入力はオフです。",
    "tilt.receiving": "モーションセンサーのデータを受信しています。",
    "tilt.waiting": "モーションセンサーのデータを待っています。",
    "tilt.none": "この端末からはモーションセンサーのデータが届いていません。",

    "display.title": "表示",
    "display.fullscreen": "全画面",
    "display.standalone": "ホーム画面から起動しているため、ブラウザのバーは表示されません。",
    "display.noFullscreen": "このブラウザでは全画面表示を使えません。iPhone では「共有」から「ホーム画面に追加」を選んでください。",
    "display.reset": "初期設定に戻す",
    "display.keys": "キー操作：H で操作パネルの表示／非表示、F で全画面の切り替え。",
    "sound.title": "サウンド",
    "sound.play": "音を鳴らす",
    "sound.volume": "音量",
    "sound.lowest": "最も低い音",
    "sound.highest": "最も高い音",
    "sound.length": "音の長さ",
    "sound.threshold": "しきい値",
    "unit.milliseconds": "ミリ秒",
    "unit.percent": "%",
    "sound.off": "サウンドはオフです。",
    "sound.tapToStart": "画面をタップすると音が鳴り始めます。",
    "sound.rate": "1 秒あたり {n} 回鳴っています",
    "sound.error": "音を鳴らせませんでした：",
    "camera.title": "カメラ",
    "camera.enable": "カメラを使う",
    "camera.showPerson": "人物を表示",
    "camera.opacity": "人物の\n不透明度",
    "camera.faceStrength": "顔で押す\n強さ",
    "camera.faceScale": "顔の範囲の\n大きさ",
    "camera.status.off": "カメラはオフです。",
    "camera.status.starting": "カメラの許可を待っています。",
    "camera.status.loading": "人物と顔の認識モデルをダウンロードしています（初回は約 14 MB）。",
    "camera.status.running": "カメラが動作しています。",
    "camera.error.insecure": "カメラは https で接続したページでのみ使えます。",
    "camera.error.unsupported": "このブラウザではカメラを使えません。",
    "camera.error.notAllowed": "カメラの使用が許可されませんでした。ブラウザのサイト設定でカメラを許可してから、ページを再読み込みしてください。",
    "camera.error.notFound": "カメラが見つかりません。",
    "camera.error.notReadable": "カメラを読み取れません。ほかのプログラムが使用している可能性があります。",
    "camera.error.model": "認識モデルを読み込めませんでした。ネットワーク接続を確認して、もう一度試してください。",
    "camera.error.ended": "カメラとの接続が切れました。",
    "camera.error.unknown": "カメラを起動できませんでした。",
  },
};

function detectLang() {
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved && STRINGS[saved]) return saved;
  } catch (_) {
    // storage disabled: fall back to the browser language
  }
  const nav = String(navigator.language || "").toLowerCase();
  if (nav.startsWith("zh")) return "zh-TW";
  if (nav.startsWith("ja")) return "ja";
  return "en";
}

let current = detectLang();
document.documentElement.lang = current;

export function getLang() { return current; }

export function setLang(code) {
  if (!STRINGS[code]) return;
  current = code;
  document.documentElement.lang = code;
  try {
    window.localStorage.setItem(LANG_KEY, code);
  } catch (_) {
    // private mode / storage disabled: the choice lasts for this page only
  }
}

export function t(key) {
  const s = STRINGS[current][key];
  return s !== undefined ? s : STRINGS.en[key] !== undefined ? STRINGS.en[key] : key;
}
