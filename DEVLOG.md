# MADZINE Website 開發紀錄

## 2027-01-01

### AU Bundle 三語 HTML 說明書

- 新增 `assets/manuals/aubundle/MADZINEAUBundle_Manual_{zh-Hant,en,ja}.html` 與 `img/`，由 `Commercial/MADZINEAUBundle/tools/gen_manual_html.py` 產生，複製自該專案 `docs/manual/`；檢查用同資料夾的 `check_manual.py`
- 版型取自 MADO 說明書，目錄改為兩層，只展開目前所在的外掛
- `aubundle.html` 在特色一覽之後加「使用手冊」三語連結，樣式複製自 mado.html；`js/i18n.js` 三語加 `apps.aubundle.manual`
- 引用 `js/i18n.js` 的 45 個 HTML 的 `?v=` 改為 `20270101b`

### MADO 說明書由 PDF 改為 HTML，目錄固定在左側

- 新增 `assets/manuals/mado/MADO_Manual_{zh-Hant,en,ja}.html` 與 `img/`，由 MADO 專案 `tools/build_manual_html.py` 產生（內容來源 `tools/manual_content.py`），複製自該專案 `docs/manual/web/`；三份 PDF 從本站移除
- 版型取自 DECAPyramid 說明書；差別：手機窄畫面的目錄也固定在左側，不改成上方橫列
- 驗證：無頭 Chromium 1280 / 768 / 390 寬 × 三語，逐一點十個章節，目錄都在左側、目前章節標示正確、無橫向溢出、零錯誤。未在實機 iPhone Safari 驗證

### MADO 頁嵌入兩支 YouTube 說明影片

- `mado.html` 右欄最上方加兩個 16:9 iframe：中文版 `jUlNwbqesOg`、英文版 `_6EYB_jmt8U`；樣式與參數自 honki.html 的 `.video-frame` 複製（本頁行內 CSS）

### MADO 頁：說明書換成三語 PDF

- 新增 `assets/manuals/mado/MADO_v0.2.3_Manual_{ZH,EN,JA}.pdf`（來源：MADO 專案 `docs/manual/`）；`mado.html` 的文字版說明書按鈕改為「使用手冊」三語連結，寫法同 honki.html。`assets/downloads/MADO_MANUAL.txt` 保留，頁面不再連結
- 三語 `apps.mado` 與中文備用文字改正：平台由只寫 macOS 改為 macOS 和 Windows；刪除「四個預設色」（程式畫面沒有）
- 引用 `js/i18n.js` 的 45 個 HTML 的 `?v=` 改為 `20270101a`

## 2026-12-29

### AU Bundle 頁改為 1.2.0 內容（上線時 App Store 仍是 1.1.0，1.2.0 送審中）

- 依據：`Commercial/HONKIUtility/docs/manual/MODHUB_Manual_0.1_*.html`、ChaosTrio 三語說明書
- `js/i18n.js` 三語 `apps.aubundle`：MOD HUB 段落與 features.modhub 改寫；ChaosTrio SIMPLE 改為只使用一個可選的 slot；HUE 加飽和度與亮度
- 圖：`AUBundle_modhub_sequencer`、`_lfo` 不再引用，換成 `_modhub_grid`、`_modhub_focus`、`_modhub_euclid`；`_chaostrio_simple` 換新圖。皆為離線渲染 2752×2064 縮到 1600 寬、q82
- 引用 `js/i18n.js` 的 45 個 HTML 的 `?v=` 改為 `20261229a`

## 2026-12-25

### DECA PYRAMID 產品頁、支援頁、隱私權頁改為 1.3.3 內容

- 依據：`Commercial/DECAPyramid` 1.3.3 原始碼（DECAPyramidApp/Views、ViewModels、DECAPyramidKit）與 docs 的 TRACK_GROUP、UI_SAVE_RESET、UI_SEND_FX_PER_OUTPUT、UI_IPHONE_LAYOUT
- `js/i18n.js` 三語 `apps.decapyramid`：
  - platform、requirementsValue：加入 iPhone（iOS 17 以上）
  - intro：SEND A/B、RETURN A/B 硬體接法改為一組 SEND 經 SEND FX 回到 RETURN；加 PER OUTPUT、GROUP、SAVE / SAVE AS / LOAD / RESET ALL、LIMITER、SOFT CLIP、背景發聲、iPhone 三頁；iPhone / iPad 的聲道改為可在設定選擇
  - captions：新增 iphoneTrack / iphoneMixer / iphoneOutputs / iphoneEditor / iphoneSettings
  - support：由 9 題改為 15 題，q8 以後重新編號。新增 GROUP（q8）、SEND 效果（q9）、每個輸出各自的殘響（q10）、存檔與歸零（q11）、LIMITER 與 SOFT CLIP（q12）、背景發聲（q13）；介面顏色改 q14、系統需求改 q15；其餘除 q2 外答案改寫
  - privacy：s3Body 加 SEND FX 載入其他開發者效果的說明，s4Body 加 iPhone 與 LOAD 清單，日期改 2026-12-25
- `decapyramid.html`：加 5 張 iPhone 直式截圖；直式圖當主圖時加 `is-portrait`，高度上限 80vh、不裁切；技術資訊加 SEND FX 一列；intro 中文備用文字補全文
- `decapyramid-support.html`、`decapyramid-privacy.html`：中文備用文字與 i18n 一致（s2Body、s4Body 補全文）
- `software.html`：該列平台改 `ios ipados macos`，標籤 iOS, iPadOS, macOS
- 引用 `js/i18n.js` 的 45 個 HTML 的 `?v=` 改為 `20261225a`（modules.html 未引用，沒有改動）
- 驗證：`node --check js/i18n.js` 通過；三語鍵一致、中文備用文字與 i18n 一致、圖片存在，以腳本檢查。未在瀏覽器開頁

## 2026-12-23

### HONKI Experiment 頁與說明書換成 3.2

- 來源：`Commercial/HONKIExperiment` 的 `docs/manual_3.2/`、`appstore/3.2/metadata.json`、`appstore/3.2/screenshots/`
- 說明書：三語 `assets/manuals/honkiexperiment/HONKIExperiment_Manual_{en,ja,zh-Hant}.html` 換成 3.2 版（13 章），檔名不變（Mac 版 Help 選單連英文版）。`img/` 舊圖刪除，換成 3.2 的圖（寬超過 1600 縮到 1600、256 色 PNG）。由該專案 `tools/manual/build_manual_3_2.py --web` 組裝與複製
- 產品頁：舊 10 張 JPEG 刪除，換成 11 張（iPad 8 張、Mac 3 張，寬 2000、q84），`HONKIExperiment_01_main.jpg`…`_11_mac_channel.jpg`；hero 背景與 software.html 預覽圖用 `_01_main`
- `js/i18n.js` 三語 `apps.honkiexperiment` 的 desc / subtitle / intro / captions 改寫，內容取自 metadata.json 的 iOS 與 Mac 描述；captions 鍵為 main / sampler / channel / masterfx / midilearn / setaudio / setmixer / visual / mac / macSampler / macChannel。honkiexperiment.html 中文備用文字、meta description、software.html 中文備用描述同步；技術資訊 Audio 改為 Audio Unit host (effect / music effect)
- 全站 HTML 的 `js/i18n.js?v=` 改為 `20261223a`
- 隱私權頁（另一個 repo mmmmmmmadman/honkiexperiment-privacy）：生效日 12/23；麥克風用途拿掉追蹤速度與節奏，改為把輸入送進 MIXER 軌；相機段補「開啟錄影時會成為影片檔的一部分」
- 3.2 當日為 App Store 審核中（iOS、macOS 皆 WAITING_FOR_REVIEW），全區暫停販售
- 驗證：`node --check js/i18n.js` 通過；圖片、連結、錨點以腳本檢查。未在瀏覽器開頁

## 2026-12-20

### WatchNext 頁、支援頁、隱私權頁改為 1.5.5 內容

- 依據：OpenSource/WatchNext docs/CHANGES_1.5.5.md 與 1.5.5 原始碼 DetailViews.swift（PrimaryWatchLabel、ExternalLinkButtons）
- `js/i18n.js` 三語 `apps.watchnext`：
  - intro：「Watch on」改為詳細頁三顆按鈕：Search on（平台名稱）＝ Google 限定平台網域搜尋；IMDb ＝ 開 IMDb 作品頁，查不到 IMDb 編號時不顯示；Search Rotten Tomatoes ＝ Google 搜尋原文片名＋年份＋rotten tomatoes。加「App 本身不顯示任何評分」
  - support q5 / a5：改為三顆按鈕各自開啟什麼（a5 改條列）
  - privacy s3Body：TMDB 送出資料加「開啟詳細頁時送出 TMDB 編號取得 IMDb 編號」；Google 段按鈕名改 Search on，新增 Search Rotten Tomatoes 一條；新增 IMDb 段（瀏覽器開 imdb.com 作品頁、App 不向 IMDb 送請求）。IMDb 隱私權政策網址未查證，未放連結
  - privacy updated 改 2026-12-20
- `watchnext.html` 中文備用 intro 同步、版本 v1.5.5；支援頁與隱私權頁中文備用文字同步
- 全站 HTML 的 `js/i18n.js?v=` 改為 `20261220a`
- 1.5.5 當日為 App Store 審核中（WAITING_FOR_REVIEW），上架版本為 1.5.4；頁面已先寫 1.5.5
- 驗證：`node --check js/i18n.js` 通過；四個檔案除 YouTube 字串外無「Watch on」殘留。未在瀏覽器開頁

## 2026-12-19

### EZ Tuber 介紹文字改為 Mac 與 Windows 兩版

- 使用者確認：介紹改寫為 Mac 與 Windows 兩版，三語與 HTML 中文備用文字同步
- 來源：EZTuber repo `claude/windows-port` 分支 `fc123fe` 的 windows/README.md，並對照 windows/EZTuber 原始碼：
  - 快捷鍵 Ctrl+Shift+R：MainWindow.xaml.cs 的視窗 KeyBinding（不是全域熱鍵），所以寫「EZ Tuber 視窗位於最前面時有效」
  - 語音模型 574 MB：WhisperModelStore.cs 預設 ggml-large-v3-turbo-q5_0（574,041,195 bytes），第一次按開始錄影時下載
  - 狀態列「準備中 NN%」：AppModel.cs Phase.Preparing；英文介面為「Starting」，日文「準備中」
  - 說話語言預設 zh-TW（TranscriptSegment.cs DefaultId）；介面 EN / JP / TW（MRText.cs）
  - 沒選麥克風不產生 mic.wav（RecordingEngine.cs MicrophoneId 為 null 時不建檔）
  - 系統聲音為預設輸出裝置 loopback（WasapiSource.cs），沒有排除自身聲音，因此「電腦聲音不包含 EZ Tuber 自己的聲音」改標為 Mac 版
  - 麥克風／相機權限訊息：CaptureError.cs、CameraSource.cs 指向 Windows 設定 > 隱私權與安全性
  - .mp4、H.264、超過 4096×2304 用 HEVC、攝影機檔 .mp4、黃框、SmartScreen、逐字稿無法使用時照常錄影不產生字幕：README「每次錄影的輸出」「已知差異」「需求」
- Mac 版攝影機（最多 3 台、各存 .mov、同起點、左右／上下翻轉）：GitHub master 仍是 0.1.2（`344c0aa`），沒有攝影機程式；0.2.2 commit `4ec935c` 未 push，本機也找不到 EZTuber 專案資料夾。依 2026-12-18「EZ Tuber 0.2.2：DMG 換新」紀錄撰寫
- `js/i18n.js` 三語 `apps.eztuber`：desc、subtitle 改 Mac 與 Windows；intro 改九段（共通功能、攝影機、操作與輸出、逐字稿共通、翻譯、介面語言、Mac 版、Windows 版）；requirementsValue Windows 行補「顯示卡需支援硬體影片編碼」
- `eztuber.html`：meta description、hero 平台標籤 macOS → macOS, Windows、subtitle / intro / 系統需求中文備用文字同步；`software.html` 該列中文備用描述同步
- 全站 HTML 的 `js/i18n.js?v=` 改為 `20261219b`
- 驗證：`node --check js/i18n.js` 通過；腳本確認三語 `apps.eztuber` 鍵相同、intro 九段、eztuber.html 備用 intro 與 zh-TW 一致。未在瀏覽器開頁
- 未寫入：README 待辦中的辨識標點與同音字問題、無 Vulkan 改用 CPU 未驗證

### WatchNext 頁、隱私權頁、支援頁改為 1.5.3 內容

- 依據：OpenSource/WatchNext docs/CHANGES_1.5.3.md，並對照 1.5.3 原始碼（SettingsView、SearchViewModel、TMDBService、Constants、APIConfig、DetailViews）
- `js/i18n.js` 三語 `apps.watchnext`：
  - intro：刪評分、OMDb、申請 key 段落；排序改為片名或上映日期、預設最新上映優先（SortOption.releaseDateDesc）；加「不需要申請或輸入任何金鑰」、「資料來自 TMDB」；保留 120 地區、預設台灣、收藏只存本機、SwiftData
  - features：刪 `rating`；`genre` 改排序說明；`multilang` 改為「程式畫面為英文」（申請說明已從 App 刪除，App 已無三語內容）；`apikey` 改名 `setup`（打開即可使用）
  - support：a1 改為不需金鑰；q2/a2 改為「設定裡有什麼」（iCloud Sync 顯示 Not available、TMDB 資料來源聲明、About 的版本號與 Support / Privacy 連結、Done）；q3/a3（OMDb）刪除；a4 排序列出 Title (A-Z) / Title (Z-A) / Oldest First / Newest First，重設回 All Genres + Newest First，詳細頁只寫劇情簡介；a7 刪「需要自己的 TMDB API key」
  - privacy：s2 刪 API key 項（UserDefaults 只剩 SELECTED_REGION / SELECTED_PLATFORM / RECENT_REGIONS）；s3 TMDB 段改為 App 使用開發者提供、內建的 TMDB API key 送出請求，刪 IMDb 編號查詢，OMDb 整段刪除；s4 刪 API key 項；updated 改 2026-12-19
- `watchnext.html`：中文備用文字同步；features 刪評分一條；版本 v1.5.3；Frameworks 刪 OMDb API
- `watchnext-privacy.html`、`watchnext-support.html`：中文備用文字同步；支援頁 q3 的 h3 與 p 移除
- `software.html` WatchNext 列描述與平台無不符，未改
- 全站 45 個 HTML 的 `js/i18n.js?v=` 改為 `20261219a`
- 驗證：`node --check js/i18n.js` 通過；腳本確認三頁、i18n 三個 watchnext 區塊、software.html 該列無 OMDb / IMDb / Rotten / 評分 / rating / 評価 / GitHub / 開源 / open source / MIT（唯一命中為英文 limited 字中的 mit）；三頁 44 個 data-i18n 鍵三語皆有。未在瀏覽器開頁
- 未改（App 端）：fastlane metadata 與 App Store 文案仍有評分、GitHub、開源字樣（見 CHANGES_1.5.3.md 第 4 節）

## 2026-12-18

### 新增 WatchNext 隱私權頁與支援頁

- 新增 `watchnext-privacy.html`、`watchnext-support.html`：head、行內 CSS、頁首導覽與語言切換、頁尾、`js/i18n.js?v=20261218d` 整頁照 decapyramid-privacy / decapyramid-support 複製（decapyramid 兩頁未改）；返回與底部連結指 watchnext.html；未加入 software.html 與導覽
- `js/i18n.js` 三語 `apps.watchnext` 新增 subtitle / supportLink / privacyLink / support（聯絡＋FAQ 7 題）/ privacy（s1–s7＋updated）。聯絡 mmmmmmmadman@yahoo.com.tw
- 隱私權內容來源 OpenSource/WatchNext/docs/privacy-policy.md，依 docs/LEGAL_TRADEMARK_LICENSE.md 第 0、4 節改法修正，逐句對照 WatchNext 1.5.2 原始碼：
  - 本機資料：API key、平台、地區、最近用過的地區（UserDefaults）；收藏（SwiftData，cloudKitDatabase .none，同步程式未被呼叫，設定頁 iCloud 顯示 Not available）。頁面不寫框架名
  - 不寫快取：CacheService 有建立但快取方法從未被呼叫
  - TMDB 收到：API key、地區、平台、電影／影集、類型、排序；選 Favorites 時送收藏的 TMDB 編號取推薦；有 OMDb key 時送 TMDB 編號查 IMDb 編號；海報從 image.tmdb.org 載入
  - OMDb：只在有 key 時，送 key 與 IMDb 編號；詳細頁顯示 IMDb 與 RT 評分
  - Google：「Watch on」以瀏覽器開 google.com/search?q=片名+site:平台網域
  - 刪除：iPhone / iPad 刪 App；Mac 刪 ~/Library/Containers/com.madzine.WatchNext；TMDB key 只能更換不能清空（欄位空時 Save 停用），OMDb key 可清空
- 法務文件改法中的「你輸入的搜尋字詞」未寫入：App 沒有文字搜尋欄（TMDBService 的 search 函式沒有任何呼叫處）
- 原 privacy-policy.md 的 GitHub issue 聯絡方式、開源與 MIT 字樣全部未帶入
- 支援頁申請步驟取自 App 內 TMDB / OMDb 申請說明，刪去其中的 GitHub 網址與 open-source 範本文字
- 驗證：`node --check js/i18n.js` 通過；腳本確認兩頁 52 個 data-i18n 鍵三語皆有字串、標籤開關數一致、無 GitHub / 開源字樣。未在瀏覽器開頁
- 待處理（App 端，需新版本）：App 內申請說明仍含 GitHub 網址與 open-source 範本文字；App 內 GitHub 與 Privacy 連結目前 404
- 待處理（App Store Connect）：隱私權網址改 https://madzine.work/watchnext-privacy.html，支援網址改 https://madzine.work/watchnext-support.html

### EZ Tuber 0.2.2：DMG 換新

- 程式 0.2.2（build 6）：新增最多三台攝影機錄影（每台獨立 .mov、與畫面同起點）、攝影機左右／上下反向；移除混音推桿與靜音，只留電平表，兩個 WAV 為原始音量。EZTuber repo commit `4ec935c`（未 push）
- `assets/downloads/EZ_Tuber_0.1.2.dmg` 刪除，換成 `EZ_Tuber_0.2.2.dmg`（1,334,714 bytes，Developer ID 簽署並通過 Apple 公證）；`eztuber.html` 下載連結與技術資訊表版本改 0.2.2
- `js/i18n.js` 三語 intro 刪除已不存在的推桿與靜音敘述（改為各有一個音量表）
- 未改：介紹文字未加攝影機功能

### EZ Tuber 截圖換新版

- `assets/images/software/EZTuber_1.png` 換成 0.2.2 視窗截圖（943×752，只截程式視窗、不含陰影；英文介面、攝影機 1 勾選並開左右反向、逐字稿為空）。hero 背景、主圖、software.html 預覽共用同一檔
- 三語 caption 由「錄影設定、混音推桿與逐字稿」改為「錄影設定、攝影機、音量表與逐字稿」
- Windows 版安裝檔（EZTuber-v0.1.0-Windows-Setup.exe）使用者說仍在修正，暫不上官網

### EZ Tuber Windows 版下載

- 使用者指示上傳 PC 版：`assets/downloads/EZTuber-v0.1.0-Windows-Setup.exe`（73,761,766 bytes，Inno Setup 安裝程式，來源 Dropbox MADZINE_APPs，2026-12-18 17:46）
- `eztuber.html` 第二顆 `.launch-btn`（三語 `apps.eztuber.downloadWin`）；技術資訊表平台 macOS, Windows、開發語言 Swift, C#、版本分列 macOS 0.2.2 / Windows 0.1.0；系統需求改 `data-i18n-html`，加 Windows 10（2004）以上 64 位元（取自 EZTuber repo `claude/windows-port` 分支 windows/README.md）
- 三語 `apps.eztuber.platform` 改 macOS, Windows；`software.html` 該列 data-platform="macos windows"、平台文字 macOS, Windows；data-lang 維持 swift
- HTML fallback 內文與 caption 同步 i18n（推桿敘述、caption）
- 未改：desc、subtitle、intro 仍只寫 Mac 版（Windows 版功能是否含逐字稿與翻譯未確認；分支 README 寫第二階段未完成）

## 2026-12-17

### HONKI Experiment 頁與說明書換成 2.1

- 來源：`Commercial/HONKIExperiment` 的 `docs/manual_2.1/`、`appstore/2.1/metadata.json`、`appstore/2.1/screenshots/`
- 說明書：三語 `assets/manuals/honkiexperiment/HONKIExperiment_Manual_{en,ja,zh-Hant}.html` 換成 2.1 版，圖片路徑 `manual_img/` 改 `img/`；`img/` 舊 15 張刪除，換成 2.1 的 15 張（寬超過 1600 縮到 1600、256 色 PNG，3.2 MB → 1.5 MB）。Mac 版 Help 選單開的英文說明書網址不變，檔案存在
- 產品頁：舊 5 張 PNG 刪除，換成 10 張 JPEG（App Store iPad 9 張＋Mac 主畫面 1 張，寬 2000、q84，各 185–442 KB），命名 `HONKIExperiment_01_main.jpg`…`_10_mac_main.jpg`；hero 背景與 software.html 預覽圖用 `_01_main`
- `js/i18n.js` 三語 `apps.honkiexperiment` 的 desc / subtitle / intro / captions 改寫，內容取自 metadata.json 的 iOS 與 Mac 描述（不另加說法）；captions 鍵改為 main / voiceLead / voiceGroove / channel / masterfx / midilearn / cvout / setmixer / visual / mac。honkiexperiment.html 中文備用文字、meta description、software.html 中文備用描述同步；技術資訊 Control 拿掉 MIDI output（2.1 不送 MIDI）
- 隱私權頁在另一個 repo（mmmmmmmadman/honkiexperiment-privacy，App Store 隱私權網址），本站沒有 HE 隱私或支援頁；支援網址就是 honkiexperiment.html。隱私權頁改：生效日 12/17；麥克風改為用來聽輸入追蹤速度與節奏、並送進 MIXER 軌（原寫「第一次開 MIXER 頁時詢問」不成立）；本機檔案補 iPad 與 Mac、影片錄製；新增 iPad 畫面錄製一段
- 查到不一致（未改）：2.1 說明書「Setup > Permissions」寫麥克風只在 SETTING > MIXER 按 ALLOW INPUT 時才詢問、啟動時不問；程式 AppModel.startAudio 啟動時就呼叫 mixer.onRequestInput（註解寫「SB 的速度分析一定要輸入 → 啟動即詢問」）。隱私權頁只寫用途、不寫詢問時機
- 驗證：腳本逐一檢查五個頁面的 href / src / data-full 對應檔案存在、錨點存在、全站無舊圖檔名與 `manual_img/` 殘留、10 個圖說鍵三語都有；`node --check js/i18n.js` 通過。未在瀏覽器開頁

## 2026-12-15

### 各程式介紹頁長文三語查核與改寫

- 8 個 agent 平行對照原始碼查核 intro / features / guide / 技術資訊表，改為白話短句、三語各自重寫。agent 不直接改 i18n.js，交出 old/new JSON（共 252 筆），由主流程檢查無重疊後一次套用，`node --check` 通過；各介紹頁 HTML 由 agent 直接改中文備用文字與技術表
- 主要改正：AU Bundle 六外掛；Edgy 用 Apple Vision、Grid 最多 10×10、刪 iCloud、版本 1.3.0；Vision MOD 0.9.7、LFO 4 個；VAV 刪 Glitch；AnyAni 只有 Apple Silicon、3.2.2、補 FEEDBACK；DECA PYRAMID 改為依距離分配（非 VBAP 三角定位，支援頁 FAQ 2 同步）；Modular Fighters 補隨機對戰與排行榜；WatchNext 收藏只存本機、1.5.2、介面英文；Session Guide 改為四格組句；OSC Bounce SLIP 是 BALL 面板推桿；HONKI 6–8 軌是鼓合成器、MOD 鈕操作；HONKI Experiment MASTER FX、SAMPLER、LOOPER、PHRASE；VCV 40 個模組、UR 9 種風格、Portal 補三語；ComplexRhythmer / JazzArchitect 刪 AU 發聲與和聲分析等不存在功能；ATT 改正 Key 會經 MADZINE Worker、刪 WER 與費用數字；Trans3 匯率取得規則；VFM 混沌量預設 0
- software.html：Edgy、WatchNext 平台補 iPadOS
- artist-talk-translator / visual-feedback-machine / decapyramid-support 三頁中文備用文字以腳本同步為 i18n zh-TW
- 驗證：無頭 Chromium 22 頁 × 1280/390 × 三語，無缺 key、無橫向溢出、零 JS 錯誤；modules.html 自有翻譯系統另測，39 張模組說明全開無錯（`common.back` 缺 key 為既有狀況）
- 待使用者決定：MADO 是否有 Windows 版；Vision MOD 平台標 Windows 但未上架、說明書連結仍指 0.9.6；Session Guide 授權標示

### 程式列表三語短介紹校正與改寫（338ff49）

- 18 個 `desc` 三語對照各程式原始碼查核（四個 agent 平行查，Vision MOD 另自行複核 App Store 文案）
- 改正：Vision MOD 原寫「用影像調變聲音」，實為即時影像合成器；AU Bundle 四個外掛改六個（加 theKICK、weiii Documenta Instrument）；Edgy 補主要用法（拍器材照片放控制元件、送 MIDI/OSC）；MADO 中文「影像」改相機畫面（無載入圖片功能）；software.html VFM 中文備用文字補動作偵測
- 其餘改寫為白話、去掉空泛形容；句中不寫平台（列尾已有平台欄）；`section.software.desc` 中文備用文字改與 i18n 一致
- 未改、查到過時：AU Bundle 頁 intro / features 仍是四外掛；Edgy intro 寫 MediaPipe（程式用 Apple Vision）；WatchNext intro 寫 iCloud 同步（專案記載 v1.5.1 起停用）；Artist Talk Translator intro 寫限用 Chrome；HONKI Experiment intro 未含 SAMPLER、MASTER FX、LOOPER；Modular Fighters intro 未提隨機配對與排行榜；VCV 頁寫 39 個模組，plugin.json 為 40。MADO 原始碼本機找不到，依已安裝 0.2.1 版查核

### Trans3 頁換成三張截圖（80eece4）

- 使用者桌面三張截圖（翻譯視窗 388×305、選單 182×171、匯率換算 387×322）存為 `Trans3_1..3.png`，覆蓋原本的圖示圖；hero 背景與 software.html 預覽圖跟著變成翻譯視窗截圖
- 照 honkiexperiment.html 加 thumb-strip、`switchImage`、`shot-caption`；三語 `apps.trans3.captions`（translate / menu / currency）
- 驗證：無頭 Chromium 1280 與 390 寬 × 三語，縮圖切換圖說正確、無橫向溢出、零錯誤。原圖解析度低，主圖顯示時被放大
- 翻譯視窗與匯率換算兩張改為離屏渲染三倍解析度（1161 寬）：真實 TranslatorView＋真實 Claude 翻譯與匯率快取，視窗子類別覆寫 backingScaleFactor=3 後 cacheDisplay，再加 18pt 圓角透明。選單那張是系統選單無法離屏渲染，保留原截圖（使用者螢幕為 1080p 1x）

## 2026-12-13

### Trans3 0.1.5：DMG 換新

- DMG 換成 `assets/downloads/Trans3_0.1.5.dmg`（3,733,638 bytes，Developer ID 簽署並通過 Apple 公證），刪除 `Trans3_0.1.4.dmg`；Trans3 repo commit `9c307c0`（已推 GitHub）
- 程式變更：介面顏色改為只用黑與淺灰，不再用珊瑚粉；版面不變
- `trans3.html` 下載連結與版本改 0.1.5；介紹文字未提顏色，`js/i18n.js` 未改

## 2026-12-12

### Trans3 0.1.4：DMG 換新

- DMG 換成 `assets/downloads/Trans3_0.1.4.dmg`（3,733,703 bytes，Developer ID 簽署並通過 Apple 公證），刪除 `Trans3_0.1.1.dmg`；Trans3 repo commit `4e23eb3`（開源時改寫歷史前為 d9a4166）
- 程式變更（0.1.2–0.1.4）：日文譯文加平假名讀音、各語言 More 鍵、翻譯失敗自動重試、錯誤只顯示短句
- `trans3.html` 下載連結與版本改 0.1.4；介紹文字未提讀音與 More，`js/i18n.js` 未改
- 介紹文字更新到 0.1.4（另一次 commit）：`js/i18n.js` 三語 `apps.trans3.intro` 加 More 鍵（每次最多再取三種不重複譯法、沒有時顯示 No more）、日文譯文漢字後全形括號附平假名讀音（Copy 複製不帶讀音、原文是日文時不加）、原始碼在 GitHub mmmmmmmadman/Trans3（MIT 授權）；`desc` / `subtitle` 加開源；`trans3.html` 中文備用 intro、subtitle、meta description 同步，技術資訊表新增「原始碼」列（照 artist-talk-translator.html 寫法，`common.sourceCode` 三語標籤）；`software.html` 中文備用描述同步。GitHub 公開倉庫同日建立（MIT），master `75d211b`

### Trans3 0.1.1：可自選語言與幣別、介面英文

- DMG 換成 `assets/downloads/Trans3_0.1.1.dmg`（3,686,104 bytes，Developer ID 簽署並通過 Apple 公證），刪除 `Trans3_0.1.0.dmg`；Trans3 repo commit `992c853`
- `trans3.html`：下載連結、版本 0.1.1、meta description、中文備用 intro 更新
- `js/i18n.js` 三語 `apps.trans3.desc` 與 `intro` 改寫：三種翻譯語言在選單列「Language 1/2/3」子選單自選（13 種）、換算幣別在「Currencies」子選單複選（13 種、至少 2 種、預設 JPY / TWD / USD / EUR）、介面為英文、選單項目「Open Translator」；`software.html` 中文備用描述同步
- 未在瀏覽器實際開頁驗證版面

### 新增 Trans3 介紹頁與 DMG 下載

- 新增 `trans3.html`：整頁複製 eztuber.html（行內 CSS、hero、two-col、lightbox、`.launch-btn`、技術資訊表、頁首導覽與語言切換、頁尾）；無截圖，主圖與 hero 背景用程式圖示 `assets/images/software/Trans3_1.png`（由 Tools/MADTranslate/design/icon/icon_1024.png 縮成 512×512 PNG），無圖說
- DMG 放 `assets/downloads/Trans3_0.1.0.dmg`（3,647,669 bytes，Developer ID 簽署並通過 Apple 公證）；Trans3 repo commit `f51b24e`
- `software.html` 在 EZ Tuber 之後新增一列（`data-preview="trans3"`、`data-cat="tool"`、`data-platform="macos"`、`data-lang="swift"`）與預覽圖
- `js/i18n.js` 三語新增 `apps.trans3`（name / desc / subtitle / platform / download / requirements / requirementsValue / intro 四段）。內容取自程式原始碼：選單列執行、Command+Option 連按兩次、選單列圖示、繁中英日三語各最多三種譯法與短說明、需 Claude Code 與自己的帳號額度、JPY / TWD / USD / EUR 匯率每日更新需網路、輔助使用權限、登入自動啟動、macOS 26 以上、Apple 公證。語言與幣別寫「目前版本／目前為」，之後改為可選時要同步改 intro 與 desc
- 未在瀏覽器實際開頁驗證版面

### EZ Tuber 0.1.2：DMG 換新

- 程式 0.1.2（build 3）翻譯改用 Claude Opus（原 haiku）；EZTuber repo commit `344c0aa`
- `assets/downloads/EZ_Tuber_0.1.1.dmg` 刪除，換成 `EZ_Tuber_0.1.2.dmg`（1,244,404 bytes，Developer ID 簽署並通過 Apple 公證）；`eztuber.html` 下載連結與技術資訊表版本改 0.1.2
- 頁面無更新紀錄區塊，介紹文字未提模型，`js/i18n.js` 未改

### Open Call 活動名稱年份 2026 → 2027

- 使用者指出副標「2026 Taiwan Tour」錯誤，巡演在 2027 年 2 月；海報 poster_1 手寫亦為 2027
- `2026 Taiwan Tour` 全部改 `2027 Taiwan Tour`：open-call.html（meta、副標 fallback、影片 aria-label、img alt）、index.html 首頁第四欄 fallback、`js/i18n.js` 三語 `section.opencall.desc` 與 `opencall.desc`
- 內文複查：巡演日期與星期（2027/2/20 六、2/24 三、2/26 五）、報名期間、結果公布 2026/12/15（二）皆正確，未改
- 未改、待使用者裁示：「一、活動簡介」寫「TFoM 主辦人 HATAKEN、SAKAGUCHI」，同頁藝術家介紹寫 TFoM 已於 2024 整併為 Festival of Modular、HATAKEN 為共同創辦人

## 2026-12-10

### Open Call 頁放回，最上方加截止公告

- 使用者指示：把 Open Call 頁拿回來，最上面放「已截止報名、結果在 12/15 發表」
- 以 git revert 取回 d41e736 刪掉的 `open-call.html`、首頁第四欄、全站導覽連結（DEVLOG 不還原）；之後新增的 honkiexperiment、eztuber、decapyramid-support、decapyramid-privacy 四頁導覽也補上 Open Call
- 頁面標題上方新增 `.oc-closed` 公告框（primary 色邊框與字），三語 `opencall.closed`
- 重點五格下方「前往報名表單」大按鈕移除（已截止）；「三、報名方式」內文的表單連結保留未動
- 驗證：i18n.js 語法檢查；無頭 Chrome 截圖確認公告在標題上方

## 2026-12-09

### 介紹頁截圖 lightbox：點圖切換原尺寸、可平移

- 症狀（量測）：各介紹頁 lightbox 圖片是行內 CSS `.lightbox img { max-width: 90vw; max-height: 90vh; object-fit: contain }`，只能整張塞進畫面。手機 390×844 時 24 頁頁面主圖寬 358px、lightbox 351px，等於沒放大；桌機 1440×900 時 decapyramid 原圖 2880×1800 只顯示 1296 寬（45%），honkiexperiment（2400）、visionmod、edgy、vav 同類，介面字仍看不清
- 根因：lightbox 只有「塞進畫面」一種顯示，沒有原尺寸模式；且 overlay 的 `onclick="closeLightbox()"` 會收到圖片點擊冒泡，點圖就關
- 修法：只改 `js/main.js`，新增 `LightboxZoom`（獨立於 `Lightbox`，不受「縮圖少於 2 張就 return」影響，eztuber 單張圖也有效），25 頁 HTML 與行內 CSS 未改
  - 啟動時把 `#lightbox-img` 包進 `.lightbox__scroller`（absolute inset 0 的捲動容器）；導覽鈕仍掛在 overlay 上，放大捲動時位置固定
  - 開啟時維持整張塞進畫面。原圖比顯示大時游標 zoom-in，點圖 → 圖片寬高設為 naturalWidth / naturalHeight（CSS px，不用 CSS `zoom`），容器改 overflow auto，捲到讓點擊處留在手指／游標下；再點 → 回整張。原圖不比顯示大時點圖不做事
  - 圖片置中用 flex 容器 + 圖片 `margin: auto`（超出時自動貼齊起點，不會被 flex 置中裁掉上緣）
  - 點擊在 capture 階段攔截：點圖片 stopPropagation，不再觸發各頁 closeLightbox；按下到放開移動超過 8px 視為拖曳，吞掉該次 click，拖曳平移不會誤關或誤切換。觸控拖曳走原生捲動（pointercancel 時不產生點擊）；滑鼠拖曳由 pointer 事件改 scrollLeft / scrollTop
  - 回整張的時機：lightbox 開關（MutationObserver 只看 is-open 的轉變，自己加的 is-zoomed 不算）、圖片 src 改變（上一張／下一張鈕、方向鍵、各頁 switchImage）
  - 樣式由 JS 注入 `<style id="lightbox-zoom-styles">`，比照 `lightbox-nav-styles`；無新增顏色或間距數值。本站無 `?v=` 慣例（2026-11-29 使用者決定不加），未加
- 驗證：無頭 Chromium，scratchpad `verify_zoom.mjs`，1440×900（滑鼠）與 390×844（iPhone 觸控模擬，isMobile、hasTouch、DPR 3）× 25 頁 = 50 組全部通過：開啟為整張；點圖後顯示寬 = 原圖寬、原圖大於視窗時可捲動；游標 zoom-in / zoom-out；放大時導覽鈕位置不變；觸控（CDP touch）與滑鼠拖曳會平移且不關閉、不退出放大；再點回整張；點背景關閉；Esc 關閉並回整張；下一張鈕與方向鍵切換後為整張；零 console error；docElement 無橫向溢出。桌機 artist-talk-translator（752×769）與 eztuber（920×576）原圖比顯示小，點圖不放大（正確）；complexrhythmer、sessionguide 桌機原圖小於視窗，放大後為原尺寸不需捲動
- 附帶發現（未修，非本次造成）：artist-talk-translator.html 手機 390 寬時 `.col-text` 等內文寬 400px，頁面被撐到 400（以 HEAD 版 main.js 對照相同）
- 未在實機 iPhone Safari 驗證

### 新增 EZ Tuber 介紹頁與 DMG 下載

- 新增 `eztuber.html`：整頁複製 honkiexperiment.html（行內 CSS、hero、two-col、lightbox、`.launch-btn`、技術資訊表、頁首導覽與語言切換、頁尾）。無影片、無使用手冊；截圖只有一張，thumb-strip 的 HTML 與 `switchImage` 拿掉，lightbox 保留（行內 CSS 原樣未刪）
- 截圖 `assets/images/software/EZTuber_1.png`（920×576，使用者指定桌面 2026-12-09 10.24.26 截圖），hero 背景與 software.html 預覽圖共用
- DMG 放 `assets/downloads/EZ_Tuber_0.1.1.dmg`（新資料夾，1,244,422 bytes）；下載鈕為 `.launch-btn` 加 `download` 屬性，三語 下載 macOS 版（DMG）/ Download for macOS (DMG) / macOS 版をダウンロード（DMG）
- `software.html` 在 WatchNext 之後（Tool 類 macOS 程式後）新增一列：`data-cat="tool"`、`data-platform="macos"`、`data-lang="swift"`，平台文字 macOS
- `js/i18n.js` 三語新增 `apps.eztuber`（name / desc / subtitle / platform / download / requirements / requirementsValue / caption / intro 五段）。內容只取使用者提供的事實：自用螢幕錄影、免費、錄螢幕或單一視窗、麥克風與電腦聲音推桿／靜音／音量表、日期時間資料夾內四類檔案與三檔同起點、macOS 內建語音辨識逐字稿、逐字稿可改並自動更新檔案、英日翻譯需 Claude Code 與自己的帳號額度、介面 EN / JP / TW、macOS 26 以上、權限與重開程式、Apple 公證。不寫價格。日文權限名稱以敘述方式寫，未引用 macOS 日文介面原字
- 技術資訊表：平台 macOS、開發語言 Swift、版本 0.1.1、系統需求 macOS 26 以上
- 驗證：本機 http 伺服器 + 無頭 Chromium（外部網路以空回應替代）eztuber.html 與 software.html × 390×844 / 1280×800 × 中 / EN / JP 共 12 組：無橫向溢出、i18n key 全部解析、圖片載入、DMG 連結回 200 且大小與原檔相同、lightbox 開關（含 Esc）正常、零 console error；software.html 新列位於 WatchNext 與 Visual Feedback Machine 之間
- 模組頁未提交修改不在本次範圍，未一起推

### DECA PYRAMID App Store 連結、放回程式列表

- 公開 App Store 查詢（itunes lookup）確認 DECA PYRAMID id 6844573479、HONKI Experiment id 6844572095 皆已上架（2026-12-08）
- `decapyramid.html` 不可點的「App Store 連結待補」換成 `.launch-btn` 連結（同 honkiexperiment.html 寫法）；三語 `apps.decapyramid.appstore` 改為 前往 App Store / View on the App Store / App Store で見る
- `software.html` DECA PYRAMID 列移出 HIDDEN 註解（JazzArchitect 等其餘列仍隱藏），預覽圖由舊 `deca_full.png` 改 `DECAPyramid_mac_01_main.png`
- HONKI Experiment 頁原本已連正確網址，未改
- 模組頁 Universal Rhythm 說明的未提交修改不在本次範圍，未一起推

## 2026-12-08

### HONKI Experiment 介紹頁與說明書對照程式碼校正

- `js/i18n.js` 三語 `apps.honkiexperiment.intro` 與 `honkiexperiment.html` 中文 fallback：ATTACK 範圍 0.5–20 ms 改 0.5–100 ms（程式範圍）；「所有推桿與按鈕支援 MIDI Learn」改「幾乎所有」（MIDI、HUE、SETTING、SAVE/LOAD、軌號鈕、VISUAL RANGE 不可對應）；MIXER 來源「Audio Unit 樂器」改「Audio Unit（樂器或 MIDI 效果器）」（宿主載入 aumu 與 aumf）；VISUAL 句補 Mac 獨立輸出視窗
- 三語說明書 `assets/manuals/honkiexperiment/`：版本 v0.1 改 v1.0.0；AU 來源補 MIDI 效果器；相機為預設來源、第一次顯示 VISUAL 頁時詢問（Mac 開輸出視窗時亦會）、相機畫面不儲存；麥克風改為第一次開 MIXER 頁詢問（兩平台）；MIDI Learn 清單補 OUTPUT WINDOW（Mac）；錄音自動停止條件補齊（磁碟滿、4 GB 上限、磁碟太慢掉音訊、iPad 音訊中斷），已錄部分保留；Mac 段補 Window 選單 Main Window（Cmd-0）與 Help 選單開英文說明書
- 每語 15 個 img 標籤與 img/ 檔名全部對上

### DECA PYRAMID 頁改版、新增支援頁與隱私權頁

- `decapyramid.html` 整頁照 honki.html 結構重做（hero、two-col、thumb-strip 六張截圖切換、lightbox、使用手冊三語連結、技術資訊表）；無介紹影片。名稱統一 DECA PYRAMID，平台 iPad / macOS，系統需求 macOS 14 以上 / iPadOS 17 以上（只支援 iPad，不含 iPhone），保留 Collaborate with HATAKEN
- App Store 位置為不可點的 `.launch-btn--disabled`（樣式自 aubundle.html 複製），三語「App Store 連結待補」；HTML 註解寫明上架後換成 `<a>` 的做法
- 新增 `decapyramid-support.html`、`decapyramid-privacy.html`（可當 App Store 支援網址與隱私權網址），內容從 DECAPyramid 專案 docs/support.html、docs/privacy.html 搬來並改成現況（64 軌、64 輸出點、OUTPUT EDITOR、PAN RECORD、ACCENT HUE、iPad 固定聲道對應、不支援 iPhone），三語走 `data-i18n-html`
- `js/i18n.js` 三語 `apps.decapyramid` 整塊換新（57 鍵，三語齊全）；舊 `features.*` 刪除
- `software.html` 隱藏註解內的 DECA 列同步改名、平台、`data-platform="ipados macos"`；仍維持隱藏
- 截圖 `assets/images/software/DECAPyramid_{mac,ipad}_0{1_main,2_outputs,3_settings}.png` 與說明書 `assets/manuals/decapyramid/DECAPyramid_Manual_{zh-Hant,en,ja}.html` 尚未放入，放入前為無效連結；圖說依檔名撰寫，圖到位後需核對
- 驗證：無頭 Chrome 390×844 與 1280×800 × 中 / EN / JP × 三頁與 software.html：無橫向溢出、i18n key 全部解析、縮圖切換說明文字正確；console 錯誤只有尚未放入的圖檔

### 新增 HONKI Experiment 介紹頁

- 新增 `honkiexperiment.html`：整頁複製 honki.html（行內 CSS、hero、two-col、thumb-strip 截圖切換、lightbox、`.launch-btn`、使用手冊三語連結、技術資訊表、頁首導覽與語言切換、頁尾），只有 title / description meta，無 OG（同 honki.html）。無介紹影片，`.video-frame` 區塊未放
- 內容只取自 `Commercial/HONKIExperiment` 的 REQUIREMENTS / DEVLOG / HANDOFF 與程式字串。不寫價格（honki.html 未標價）
- App Store 鈕連 `https://apps.apple.com/app/id6844572095`：App 尚未上架，上架前此連結無效
- 使用手冊連 `assets/manuals/honkiexperiment/HONKIExperiment_Manual_{zh-Hant,en,ja}.html`：檔案尚未放入，放入前連結無效
- 截圖位置 `assets/images/software/HONKIExperiment_1.png` 至 `_5.png`（MAIN、EUCLID、MIXER、AU 視窗、VISUAL），hero 背景與 software.html 預覽圖用 `_1`：圖檔尚未放入
- `software.html` 在 HONKI 下方新增一列（`data-preview="honkiexperiment"`、`data-cat="audio visual"`、`data-platform="ipados macos"`、`data-lang="swift rust"`）與預覽圖
- `js/i18n.js` 三語新增 `apps.honkiexperiment`（name / desc / subtitle / platform / appstore / manual / intro / captions 五條）。用詞：旁鏈
- 驗證：無頭 Chromium（離線、外部網路截斷）390×844 與 1280×800 × 中 / EN / JP：無橫向溢出、i18n key 全部解析、縮圖切換說明文字正確、App Store 連結正確；console 錯誤只有 5 張尚未放入的截圖檔；software.html 新列在 HONKI 之後

## 2026-12-01

### Open Call 報名截止，從網站撤下

- 使用者指示：報名已截止（12/1），先從網站撤掉
- 刪除 `open-call.html`；首頁第四欄移除（flex 版面自動回到三欄等寬）；全站 36 頁頂端導覽的 Open Call 連結移除
- 保留未刪：`js/i18n.js` 的 `nav.opencall` / `section.opencall.desc` / `opencall.*` 三語文字、`assets/images/opencall/` 海報、`assets/video/opencall_poster.mp4`、`css/style.css` 相關註解。日後要公布結果或重新上架，可從 git 歷史取回 `open-call.html`
- 舊的 open-call.html 網址現在會是找不到頁面

## 2026-11-29

### 首頁副標、Software 改名 Programming、Programming 頁篩選按鈕與 tag

- 首頁副標三語統一為 `Audio. Visual. Programming`（使用者裁示；中途版本「Media Art · Interactive Audio Visual Coding」與中日對應譯文已被取代）。改 `js/i18n.js` 三語 `hero.subtitle` 與 `index.html` 的 zh fallback
- 「Software」三語改名 `Programming`：`nav.software`、`section.software.title`（三語）、全站 35 頁導覽 fallback、research-jazzarchitect 三頁寫死英文導覽、software.html `<title>`。網址維持 `software.html`（不打斷已分享連結）；`section.software.desc`（自製應用程式）與只在 index-original.html 用到的 `section.software.more` 未改
- software.html 新增一排篩選按鈕（無標題列、無「全部」）：Audio / Visual / Tool / Game ‖ macOS / Windows / Linux / iOS / iPadOS / Web ‖ Rust / Swift / C++ / JavaScript / Python。點一下開、再點關；沒開任何按鈕時顯示全部，開多顆時須全部符合（AND）；無結果時顯示三語 `section.software.filter.empty`。沿用 style.css 既有但未被使用的 `.filter` / `.filter__btn` 樣式，本頁行內縮小內距（按鈕高 23px，電腦一行、390 寬三行）
- 每列作品以 `data-cat` / `data-platform` / `data-lang` 標記；標題後的灰色小字 tag（分類 + 語言，不含平台，平台已在列尾）由 JS 依按鈕文字產生，改分類只需改 data 屬性
- 分類（使用者確認）：HONKI Audio·Visual、Vision MOD Audio·Visual、AU Bundle Audio、VCV Audio、Edgy Tool、AnyAni Visual·Tool、Session Guide Tool、WatchNext Tool、VFM Audio·Visual、Artist Talk Translator Tool、MADO Visual·Tool、OSC Bounce Audio·Game、Modular Fighters Audio·Game、Oscilloscope Audio·Visual·Tool
- 語言來源：各介紹頁技術資訊「開發語言」欄；未寫者：AU Bundle 依 MADZINEAUBundle 專案檔（Swift + C++）、VCV 模組 C++、Oscilloscope 為網頁 JavaScript；Vision MOD、MADO 另加 Python（背景 service）
- 同日追加：Programming 標籤補中日翻譯（使用者裁示）。`nav.software` 中文「程式」、日文「プログラミング」；`section.software.title` 中文「程式作品」、日文「プログラミング」；英文維持 Programming。35 頁導覽 fallback 改「程式」；research-jazzarchitect 三頁寫死英文導覽維持 Programming。使用者決定不加 `?v=` 版本號，手機可能暫時看到快取的舊 i18n.js
- 同日追加：頁尾版權年份 2025 → 2026（使用者裁示）：`js/i18n.js` 三語 `footer.copyright` 與全站 HTML fallback（`2025 MADZINE` 全部取代）
- 同日追加：版權年份改為自動顯示當年（使用者裁示，以後不用每年手改）。三語 `footer.copyright` 字串改用 `{year}` 佔位，`I18N.t()` 回傳時以 `new Date().getFullYear()` 代入；沒有 data-i18n 的寫死頁尾（research-jazzarchitect 三頁）由 `applyTranslations` 把 `.bottom-bar__copyright` 內的四位數年份換成當年。HTML fallback 仍寫 2026，JS 載入後即改寫。驗證：無頭 Chromium 以 `page.clock` 固定 2027 年，index / software 三語與 research 兩頁皆顯示 2027、實際日期顯示 2026、零錯誤
- HONKI 列平台文字由「iPad」改「iPad, macOS」（與 i18n 及介紹頁一致）
- 驗證：無頭 Chromium 390 / 1280 寬、中 / EN / JP：篩選結果與分類表一致、無結果訊息出現、tag 文字正確、無橫向溢出、零 console error

## 2026-11-28

### AU Bundle 頁：Mac 版已上架

- App Store Connect 查得 macOS 1.0 為 READY_FOR_SALE。刪除不可點的「Mac 版即將推出」鈕（三語 `apps.aubundle.mac` 一併刪除）；iOS 與 Mac 是同一筆 app 紀錄，原「前往 App Store」連結兩平台共用
- 技術資訊平台改為 iOS / iPadOS、macOS（皆已上架）／(both available)／（いずれも配信中）
- `.launch-btn--disabled` 樣式保留未刪

### 明暗切換鈕的太陽圖示改為白色

- 使用者回報太陽圖示是黃色、很醜。原因：按鈕內容是 U+2600 字元，iPhone 把它畫成黃色 emoji
- `js/main.js` 的 `DarkMode._apply` 改放內嵌 SVG（太陽、月亮各一，stroke/fill 用 currentColor），顏色跟著按鈕原本的文字色（深色模式為淺色）。依規定不再用 Unicode 符號
- 驗證：無頭 Chromium iPhone 13 模擬，深淺兩模式皆為 SVG、深色模式太陽為淺色、點擊切換正常、零錯誤。上線後使用者回覆「可以了」
- 本段取代下方「頁首」段落中「明暗鈕原有符號照舊」的描述
- commit `9940405`

### 導覽、語言切換、明暗切換從頁尾移到頁首（全站 54 頁）

- 改動：各頁 `.bottom-bar` 內的 nav、`.lang-switcher`、`#mode-toggle` 移到 `<body>` 後第一個元素 `<div class="top-bar">`（nav 改 class `top-bar__nav`，控制區改 `top-bar__controls`）；版權 `.bottom-bar__copyright` 留在頁尾。所有 id / data-i18n / data-lang / onclick 不變，main.js 與 i18n.js 未改。用 `div` 不用 `header`，因 main.js HeaderScroll 以 `querySelector('header')` 抓元素。index.html 原本無 nav，只移控制區。jazzarchitect 頁寫死英文的 nav 原樣搬移；research-* 頁語言鈕跳頁行為不變（監聽在 DOMContentLoaded 綁定，與位置無關）
- 各頁行內 `.bottom-bar__nav` / `.bottom-bar__controls` 規則移除（共用樣式改在 `css/style.css` 的 top-bar 區塊，取代 2026-10-25 頁尾區塊中相關規則）。layout-* 示意頁頂端有固定的 `.layout-tag`（40px），該系列頁 top-bar 另加 `margin-top: var(--space-10)` 避免被蓋住
- 不用 position: fixed / sticky，top-bar 留在文件流中（WebKit bug 146067、209470、235684、300523）
- 頂端距離用加法不用 max()：`padding-top: calc(var(--space-6) + var(--space-1) + env(safe-area-inset-top, 0px))`。理由：本站未設 viewport-fit=cover，env() 為 0，加法不多佔空間；日後若加 cover，沒有事實可確認 Safari 頂端保留帶是否隨 inset 下移，用加法可保證安全區之下仍有 28px，max() 在 inset ≥ 28 時會把這 28px 吃掉。左右也加上 safe-area-inset-left / right
- 觸控目標：nav 連結、語言鈕、明暗鈕高度皆 44px（`calc(var(--space-10) + var(--space-1))`），字級沿用 text-sm（≥16px）。只用 tokens.css 的 token，無 zoom，未新增符號（明暗鈕原有符號照舊）
- 手機（≤640px）nav 改 `display: contents`，連結與控制區在同一個流中折行，左對齊；避免日文 390 寬時「Open Call」單獨成一行被撐開。≤480px 左右內距縮小
- 驗證：無頭 Chromium（手機尺寸用 iPhone 13 觸控模擬）works、index、software、contact、open-call、honki、research-worldrhythm 7 頁 × 390×844 / 375×667 / 320×568 / 1280×800 × 中 / EN / JP × 亮 / 暗 共 168 組：所有頂端可點元素 top = 28.0px、最小高度 44.0px、字級 ≥16px 且單行、版權字級 ≥14px、無橫向溢出、position 非 fixed/sticky、頁尾已無控制項、點語言鈕語言切換（research 頁為跳頁）、點明暗鈕模式切換。手機 top-bar 高 129px（兩列），日文 320 寬 177px（三列，連結兩列＋控制區一列，無單字斷行）；1280 寬 81px 單列
- console：6 組出現 Chromium 的「Permissions policy violation: compute-pressure」，只在含 YouTube 內嵌的 honki / open-call 間歇出現，同頁重跑 8 次為零，判定來自 YouTube iframe、與本次改動無關；其餘零 console error
- 已知現象：桌機 nav 從頁面邊緣（24px）起排，不對齊內容容器
- 決策依據（改動前調查）：(1) 本站 2026-10-22 Modular Fighters 實機結論：iPhone Safari 螢幕最上緣約 24px 的點擊留給 Safari，按鈕需從 28px 起；(2) 上列 WebKit bug 皆為 fixed 頂部列在工具列伸縮後點擊座標錯位，iOS 26 仍有類似回報（300523）
- 未在實機 iPhone / iPad Safari 逐項量測
- commit `8ae8c68`（與下段標題折行同一筆）

### 作品列表長標題在手機上折行（治本 2026-10-25 遺留的溢出）

- 症狀：iPhone 直式時作品列表長標題超出畫面、整頁可橫向捲動。根因：各頁行內 `.works-v1__row-title { white-space: nowrap; }`，640px 以下沒有解除。修前量測 320 寬時頁面被撐到 356–522px（最長為 works-audiovisual「Motions and Pictures and Motion Pictures」），390 寬時 works / music / performance / audiovisual / dance 五頁仍溢出，日文 tutorial 也溢出
- 修法：只在 `css/style.css` 末尾追加 `/* works row title wrap (2026-11-28) */` 一段，`@media (max-width: 640px)` 內 `.works-v1__row .works-v1__row-title` 改 `white-space: normal`、`overflow-wrap: anywhere`、`min-width: 0`、`max-width: 100%`；`.works-v1__row-desc` 同加 `min-width: 0`、`overflow-wrap: anywhere`。用兩個 class 的選擇器提高權重，蓋過在 style.css 之後載入的各頁行內單 class 規則，不用 `!important`、不改任何 HTML。選 `anywhere` 而非 `break-word`：中日文與空格處照常斷行，只有單一字比整行還寬時才在字內斷；且 `anywhere` 會計入最小內容寬度，flex 子元素可確實縮
- 適用頁面（共用規則一次生效）：works、works-music、works-performance、works-audiovisual、works-interactive、works-tutorial、works-dance，以及同樣使用此列表的 software.html。桌機維持單行
- works.html 的 `.residency__venue` / `.residency__city` / `.residency__month` 量測無溢出（手機版本來就 `width: 100%` 可折行），未改
- 驗證：無頭 Chromium 8 頁 × 320×568 / 375×667 / 390×844 / 1280×800 × 中 / EN / JP 共 96 組：頁面寬度皆等於視窗寬、所有標題與長文字欄位右緣 ≤ 視窗寬、手機上長標題為兩行（例：dance 320 寬 4 筆、390 寬 3 筆）、1280 寬所有標題單行、零 console error
- 已知現象（未處理）：中日文括號內可在字間斷行，例如 320 寬「Tiger Arrives Dancing (虎來跳舞)」斷在「虎來 / 跳舞)」，屬中日文正常斷行

## 2026-11-25

### 新增 MADZINE AU Bundle 介紹頁

- 新增 `aubundle.html`：結構與 class 完整複製 visionmod.html（hero、YouTube `.video-frame`、thumb-strip 截圖切換、lightbox、`.launch-btn`、技術資訊表、手機版 `.bg-hero { height: auto; min-height: 50vh }`），樣式為本頁行內 CSS，`.launch-btn` 連同樣式一起帶入
- YouTube 影片 `9CLq_p6OgKQ`，位置同 VisionMod 頁（右欄最上方）
- 下載鈕兩顆並排（新增 `.launch-row`）：「前往 App Store」連 `https://apps.apple.com/app/id6838268376`；Mac 版為不可點的 `<span>`（新增 `.launch-btn--disabled`：surface-raised 底、text-tertiary 字、cursor default），三語 Mac 版即將推出 / Mac version coming soon / Mac 版 近日公開
- 截圖 8 張，取自 App Store iPad 13 吋版（2752×2064）壓成 1600 寬 JPEG q82，存 `assets/images/software/AUBundle_*.jpg`：MOD HUB（sequencer、lfo）、Universal Rhythm（drums、sampler）、ChaosTrio（full、simple）、Oscilloscope（overview、fourier）。ChaosTrio 來源為 `FeatureRef/ChaosTrio/ChaosTrio-AU/appstore/screenshots/ipad_13/`（Commercial 下查無）。hero 背景用 Universal Rhythm drums
- `software.html` 在 Vision MOD 下方新增一列（`data-preview="aubundle"`，預覽圖 ChaosTrio full）
- `js/i18n.js` 三語新增 `apps.aubundle`（name / desc / platform / appstore / mac / intro 六段 / features 九條 / tech）。不寫價格；用詞依規定（粒子合成、granular synthesis、グラニュラー合成）
- 平台標籤寫 iOS, iPadOS, macOS；技術資訊註明 iOS / iPadOS 已上架、macOS 審核中
- 驗證：無頭 Chromium 1280×800 與 390×844 三語：無橫向溢出、零 console error、App Store 連結正確、Mac 鈕顯示停用樣式、縮圖切換與 lightbox（含 Esc）正常；software.html 新列位置與預覽圖載入正常。YouTube 在測試中被擋，影片畫面未在本機確認

## 2026-11-18

### Oscilloscope 手機 Chrome 麥克風沒訊號

- 使用者回報：手機 Safari 與 LINE 內開可用，朋友手機 Chrome 麥克風不能用。無頭 Chromium（手勢才放音訊政策）重現：AudioContext 一開始就回報 running，舊程式因此不顯示「點一下畫面」提示，但麥克風資料要等第一次點畫面才進來；使用者看到平線就按麥克風鈕，舊邏輯是切回合成訊號，等於把麥克風關掉
- 修法：不看 `ac.state`，改看實際資料——麥克風模式連續約 10 幀出現非零樣本才算收到聲音（接上瞬間的單發雜點不算）；未收到前 0.7 秒起顯示「點一下畫面啟動麥克風」，任何點擊或按鍵都 `resume()`；未收到聲音時第一次按麥克風鈕只喚醒、不關閉（第二次才關）。舊的 kick 邏輯刪除
- 被拒絕時的訊息改為教人到瀏覽器網站設定允許麥克風再重新整理（原本叫人把 HTML 存到電腦，不適用網頁版）
- 提示在 640px 以下改為浮在標題列正下方（原本放在標題列內，長字串把頁面撐到 560–616px，手機整頁被縮小）
- 附帶發現（未修，非本次造成）：320 寬時標題列本身就溢出到 374px
- 驗證：無頭 Chromium 390 寬：無聲音時提示出現、按麥克風鈕維持開啟、再按才關；連續測試音輸入時提示不出現；拒絕權限時顯示新訊息。**未在朋友的手機 Chrome 實機驗證**

### Oscilloscope 加三語切換

- 齒輪選單最下方新增 Language 一組（中 / EN / JP）；翻譯寫在頁面內（單檔應用程式，不依賴 `js/i18n.js`）
- 語言優先順序：網址 `?lang=` > 網站共用的 `madzine-lang` > 瀏覽器語系 > en；切換時寫回 `madzine-lang`，與網站其他頁同步
- 翻譯範圍：訊號來源、滑桿標籤、切換鈕、播放／靜音、黑底／白底、狀態訊息（切換語言時即時改寫）、3D 面板分量數讀數、全螢幕提示與按鈕說明、面板副標（英文時隱藏，日文為 波形／スペクトル／3D 回転）。畫布上的軸標本來就是英文，未動
- 日文時字型改 Noto Sans JP 優先，避免日文用到中文字形
- 全螢幕提示中文原句的箭頭符號改為文字敘述
- 驗證：無頭 Chromium 1280 與 390 寬三語切換，字串正確、無橫向溢出、重新整理保留上次語言、零程式錯誤（僅字型被測試擋下的載入失敗）

## 2026-11-11

### Open Call 報名截止延至 12/1、結果公布改 12/15

- 使用者裁示報名期間改為 2026/10/20 – 12/1（原 11/10），結果公布改為 2026/12/15（二）（原 11/16，已早於新截止日）
- 改動：`js/i18n.js` 三語重點格（報名期間、結果公布）與三、四段內文；`open-call.html` 的 zh fallback 與 `<meta name="description">`
- Patreon 原文與 Google 表單上的日期需使用者自行同步

## 2026-10-31

### 新增 Oscilloscope（Web 應用程式，無介紹頁）

- software.html 清單最下方新增 Oscilloscope 一列（平台 Web，`data-preview="oscilloscope"`），`href` 直接連到應用程式本體 `oscilloscope-app.html`，依使用者指示不做介紹頁；預覽圖 `assets/images/software/Oscilloscope_1.png`
- 新增 `oscilloscope-app.html`：單檔示波器 + 頻譜 + 3D Fourier Box。三軸為時間 / 頻率 / 振幅，波形在前平面，各頻率正弦分量依頻率排在深度上，起點牆面是頻譜；相機轉 90° 時波形面翻成頻譜面（分量側看即頻譜柱）。三個面板可左右 / 上下 / 田字排列、拖把手換位、加減號改大小、隱藏
- 訊號：預設麥克風（載入即取用，瀏覽器需手勢時標題列提示點一下啟動）；另有音訊檔、正弦 / 方波 / 鋸齒 / 三角 / 和弦 / 噪音內建產生器（不需音訊權限）。分析用自寫 radix-2 FFT：1024 點矩形窗取觸發段落做分量（和即波形），2048 點 Hann 做頻譜 dB
- 介面：表面只有標題列（麥克風開關、HUE 鈕、設定齒輪）與面板；所有設定收在齒輪選單。HUE 色相圈直接移植 `modular-fighters/index.html` 的 AnyAni hue.rs port（HSB 角色表、外圈拖色相、中央上下拖飽和度、S 0.30 / B 0.92 淡色環），強調色 / 互補色 / 分量漸層全部由同一套 HSB 角色產生；存 `osc_hue` / `osc_sat`
- 主題：讀自身 `osc_theme`，無則沿用網站 `madzine-mode`，再無則跟系統；齒輪選單可切黑底 / 白底
- `js/i18n.js` 三語新增 `apps.oscilloscope`（name / desc / platform）
- 分析重寫（依 JOS《Spectral Audio Signal Processing》Sinusoidal Peak Interpolation 與 McAulay–Quatieri 正弦模型）：
  - 分析框 2048 → 8192 樣本（48 kHz 下 5.9 Hz/bin），視窗 Hann → 4 項 Blackman-Harris（旁瓣 < -92 dB，振幅以 coherent gain 0.35875 校正）。原本 Hann 的 -31 dB 旁瓣在對數頻率軸上形成寬裙襬，單音看起來像一座山
  - 分量不再取「矩形窗 FFT 最大的 K 個 bin」（那會把一個音的洩漏 bin 當成多個分量，也解不開相距 55 Hz 的和弦），改為 dB 頻譜局部極大值峰值挑選 → 三點拋物線內插得頻率與振幅 → 相位取峰值 bin 再以窗的線性相位（中心 (N-1)/2）移到內插頻率。3D 分量線、頻譜圓點、示波器虛線「分量和」三處用同一組分量
  - 示波器觸發加遲滯帶（峰值 6%），多個候選上穿點以「與前一幀 512 樣本相關」擇一，複雜週期波形不再在多個過零點之間跳
  - 頻譜曲線改每像素欄取 bin 最大值，對數軸高頻端不再漏掉窄峰；頻譜 peak 讀數取最強分量的內插頻率
  - 數值驗證（node，同一套公式）：64 組單音（55–7778 Hz、含非整數 bin、振幅 0.6 / 0.05、四種相位）頻率誤差 ≤ 0.018 Hz、振幅 ≤ 0.028 dB、相位 ≤ 0.55°；220/275/330/440 Hz 和弦四音全部分開，重建 SNR 47 dB；220 Hz 方波前六個奇次諧波振幅誤差 ≤ 0.03 dB
- 3D 盒子改自動正規化：以波形峰值與最強分量取大者撐到高度 0.9，波形 / 分量正弦 / 頻譜牆同一比例（翻轉到 90° 時側看的正弦仍與牆對齊）；原本用線性振幅直接畫，麥克風訊號約 -15 dB 時整面牆只剩一條線（使用者回報「立體圖少了頻譜」）。牆面填色 0.22 → 0.38、線寬 1.2 → 1.7；小畫布（寬 < 560）頻率刻度只標 100 / 1k / 10k、時間刻度三點
- 3D 頻譜牆改為與 Spectrum 面板同一條曲線（使用者裁示「立體圖的頻譜應該要跟下方頻譜長得一樣」）：dB 刻度 -96..0 對應盒子全高、對數頻率沿深度、同色填色與線、同樣的分量圓點與垂直線。分量正弦線維持線性振幅（跟波形同比例，加總才等於波形），靠近 90° 淡出由牆接手；曾試過正弦線也用 dB 高度，高次諧波全跟基頻一樣大、整盒糊成一團，已撤回
- 全螢幕：標題列加全螢幕鈕（44pt，有 Fullscreen API 且非主畫面模式才顯示；進入後圖示換成退出）。iPhone Safari 無此 API（WebKit bug 212934），改走「加入主畫面」：加 `oscilloscope.webmanifest`（display fullscreen）與 apple-mobile-web-app 三個 meta，body 上下 padding 吃 safe-area；齒輪 View 列在 iOS 非主畫面模式時顯示一行「分享 → 加入主畫面」提示。踩坑：進入 API 全螢幕後 `display-mode: fullscreen` 也成立，若以它判斷主畫面模式會把按鈕藏掉無法退出，改為有 fullscreenElement 時一律顯示
- 離線使用：新增 `oscilloscope-sw.js`（Service Worker），註冊 scope 限定 `oscilloscope-app.html` 這一頁，網站其他頁不受控。安裝時預快取頁面、manifest、三個圖示；頁面與 manifest 走 network first、斷網退回快取（線上時更新照常抵達，不必每次改檔換版本號）；Google 字型與圖示走 cache first、背景更新。新增 `assets/icons/oscilloscope-{180,192,512}.png`（深底珊瑚波形，Canvas 產生），manifest 加 icons、頁面加 apple-touch-icon，加入主畫面有正式圖示。驗證：本機 http 伺服器 + 無頭 Chromium：第一次載入後快取含頁面、manifest、圖示與三個 woff2；`setOffline(true)` 重新整理仍載入並分析；software.html 的 controller 為 null
- 鎖定捲動（使用者：加入主畫面後要鎖住上下滑，3D 才滑得順）：主畫面模式或 API 全螢幕時 `html.locked`：body `position: fixed` + `overflow: hidden` + `overscroll-behavior: none`，三個面板改為剛好塞滿螢幕（3D 面板 flex 1.5、其餘 1，取消手機版 230px 最小高），3D 畫布 `touch-action: none`，整頁 `touchmove` preventDefault（齒輪選單與色環彈窗除外，仍可捲）。一般瀏覽器模式不變（可捲、3D 畫布 pan-y）。驗證：Playwright iPhone 13 模擬，locked 時面板 162/162/242 剛好 664 高、無捲動；CDP 觸控拖曳 3D 轉到 56°、scrollY 維持 0
- 齒輪選單刪除 Flip 與 Layout 兩組（翻轉改為點一下 3D 畫面、左右拖曳改角度；排列只剩拖把手換順序），黑底／白底鈕移到 View 列
- 補記：面板標題列原有的換位箭頭、加減大小、隱藏、翻轉、全螢幕按鈕依使用者指示全部刪除，只留六點拖曳把手；手機寬度下那排按鈕會溢出被切掉。隱藏／叫回面板與翻轉仍在齒輪選單，3D 畫面左右拖也能轉

## 2026-10-30

### HONKI 頁更新：說明書 1.4.29、介紹文字、平台 iPad / macOS、兩支新影片

- 三語使用手冊由 1.4.9 更新到 1.4.29（來源：HONKI/appstore/whats_new_1_4_10 到 1_4_29 三語更新說明 + DEVLOG）。改對應章節而非附 changelog；錨點 id 不變；圖片未換，畫面已不同的圖說加註「截圖為舊版畫面」（UTILITY、SEQUENCER、LFO、PERFORM 總圖 / 工具列 / 側面板、VISUAL 總圖 / SOURCE / RANDOM）。SETUP 新增 KEYBOARD 小節；MIDI Learn 加「1.4.10 至 1.4.29 新增的可指定目標」
- `js/i18n.js` 三語 `apps.honki.intro` 由 6 段改 7 段（新增 PERFORM 側欄六分頁 GRID / TRACK / VOICE / SEND / EFFECT / LOOPER 一段；側欄名稱以 HONKI/PerformStore.swift 為準），補 SYNC LOOP、MAGAZINE、鼓墊 LOOP / GATE、Acoustic 鼓組、TRACK DELAY + SYNC、send DELAY 磁帶滑音、PERFORM MIDI OUT、鍵盤指派、INPUT COMP、CLOCK / RESET OUT；`apps.honki.desc` 與 `platform` 改 iPad / macOS，honki.html 中文 fallback、meta description、hero 平台標籤同步
- 技術資訊「平台」改 iPad / macOS（Mac 版 1.4.30 已送 Mac App Store 審核，尚未上架）
- 補記：說明書再更新到 1.4.30（VISUAL RANGE 區間桿、RANDOM 區間規則、TEXTURE 改名 FX CHAIN、Mac 版差異：外接螢幕自動全螢幕、RECORDING FOLDER、DrumKits 位置、只錄 VISUAL 輸出、Mac 需 Apple 晶片 + macOS 14）。Mac 相關內容依原始碼寫成，Mac App Store 版未實機確認
- 右欄影片由一支增為三支（KbNffVZgaTQ、kay0Gn6wab8、hKxXm-aJbAQ），同 `.video-frame` 疊放

## 2026-10-28

### HONKI 頁嵌入 YouTube 介紹影片

- `honki.html` 右欄最上方加 16:9 YouTube iframe（KbNffVZgaTQ，教學影片），樣式與 iframe 參數自 visionmod.html 的 `.video-frame` 複製（本頁行內 CSS）；截圖、App Store 按鈕、手冊、技術資訊位置不變

### Open Call 報名截止延至 11/10

- 使用者裁示報名期間改為 2026/10/20 – 11/10（原 11/1）。改動 9 處：`js/i18n.js` 三語 `opencall.facts.period.value` 與 `opencall.s3.body` 報名期間列、`open-call.html` 的 zh fallback 兩處與 `<meta name="description">`
- 結果公布 11/16 未動；Patreon 原文與 Google 表單上的日期需使用者自行同步

### Modular Fighters v1.2.3：角色登記系統（名冊資料檔、慣用模組、特殊能力、邀請頁、審核頁）

- 使用者要讓日本朋友登記自己的角色（慣用模組、特殊能力、專用模組），也要有一套東西發給現有六位角色本人。設計拍板：登記走自家頁面寫 Firebase、素材另外用 LINE／email 給 MADZINE 人工轉檔；特殊能力與慣用模組**不公開**（10-25 隱藏規則維持）；慣用模組最多三種每種保證出現一個；邀請頁日文優先；六位全部發
- **名冊改成資料**：新檔 `mf-characters.js`（`MF_CHARACTERS` 六筆 + `MF_SPECIALS` 五種能力三語標籤 + `MF_SPECIAL_RULES` 數值）。`index.html` 選角格改為啟動時從名冊生成（格子下方多一行能力＋慣用模組，跟語言切換）；`mf-fight.js` 的 CHARS 從名冊建，`src` 為 .png 時走 `Image`、只去背一次、沿用既有的上下浮動；`CHAR_POWER` 刪除，改讀 `special === 'power'`
- **慣用模組**：`MFAudio.randomModules(n, guarantee)` 先把保證的型別放進隨機位置，VCO／LPF-or-MIXVCA 規則只動剩餘位置；CPU 對手也拿自己角色的慣用模組（`cpu.start(cb, {guarantee})`）
- **特殊能力**：power ×1.3（原 HATAKEN 隱藏規則改為資料欄位；v1.2.3 一度顯示在選角格，**v1.2.4 依使用者裁示全部角色特徵一律不公開**，選角格只有圖和名字，玩家從發牌自己察覺慣用模組；邀請頁對本人說明「特殊能力與慣用模組在遊戲內不顯示」）、fav2 慣用模組各兩個、hp120（`MFFight.setMaxHp` 每側獨立，在 `applySetup` 內 `reset()` 之前設）、auto6（`MFPatchUI.setAutoLockMs`）、deal11（本場第一次 SEND 之後每組 11 個，`sentThisMatch` 旗標）
- **`invite.html`**：`?char=<id>` 是給既有角色本人的邀請（角色動畫＋名字、慣用模組九張卡＋真的遊戲面板可以摸、特殊能力單選、專用模組設計：名稱／基礎模組／接孔旋鈕數／描述／草圖拍照上傳，前端縮到 900px JPEG、超過約 380KB 自動降畫質）；不帶參數是新角色登記（多角色名、署名、面向）。日文預設，可切中英。送出寫 `mf/submissions`（append-only），無 Google 表單
- **`review.html`**：列出提交（預設每角色最新一筆、舊的淡化），草圖預覽，「複製角色設定」產生可直接貼進 `mf-characters.js` 的一行；新角色有「素材已收到」勾選（只存本機）。`firebase.rules.json` 加 `submissions` 節點（只能新增不能改、欄位長度驗證），**需要重新到 Firebase 主控台貼一次規則**
- `INVITE_LINKS.md`：六位的專屬連結、新角色連結、審核頁網址、日文轉發短文、收件後的落地步驟。說明頁加「登記自己的角色」連結
- 驗證：node 單測發牌 300 次（保證型別必在、重複型別數量正確、VCO 規則維持）；無頭：名冊生成 10 格含標題行、TESTO（fav2）每種慣用模組 ≥2、HPGUY 血量 120、AUTOGUY 鎖定剩 5.1 秒、DEALGUY 首組 10 送出後 11、HATAKEN 原始 20 → 26、日文切換標題行變「攻撃力 ×1.3」；邀請頁：日文載入、九個模組面板、第四個慣用模組被拒、草圖 1600×1200 PNG → 12KB JPEG、送出內容欄位正確、新角色模式缺名字被擋、390 寬無橫向溢出；`final.mjs` 橫向五尺寸、`online.mjs` 線上流程皆零錯誤。**實機與真 Firebase 寫入未測**

## 2026-10-27

### Modular Fighters v1.2.2：接線卡住／殘影線治本

- 使用者：遊戲常玩到一半不能接線，或留一條線的殘影。根因在 `mf-patch-ui.js` 拉線的結束監聽掛在**起點接孔元素**上（pointerup / pointercancel 都在 `srcEl`），而 SEND 之後 `freshModules()` → `setModules()` → `rebuild()` 會把整排模組重建；手指還按著線時接孔被移除，瀏覽器不會把 pointerup 送給已不在 DOM 的元素，`drag` 永遠不歸零：之後 `onJackDown` 一律 `return`（不能再接線），虛線 `tempPath` 留在 SVG（殘影），`redraw` 每幀又去查已不存在的接孔。修法：(1) 三個監聽改掛 `window` capture phase、以 pointerId 比對，不依附接孔存活；(2) `rebuild()` 開頭 `abortDrag()`；(3) `updateTemp` 找不到起點接孔就 abort；(4) 同一個 pointerId 再次按下視為上一筆已結束，自我修復；(5) 保險：最後一根手指離開（`touchend` / `touchcancel` 且 `touches` 為 0）、`blur`、分頁隱藏都結束手上的線
- 驗證：`scratchpad/stuckdrag.mjs`（CDP 觸控）：正常拉線 1 條；拉線中呼叫 `setModules` 重建後 temp 0 / dragging 0，放手後可再接新線；`final.mjs` 五種橫向尺寸線端誤差 0、零錯誤
- 同日使用者回報：完整 `firebase.rules.json` 已從電腦貼上發布（`mf/leaderboard.json` 可讀、其他路徑 Permission denied），且排行榜已有 MADZINE 1 勝 / TEST 1 敗兩筆（同一場的雙方回報），代表 v1.2.1 的隨機對戰整條含 PeerJS 連線與 KO 回報**已在兩台手機實測通過**

### Modular Fighters v1.2.1：隨機對戰房間畫面去掉房號、連線階段與逾時

- 使用者 v1.2.0 實機：雙方都跳提示並接受，但畫面停在房間編號不開打。隨機對戰本來就不該讓玩家看到房號（房號是手動房間模式的東西），`startOnlineMatch` 改走 `roomScreenMode(true)`：標題「對手」、大字顯示對手名字、下方一行連線階段（連線中 / 對手已連線 / 對手已就緒），手動建房與加入維持房號顯示
- 停住的真因還不知道（PeerJS 資料通道沒建立、或 hello 沒到）。這一版先讓它不會卡死：房主端若對手早已接上（`MFNet.connected`）直接送 hello；加入端 `joinOnline` 失敗自動重試最多 3 次（房主的房間一直開著，重試有意義），`onNet` 的 error 分支在線上加入中不再搶先回首頁；整個握手 40 秒內沒完成兩邊都回首頁顯示「連不上對手」。階段文字就是下次實機回報用的診斷線索
- 驗證：無頭流程新增房主等待狀態（房號隱藏、顯示 Alpha、CONNECTING）與加入端第一次失敗第二次成功（join 被呼叫兩次、進入對戰、狀態列顯示 Beta），零錯誤。**兩台手機之間的 PeerJS 連線（含原本的手動房號模式）至今沒有實機驗證成功過**，這是下一個要釐清的點

### Modular Fighters v1.2.0：配對握手順序治本、名字每次都問

- 使用者兩台實機第一次測：一方看到「找到對手」並按對戰，另一方完全沒收到提示。根因在 `mf-online.js` 的 `pair()` 順序：最早的玩家先用 transaction 搶第二位的 `match` 欄位，**之後**才寫 `mf/matches/<mid>` 記錄。第二位的自身條目監聽在 `match` 一落地就去讀記錄，讀到空的就當配對已死、把自己的 `match` 清掉回到等待，於是永遠不會跳提示；第一位則卡在「等待對方確認」。修法：記錄先寫、再搶人、搶輸就刪記錄；`openMatch` 讀不到記錄改為每 1.5 秒重試 4 次才放棄；讀到已有 `declined` 的記錄直接回等待不跳提示
- 模擬時順便找到兩個相鄰問題一起修：(1) 搶到第二位後、自己還沒標記前，隊伍監聽會再觸發，第一位會再去搶第三位，第三位先看到提示又立刻被取消，加 `pairing` 旗標一次只允許一筆配對進行中；(2) 拒絕者立刻刪掉記錄，對方若還沒開始讀就只讀到空的，改為 6 秒後才刪
- 驗證：寫了記憶體版 Firebase 伺服器模擬（`scratchpad/fb/sim.mjs`，支援 set / update / transaction / on / once / onDisconnect，每個 client 自己的延遲），跑兩份真的 `mf-online.js`。舊版在對等延遲與第二位較快的情況重現使用者症狀，新版在三組延遲 × 接受／拒絕再排隊／三人同時排隊全部通過。**兩台實機尚未重測**
- 名字：原本輸入過一次就不再問。使用者要每次都確認，改為每次按「隨機對戰」都開名字視窗（預填上次名字）；說明文字加一句「換一個名字就是從零開始的新紀錄」（排行榜以名字為 key，本來就如此）
- 規則現況：手機上貼不了完整 `firebase.rules.json`，使用者先把預設兩個 `false` 改 `true` 發布（整庫全開、無格式檢查），有電腦時再貼完整規則

### Modular Fighters v1.1.9：填入 Firebase 資料庫網址

- 使用者在 Firebase 建好專案 `modular-fighters`、Realtime Database 在 asia-southeast1（RTDB 只有美國中部 / 比利時 / 新加坡三區可選，台灣只有 Firestore 才有）。`mf-firebase-config.js` 填入 `databaseURL` 與 `projectId`；apiKey / appId 留空，這個遊戲沒用 Firebase Auth，Realtime Database 只靠 databaseURL 就能初始化
- 本 session 網路政策擋 `firebasedatabase.app`，無法從這邊確認規則是否已 Publish；使用者開 `…/mf/leaderboard.json` 回 `null` 即為可讀，回 `Permission denied` 表示仍是 locked mode。兩台裝置的隨機對戰與排行榜實測待做

## 2026-10-26

### Modular Fighters v1.1.8：隨機對戰（排隊、自動配對、等候時打電腦）、玩家名稱、排行榜

- 使用者要四件事：與隨機玩家對戰（排隊、自動配對）、等候時可和電腦對戰、配到時詢問要不要跳出、玩家名稱與排行榜。前兩件需要共用的即時資料庫，GitHub 做不到（無即時狀態、網頁無法安全寫 repo），使用者拍板用 **Firebase Realtime Database**
- 新檔 `mf-online.js`（`window.MFOnline`）：Firebase compat SDK 10.14.1 第一次按「隨機對戰」才從 gstatic 載入，遊戲其他部分不依賴它。資料在 `mf/queue`（每個排隊者一筆，含自己 host 的 PeerJS 房號，斷線自動刪）、`mf/matches`（配對，含雙方接受狀態）、`mf/leaderboard`（名字 → 勝敗）。配對規則：所有排隊者都看隊伍，**最早的那一筆負責把自己和第二筆配成一組**（用 transaction 搶第二筆的 `match` 欄位，搶輸就等下一輪），雙方各得到「找到對手」事件，20 秒內接受或拒絕；都接受才開戰（a 當 PeerJS 房主、b 加入）；拒絕或逾時的人重新排到隊尾，另一方留在原位；對方斷線也算取消
- 流程（index.html）：首頁新增「隨機對戰」與「排行榜」一列。隨機對戰第一次會先問玩家名稱（存 localStorage，12 字內，說明頁可改），再走原本選角與背景，START 後**同時**開一場電腦戰並進隊伍（先 `MFNet.create` 開好房、再登記隊伍），狀態列顯示「排隊中」。配到時跳出提示「找到對手：名字，要離開目前這場嗎？」，「對戰」＝接受（提示改成等待對方確認）、「繼續打電腦」＝拒絕。雙方接受後：停掉電腦戰、進房間畫面，房主等對方加入、對方加入房間，之後走原本的 hello 流程；hello 多帶 `name`，HP 條（`MFFight.setNames`）與狀態列顯示對方名字。KO 時各自把勝敗寫進排行榜（只有隨機對戰計分），KO 畫面多一顆「排行榜」。HOME 離開隊伍
- 排行榜畫面：前 50 名，勝場排序、同勝場看勝率，自己那列用強調色框；首頁與 KO 畫面都有入口
- 新檔 `mf-firebase-config.js`（設定值待使用者從 Firebase 主控台貼入，空值時「隨機對戰」顯示「線上功能尚未設定」）與 `firebase.rules.json`（讀寫規則與欄位格式驗證）。沒有登入機制：名字不驗證身分，同名共用戰績
- 三語新增 23 個字串；手機直式首頁高度實測未超出 844；橫向首頁格數改 7 列
- 驗證：以假的 MFOnline／MFNet 跑完整流程（未設定提示、名字輸入、排隊狀態、配對提示、拒絕回隊、接受後等待、開戰、名字上 HP 條、KO 回報、排行榜列表、返回）零錯誤；全畫面五尺寸 sweep 零錯誤。**Firebase 真資料庫與兩台裝置實測尚未做**（本 session 網路擋 gstatic，且設定值未填）

## 2026-10-27

### Open Call 頁接上報名表單

- 使用者提供 Google 表單連結（去掉 `usp` / `pli` / `authuser` 參數後存 `…/viewform`）
- 重點五格下方新增置中「前往報名表單」按鈕（`.launch-btn`，樣式自 honki.html 複製，本頁行內 CSS；三語 `opencall.facts.apply`：前往報名表單 / Apply now / 応募フォームへ）
- 「三、報名方式」的「填寫線上表單，表單將於近期開放」三語改為連結文字 + 「Google 表單，另開新視窗」說明；`open-call.html` 的 zh fallback 同步
- 售票平台仍為「上架中」，待連結

## 2026-10-25

### Modular Fighters v1.1.5：HATAKEN 攻擊力 1.3 倍

- 使用者規則：HATAKEN 的攻擊力是一般的 1.3 倍。`index.html` 加 `CHAR_POWER = { hataken: 1.3 }`，在攻擊產生處套用：自己送出時 `fire()` 以 `charPower(myChar, score)`；CPU 對手走 `cpu.start` 的 callback 以 `charPower(foeChar, power)`（在難度倍率之後）；連線對手由對方端乘好再送來，收端不再乘。顯示的攻擊力、扣血（×0.5）、角色加速全部跟著乘後的值走
- 上限由 100 放寬到 130（`incoming` 的 clamp、`mf-fight.js` 新增 `MAX_POWER`，`attack` 與 `rateFor` 改用；加速仍封頂 3 倍）
- 驗證（無頭）：自己選 HATAKEN，AUTO 配線算分 20 → 狀態列 26、對手扣 13；自己選 OSC、CPU 對手抽到 HATAKEN 時，原始分 26 × 難度 0.6 = 16 → 收到 21；對手非 HATAKEN 時 60 → 36 不乘
- 說明頁**不寫**這件事（v1.1.6 曾加一段三語說明，v1.1.7 依使用者裁示移除：倍率是隱藏設定，不讓玩家知道）

### Open Call 頁加入 HATAKEN / Masayoshi Sakaguchi 藝術家介紹與 YouTube 影片

- 位置：重點五格之後、「一、活動簡介」之前，獨立區塊「出演藝術家」，不佔用原辦法的一～九編號。每位：名字、身分一行、介紹、連結列、16:9 YouTube iframe（`loading="lazy"`，參數同站內 `.video-frame` 慣例）、影片說明
- **資料來源與限制**：本 session 網路政策擋 tfom.info / hataken.info / kfom.info / youtube.com（WebFetch 與 curl 皆 ENOTFOUND / 403），無法讀 Festival of Modular 官網原文。介紹依 WebSearch 回傳的 FoM 官網（tfom.info/hataken、tfom.info/masayoshi-sakaguchi-2025、kfom.info）、hataken.info、RA、MODULARHABIT 2026 頁面摘要改寫，三語為本次撰寫，**非官網逐字稿**。HATAKEN 現職寫「TFoM 共同創辦人」而非「主辦人」：FoM 2024 公告已將 TFoM / KFoM 名稱退役並由 Sakaguchi 總籌 FoM
- **影片為能查到的最近一支，非「最新」**：HATAKEN = `P5J1JC9RhE0`「HATAKEN at Modular Commune 24」（北京 2024-11）；Sakaguchi = `Z17ov9iTGGU`「Masayoshi Sakaguchi Live at NOON Osaka」（約 2020，搜尋查不到更新的公開影片；FoM 2025 SUPER DOMMUNE 直播存檔可能有但未能確認 ID）。影片 ID 來自搜尋結果標題，本機無法連 YouTube 驗證。換片只需改 `open-call.html` 兩個 iframe src 與三語 `opencall.artists.*.video` 說明
- 連結：HATAKEN → hataken.info / YouTube @KenHata / SoundCloud / X；Sakaguchi → tfom.info / RA / X
- 驗證：三語 key 解析、無頭 Chromium 1280 與 390（YouTube 以 route 截斷）無錯誤無溢出

### 軟體介紹頁手機版 hero 裁切治本（16 頁）

- 使用者 iPhone 截圖：modularfighters.html 標題「Modular」上緣被切掉、hero 背景截圖透在「Web」與日文說明文字底下
- 根因：16 個軟體介紹頁共用的 `.bg-hero { height: 50vh; overflow: hidden; align-items: flex-end }`，手機 Safari 可視高約 660px 時 hero 只有 330px，而內容（返回 + 兩行大標 + 標語 + 平台 + 說明）量到 366px，從上緣溢出 36px 被裁；文字區又剛好落在背景圖透出的位置。桌機 1280×800 hero 400px、內容 311–366px 不受影響
- 修法：各頁既有 `@media (max-width: 768px)` 區塊加 `.bg-hero { height: auto; min-height: 50vh; }`，hero 隨內容長高、背景圖與漸層跟著覆蓋整塊。不改字級、不改漸層。16 頁以腳本一次插入（anyani / artist-talk-translator / complexrhythmer / decapyramid / edgy / honki / jazzarchitect / mado / modularfighters / oscbounce / sessionguide / vav / visionmod / visual-feedback-machine / watchnext / work-mu）
- 驗證：無頭 Chromium 390×660、390×844、1280×800 三尺寸 × 16 頁日文深色，內容皆未超出 hero、無橫向溢出；桌機 hero 高度維持 50vh
- 本 session 網路政策擋 madzine.work，線上版本無法直接 curl 驗證，以 GitHub Actions 部署成功為準

### Open Call 頁加入海報與動態海報影片；手機版底部導覽治本

- 使用者提供三張海報（視覺 @xinhsin）與一支 4 秒動態海報影片。海報存 `assets/images/opencall/poster_1..3.jpg`（原尺寸 1144×1430 / 834×1040，JPEG q86 重壓）；影片原檔 720×900、150fps、無音軌，以 ffmpeg 轉 30fps h264 yuv420p faststart 存 `assets/video/opencall_poster.mp4`（615 KB），首幀另存 `poster_video_frame.jpg` 當 `<video poster>`
- `open-call.html` 標題下新增 hero 區：動態海報 `<video autoplay muted loop playsinline>`（最大寬 480px、4:5），下方三張海報縮圖（120×150，手機 96×120），點擊開 lightbox；lightbox 樣式與 `switchImage` / `openLightbox` / `closeLightbox` 沿用 visionmod.html 寫法，`js/main.js` 的 Lightbox 自動掛上前後鈕與方向鍵
- **手機版底部導覽一字一行治本**：各頁 `.bottom-bar` 為行內 CSS、`display:flex` 無 wrap，390px 寬下版權 + 五個導覽連結 + 語言鈕擠在一列，日文連結被壓成每字一行（使用者截圖的 research 頁即此症狀；加了 Open Call 後更糟）。修法為在共用 `css/style.css` 末尾加 `@media (max-width: 640px)`：`.bottom-bar` 與 `.bottom-bar__nav` 改 `flex-wrap: wrap`、連結 `white-space: nowrap`。各頁行內樣式沒設 wrap，共用規則直接生效，不必動 35 個頁面。量測 contact / research / software / works / open-call 五頁 390px 三語，連結高度全回到單行 24px，底部欄不再溢出
- 附帶發現（未修，非本次造成）：works.html 日文模式 390px 有一筆 `.works-v1__row-title` 過長溢出 16px
- 驗證：無頭 Chromium 影片自動播放（currentTime 推進、720×900）、lightbox 開關 / 方向鍵切換 / Esc 關閉、零 console error

### Open Call 頁換上 2026 Taiwan Tour 徵選辦法

- 內容來源：使用者貼上的 Patreon 貼文（post 171658751，10/7；本 session 網路政策擋 patreon.com，無法直接抓）
- `open-call.html` 重寫：標題 + 副標（活動全名）、頂部五格重點（巡演日期 / 名額 / 報名期間 / 報名費 / 結果公布）、九段辦法（簡介、名額對象、報名方式、甄選、權益義務、場次地點、票券、聯絡、注意事項三小節）、底部企劃 / 視覺 IG / Patreon 原文連結。段落內文走 `data-i18n-html`（每段一個 title + 一個 body key），避免幾十個零碎 key
- `js/i18n.js` 三語 `opencall.*` 整塊重寫（facts / s1–s9 / credits），`section.opencall.desc` 改為「2026 Taiwan Tour 藝術家徵選」；英日文為本次翻譯
- **原文矛盾待使用者確認**：高雄場日期在「活動簡介」寫 2/27（六）、在「活動場次與地點」寫 2/26（五），兩者星期各自吻合。網站先統一採場地段的 2/26（五）。**2026-10-28 使用者確認：高雄演出為 2/26（五），網站現況正確；2/27 為高美館講座。**另原文「FoM 主辦人」與「TFoM 主辦人」混用，統一為 TFoM
- 報名表單（「近期開放」）與售票平台（「上架中」）尚無連結，之後補
- 驗證：三語 key 全部解析、無頭 Chromium 桌機 1280 與手機 390 無錯誤、無橫向溢出

### 新增第四個分頁 Open Call

- 新增 `open-call.html`（結構複製 contact.html：標題、目前狀態、洽詢 + 電子郵件）。目前文案為「尚無進行中的徵件」的占位內容，待使用者提供實際徵件主題、資格、截止日期後替換
- `index.html` 下半部由三欄改四欄，第四欄連到 Open Call；640px 以下維持直式堆疊
- 全站 35 個頁面的底部導覽列在「聯絡」後新增 Open Call 連結（research-jazzarchitect 三頁為寫死英文導覽，同步補 `Open Call`）
- `js/i18n.js` 三語新增 `nav.opencall`、`section.opencall.desc`、`opencall.*`（title / desc / status / inquiry）；標籤三語皆用 Open Call

## 2026-10-24

### Modular Fighters：新增角色 HATAKEN、Z_Hyper，官網入口頁

- 遊戲角色由四個增為六個（v1.1.3 → v1.1.4）：新增 HATAKEN、Z_Hyper，影片來源為下載資料夾的「HATAKEN motion.mp4」「z_Hyper motion.mp4」，轉 600×600 12fps h264 放 `modular-fighters/assets/`；兩者原圖皆面左。選角畫面兩欄三排
- 使用者裁示新增官網入口（推翻 2026-10-16「不做入口頁」）：新增 `modularfighters.html`（結構複製 oscbounce.html，無 YouTube 影片區塊，只有一張截圖），`software.html` 在 OSC Bounce 下方加一列，`js/i18n.js` 三語新增 `apps.modularfighters`
- 預覽圖 `assets/images/software/Modular_Fighters_1.jpg`：無頭 Chrome 截遊戲首頁，960×1483 與 OSC_Bounce_1.jpg 同尺寸

## 2026-10-22

### Modular Fighters v1.1.1：橫向版面定案、iPhone Safari 三個實機問題

整天與使用者在 iPhone 13 mini 實機來回，橫向版面改了五次才定案。下面只記最終狀態與決策理由，中途撤回的做法在「過程」一段。

**最終版面（短橫向：landscape 且高度 ≤ 620px）**
- 角色畫布整個螢幕高；面板（240px 模組列 + 捲動桿 = 284px）絕對定位在底部、底板半透明（模組 55%、機箱 25%、凹陷區 40%、接孔中心 85%，黑白主題各一組 alpha token；文字、接孔、旋鈕、線材、SEND 不透明）。HP 條與狀態列留在面板上方沒被蓋住的帶子裡（`MFFight.setBand(px)`，index.html 以 `ResizeObserver` 盯面板上緣餵入），角色站在螢幕底部、從模組後面透出。帶子 91px（812×375）時 compact 模式：HP 條在左右兩側；帶子 < 72px 時只畫 HP 條在中段、名字和數字寫在條內。
- 模組一橫排跨滿版寬（使用者裁示不做左右分區）；AUTO／SEND／OUT 改直欄放在列右端，寬 92px，OUT 的 L 上 R 下。
- 高度不夠時（Safari 工具列佔位約 300px，或頁面被放大）：`MFPatchUI.setScale(s)` 以 `(innerHeight − 32 − 44 − 安全區) / 240` 縮小模組列與右欄（0.5–1），**用 `transform: scale` 加負 margin 補償排版，禁用 CSS `zoom`**（見下）。812×314 為 0.99、812×300 為 0.93、677×262 為 0.78。
- 首頁、角色選擇、KO 覆蓋層為兩欄；其餘畫面置中、放不下從頂端捲動（`.pane` + flex auto margin）。
- iPad 橫向（高 > 620px）與桌機維持原本直式堆疊，直式手機版面只動了 footer（下）。

**直式手機（寬 ≤ 500px）**
- AUTO／SEND／OUT 列 78 → 51px：按鈕 40px、字 18px，OUT 接孔 40px、標籤 L／R 放接孔右側。使用者要求 −40%，再低要砍接孔觸控區，停在 −35%。
- 模組列最小高度 200 → 240px：13 mini 在 Safari 內可視高約 660px，32dvh 只有 211px，VCO 的旋鈕被裁；240 是量過九種模組全部不裁的最小值。390×844 仍為 270px。
- OUT 接孔標籤全站改 L／R（配線圖 PNG 同步）；`.mfp-auto` 加 `min-width:min-content`，AUTO 倒數不再被 flex 擠扁裁字（真因：overflow:hidden 的 flex item 最小寬為 0）。

**iPhone Safari 三個實機問題（都是真因，記下來）**
1. **CSS `zoom` 的點擊座標會歪**：橫向用 `zoom` 縮模組列時，按 AUTO 變成 SEND、拉不出線，且時好時壞。改 `transform` 後消失。全站禁用 `zoom`。
2. **螢幕最上緣約 24px 的點擊 Safari 留給自己**（叫回工具列／捲到頂），直式橫向都一樣。44px 的語言鈕從 8px 起算，上半部按了沒反應。語言／HUE 列、HUE 彈窗、首頁與說明頁上方留白全部下移到 28px 起。
3. **Safari 快取舊 css／js**：部署成功但手機看到舊版。本地 css／js 連結加 `?v=` 版本字串，每次改檔要換。

**其他**
- 從使用者截圖量到 Safari 頁面縮放約 120%（模組寬、狀態列高、接孔直徑皆 1.2 倍），可視區因此只剩約 677×262；已請使用者調回 100%，版面也已能在該尺寸下成立。
- 全螢幕：START 呼叫 Fullscreen API、HOME 離開；狀態列加 FULL SCREEN 鈕（有 API 且非全螢幕時顯示，iPad 往下滑退出後可按回去）；對戰畫面 `touchmove` 攔下不交給瀏覽器。**iPhone Safari 不開放網頁全螢幕**（WebKit bug 212934 WONTFIX），只能加入主畫面（已加 manifest 與 apple-mobile-web-app 標記）或 AA → 隱藏工具列；說明頁三語寫明。
- 首頁標語下顯示版本號 `MF_VERSION`；**使用者規則：每次推送 +0.0.1**，與 `?v=` 一起改。
- 日文「むずかしい」在 375 寬折兩行：ja 的難度鈕字 17px、無字距、不換行。

**過程（已撤回，勿再走）**
- 左右分區（角色左、面板右）：使用者否決。
- 整個模組列縮 60%（直式與橫向）：實機太小，撤回。
- 面板不透明、不重疊：使用者要角色在半透明模組後面，撤回。
- 用 `zoom` 做縮放：觸控歪掉，改 transform。

**驗證**：無頭 Chromium（角色影片轉 VP9 餵入）量測 390×844、375×660、320×560、812×375、812×314、812×300、677×262、1180×820：線端與接孔誤差 0、旋鈕拖曳與拉線正常、AUTO／SEND 點擊各命中自己、footer 不溢出、零錯誤。實機由使用者在 13 mini 驗證：橫向觸控、語言鈕、L／R、版本號皆回報正常。

commit：`31daf78`…`6dfc2c9`（17 筆，見 git log）。

## 2026-10-21

### Modular Fighters：橫向也能顯示 + 全螢幕（當日版本，隔日大改，見上）

- 原本只有直式版面：整頁 `overflow:hidden` 加垂直置中、模組列固定高度。手機橫拿時首頁標題與角色選擇被裁掉，對戰畫面角色區只剩 36px，KO 畫面溢出
- 新增「短橫向」版面 `(orientation: landscape) and (max-height: 620px)`；模組列 240px（量測九種模組不裁的最小值）；AUTO／SEND／OUT 改直欄；使用者看過四張模擬圖選定「面板半透明疊在角色上」；`mf-fight.js` 加 wide／compact 模式；首頁、角色選擇、KO 兩欄；`.pane` 置中或捲動
- 全螢幕 API 接法與 manifest 同上一段

### Modular Fighters：新增角色 TATATA5 與 MAD，任一角色可站左右

- 角色由兩個增為四個：OSC、MODDICT、TATATA5、MAD。選角畫面改為兩排各兩格
- 新影片來源為 OSC兄弟提供的「MAD motion.mp4」「tatata5 motion.mp4」（2100×2100，0.67 s），轉成與原角色相同的 600×600、12fps、h264，放在 `modular-fighters/assets/`
- 站位規則改為：自己永遠在左、對手永遠在右（取代原本「選角決定左右、不鏡像」）
- 角色原圖面向與站位不同時，在去背階段水平鏡像，雙方永遠面對面；原圖面向記在 `mf-fight.js` 的角色表
- CPU 對手從其他三個角色隨機選；連線對戰兩人可選同一角色，各自看到自己在左，先前「同角色時 guest 自動換角」的提示機制移除
- 以無頭瀏覽器驗證四格顯示、左右站位、鏡像與影片載入；真實連線對戰未實機驗證
- commit `768c54d`、`192710f`

## 2026-10-16

### Visual Feedback Machine：新增第三種 Chaos 來源 Movement

- Chaos 來源切換由 Lorenz / Camera 兩段改為 Lorenz / Camera / Movement 三段（radio value `motion`）
- Movement 模式與 Camera 模式共用同一個相機串流與 `ContourChaosGenerator` 實例，只切換分析方式（`setMode('contour' | 'motion')`）；Camera ↔ Movement 互切不重新要相機權限
- 演算法：216×90 灰階後幀減前幀，像素差 > 24 視為移動。A = 移動像素加權重心的 X（左 -1 / 右 +1）、B = 重心 Y（上 -1 / 下 +1）、C = 移動像素占比 / 0.08 映射到 -1..+1（靜止 = -1）
- 平滑：位置僅在有移動時追（時間常數 0.08 s），靜止時保留上一個位置；移動量上升 0.05 s、衰減 0.25 s，與幀率無關
- 預覽：移動像素塗強調色、中央十字線、重心圓環（半徑隨移動量）、底部移動量橫條
- 三語說明（app 內 hover 說明、`js/i18n.js` 的 vfm desc / intro / features、visual-feedback-machine.html 的 zh fallback 與 meta description）同步更新
- 未實機測試瀏覽器與相機；演算法以 node 合成灰階幀驗證（左上/右下閃爍方塊、全幅閃爍、靜止衰減）結果正確


## 2026-10-09

### 新增 OSC Bounce

- software.html 在 MADO 下方新增 OSC Bounce 一列（平台 Web，`data-preview="oscbounce"`），預覽圖 `assets/images/software/OSC_Bounce_1.jpg`
- 新增 oscbounce.html 介紹頁：結構複製 mado.html，下載鈕改為 VFM 式「開啟應用程式」連到遊戲本體 `osc-bounce.html`（target _blank；遊戲網址未改，先前已分享）
- 影片：先放使用者提供的 iPhone 錄影轉成的本地 mp4，之後使用者上傳 YouTube Shorts（b0BiUNcxVzw），改回站內慣例的 YouTube iframe，mp4 已刪除；`.video-frame` 比例改為 960/1480 直式、最大寬 420px 置中
- 截圖四張 `OSC_Bounce_1..4.jpg`（JPEG，與其他作品的 PNG 不同格式）；hero 背景用第 4 張（場地內有角色與球），第 1 張空場地在 10% 透明度下幾乎看不到
- `js/i18n.js` 三語新增 `apps.oscbounce`（name / desc / platform / launch / intro / copyright / features 十條）。desc 依使用者指示縮為一句；intro 維持四段完整版
- 內容事實來源：OSC_Bounce 專案 DEVLOG 與遊戲內三語說明文字；角色插圖、手繪字、logo 為 OSC兄弟，程式為 MADZINE

### OSC兄弟網站連結

- oscbounce.html 技術資訊表新增一列「OSC兄弟 website」連到 https://oscbrothers.stores.jp/（target _blank，連結樣式同 artist-talk-translator 原始碼連結）
- 遊戲本體 osc-bounce.html 重建：玩法說明底部署名區新增「OSC兄弟網站：」一行（三語標籤在 ui.js，連結底線、顏色 fg-primary），來源為 Commercial/OSC_Bounce 以 build_single.py 重新產出的 dist/OSC_Bounce.html

## 2026-10-06

### VisionMod 頁：0.9.4 更新與 App Store 購買按鈕

- 新增「前往 App Store」按鈕（連到 `https://apps.apple.com/app/id6815474193`），放在縮圖列下方，位置與 HONKI 頁相同
- 按鈕初次推上去顯示為一般文字連結：`.launch-btn` 的 CSS 在每頁都是行內定義，VisionMod 頁沒有這段。修法為從 honki.html 複製同一段樣式；之後各頁若再加此按鈕，要記得連樣式一起帶
- `js/i18n.js` `apps.visionmod` 三語敘述改為 0.9.4（新增 Chromascope 八層、12 個內建 WGSL 外掛、8 軌音訊、大視窗格線）；新增 `appstore` 鍵
- 移除所有「Microsoft Store」字樣（Windows 版尚未上架，不寫無事實的內容）；crossplatform 改為「Mac App Store 上架，macOS 與 Windows 共用同一份程式碼」
- 縮圖換 0.9.4 新截圖，新增 chromascope 與 plugin 兩張；signal / modulation 仍為舊圖，待補
- 手冊換 `assets/manuals/visionmod/VisionMOD_Manual_0.9.4_{en,zh-Hant,ja}.html`，舊 0.9.2 檔刪除
- 線上 `madzine.work` 已驗證更新；使用者端看不到時為瀏覽器快取，強制重新整理即可

## 2026-08-31

### Artist Talk Translator v3.0

- Language C：可選的第三種語言，勾選後一次翻譯成兩種語言。模型輸出 `[JA] …` / `[ZH-TW] …` 標記，前端 `parseTaggedTranslation()` 解析為多行顯示。關閉時 prompt 與 DOM 結構與 v2.9 完全相同
- 模型升級：`claude-opus-5` / `claude-sonnet-5` / `claude-haiku-4-5`。5 系列加送 `output_config.effort = 'low'`；處理 `stop_reason === 'refusal'`；舊 localStorage model ID 自動遷移
- 三方審查列出 8 項待修缺陷（第 1 項 tag 別名解析為高嚴重度），尚未修
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

## 2026-08-02

### Session Guide：首頁加下載原始碼

- 程式本身就是單一 HTML 檔，下載原始碼即下載該檔本身
- 連結 href 由 `location.pathname` 產生而非寫死：repo 內是 `index.html`、網站上是 `sessionguide-app.html`，寫死任一個都會在另一邊失效；pathname 以 `/` 結尾時補 `index.html`
- 存檔名固定 `SessionGuide.html`
- 放在首頁三顆大按鈕下方，不進主操作畫面，避免演出中誤觸
- 三語：下載原始碼 / Download source / ソースをダウンロード
- 首頁預覽截圖一併重生（首頁正是該截圖的畫面）

### Session Guide：倒數與漸變畫面顯示下一個動作

- 選了槽 4 時，倒數畫面與漸變畫面顯示「然後 X」，讓所有人在事情發生前就知道接下來是什麼
- 新增 i18n key `next_up`（然後 {a} / then {a} / その後 {a}），走整句模板不做片段串接
- 訊息新增 `nextLabel`（純顯示字串），與 host 專用的可執行 `next` 物件分開：follower 存 `nextLabel` 但不存 `next`，槽 4 的執行權仍只在 host
- 收到的 `nextLabel` 截斷 24 字元，與 `sanitizeAct` 的 label 上限一致
- 沒有槽 4 時該行不佔版面（`display:none`），倒數/漸變結束時一併清除

### Session Guide：移除動作格的漸變楔形

- 動作格上的 cresc./decresc. 楔形圖示移除；「逐漸」已是獨立槽，動作格不再自帶漸變語意
- 編輯器方向鈕的楔形一併移除，文字由「漸強 / 漸弱」改為「吵 / 安靜」
- `.wedge` CSS、`#eddir.tempo` 隱藏規則與對應的 classList.toggle 一併刪除，無死碼
- 速度動作格的 `+10% / -10%` 保留（幅度，非漸變）
- `ramp_up / ramp_down`（漸強 / 漸弱）仍用於漸變執行中的畫面顯示

### Session Guide：動作標籤改為狀態

- 「逐漸/馬上」已獨立成槽，動作格不應再帶變化語意：變吵→吵、變安靜→安靜、變快→快、變慢→慢；英文 Louder/Quieter/Faster/Slower → Loud/Quiet/Fast/Slow
- 日文原本就是狀態形（強く / 静かに / 速く / 遅く），不動
- 預設格子存的是文字快照，已存過 localStorage 的舊標籤不會自動更新，故加 v4 遷移，只改寫與 v3 自動標籤完全相同的 label，使用者自訂字串不動

### Session Guide：四槽指令文法與 START 按鈕

- 指令改為四槽組句：經過多久（可省略）+ 馬上或逐漸（可省略）+ 做什麼（必填）+ 然後做什麼（可省略）
- 槽 1 語意由槽 2 決定：配「馬上」為延遲（倒數），配「逐漸」為期間（漸變）
- 槽 4 在第一段結束瞬間執行，自身不帶時間與漸變
- 「逐漸」未選小節數時拒送並提示，句子保留不清空
- 新增「停止」動作格；不帶時間即為急停
- 句子以整句模板 `sent_now / sent_after / sent_grad / sent_then` 組出，三語各自語序，非片段串接
- 加回 START：組好句子才送出，槽 3 未填時為停用（虛線邊 + 灰字），送出後清空
- 移除 4 秒回收窗全套機制（RECENT_MS / revokeRecent / renderPending / pendingbar / flashend），無死碼
- `#main` 拆為可捲的 `#mainscroll` + 不捲的 `#composebar`，START 在 390×600 不被擠掉
- 資料遷移至 v3，v1 與 v2 各自一次性升級

### 修正

- `LEGACY_MOD_TPL` 宣告在 `S` 之後，`loadCells()` 建構期取到 undefined 而拋錯，被大 try/catch 吞掉導致自訂格子靜默重置。模板移入函式體，try/catch 縮到只包 storage 讀取與 JSON.parse

### Session Guide：速度漸變與格子組合模型

- 格子改為兩區：修飾格（立刻 / 逐漸 N 小節 / N 小節後）+ 動作格（變吵 / 變安靜 / 變快 / 變慢 / SOLO / 回主題 / 結尾 / 自由）
- 三條操作路徑：修飾→動作、單點動作（立刻）、動作→修飾（4 秒內可改送，撤回原指令）
- 舊格式 localStorage 一次性遷移，`sg_cells` 由陣列升為 `{v:2, cells:[...]}`，自訂文字保留
- 速度漸變：變快 / 變慢帶百分比（預設 ±10%），可搭配三種修飾
- 時基改為積分解析解：BPM 對時間線性時累積拍數為時間的二次式，反解取數值穩定形式 `τ = 2β/(b+√(b²+4aβ))`
- 節拍器、click 前瞻排程、倒數與漸變小節換算全部改走 `beatAt()` / `timeOfBeat()`，無殘留固定 beatDur
- 速度類指令僅 host 可發，非 host 明確拒絕並提示

### 修正

- `needMigrateSave` 宣告位置在 `S` 之後，hoist 導致遷移結果從未寫回 localStorage
- 倒數對齊小節線時前導不足一拍會讓 4 小節倒數瞬間顯示 5，改為 clamp

### Session Guide：角色權限與漸變指令

- 權限與網路端點分離：`S.role` 維持網路角色，新增 `S.canCue` 權限旗標
- 加入時可選「可下指令 / 只跟隨」並填暱稱，主畫面可中途切換（交棒）
- host 為唯一狀態權威：conductor 送請求，host 套用後廣播，startAt 由 host 蓋章
- BPM 與拍號僅 host 可改，非 host conductor 顯示唯讀狀態列
- 新增第三種格子型別 ramp（漸強 / 漸弱 + N 小節），全螢幕持續進度顯示，與倒數互斥
- 新增訊息型別 `ramp` / `rampcancel`，`sync` 加帶 ramp 供中途加入者接上
- 修正 `update()` 內區域變數 `t` 遮蔽翻譯函式 `t()` 導致的 TypeError
- 介紹頁 features 新增 ramp 與 roles 兩項三語說明

---

## 2026-08-01

### 新增 Session Guide

- 新增 sessionguide.html：作品介紹頁（六張截圖 thumb strip、功能介紹、技術資訊）
- 新增 sessionguide-app.html：樂團即興指揮 Web 應用程式（原 sessionguide.html 改名）
- software.html 新增 Session Guide 列表項目
- i18n.js 新增 sessionguide 三語翻譯（desc / intro / launch / features）
- App 本身內建三語切換（中 / EN / JP），支援 `?lang=` 參數
- 開源程式碼位置：`OpenSource/SessionGuide/index.html`（單檔自包含）

### 技術架構

- 連線：WebRTC 點對點（PeerJS），4 字元房號；leader 廣播 JSON，follower 定期 ping/pong 校時
- 節奏：Tap tempo（近 4 次間隔平均），拍號 4/4、3/4、6/8、7/8、5/4
- 節拍器：純視覺圓點（主畫面與倒數畫面各一組），第一拍 accent 色，AudioContext click 音可選
- 指令：自訂格子存 localStorage，即時閃示型與小節倒數型兩種
- 倒數：依時間戳本地推算，最後一小節紅色警示，歸零閃示指令
- 視窗：`100dvh` 處理 iOS Safari 動態工具列，主欄整體可捲動
- 其他：Wake Lock 螢幕常亮、本地離線模式

---

## 2026-06-19

### 首頁文案調整

- 刪除 hero tagline「對藝術嚴謹，對人生溫柔 / Strict with art, gentle with life / 芸術に厳しく、人生に優しく」
  - 移除 index.html 中 `<span class="v7__description">` 整行
  - i18n.js 三語 `hero.description` 改為空字串（保留 key）
  - index.html `<meta name="description">` 同步移除該句
- Software 區塊描述改為「自製應用程式 / Original applications / オリジナルアプリケーション」（原為「VCV Rack 模組與自製應用程式」）

---

## 網站更新指南

### 架構概覽

- 純靜態網站（HTML + CSS + JS），無框架、無建置步驟
- 部署：push 到 `main` → GitHub Actions 自動部署至 GitHub Pages
- 域名：`madzine.work`（CNAME 設定在 repo 根目錄）
- 部署後瀏覽器若未更新，按 `Cmd + Shift + R` 強制重新整理

### 檔案結構

```
index.html              首頁
works.html              作品總覽（分類連結 + Utsurobune 獨立項目）
works-music.html        音樂作品
works-performance.html  現場演出（依時間倒序）
works-audiovisual.html  影像作品
works-interactive.html  互動裝置
works-tutorial.html     教學
software.html           軟體總覽
visual-feedback-machine.html      VFM 介紹頁
visual-feedback-machine-app.html  VFM Web 應用程式
artist-talk-translator.html       ATT 介紹頁
artist-talk-translator-app.html   ATT Web 應用程式
contact.html            聯絡
open-call.html          Open Call（徵件公告）
js/i18n.js              三語翻譯（zh-TW / en / ja）
js/main.js              共用功能（深色模式、語言切換）
css/tokens.css          設計 token（顏色、字體、間距）
css/style.css           共用樣式
assets/                 圖片、Logo
```

### 新增作品的步驟

1. **決定分類**：放在哪個頁面（works-music / performance / audiovisual / interactive）或 works.html 獨立項目
2. **HTML**：在對應頁面的 `.works-v1__list` 中新增一筆 `<a class="works-v1__row">`
   - `data-preview="KEY"` 對應 hover 預覽圖的 key
   - 年份放在右側：`<span class="works-v1__row-year">2025</span>`
   - YouTube 連結格式：`https://youtube.com/watch?v=VIDEO_ID`
3. **預覽圖**：在同頁的 `#works-preview` 中新增 `<img data-key="KEY" src="https://img.youtube.com/vi/VIDEO_ID/hqdefault.jpg">`
4. **翻譯**（如需要）：在 `js/i18n.js` 的三個語言區塊中各新增對應的翻譯 key
5. **推送**：commit → push，等 GitHub Actions 部署完成（約 20 秒）

### 現場演出排序規則

- 依時間倒序（最新在前）
- 有明確日期的以日期為準，有 Day 編號的以 Day 大小為準
- 無日期的依位置推估年份

### 注意事項

- 每頁的 CSS 是內嵌在 `<style>` 中，非共用檔案（除 tokens.css 和 style.css）
- 手機版（640px 以下）隱藏年份標籤和分隔符號 `/`
- i18n.js 有三個獨立的語言物件，新增翻譯時三個都要更新

---

## 2026-04-19

### Artist Talk Translator v2.7

- 外接麥克風熱插拔卡黃燈修正：`devicechange` 事件 + 500ms debounce + 重建 `MediaStreamAudioSourceNode`，保留 AudioContext/worklet/ws 不中斷
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

### Artist Talk Translator v2.6

- 連續說話無法開始翻譯修正：`commit_strategy=manual` + 客戶端 RMS VAD（靜音 1.5s）+ 12s 時間上限
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

### Artist Talk Translator v2.5

- Session 靜默停止修復：WebSocket 健康狀態機、自動重連（exponential backoff）、手動重連按鈕、連線狀態燈、統一 `[WS]` log
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

### Artist Talk Translator v2.4

- 自動捲動至最新片段修正（IntersectionObserver async 時機問題 → 改同步判斷 + double rAF）
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

### Artist Talk Translator v2.3

- 長時間 session 凍結修正（增量 DOM、ring buffer、content-visibility、scroll observer、token refresh overlap）
- 重複翻譯修正（`committed_transcript` vs `committed_transcript_with_timestamps`）
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

---

## 2026-04-14

### 新增 Visual Feedback Machine

- 新增 visual-feedback-machine.html：作品介紹頁（截圖、功能介紹、技術資訊、Liora 協作連結）
- 新增 visual-feedback-machine-app.html：即時混沌音訊處理 Web 應用程式
- software.html 新增 Visual Feedback Machine 列表項目
- i18n.js 新增 vfm 三語翻譯（介紹、功能列表）
- Launch App 按鈕改為 target="_blank" 開新頁面（同時修正 Artist Talk Translator）

### 技術架構

- 音訊：Web Audio API（ScriptProcessorNode），mic → delay (feedback) → granular engine → BPF → output
- 雙 Chaos 來源：Lorenz attractor（σ=10, ρ=28, β=8/3）/ 相機輪廓偵測（Sobel + Moore neighbor tracing）
- 三通道獨立 Chaos 映射：A（BPF 頻率 + grain position）、B（delay time）、C（grain size + density）
- 影像處理：Canvas 2D，160×120 解析度，轉角角度作為 chaos 訊號
- 視覺化：Lorenz x-z 相空間蝴蝶圖 / 輪廓掃描動態預覽
- UI：深灰主題、兩欄佈局、HUE 色輪強調色、三語介面（繁中/EN/JP）、hover 三語說明書
- 協作：Liora（https://www.instagram.com/mono_vnvn/）

---

## 2026-04-13

### 新增 Artist Talk Translator

- 新增 artist-talk-translator.html / artist-talk-translator-app.html / audio-processor.js
- software.html 新增列表項目、i18n.js 新增三語翻譯
- 初版為 macOS native（Swift / SpeechAnalyzer）；跨平台需求改 Web 版
- 詳見 [artist-talk-translator-devlog.md](artist-talk-translator-devlog.md)

---

## 2026-04-11

### 新增 Dance Sound Design 頁面與區塊

- 新增 works-dance.html：14 件舞蹈聲音設計作品（2017-2026），含雲門 2、施旻雯、Cristina Negucioiu、AKIYO、工藤丈輝合作
- works.html 新增 Dance Sound Design 獨立區塊（與 Residency 同格式），11 件作品
- 高美館演出拆分為三場具體紀錄：造音（2021 獨演）、虎來跳舞（2022 舞蹈音樂設計）、無聲to有聲（2023 與雲門舞者邱怡文＋施旻雯）
- i18n.js 新增 dance 三語翻譯

### 新增 Research 區塊與三篇論文 HTML 頁面

- works.html 新增 Research 獨立區塊，列出三篇研究論文
- research-worldrhythm.html：WorldRhythm 跨文化節奏生成論文（英文）
- research-worldrhythm-ja.html：日文版
- research-worldrhythm-zh.html：中文版
- research-jazzarchitect.html：JazzArchitect 爵士和聲生成論文（英文）
- research-jazzarchitect-ja.html：日文版
- research-jazzarchitect-zh.html：中文版
- research-microtuning.html：世界微分音系統研究（中文原文）
- research-microtuning-ja.html：日文翻譯版
- i18n.js 新增 research 三語翻譯
- 論文頁面使用 paper__ 系列 CSS class，content-narrow 寬度，適合長文閱讀

### 論文頁面語言切換

- 底部語言按鈕（中 EN JP）點擊後跳轉到對應語言版本的論文頁面
- 頁面載入時自動偵測 localStorage 中的語言設定，若與當前頁面語言不符則自動跳轉
- 解決「在日文模式下點進英文版論文需手動切換兩次」的問題

### 修正

- research-jazzarchitect 三個語言版本缺少 bottom-bar CSS，導致底部欄位靠左
- works.html Dance 區塊時間排序修正（2023 年兩筆排在一起）
- works.html Dance 區塊 data-i18n 屬性位置修正（從 `<a>` 移到 `<h2>`）
- research-microtuning.html title 從英文改為中文

---

## 2026-04-03

### modules.html 配色更新與模組新增

- 配色從狐色 Kitsune `oklch(0.64 0.09 70)` 改為藤色 Fuji `oklch(0.65 0.06 295)`，與 Edo Twilight 設計語言更協調
- 分類 header 漸層終點更新為 `oklch(0.72 0.07 295)`
- card hover shadow 從粉紅色 `rgba(255,107,157,0.25)` 改為藤色半透明 `oklch(0.65 0.06 295 / 0.20)`
- 新增 UniRhythm（32HP 寬卡）和 Portal（8HP）模組卡片至 Signature 分類
- i18n.js 新增 UniRhythm 和 Portal 三語翻譯（zh-TW / en / ja）
- modules.html 新增返回連結（← 返回），與其他軟體分頁一致

---

## 2026-03-25

### 網站上線

- 建立 MADZINE 官方網站，部署至 GitHub Pages
- 自訂域名 `madzine.work`
- 新增 GitHub Actions 自動部署 workflow

### 修正

- 修正手機版首頁無法捲動的問題
- 修正 VCV Rack 教學播放清單連結錯誤

### 課程講義下載

- contact.html 與 works-tutorial.html 新增課程講義下載連結（Dropbox）
- 新增三語翻譯 key：`contact.course.handout`、`tutorial.handout`、`tutorial.handoutDesc`
- 修正 course i18n 結構，改用巢狀物件以符合翻譯系統格式

### i18n 翻譯問題排查

- 新增的翻譯 key 在線上顯示為原始 key 字串
- 調查發現：部署實際已成功，問題出在瀏覽器快取與 CDN 延遲
- GitHub Pages 的 `https_enforced` 為 `false`，HTTP/HTTPS 版本可能不一致

### 移除 Dropbox 標示

- 三語翻譯移除「(Dropbox)」/「（Dropbox）」文字
- HTML fallback 文字同步更新
- 連結維持指向 Dropbox

### 啟用 HTTPS

- 透過 GitHub Settings → Pages 重新設定自訂域名，觸發 SSL 憑證簽發
- 啟用 Enforce HTTPS，http 自動導向 https

### 新增作品：Utsurobune

- works.html 新增 Utsurobune（2025）作為獨立作品項目，連結至 YouTube
- 新增三語翻譯（zh-TW / en / ja）至 i18n.js
- hover 預覽圖使用 YouTube 縮圖

### 右側年份標籤

- works.html、works-music.html、works-performance.html 新增右對齊年份標籤
- 音樂作品頁：年份從標題內 `<small>` 移至右側獨立 span
- 現場演出頁：全部 35 筆演出加上年份標籤
- 作品總覽頁：各分類加上年份範圍，Utsurobune 年份移至右側
- 手機版（640px 以下）隱藏年份標籤

### 現場演出排序

- works-performance.html 依時間倒序重新排列（最新在前）

## 2026-12-18 MADO 下載改由官網提供

- MADO 0.2.1 的 DMG、Windows 安裝程式、三語說明書放進 assets/downloads/，下載按鈕不再連 Dropbox。
- 按鈕拆成三顆：macOS、Windows、說明書；三語新增 downloadWin、manual。

## 2026-12-19 EZ Tuber Windows 0.2.0
- 官網 Windows 下載換成 `assets/downloads/EZTuber-v0.2.0-Windows-Setup.exe`（68,577,171 bytes，來源 Dropbox MADZINE_APPs，2026-12-19 01:30），刪除 0.1.0；版本欄改 Windows 0.2.0。內容依 EZTuber repo claude/windows-port fc123fe 的 windows/README.md：逐字稿、英日翻譯、字幕檔、錄完修改字幕。

## 2026-12-20 MADO 0.2.2

- macOS DMG 換成 0.2.2（已公證），說明書換成 0.2.2 版，頁面版本欄改 v0.2.2。
- Windows 安裝程式仍是 0.2.1：0.2.2 的變更只在 Windows 圖示，需在 Windows 上重打包。
- 同日追加：Windows 安裝程式換成 0.2.2（PC 端製作）。
- Windows 0.2.2 安裝程式：PC 上由 MADO `d9fc347` 重新 `cargo build --release`，Inno Setup 編譯，74,397,472 bytes；`MADO-v0.2.1-Windows-Setup.exe` 已移除，`mado.html` Windows 下載連結改 0.2.2 檔名。
- PC 安裝驗證：登錄版本 0.2.2、exe 圖示圓環外透明、可開啟、相機畫面持續更新、影片解碼元件齊全；影片未實際拖檔播放。
- 部署：GitHub Actions「Deploy to GitHub Pages」成功；madzine.work 上的 0.2.2 安裝檔回應 200、大小與本機檔一致，mado.html 連結為 0.2.2。

## 2026-12-20 MADO 0.2.3

- macOS DMG（已公證）與 Windows 安裝程式換成 0.2.3（滑鼠靜止 1 秒隱藏工具列與游標），說明書換 0.2.3 版，版本欄改 v0.2.3。
- 同日追加：使用者確認 0.2.3「可以了」，Mac 與 Windows 版皆已上線。

## 2026-12-30 Calligram Video 線上版（周穆作品頁）

- 新增 `calligram/`：Calligram Video 瀏覽器版（WebGL2 + ES modules，無建置）。原始碼在 `calligram_video_rust/web/`，部署時整個複製進來。
- 輸入：手指／滑鼠拖曳推字、陀螺儀傾斜（iOS 需點按授權）、相機鏡像（MediaPipe tasks-vision 1.5.0，selfie_segmenter 去背 + blaze_face_short_range 臉部偵測，模型放 `calligram/assets/models/`，wasm 由 jsDelivr 載入，開相機時才下載）。只有臉會推字。
- 聲音：照 HORITOMO 影像發聲規則（F 利底亞、正弦、AudioWorklet），只有被觸控／傾斜／臉推動的字會發聲，固定門檻。預設音長 150 ms、最低音 C6。
- 面板：三語、旋鈕、點面板外收起；設定存 localStorage `calligram_video_web.settings.v1`。
- `work-mu.html` 加「線上版本」區塊（三語，i18n `works.mu.online.*`），按鈕開新分頁到 `calligram/`。
- 最初放在不公開路徑 `35396bb037df/calligram/`（noindex），已移到 `calligram/` 並移除 noindex，舊路徑 404。
- 未驗證：iPhone Safari / Android 實機的聲音、相機去背與臉部偵測速度。只在電腦 headless Edge 以假相機測過。
- 未做：把字念出來（TTS）作為聲音選項，使用者決定暫緩。
