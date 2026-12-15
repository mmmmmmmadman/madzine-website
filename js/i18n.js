/**
 * MADZINE i18n - 三語切換系統
 * 支援：繁體中文 (zh-TW)、英文 (en)、日文 (ja)
 */
const I18N = {
  currentLang: 'zh-TW',

  translations: {
    'zh-TW': {
      nav: {
        home: '首頁',
        works: '作品',
        software: '程式',
        contact: '聯絡',
        opencall: 'Open Call'
      },
      hero: {
        title: 'MADZINE',
        subtitle: 'Audio. Visual. Programming',
        description: ''
      },
      section: {
        works: {
          title: '精選作品',
          desc: '音樂、聲音裝置與現場演出',
          more: '查看全部作品'
        },
        software: {
          title: '程式作品',
          desc: '自製應用程式',
          more: '查看全部軟體',
          filter: {
            empty: '沒有符合條件的作品'
          }
        },
        contact: {
          desc: '合作洽談與社群連結'
        },
        opencall: {
          desc: '2027 Taiwan Tour 藝術家徵選'
        }
      },
      software: {
        vcv: {
          title: 'VCV Rack 模組',
          desc: "VCV Rack 用的模組，用來合成鼓聲、產生節奏、混音和擺放聲音位置",
          browse: '瀏覽完整模組說明書',
          count: '39 個模組，6 大分類'
        },
        apps: {
          title: '應用程式',
          desc: '自製音訊工具與創作軟體'
        }
      },
      apps: {
        visionmod: {
          name: 'Vision MOD',
          desc: "即時影像合成器，用一個畫面或聲音去改變另一個畫面",
          platform: 'macOS, Windows',
          manual: '使用手冊',
          appstore: '前往 App Store',
          intro: 'Vision MOD 是一款即時視覺合成器，把模組合成器 Complex Oscillator 的概念帶進視覺領域：Modifier 素材提供動態，Carrier 素材是被這動態承載的影像，以一段素材去調變另一段素材，產生新的影音現象。去背只在素材源頭發生，之後每一站都維持去背狀態。<br><br>訊號流由主視窗的訊號流列表定義，Fundamental Vision 鎖在第一站作為素材源頭，其後可自由加入、排序、bypass、刪除模組：Stable Diffusion、Chromascope（八層，各層對應一條音訊輸入）、Minimalize、3D Object、3D Model（載入 OBJ 檔或使用內建幾何體）、Particle、Flow Warp、Feedback、Slow Motion，以及可載入 WGSL 外掛的 Plugin 模組（內建 12 個外掛）。同一種模組可加入多份並各自獨立串接，每個模組有自己的筆刷遮罩。<br><br>程式分析畫面輪廓與顏色、加上八軌音訊輸入與內建 LFO，產生調變訊號驅動內部參數，並可透過 CV Output 送出音訊介面與 MIDI 裝置，控制外部硬體。支援 MIDI 的推桿可用 MIDI Learn 綁定硬體控制器。專案檔包含全部參數、MIDI 對應、筆刷遮罩與視窗位置。macOS 使用 Stable Diffusion 1.5 + ControlNet + Hyper-SD15 1-step LoRA，Windows 使用 Stream Diffusion + CUDA／TensorRT。Mac App Store 版與 Windows 版同源碼。',
          features: {
            pipeline: '模組化訊號流，自由排序、bypass，同種模組可加入多份',
            modulation: '畫面、八軌音訊與內建 LFO 驅動的調變系統，MIDI Learn 對應硬體控制器',
            ai: 'macOS Stable Diffusion 1.5 / Windows Stream Diffusion',
            effects: 'Chromascope、Minimalize、3D Object、3D Model、Particle、Flow Warp、Feedback、Slow Motion',
            plugin: 'WGSL 外掛模組，內建 12 個外掛，可自行撰寫',
            cvmidi: 'CV／MIDI 輸出控制外部設備',
            crossplatform: 'Mac App Store 上架，macOS 與 Windows 共用 Rust + wgpu 同一份程式碼'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "一個 app 內含六個 AUv3 外掛，在支援 AUv3 的音樂軟體裡使用",
          platform: 'iOS, iPadOS, macOS',
          appstore: '前往 App Store',
          intro: 'MADZINE AU Bundle 是一個 app，內含四個 AUv3 外掛，在宿主中顯示為六個項目：MOD HUB（MIDI 版、CV 版）、Universal Rhythm（MIDI 版、內建鼓組版）、ChaosTrio、Oscilloscope。需要支援 AUv3 的宿主 app。<br><br>MOD HUB 是 CV / MIDI Modulation 訊號產生器，移植自 HONKI app。內含 8 stage MARF 風格音序器（A / B 兩組，可 CROSSFADE）、六個 LFO，以及 DRAW 手繪後可再修改的波形；mixer 把各來源混合送到四個輸出。MIDI 版送出 MIDI CC 與音符，並有 SCALE 量化；CV 版以音訊速率輸出控制訊號。<br><br>Universal Rhythm 是移植自 VCV Rack 與 HONKI 的 MADZINE 招牌節奏工作站。四個角色（Timeline / Foundation / Groove / Lead）、九個軌道，九種節奏風格可任意指定給四個角色。每一步可調整 velocity、probability、decay、ratchet，也可鎖定音符。MIDI 版在 MIDI channel 10 送出音符；鼓組版內建鼓聲，sampler 可讀取音訊檔、切片並以粒子合成播放，MULTI-OUTPUT 可分軌送到宿主的不同聲道。<br><br>ChaosTrio 是三個 slot 同時運作的複合效果器。每個 slot 可選 DELAY（Delay / Reverb）、weiii Documenta（移植自 VCV Rack 的取樣粒子效果器）、KARPLUS（基於 Karplus Strong 合成法的 Reverb）。slot 之間有五種接法，位置可更換；每個效果有自己的 mix、level 與 chaos 量，以 Lorenz chaos 調變。畫面分 SIMPLE / FULL 兩種。<br><br>Oscilloscope 包含示波器（含 trigger）、頻譜（可載入參考曲線），以及 FOURIER BOX：以 3D 示波器顯示波形與泛音的關聯。三個面板可拖曳換位置，音訊直通。<br><br>四個外掛都內建英文、繁體中文、日文說明模式，點到的功能會顯示說明；可切換黑底 / 白底並選擇主要配色；參數可被宿主 automation 與 MIDI CC 控制。',
          features: {
            format: '一個 app 內含四個 AUv3 外掛，在宿主中顯示為六個項目',
            modhub: 'MOD HUB：8 stage 音序器（A / B 兩組 + CROSSFADE）、六個 LFO、DRAW 手繪，混合送到四個輸出（MIDI 版 / CV 版）',
            unirhythm: 'Universal Rhythm：四角色、九軌道、九種節奏風格，單步調整 velocity / probability / decay / ratchet（MIDI 版 / 內建鼓組版）',
            sampler: '鼓組版 sampler：讀取音訊檔、切片、粒子合成播放，MULTI-OUTPUT 分軌輸出',
            chaostrio: 'ChaosTrio：三個 slot，DELAY / weiii Documenta / KARPLUS，五種接法，Lorenz chaos 調變',
            oscilloscope: 'Oscilloscope：示波器、頻譜參考曲線、FOURIER BOX 3D 顯示，音訊直通',
            help: '英文 / 繁體中文 / 日文說明模式',
            theme: '黑底 / 白底，可選主要配色',
            automation: '參數可被宿主 automation 與 MIDI CC 控制'
          },
          tech: {
            format: '格式',
            platformDetail: 'iOS / iPadOS、macOS（皆已上架）',
            requirementLabel: '需求',
            requirement: '支援 AUv3 的宿主 app'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "3D 空間混音器，把最多 64 軌聲音擺進空間，分配到最多 64 個輸出點",
          subtitle: '3D 空間混音器',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPad / macOS',
          appstore: '前往 App Store',
          manual: '使用手冊',
          supportTitle: '支援與隱私權',
          supportLink: '支援與聯絡',
          privacyLink: '隱私權政策',
          requirements: '系統需求',
          requirementsValue: 'macOS 14 以上 / iPadOS 17 以上（只支援 iPad，不含 iPhone）',
          intro: 'DECA PYRAMID 是 iPad 與 macOS 上的 3D 空間混音器，與 HATAKEN 合作開發。每軌的聲源在三維空間中有 X、Y、Z 位置，程式以 VBAP（Vector Base Amplitude Panning）依位置把聲音分配到各個輸出點。軌道數可從 1 加到 64，預設 1 軌，以 ADD TRACK 新增，每軌可刪除。<br><br>輸出點可從 1 加到 64，預設 8 點，位於立方體的八個頂點。在 3D 總覽按 EDIT 開啟 OUTPUT EDITOR，可在等距投影上拖曳移動輸出點、新增或刪除輸出點，每點有 OUTPUT LEVEL 旋鈕；RESET 把 1 至 8 點放回立方體位置。每軌的 OUTPUT 清單以 USE 勾選框決定這一軌送往哪些輸出點，INVERT 勾選框設定 ALL 送出時的極性。<br><br>每軌有 X、Y、Z、FILTER、SEND A、SEND B、ALL 旋鈕。FILTER 往左為低通、往右為高通；ALL 把聲音等量送到每個輸出點，疊加在 VBAP 輸出之上。LEVEL 推桿雙擊回到 0.7，VU 表分 pre 與 post。RETURN A、RETURN B 各有 LEVEL 與 FILTER，另有 MASTER 旋鈕。<br><br>X、Y、Z 三軸各自選擇 LFO 模式：MANUAL、SEQUENCER、RANDOM、ROTATE，參數有 SPEED、SMOOTH、AMOUNT、SEQUENCER SPEED 與 HOME。按下 PAN RECORD 後在 3D 視圖拖曳聲源即錄下移動路徑，按 STOP 停止後三軸切換為 SEQUENCER 循環播放這條路徑。標題列的 ACCENT HUE 色相環可改變介面主色，中央上下拖曳調整飽和度。<br><br>macOS 版可在設定中把每個輸出點、SEND A / B、各軌輸入與 RETURN 指定到任一音訊裝置的任一聲道，可同時使用多台介面。iPad 版使用一台 USB 音訊介面，聲道對應固定。設定可存成預設檔，並在設定畫面載入或刪除；目前狀態也會自動儲存。DSP 核心以 C++17 撰寫，介面以 Swift / SwiftUI 撰寫。',
          captions: {
            macMain: 'macOS：軌道與 3D 總覽',
            macOutputs: 'macOS：輸出點',
            macSettings: 'macOS：設定與音訊路由',
            ipadMain: 'iPad：軌道與 3D 總覽',
            ipadOutputs: 'iPad：輸出點',
            ipadSettings: 'iPad：設定'
          },
          support: {
            title: '支援',
            contactTitle: '聯絡方式',
            contactBody: '使用上遇到問題或有建議，請以電子郵件聯絡，通常在 48 小時內回覆。',
            faqTitle: '常見問題',
            q1: '如何連接音訊介面？',
            a1: 'macOS：按標題列的齒輪開啟設定，把每個輸出點、SEND A、SEND B、各軌輸入與 RETURN A / B 指定到任一裝置與聲道，可同時使用多台裝置；新接上的裝置按 Refresh Devices 重新列出。<br><br>iPad：接上一台 USB 音訊介面，聲道對應固定如下。輸入 1 至 8 為軌道 1 至 8，9 至 10 為 RETURN A，11 至 12 為 RETURN B，13 以後為軌道 9 至 64。輸出 1 至 8 為輸出點 1 至 8，9 為 SEND A，10 為 SEND B，11 以後為輸出點 9 至 64。',
            q2: '什麼是 VBAP？',
            a2: 'Vector Base Amplitude Panning，依聲源在三維空間中的位置，把聲音以不同音量分配到各個輸出點。DECA PYRAMID 預設 8 個輸出點位於立方體頂點，可在 OUTPUT EDITOR 移動、新增或刪除，最多 64 點。',
            q3: '如何增加或刪除軌道？',
            a3: '按標題列的 ADD TRACK 新增軌道，最多 64 軌，標題列顯示目前軌數。每軌的 DELETE 在確認後刪除該軌，後面的軌道依序往前遞補；至少保留 1 軌。',
            q4: '如何編輯輸出點？',
            a4: '在 3D 總覽按 EDIT 開啟 OUTPUT EDITOR：拖曳移動輸出點、ADD OUTPUT 新增、DELETE OUTPUT 刪除（至少保留 1 點），每點有 OUTPUT LEVEL 旋鈕。按 RESET 把 1 至 8 點放回立方體位置。每軌的 OUTPUT 清單以 USE 勾選框選擇送往哪些輸出點。',
            q5: '每軸 LFO 如何運作？',
            a5: '點軌道上的 LFO 摘要區開啟設定視窗。X、Y、Z 三軸各自選擇 MANUAL、SEQUENCER、RANDOM 或 ROTATE，並分別調整 SPEED、SMOOTH、AMOUNT 等參數；ALL 列可一次設定三軸。',
            q6: '如何錄製空間移動路徑？',
            a6: '按軌道上的 PAN RECORD 開始錄製，按鈕變為 STOP。在 3D 視圖拖曳移動聲源，完成後按 STOP。錄到路徑時，三軸自動切換為 SEQUENCER 循環播放。',
            q7: '如何調整軌道音量？',
            a7: '拖曳每軌的 LEVEL 推桿。macOS 版推桿在軌道內，iPad 版在軌道兩側。雙擊推桿回到預設值 0.7。',
            q8: '如何改變介面顏色？',
            a8: '點標題列齒輪旁的色塊開啟 ACCENT HUE 色相環。拖曳外環改變主色，各軌顏色跟著變動；在中央圓上下拖曳調整飽和度。',
            q9: '系統需求',
            a9: '<ul><li>macOS 14 以上</li><li>iPadOS 17 以上（只支援 iPad，不含 iPhone）</li><li>使用多個輸出點時需要多聲道音訊介面</li></ul>'
          },
          privacy: {
            title: '隱私權政策',
            updated: '最後更新：2026 年 12 月 8 日',
            s1Title: '概述',
            s1Body: 'DECA PYRAMID 是 MADZINE 與 HATAKEN 合作開發的 3D 空間混音器。本政策說明 DECA PYRAMID 如何處理你的資料。',
            s2Title: '資料收集',
            s2Body: '<p>DECA PYRAMID 不收集、傳輸或儲存任何個人資料：</p><ul><li>音訊訊號完全在你的裝置上處理，不會錄音、上傳或傳送到任何伺服器。</li><li>麥克風與音訊輸入權限只用於即時音訊輸入處理，不儲存錄音。</li><li>預設檔與設定儲存在裝置本機，不使用雲端同步。</li><li>音訊路由設定保留在你的裝置上，不對外分享。</li></ul>',
            s3Title: '第三方服務',
            s3Body: 'DECA PYRAMID 不使用任何第三方分析、廣告或追蹤 SDK。',
            s4Title: '使用者控制',
            s4Body: '<ul><li>麥克風權限可隨時關閉：Mac 在「系統設定 &gt; 隱私權與安全性 &gt; 麥克風」，iPad 在「設定 &gt; 隱私權與安全性 &gt; 麥克風」。</li><li>預設檔可在 App 的設定畫面刪除。</li><li>在 iPad 上刪除 App，會一併移除其預設檔與設定。</li><li>在 Mac 上，預設檔與設定保存在 App 的容器資料夾（~/Library/Containers/com.madzine.DECAPyramid），刪除此資料夾即可移除。</li></ul>',
            s5Title: '兒童隱私',
            s5Body: 'DECA PYRAMID 不收集任何使用者的資料，包括兒童。',
            s6Title: '政策變更',
            s6Body: '本政策若有更新，修訂版本會連同更新日期公布在此頁面。',
            s7Title: '聯絡方式',
            s7Body: '對本隱私權政策有任何疑問，請寄信至 <a href="mailto:mmmmmmmadman@yahoo.com.tw">mmmmmmmadman@yahoo.com.tw</a>。'
          }
        },
        jazzarchitect: {
          name: 'JazzArchitect',
          desc: '爵士和弦分析與音樂生成 AU 插件',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect 是一款基於規則的爵士和聲生成器，採用 Rohrmeier (2020) 提出的遞迴文法框架。程式以機率上下文無關文法（PCFG）為核心，透過 Tonic、Dominant、Subdominant 等非終端符號的遞迴展開與機率選擇，生成符合爵士和聲理論的和弦進行。系統內建三全音替代、二五進行、次屬和弦等爵士代理規則，生成結果在理論上具有正確的功能和聲結構。<br><br>程式支援 9 種爵士風格的參數化設定，涵蓋 Bebop、Hard Bop、Modal Jazz、Cool Jazz 等不同年代與流派。StyleVector 機制控制每種風格中各規則的生成機率權重，使用者可調整向量參數以混合不同風格的特徵。和弦進行生成後，系統自動執行聲部導引最佳化演算法，計算相鄰和弦之間最小聲部移動距離，確保聲部連接的流暢性。內建和弦合成引擎提供即時試聽功能。<br><br>程式同時提供 Standalone 應用程式與 Audio Unit v3 插件兩種形式。作為 AU 插件時，可在 Logic Pro、GarageBand 等 DAW 中作為 MIDI 生成器使用，輸出和弦的 MIDI 訊號至其他軌道。支援將生成的和弦進行匯出為 PDF 樂譜。C++ DSP 核心搭配 Swift UI 前端，支援 macOS 與 iOS。',
          features: {
            pcfg: '基於 PCFG 的爵士和弦進行生成',
            styles: '支援 9 種爵士風格',
            voicing: '聲部導引最佳化',
            synth: '和弦合成引擎',
            vector: '風格向量控制',
            pdf: 'PDF 樂譜匯出'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: '8 軌多拍號複合節奏機',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer 是一款 8 軌多拍號複合節奏機，從 HTML 版 TriRhythm 移植為原生 macOS/iOS 應用程式。程式的核心是基於最小公倍數（LCM）的多時鐘排程演算法，每軌可設定任意的節拍分割數。當多軌同時運行不同的分割設定（如 3:4:5 的組合）時，系統自動計算所有軌道的最小公倍數，以此作為完整週期的長度，在週期內精確排程每軌的觸發時間點，產生複合節奏 Pattern。<br><br>介面提供 Timeline 截面管理功能，使用者可將不同的節奏配置儲存為獨立的段落（Section），並將多個段落依序排列，組成完整的演奏結構。每個段落可設定不同的軌道分割、音色與音量參數。視覺化播放指標以動畫方式即時顯示各軌的當前節拍位置與觸發狀態，提供直觀的節奏視覺回饋。內建鼓音合成引擎產生音訊輸出，每軌可調整音高、衰減與音量。<br><br>程式同時提供 Standalone 應用程式與 Audio Unit v3 插件兩種形式，作為 AU 插件可載入 Logic Pro 等 DAW 中使用。支援 Ableton Link 協定，可與同一網路內的其他 Link 相容裝置進行節拍與速度同步。C++ DSP 核心搭配 Swift/SwiftUI 前端，支援 macOS 與 iOS 雙平台。',
          features: {
            tracks: '8 軌獨立分割設定（任意拍號，如 3:4:5）',
            lcm: '基於最小公倍數的同步網格',
            section: '時間軸段落管理',
            playhead: '視覺化播放指標',
            au: 'Audio Unit v3 插件支援',
            link: 'Ableton Link 同步'
          }
        },
        edgy: {
          name: 'Edgy',
          desc: "拍下器材，在照片上放推桿和按鈕，送出 MIDI 和 OSC，也能用手勢操作",
          platform: 'macOS, iOS',
          intro: 'Edgy 是一款 MIDI/OSC 控制器應用程式，支援 macOS 與 iOS。程式的主要功能是將實體設備的照片轉換為可操作的控制面板。使用者透過相機拍攝合成器、混音器或其他音訊設備，將照片設為背景後，在影像上方自由放置滑桿、旋鈕、按鈕等觸控控制元件，每個元件可獨立設定對應的 MIDI CC 編號或 OSC 位址。<br><br>程式整合 MediaPipe 手勢偵測引擎，支援即時的手部地標追蹤與手勢辨識，可將偵測到的手勢動作映射為 MIDI 訊號輸出。多點觸控功能允許同時操作多個控制元件。Grid 模式提供最多 200 個訊號的網格控制介面，每格可獨立設定為 Continuous（連續值）、Trigger（單次觸發）或 Gate（持續觸發）模式。Grid 的 X 軸與 Y 軸可分別設定不同的控制行為，實現二維控制映射。<br><br>所有控制訊號透過 MIDI 或 OSC 協定輸出至外部軟體與硬體裝置。預設檔管理系統支援儲存與載入不同的控制配置，透過 iCloud Drive 在裝置間同步預設檔。程式提供 10 種色彩主題供切換。支援 macOS 與 iOS 雙平台，使用 Swift/SwiftUI 開發。',
          features: {
            gesture: '即時手勢分析',
            canvas: '多點觸控畫布',
            grid: '可自訂格狀控制器（滑桿、圓形填充）',
            midi: 'MIDI / OSC 輸出映射',
            preset: '預設管理',
            gridxy: '格狀 X/Y 獨立模式',
            icloud: 'iCloud Drive 預設同步',
            themes: '10 種色彩主題'
          }
        },
        honki: {
          name: 'HONKI',
          desc: "8 軌 sequencer，內建音源和混音器，也能產生影像",
          subtitle: '8 軌 sequencer 與音源工作站',
          platform: 'iPad / macOS',
          appstore: '前往 App Store',
          manual: '使用手冊',
          intro: 'HONKI 是 iPad 與 macOS 上的 8 軌 sequencer 與音源工作站。每個 pattern 有 8 軌，1 至 4 軌為旋律軌、5 至 8 軌為鼓軌，每軌 8 個段落，可依序或隨機串接。每個段落可記住自己的音源設定，切換段落時音色一起切換。旋律軌有 TRACK DELAY，可將整軌的觸發延後 0 至 500 ms，開啟 SYNC 則改以 1/64 至 1 BAR 的拍值延後，MIDI OUT 與 CV OUT 一併延後。介面分為 MAIN、VOICE、MIXER、UTILITY、PERFORM、VISUAL 六個分頁。<br><br>每軌音源四選一：SYNTH 為 wavetable 振盪器；SAMPLE 支援切片、多取樣鼓組、即時錄音與粒子合成，SYNC LOOP 模式讓取樣循環跟隨 BPM 而不改變音高，每軌另有 8 格 MAGAZINE 可在演出中切換取樣；PHYSICAL 為共振器模型；AU 可載入 Audio Unit 樂器，並以 8 個 MACRO 旋鈕控制。鼓軌的 MULTI 鼓墊可選 LOOP 或 GATE 觸發模式，鼓組內建 Acoustic 套組，鼓編輯器每條 lane 可獨立靜音。<br><br>MIXER 有 8 個聲道條，每軌具三段 EQ、壓縮器與旁鏈、濾波器，以及 DELAY、REVERB、FX CHAIN 三組 send。FX CHAIN 為三段串聯的 send 效果，可放入粒子合成、KARPLUS 等效果；DELAY 的 TIME 旋鈕轉動時以磁帶式滑音改變音高，不會跳變。MASTER FX 可串接 Audio Unit 效果器。<br><br>UTILITY 有 8 段包絡 SEQUENCER、6 個 LFO 與 4 個 OUTPUT，OUTPUT 可經音訊介面輸出 CV。PERFORM 可自訂旋鈕、按鈕、推桿與 XY PAD 作為表演控件，長按控件可開啟 MOD ROUTE，將 SEQUENCER、LFO 與包絡即時疊加到參數上。同一個控件可同時送出 MIDI OUT，設定頻道與 CC 或 NOTE 後，操作內部參數的同時也驅動外部裝置。<br><br>PERFORM 右側固定欄有 GRID、TRACK、VOICE、SEND、EFFECT、LOOPER 六個分頁：GRID 為格狀觸發面；TRACK 為 8 軌的 LOCK、DENSITY、DECAY 推桿；VOICE 以推桿編輯所選軌的音源參數；SEND 為 8 軌的 send 與 aux bus 推桿；EFFECT 為效果器與 FX CHAIN 參數；LOOPER 可錄下 1、2、4 或 8 小節的 master 輸出，對 loop 做三段 EQ，並以 LIVE / LOOP 交叉推桿切換。側欄所有控件都可由 PERFORM 與 MIDI 指派。SETUP 可將實體鍵盤的任一按鍵指派到與 PERFORM MAPPING 相同的功能清單，含上一頁 / 下一頁切換，每個指派可選 MOMENTARY 或 LATCH。<br><br>UTILITY 的 SEQUENCER 曲線與 LFO 波形可直接徒手繪製，手繪 LFO 可加上 S&H / T&H 分段取樣。每軌 DECAY 包絡可作為 MOD ROUTE 調變來源。MIXER 每軌可送往 MASTER 或 A1 至 A3 三組 aux bus，各自對應音訊介面的實體輸出。SYNTH 振盪器直接以 wavetable 發聲，POSITION 最左為純正弦。<br><br>VISUAL 以攝影機、照片或影片為來源，經 CHROMASCOPE、PARTICLE、MESH、FEEDBACK 四個效果站處理，由音訊驅動，並可輸出到外接螢幕。控件支援 MIDI Learn 對應外部控制器；錄音可將 8 軌 stem 與 master 輸出為 WAV 檔。外部音訊可送進各軌，INPUT COMP 用來對齊外部輸入的回送延遲；CV 可輸出 CLOCK OUT 與 RESET OUT 脈衝，也可跟隨外部 CV clock 與 RESET IN。',
          captions: {
            main: 'MAIN：phrase 編輯器與段落串接',
            keys: 'MAIN：KEYS 模式',
            voice: 'VOICE：音源選擇與參數',
            mixer: 'MIXER：8 聲道條、send 與 master 效果',
            utility: 'UTILITY：8 段包絡 SEQUENCER、LFO 與 OUTPUT',
            perform: 'PERFORM：自訂表演控件',
            visual: 'VISUAL：音訊驅動影像'
          }
        },
        honkiexperiment: {
          name: 'HONKI Experiment',
          desc: "在畫面上畫線，轉成 CV 和 MIDI 送給合成器，最多 8 軌",
          subtitle: 'HONKI 的實驗聲響版本：手繪線條 CV 與包絡音序器',
          platform: 'iPad / macOS',
          appstore: '前往 App Store',
          manual: '使用手冊',
          intro: 'HONKI Experiment 是 HONKI 的實驗聲響版本，iPad 與 macOS 上的單機 App。介面分為 MAIN、MIXER、VISUAL 三個分頁。<br><br>MAIN 最多 8 軌，每軌是一條橫向畫布，由上到下排列，軌數少時畫布撐滿整個高度。在畫布上直接畫線，橫向為時間、縱向為電壓；同一軌可有多段不相連的線條，但同一時間點只有一個值，重畫時新線取代舊線，沒畫線的位置輸出 0 V。SPEED 設定畫面從左走到右一趟的時間（0.1 至 60 秒），每軌另有 /8 至 x8 共 15 檔速度倍率，各軌各自循環。OFFSET 對所有軌的線條加減電壓（±10 V）。<br><br>每軌可設定 THRESHOLD，線條由下往上穿越門檻時觸發 Decay 包絡，DECAY（10 至 2000 ms）、SHAPE 與 ATTACK（0.5 至 100 ms）可調，GLOBAL DECAY 一次設定所有軌。每軌可開啟 S&H 分段取樣，電壓範圍可切換 -10 至 +10 V 或 0 至 +10 V。每軌也可從 DRAW 切換為 EUCLID：以 LENGTH、FILL、SHIFT 產生歐幾里得節奏，每個擊點觸發包絡，每個擊點的包絡高度可在畫布上個別設定。<br><br>每軌的線條電壓（CV）與包絡（ENV）是兩路分開的輸出，可在 SETTING 指定到音訊介面的任一聲道。MIDI OUT 每軌可送 CC 與音符，送往虛擬 MIDI 來源或外部裝置。幾乎所有推桿與按鈕都支援 MIDI Learn，專案可存為 .honkiexp 檔。<br><br>MIXER 有 4 個聲道，每聲道有 GAIN、FILTER、旁鏈、PAN、MUTE、LEVEL 與 DIRECT OUT；MASTER 有 LIMITER DRIVE、音量與 RECORD，可將 4 軌 stem 與 master 錄成 32-bit float WAV 檔。另有 LOOPER（1、2、4 或 8 小節、三段 LOOP EQ、LIVE / LOOP CROSSFADE）與 DELAY（TIME L / R、FEEDBACK、MIX、CHAOS、RATE）。每個聲道的來源可選音訊輸入或 Audio Unit（樂器或 MIDI 效果器）：以一軌的 CV 為音高、一軌的觸發為音符，經量化（AMOUNT、OFFSET、SCALE、ROOT）後送往 AU；AU 視窗有 8 支 MACRO FADERS 與 GLIDE、MOD、SUSTAIN。<br><br>VISUAL 以攝影機、照片或影片為來源，經 CHROMASCOPE、PARTICLE、MESH、FEEDBACK 四個效果站處理，由 MIXER 4 個聲道的音訊驅動，並可輸出到外接螢幕；Mac 版另可開啟獨立的輸出視窗。',
          captions: {
            main: 'MAIN：多軌手繪線條畫布',
            euclid: 'MAIN：EUCLID 軌與擊點高度',
            mixer: 'MIXER：4 聲道、LOOPER 與 DELAY',
            au: 'AU 視窗：樂器、量化與 MACRO FADERS',
            visual: 'VISUAL：音訊驅動影像'
          }
        },
        trans3: {
          name: "Trans3",
          desc: "在 Mac 選單列翻譯文字、換算匯率，語言和幣別可以自己選，原始碼公開（MIT 授權）",
          subtitle: "Mac 選單列翻譯與匯率換算工具，免費下載，開源",
          platform: "macOS",
          download: "下載 macOS 版（DMG）",
          requirements: "系統需求",
          requirementsValue: "macOS 26 以上",
          captions: { translate: "翻譯視窗", menu: "選單列的語言與幣別設定", currency: "匯率換算" },
          intro: "Trans3 是在 Mac 選單列執行的翻譯與匯率換算工具，免費下載，介面為英文。按住 Command 與 Option 再放開，連續兩次，即可打開翻譯視窗；也可以點選單列的 Trans3 圖示，選「Open Translator」打開。<br><br>翻譯語言有三種，可在選單列 Trans3 圖示的「Language 1」「Language 2」「Language 3」子選單自選，共 13 種語言可選（繁體中文、簡體中文、英文、日文、韓文、法文、德文、西班牙文、義大利文、葡萄牙文、泰文、越南文、印尼文），預設為繁體中文、英文、日文。輸入的文字會翻譯成另外兩種已選語言；輸入的語言不在三種之內時，三種都會翻譯。每種語言最多列出三種譯法，譯法語氣或用法不同時附簡短說明，每個譯法可單獨複製。每個翻譯語言的標題列右側有「More」鍵，按下後可再取得最多三種與已列出譯法不重複的其他譯法，列在下方；沒有更多譯法時，按鍵顯示「No more」。日文譯文的漢字後面會用全形括號附上平假名讀音，例如「冷蔵庫（れいぞうこ）」；按「Copy」複製的是不帶讀音的譯文。輸入的原文是日文時不加讀音。翻譯需要電腦上已安裝 Claude Code，並以自己的 Claude 帳號登入，翻譯使用的是該帳號的額度。<br><br>輸入金額加幣別，例如「15000 JPY」，會換算成其他已勾選的幣別。換算幣別在「Currencies」子選單勾選，可複選，至少 2 種，共 13 種可選（JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB），預設為 JPY / TWD / USD / EUR。匯率每日更新，需要網路連線。<br><br>系統需求為 macOS 26 以上。快速鍵需要「輔助使用」權限，第一次使用時請在「系統設定 > 隱私權與安全性 > 輔助使用」開啟 Trans3。Trans3 會在開機登入時自動啟動。本程式已通過 Apple 公證（Developer ID）。<br><br>原始碼公開在 GitHub（github.com/mmmmmmmadman/Trans3），採用 MIT 授權。"
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "MADZINE 自用的 Mac 錄影程式，畫面、麥克風和電腦聲音各存一個檔，錄影時同步產生逐字稿",
          subtitle: "MADZINE 自用的 Mac 螢幕錄影程式，免費下載",
          platform: "macOS",
          download: "下載 macOS 版（DMG）",
          requirements: "系統需求",
          requirementsValue: "macOS 26 以上",
          caption: "錄影設定、混音推桿與逐字稿",
          intro: "EZ Tuber 是 MADZINE 自用的 Mac 螢幕錄影程式，免費下載。可錄整個螢幕或單一視窗；麥克風與電腦聲音各有推桿、靜音與音量表。<br><br>每次錄影會在輸出資料夾（預設為桌面）自動建立一個以日期時間命名的資料夾，內含只有畫面的影片、麥克風聲音 WAV、電腦聲音 WAV，以及字幕檔與逐字稿。影片與兩個 WAV 共三個檔起點相同，可在剪輯或編曲軟體中對齊開頭合併。<br><br>錄影時以 macOS 內建語音辨識即時產生逐字稿。逐字稿每一句都可在程式內直接修改；錄完後修改，會自動更新資料夾裡的字幕檔與逐字稿。<br><br>英文與日文字幕翻譯需要電腦上已安裝 Claude Code，並以自己的 Claude 帳號登入，翻譯使用的是該帳號的額度。沒有安裝時，錄影與原語言逐字稿照常運作。介面語言可切換 EN / JP / TW。<br><br>系統需求為 macOS 26 以上。第一次錄影時需允許「螢幕與系統錄音」與「麥克風」權限；開啟螢幕錄製權限後需要重新開啟程式。本程式已通過 Apple 公證（Developer ID）。"
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "樂團即興用的指揮工具，指令和剩下幾小節會同時顯示在每位團員的手機上",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'Session Guide 是為樂團即興與現場演出設計的瀏覽器工具。團長在手機上發出指令，所有團員的手機同步顯示，取代排練與演出中不易傳達的手勢與眼神。<br><br>團長建立房間後會得到一組四字元房號，團員輸入房號即可加入。連線透過 WebRTC 點對點建立，不需要伺服器轉送資料。另有本地模式，不連線也能單機當視覺節拍器使用。<br><br>速度以 Tap Tempo 敲擊設定，取最近四次間隔平均計算 BPM，並支援 4/4、3/4、6/8、7/8、5/4 五種拍號。節拍器為純視覺圓點，拍數對應拍號分子，第一拍以強調色標示，另可選擇開啟提示音。<br><br>指令由格子組成，分為可自訂文字的動作格、力度與速度三組；文字格可自行改字、新增與刪除，設定保存於瀏覽器。指令分兩種：即時指令按下後立刻在所有人畫面全螢幕閃示；小節數指令則進入倒數，剩餘小節以超大字顯示，最後一小節轉為紅色警示，歸零時閃示指令內容。<br><br>各裝置的節拍與倒數皆在本地依時間戳推算，不逐拍依賴網路，並以定期校時修正裝置間的時鐘差。介面為深色極簡設計，支援繁體中文、英文、日文，並在演出期間透過 Wake Lock 保持螢幕常亮。',
          features: {
            sync: 'WebRTC 點對點連線，四字元房號加入，無需帳號',
            tap: 'Tap Tempo 設定速度，全員同步',
            meter: '五種拍號：4/4、3/4、6/8、7/8、5/4',
            metronome: '圖像式節拍器，第一拍強調，提示音可選',
            cues: '指令以四個格子組句：經過多久、馬上或逐漸、做什麼、然後做什麼，按 START 送出',
            ramp: '漸變指令：橫跨數小節的漸強、漸弱、漸快、漸慢，全螢幕進度顯示',
            roles: '每人加入時可選可下指令或只跟隨，演出中可交棒',
            countdown: '小節倒數全螢幕顯示，最後一小節紅色警示',
            local: '本地模式，離線可當單機視覺節拍器',
            wakelock: 'Wake Lock 螢幕常亮，適合現場演出',
            multilang: '三語介面（繁中 / EN / JP）'
          }
        },
        watchnext: {
          name: 'WatchNext',
          desc: "選一個串流平台和地區，列出在那裡能看的電影和影集",
          platform: 'macOS, iOS',
          intro: 'WatchNext 是一款跨串流平台的電影與電視節目搜尋工具，支援 macOS 與 iOS。程式整合 TMDB API 的 Watch Providers 介面，可同時查詢 Apple TV、Netflix、Prime Video、Disney+ 等主要串流平台的內容目錄。使用者選擇特定平台與地區後，系統自動列出該平台在該地區可供觀看的所有電影與節目，支援依熱門度、評分、上映日期等多種維度排序。<br><br>搜尋結果同時顯示 TMDB 評分資訊，並透過 OMDb API 整合 IMDb 評分與 Rotten Tomatoes 新鮮度指數，提供三個評分來源的並列比較。Genre 分類篩選功能可將結果限定至特定類型。區域選擇支援全球 120 個地區，系統依據所選地區自動過濾各平台的可用內容，並將最近使用的地區置頂以加速切換。支援以電影名稱、演員或導演進行關鍵字搜尋。<br><br>收藏功能允許使用者標記有興趣的電影與節目，收藏資料透過 iCloud 在裝置間同步。介面支援英文、日文與繁體中文三種語言。程式使用 Swift/SwiftUI 開發，資料層採用 SwiftData。開源專案，以 MIT 授權於 GitHub 釋出。',
          features: {
            search: '多平台搜尋（Apple TV、Netflix、Prime Video、Disney+）',
            rating: 'IMDb / Rotten Tomatoes 評分比較',
            genre: '類型篩選',
            region: '地區選擇（120 個地區）',
            favorites: '收藏清單（iCloud 同步）',
            multilang: '多語言介面（EN / JA / ZH）'
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "把圖片或影片做成定格動畫，可用 AI 放大畫面和補幀",
          platform: 'macOS, Windows',
          intro: 'AnyAni 是一款定格動畫製作工具。可將圖片序列轉換為影片，也可匯入影片抽幀轉為定格動畫。支援逐幀縮放、位移、旋轉與色鍵去背，內建 Fade/Dissolve 轉場效果。<br><br>影片匯入功能支援 mp4、mov、avi、mkv、webm 等格式，依設定的 FPS 自動抽幀，可搭配播放速度控制（含反向播放）製作不同風格的定格動畫。內建 SNS 平台解析度預設（4K、YouTube、Reels/Shorts/TikTok、Instagram Feed 等），支援直式/橫式切換。<br><br>AI 超解析功能使用 Real-ESRGAN 模型，macOS 版透過 CoreML 驅動 Apple Neural Engine 加速（比傳統 Vulkan 快 2-6 倍），採用 512x512 分塊處理搭配重疊混合，保持原始畫面比例不變形。Windows 版使用 ncnn-vulkan，支援 NVIDIA、AMD、Intel 顯示卡。<br><br>RIFE AI 補幀可將影格數提升 2-16 倍，與轉場效果可同時運作。硬體影片編碼優先使用 VideoToolbox（macOS）或 NVENC/AMF/QSV（Windows），軟體回退使用 OpenH264（BSD 授權，無 GPL 依賴）。<br><br>介面使用 Rust + egui 開發，GPU 合成透過 wgpu compute shader 加速。支援英文、日文、繁體中文三語介面。',
          features: {
            videoimport: '影片匯入 → 定格動畫（支援 mp4/mov/avi/mkv/webm 等）',
            upscale: 'AI 超解析（Real-ESRGAN，2x/4x，Photo/Anime 模型）',
            rife: 'AI 補幀（RIFE，2x/4x/8x/16x）',
            speed: '播放速度控制（正向 / 反向）',
            resolution: 'SNS 解析度預設（4K / YouTube / Reels / TikTok / Instagram）',
            transition: '轉場效果（Fade / Dissolve）',
            chromakey: '色鍵去背（點擊選色 + 容差調整）',
            transform: '逐幀變形（縮放 / 位移 / 旋轉）',
            batch: '多選批次操作',
            multilang: '三語介面（EN / JP / TW）'
          }
        },
        mado: {
          name: 'MADO',
          desc: "沒有邊框的視窗，顯示相機畫面或播放影片清單，可以選聲音輸出裝置",
          platform: 'macOS, Windows',
          download: '下載 — macOS / Windows',
          intro: 'MADO 是無邊框的影像／影片預覽工具。視窗沒有標題列與邊框，畫面就是內容本身，適合疊在其他軟體上方當參考影像、即時 webcam 監看或現場演出投影。<br><br>來源可在即時 webcam 與影片播放之間切換。webcam 透過 AVFoundation 取像，可選擇相機裝置。影片直接拖曳檔案載入，多檔會累加到播放清單而非取代既有項目，並可在面板中排序、移除、為每支影片獨立設定翻轉。三態循環按鈕在「播完即停 / 單支循環 / 整個清單循環」之間切換。<br><br>視窗操作全部在無邊框畫面上完成：任意位置拖曳移動視窗、雙擊切換全螢幕、右下角拖曳縮放、可切換永遠置頂。鍵盤可全黑遮蓋、暫停／繼續、回到開頭。<br><br>音訊輸出可指定裝置與音量，RtAudio 列舉所有 CoreAudio 輸出裝置（含 External Headphones / HDMI 等）。介面強調色用 HUE 色相環即時調整，內建 Coral / Mint / Sky / Violet 四個預設，選擇會自動儲存。<br><br>以 Rust + egui 開發，影片解碼用 ffmpeg-next，音訊輸出用 RtAudio，相機透過 Python AVFoundation service 餵 RGBA frame。支援英文、日文、繁體中文三語介面與說明書。',
          features: {
            borderless: '無邊框視窗：全畫面拖曳移動、雙擊全螢幕、右下角拖曳縮放、永遠置頂',
            camera: 'Webcam 即時影像來源（AVFoundation，可切換相機裝置）',
            dragdrop: '拖曳影片檔載入，多檔累加為播放清單（不取代既有項目）',
            playlist: '播放清單面板：排序、移除、每支獨立翻轉',
            loop: '三態循環：播完即停 / 單支循環 / 整個清單循環',
            flip: '左右／上下翻轉（UV 反向，每支影片獨立設定）',
            audio: '音訊輸出裝置選擇與音量（RtAudio 列舉所有 CoreAudio 輸出裝置）',
            hue: 'HUE 色相環：即時調整介面強調色，含 Coral / Mint / Sky / Violet 預設',
            keyboard: '鍵盤控制：全黑遮蓋、暫停／繼續、回到開頭',
            multilang: '三語介面與說明書（EN / JP / TW）'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "在手機瀏覽器放角色，彈跳的球撞到角色就發出聲音，角色放得越高音越高",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'OSC Bounce 是在瀏覽器執行的互動音樂玩具，以手機直向操作為主。球在場內彈跳，碰到角色就發出聲音，位置越高音越高；把四面牆往內拖曳縮小場地，球會變快。<br><br>角色有 SINE、TRI、SAW、PULSE 四種波形，選好角色後點一下放置，會開啟調整面板，拖曳可移動。每個角色各有 LENGTH、SPACE、ECHO 推桿與 SLIP。BALL 可換九種球：鋼珠、玻璃、彈珠、口香糖、網球、海綿、棉花、西瓜、石頭，各有不同的物理與音色，大球能一次碰到好幾個角色一起響，小球比較快，軟的球聲音比較柔和。<br><br>RANDOM 按鈕重新隨機產生角色、角色設定、球與球牆；CLEAR 按鈕移除所有角色並把牆放回全場。手掌按鈕開啟傾斜模式，球不再自己彈跳，改成傾斜手機讓球滾動，SLIP 越高滾得越快。右上角面板可切換黑底／白底與中、日、英三語。<br><br>角色插圖、手繪字與 logo 由 OSC兄弟繪製，程式由 MADZINE 開發。角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          copyright: '角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          features: {
            bounce: '球在場內彈跳，碰到角色就發聲，位置越高音越高',
            characters: '四種波形角色：SINE / TRI / SAW / PULSE，點一下放置、拖曳移動',
            walls: '四面牆可拖曳縮小場地，框越小球越快',
            balls: '九種球：鋼珠、玻璃、彈珠、口香糖、網球、海綿、棉花、西瓜、石頭，各有不同物理與音色',
            panel: '角色各有 LENGTH / SPACE / ECHO 推桿與 SLIP',
            random: 'RANDOM：隨機產生角色、角色設定、球與球牆',
            clear: 'CLEAR：清除所有角色並把牆放回全場',
            tilt: '手掌按鈕：傾斜模式，傾斜手機讓球滾動，SLIP 越高滾得越快',
            theme: '黑底／白底切換',
            multilang: '三語介面（中 / 日 / 英）'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "用隨機發到的模組接線做出聲音，接得越複雜攻擊越強，可和電腦或線上玩家對打",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'Modular Fighters 是在瀏覽器執行的對戰遊戲，以手機直向操作為主。畫面上半是兩位角色與血量，下半是每回合隨機放入的模組。從輸出孔拖線到輸入孔，聲音接到 OUT 就會發出，接線時就聽得到。<br><br>攻擊力來自接線的複雜度：模組越多、線越多、調變越多，傷害越高。AUTO 會幫你接好一組簡單的線，按 SEND 才會攻擊；SEND 送出攻擊並換一批新模組，送出的聲音會循環播放成為配樂，攻擊力越高角色動作越快。對手的聲音會和你的一起播放。<br><br>建立房間後把房號給朋友，兩人即可連線對戰；沒有對手時可對戰電腦，有三種難度。六個角色任選，背景可匯入裝置內的照片或影片，只留在你的裝置上。整場對戰的聲音會自動錄下來，KO 後可下載 MP3。首頁右上角可切換中、日、英三語與色相色圈，說明頁內可切換黑底／白底主題。<br><br>角色圖像與 logo 由 OSC兄弟繪製，程式由 MADZINE 開發。角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          copyright: '角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          features: {
            layout: '直式畫面：上方兩位角色與血量，下方每回合隨機放入的模組',
            patch: '從輸出孔拖線到輸入孔，接到 OUT 就發聲，接線時就聽得到',
            power: '攻擊力來自接線的複雜度：模組越多、線越多、調變越多，傷害越高',
            send: 'SEND 送出攻擊並換一批新模組；AUTO 幫你接好一組簡單的線',
            modules: '模組：VCO/LFO、四軌混音器、低通濾波器、波形摺疊、立體聲延遲、ADSR、AR、五步音序器、手繪調變',
            net: '房間碼連線：建立房間後把房號給朋友，兩人即可對戰',
            cpu: '無對手時可對戰電腦，三種難度',
            characters: '六個角色任選，背景可匯入裝置內的照片或影片',
            record: '整場對戰自動錄音，KO 後可下載 MP3',
            theme: '黑底／白底主題與色相色圈，角色、血量條、線條跟著色相',
            multilang: '三語介面（中 / 日 / 英）'
          }
        },
        oscilloscope: {
          name: 'Oscilloscope',
          desc: "看麥克風或音訊檔的波形與頻譜，點 3D 畫面可在兩者之間翻轉",
          platform: 'Web'
        },
        vfm: {
          name: 'Visual Feedback Machine',
          desc: "在瀏覽器即時改變麥克風收到的聲音，變化由 Lorenz 混沌運算、相機拍到的輪廓或動作控制",
          intro: 'Visual Feedback Machine 是瀏覽器端的即時音訊處理工具，與 Liora 協作開發。<br><br>訊號鏈：麥克風 → 延遲迴路（含回饋）→ 粒子合成引擎（混沌調變）→ 帶通濾波器 → 輸出。三種混沌來源可切換：Lorenz 奇異吸引子（x/y/z 三軸）、網路攝影機即時輪廓偵測（X 軸距離、Y 軸距離、轉角角度），或網路攝影機移動偵測（後幀減前幀：移動的左右位置、上下位置、移動量）。<br><br>三個混沌通道獨立控制不同音訊參數：A → BPF 頻率 + 碎片位置、B → 延遲時間搖擺、C → 碎片大小 + 觸發密度。Chaos Amount 推桿統一控制三通道的調變深度。<br><br>無需安裝任何軟體，用瀏覽器開啟即可使用。需要麥克風權限，Camera 與 Movement 模式需要相機權限。<br><br>回饋過強時的處理：先把「回饋強度」往下拉，迴路會在幾秒內衰減；若喇叭的聲音又被麥克風收進去而持續增強，把「音量」降低、讓麥克風遠離喇叭，或改用耳機；按「停止」會清空延遲迴路，再按「開始」重新來過。',
          features: {
            chaos: '三種 Chaos 來源：Lorenz 吸引子 + 相機輪廓偵測 + 相機移動偵測',
            threechannel: '三通道獨立混沌調變（BPF / 延遲時間 / 碎片參數）',
            granular: '粒子合成引擎：16 grain，隨機方向與 pitch shift（0.25x~4x）',
            camera: '即時 Sobel 邊緣偵測 + Moore neighbor 輪郭追蹤',
            visual: 'Lorenz 相空間蝴蝶圖 / 輪廓掃描動態預覽 / 移動區域與重心預覽',
            multilang: '三語介面（繁中 / EN / JP）'
          },
          launch: '開啟應用程式'
        },
        vav: {
          name: 'VAV',
          desc: 'Eurorack 視覺音訊系統，攝影機/音訊輸入與 CV 輸出',
          intro: 'VAV（Vision-Audio-Visual System for Eurorack）是為模組化合成器設計的即時視覺/音訊整合系統。透過 DC-coupled 音訊介面，將攝影機輪廓偵測與音訊分析的結果輸出為 CV/Gate，回饋至 Eurorack 模組進行控制。<br><br>音訊端包含 4 軌混音器、立體聲 Delay、Granular 採樣、Reverb、Glitch 與 Chaos 調變。視覺端使用 OpenGL 即時渲染，可載入 4 張影像填入攝影機畫面四象限，並透過 Stable Diffusion Img2Img 進行即時 AI 生圖；Glitch Shader 提供 Region Tear / Scanline Jitter / Block Shuffle 三種破壞效果。<br><br>CV 輸出包含輪廓偵測驅動的 2 軌 CV 與 3 軌 Decay Envelope，所有控制項皆可透過右鍵 MIDI Learn 對應外部 MIDI CC / Note。',
          features: {
            io: '攝影機與音訊雙輸入，DC-coupled 介面送 CV/Gate 至 Eurorack',
            audio: '4 軌混音 + Stereo Delay / Granular / Reverb / Glitch / Chaos',
            visual: 'OpenGL 即時渲染 + 4 通道音訊反應視覺 + Glitch Shader',
            ai: 'Stable Diffusion Img2Img 即時 AI 生圖',
            cv: '輪廓驅動 2 軌 CV + 3 軌 Decay Envelope',
            midi: '右鍵 MIDI Learn 任意控制項（CC / Note Toggle）'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "座談用的即時口譯網頁，把講者的話翻成另一種語言，可先載入講稿讓專有名詞翻對",
          intro: 'Artist Talk Translator 是專為藝術家座談會、演講活動設計的即時語音翻譯工具。使用 ElevenLabs Scribe v2 進行高精度語音辨識（WER 2.3%），並透過 Claude AI 進行高品質即時翻譯。<br><br>核心特色是「預載文本」功能：在座談開始前可匯入多個文本檔案（藝術家講稿、作品說明、術語表等），翻譯引擎會參考這些內容正確翻譯專有名詞、作品名稱和藝術術語。這就像事先給翻譯人員一份參考資料，讓翻譯更精確。<br><br>支援 16 種語言自動偵測與雙向翻譯，語言切換完全自動（code-switching），無需手動操作。介面提供中文、英文、日文三語切換。無需安裝任何軟體，用 Chrome 瀏覽器開啟即可使用。',
          features: {
            realtime: 'ElevenLabs Scribe v2 語音辨識 + Claude AI 即時翻譯',
            preloaded: '支援多檔案預載文本，正確翻譯專有名詞與術語',
            languages: '16 種語言自動偵測與雙向翻譯（code-switching）',
            ui: '中文、英文、日文三語介面',
            stability: '長時間穩定運行：自動重連、外接麥克風熱插拔、連續說話也能翻譯、帳號餘額不足即時提示、應用內 Log 下載',
            noinstall: '無需安裝，瀏覽器開啟即用',
            cost: 'ElevenLabs 每月 2.5 小時免費，Claude API 每小時約 $0.50-1.00'
          },
          launch: '開啟應用程式',
          guideTitle: '使用說明',
          guide: '<h3>步驟一：申請 ElevenLabs API Key</h3><ol><li>前往 <a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a> 建立帳號（免費，不需信用卡）</li><li>前往 <a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>點擊「Create API Key」，複製金鑰</li></ol><h3>步驟二：申請 Anthropic API Key</h3><ol><li>前往 <a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a> 建立帳號</li><li>前往 <a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>點擊「Create Key」，複製金鑰（以 sk-ant-api03- 開頭）</li></ol><h3>步驟三：Anthropic 加值</h3><ol><li>API Key 需要預付額度（與 Claude Pro/Max 訂閱分開計費）</li><li>前往 <a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a> 加值（最低 $5 USD）</li><li>費用估算：每小時翻譯約 $0.50-1.00 USD</li><li>ElevenLabs 每月有 2.5 小時免費額度</li></ol><h3>步驟四：設定</h3><ol><li>在應用程式中貼上兩組 API Key</li><li>選擇 AI 模型（Haiku＝最快最便宜，Sonnet＝平衡，Opus＝最高品質）</li><li>選擇兩種語言（語言 A＝主講者，語言 B＝另一方）</li><li>可選：載入藝術家的文本檔案，讓翻譯更精確</li></ol><h3>步驟五：開始翻譯</h3><ol><li>點擊「開始」</li><li>允許麥克風存取</li><li>系統會自動偵測語言並翻譯成另一種語言</li><li>點擊「停止」結束</li></ol><h3>注意事項</h3><ul><li>需要網路連線</li><li>建議使用 Google Chrome</li><li>API Key 僅儲存在你的瀏覽器本地，不會傳送到任何第三方伺服器</li><li>語音辨識精度約 97.7%（WER 2.3%）</li><li>支援自動語言偵測與 code-switching</li></ul>'
        }
      },
      works: {
        title: '作品集',
        desc: '音樂創作、聲音裝置與現場演出的完整紀錄',
        residency: {
          title: '駐村經驗'
        },
        filter: {
          all: '全部',
          music: '音樂',
          installation: '裝置',
          performance: '演出'
        },
        mu: {
          desc: '為周穆 Murky Ghost 個展製作的互動影像。',
          tagline: '為周穆 Murky Ghost 個展製作的互動影像',
          venue: 'Sapporo Tenjinyama Art Studio · 2026',
          hero: '',
          intro1: '2026 年 4 月，藝術家周穆（Murky Ghost）於札幌天神山藝術工作室駐村期間，邀請每日造訪者講述「未曾說出口的事」，蒐集了九天份的話語。她將這些故事拆解為碎片化的關鍵字、狀態與內在矛盾，化為空間中盤旋的鴉群。',
          intro2: '展場後方的影像作品由 MADZINE 製作，將周穆駐村期間的手寫日記轉化為「打字文字構成手寫筆畫」的即時影像。每分鐘自動換頁切換段落，當觀者走進畫面時，文字會避開人形並縮小，呈現語言「在飛行中」尚未成形或已然破碎的狀態。',
          intro3: '',
          program: {
            title: '關於 Calligram Video',
            desc: '本作品所使用的程式，是 MADZINE 為了此次展覽自行開發的工具。可將任意手寫文字轉換為「打字字符組成手寫筆畫」的即時互動影像，並支援人形互動與影片輸出。'
          },
          features: {
            calligram: '手寫照片去背 → 自動切句 → calligram 文字排版',
            glyph: '依筆畫粗細分配字級，粗處放大字、細處放小字',
            pages: '多段文本分頁系統，依時間自動切換',
            person: '即時人形偵測互動，文字避開人體並縮小',
            export: 'FullHD 影片輸出（AVAssetWriter 硬體 H.264）',
            params: '即時調整字級、密度、互動範圍等參數'
          },
          tech: {
            algoLabel: 'Calligram 演算法',
            algoDesc: '距離變換 + 貪婪放置 + 兩階段補洞，11 級多解析度 placement metadata',
            renderLabel: '即時渲染',
            renderDesc: 'CoreText 製作 884 字 glyph atlas（1920×1920），GPU instanced quad 採樣，mipmap 解決縮放問題',
            personLabel: '人形互動',
            personDesc: 'Apple Vision (VNGeneratePersonSegmentationRequest)，shader 採樣 mask gradient → 字位移外推 + 縮小',
            videoLabel: '影片管線',
            videoDesc: 'AVAssetWriter + CVMetalTextureCache 零拷貝，VideoToolbox 硬體 H.264'
          }
        },
        music: {
          title: '音樂作品',
          desc: '原創音樂專輯與 EP',
          albums: {
            dissolvingSounds: {
              desc: '在古典音樂底蘊下結合電子聲響，完美平衡電子樂器與真實樂器。合成器與鋼琴互為主角，帶來有別於以往的聆聽經驗。'
            },
            fragranceLiang: {
              desc: '虛構角色梁香，從過去記憶中顯現，依據每個人內心的渴望以不同形態現身。由 MAD 與歌手 Alfa 共同打造，以水為媒介，試圖淨化並溶解人與非人之間的羈絆。'
            },
            helsinkiSapporo: {
              desc: '札幌的 3D 列印機與合成器的對話記錄，以及延續《STARMAN RETURNs》概念的赫爾辛基科技音樂現場演奏。這兩首曲目代表了在數位與物理領域學習後，對模組合成器世界兩種不同的探索方式。'
            },
            ovOct: {
              desc: '結合機器人鼓手（Polyend Perc）、Buchla、環境取樣拼貼，從音樂人轉型到新媒體藝術家的分水嶺，也是開啟不從音符創作的起點。'
            },
            starmanReturns: {
              desc: '有機呼吸的科技音樂，揭示個人對宇宙的回饋。'
            },
            matsu: {
              desc: '受柏林 techno 與 Synth Wave 影響，凝視松樹時所創作，將無機的科技音樂與有機的生命感受及情感融合。'
            },
            monologueInAnalogue: {
              desc: '不依賴節拍所創造的新境地。表達對內在世界與不確定性的觀察，一場穿越多重宇宙的精神之旅。'
            }
          }
        },
        performance: {
          title: '現場演出',
          desc: '模組化合成器現場演出選輯',
          works: {
            utsurobune: {
              desc: '與舞踏畫家AKIYO合作的舞踏作品，負責影像、聲音、舞台設計。'
            }
          }
        },
        audiovisual: {
          title: 'Motion and Pictures and Motion Pictures',
          desc: '2024 年 4 月於札幌天神山藝術工作室駐村期間創作的一系列影像作品。'
        },
        tutorial: {
          title: '教學',
          desc: '模組合成器教學資源',
          vcvrack: {
            title: '從零開始 VCV Rack',
            desc: 'VCV Rack 從零開始入門教學，共 8 集'
          }
        },
        interactive: {
          title: 'Physical Interaction',
          desc: '使用從人類行為中採集到的聲音驅動物體振動，進一步影響對應行為的一系列聲音/影像/裝置/表演作品。',
          works: {
            kopiLuwak: {
              title: '衝突的經驗：麝香貓',
              source: '麝香貓咖啡：釀造下一場大流行'
            },
            egg: {
              title: '衝突的經驗：蛋',
              source: '英國雞蛋短缺的背後原因？- BBC Newsnight'
            },
            egg2: {
              title: '衝突的經驗：蛋 #2'
            },
            salmon: {
              title: '衝突的經驗：鮭魚',
              source: '阿拉斯加育空河的鮭魚短缺正在改變原住民的生活方式'
            },
            standSteady: {
              desc: '演出者進行將頭浸泡在水桶中的三點倒立，使用演出者的呼吸訊號敲打水桶。'
            },
            observingTofu: {
              desc: '在將豆腐多餘的水分擠壓出來的過程中進行的一系列觀察。'
            },
            nose: {
              title: '鼻',
              desc: '使用睡眠中的打呼訊號敲打鍋蓋。'
            },
            painting: {
              desc: '使用小刀從粉彩筆削出色粉，小刀的聲音作為振動紙張的訊號、讓色粉自然落下成為畫作。'
            }
          }
        },
        dance: {
          title: '舞蹈聲音設計',
          desc: '現代舞與舞踏的聲音與音樂設計'
        },
        research: {
          title: '研究'
        },
        bandcamp: '在 Bandcamp 收聽',
        youtube: '在 YouTube 觀看'
      },
      contact: {
        title: '聯絡與合作',
        desc: '歡迎合作提案、演出邀約或任何交流',
        course: {
          title: '課程',
          modular: '模組合成器聲音設計線上課程報名',
          handout: '課程講義下載'
        },
        email: '電子郵件',
        social: '社群連結',
        bandcamp: 'Bandcamp',
        youtube: 'YouTube',
        instagram: 'Instagram',
        github: 'GitHub',
        about: {
          title: 'About',
          bio: 'MADZINE 是一位旅居歐洲與日本、來自台灣高雄的多媒體藝術家。他透過自然、電子、聲學和數位元素的即興和平衡進行創作。藝術生涯始於東京和柏林，延伸到歐洲和日本的多個展覽和駐地計劃。聲音設計的教育經驗超過十年，並成為Soundfreak 模組合成器品牌的推薦人。此外，他於 2025 年開始進行程式開發，目前已開發了十數種個人專用的音像程式與三十幾種數位模組合成器。'
        }
      },
      opencall: {
        title: 'Open Call',
        desc: 'HATAKEN × SAKAGUCHI × MADZINE 2027 Taiwan Tour 藝術家徵選辦法',
        closed: '報名已截止，結果將於 2026/12/15（二）公布',
        facts: {
          dates: { label: '巡演日期', value: '2027/2/20 台北 · 2/24 台中 · 2/26 高雄' },
          slots: { label: '徵選名額', value: '共 6 名，每地 2 名' },
          period: { label: '報名期間', value: '2026/10/20 – 12/1' },
          fee: { label: '報名費', value: 'NT$1,000，含三場 ALL PASS 與工作坊' },
          announce: { label: '結果公布', value: '2026/12/15（二）' },
          apply: '前往報名表單'
        },
        artists: {
          title: '出演藝術家',
          hataken: { name: 'HATAKEN', role: 'Tokyo Festival of Modular 共同創辦人', bio: '以東京為據點的模組合成器演奏者與電子音樂製作人。1990 年代起活躍於北美、歐洲與亞洲的音樂節和俱樂部，從早期的古董類比合成器演出一路走向模組合成器，被譽為日本模組合成器的推廣者。曾與 Greg Hunter 組成 Wåveshåper、與 SUGIZO 以 SUGIZO × HATAKEN 名義合作，並在 Boom Festival 2012 完成七小時不間斷演出。2013 年共同創辦 Tokyo Festival of Modular（TFoM），在當時尚無模組場景的東京打造孕育新一代模組藝術家與樂迷的平台；2024 年起 TFoM 與 Kansai Festival of Modular 整併為 Festival of Modular（FoM）。近年持續於 DOMMUNE、Modular Commune（北京）等活動演出與授課。', video: 'HATAKEN at Modular Commune 24（北京，2024）' },
          sakaguchi: { name: 'Masayoshi Sakaguchi', role: 'Festival of Modular 總籌', bio: '以關西為據點的模組合成器即興演奏者與 DJ，風格在 industrial、noise、drone、ambient 與 minimal techno 之間自由穿梭。歷經二十年的音樂與聲音研究後，以模組合成器作為創作 IDM、ambient、glitch 與取樣操作的核心樂器。出於對硬體合成器的熱情，於日本各地舉辦工作坊與討論型活動。2019 年創辦 Kansai Festival of Modular（KFoM），2024 年接手 Tokyo Festival of Modular 並將兩者整合為 Festival of Modular（FoM），擔任總籌；2025 年於 EXPO 2025 大阪・關西萬博策劃 Festival of Modular 演出。另主辦 DIY 戶外音樂節 BonDisco，曾參與瀨戶內國際藝術祭 2019 與岡山藝術交流 2022。', video: 'Masayoshi Sakaguchi Live at NOON Osaka' }
        },
        s1: { title: '一、活動簡介', body: '<p>TFoM 主辦人 HATAKEN、SAKAGUCHI 將與 MADZINE 共同展開台灣巡演，於台北、台中、高雄三地舉辦演出與工作坊，並同步公開徵選在地藝術家參與演出，入選藝術家演出內容為 30 分鐘。</p><ul class="oc-kv"><li><span class="oc-kv__key">巡演日期</span><span class="oc-kv__val">2027/2/20（六）台北、2/24（三）台中、2/26（五）高雄</span></li><li><span class="oc-kv__key">演出陣容</span><span class="oc-kv__val">TFoM 主辦人 HATAKEN、SAKAGUCHI、MADZINE，以及本次 Open Call 徵選藝術家（每地 2 名）</span></li></ul>' },
        s2: { title: '二、徵選名額與對象', body: '<ul class="oc-kv"><li><span class="oc-kv__key">徵選名額</span><span class="oc-kv__val">共 6 名（台北、台中、高雄各 2 名）</span></li><li><span class="oc-kv__key">徵選對象</span><span class="oc-kv__val">以模組合成器（Modular Synthesizer）創作者為主，亦歡迎使用電腦或 iPad 執行 VCV Rack 等軟體模組合成器的藝術家報名，並可搭配其他樂器共同演出。演出風格不限，報名者須為可自行安排赴當地演出之藝術家。</span></li></ul>' },
        s3: { title: '三、報名方式', body: '<ul class="oc-kv"><li><span class="oc-kv__key">報名期間</span><span class="oc-kv__val">2026 年 10 月 20 日起至 2026 年 12 月 1 日</span></li><li><span class="oc-kv__key">報名方式</span><span class="oc-kv__val"><a href="https://docs.google.com/forms/d/e/1FAIpQLSd-4GeCF0UU6O9Q1B5Atlmgwxje7bVctSFMkFLC6OjJR5UbVA/viewform" target="_blank" rel="noopener">填寫線上報名表單</a>（Google 表單，另開新視窗）</span></li><li><span class="oc-kv__key">應繳交資料</span><span class="oc-kv__val"><ul class="oc-bullets"><li>基本資料：姓名、E-Mail、聯絡方式、所在城市</li><li>作品／演出 Demo：20–30 分鐘純音樂檔（將上傳至街聲作為 PR 宣傳素材），並附上影片檔案，須能清楚呈現整段作品所使用之樂器與發聲方式</li><li>希望參與場次：台北／台中／高雄</li></ul></span></li><li><span class="oc-kv__key">報名費</span><span class="oc-kv__val">新台幣 1,000 元（含三場巡演通用 ALL PASS 及工作坊參與資格）</span></li></ul>' },
        s4: { title: '四、甄選方式', body: '<ul class="oc-kv"><li><span class="oc-kv__key">評選方式</span><span class="oc-kv__val">由 HATAKEN、SAKAGUCHI、MADZINE 三位主理人共同評選，評分標準為完成度、聲音設計、模組使用比例</span></li><li><span class="oc-kv__key">公布方式與時間</span><span class="oc-kv__val">12/15（二）以 MADZINE 粉專公告，並以 E-Mail 發送入選通知</span></li></ul>' },
        s5: { title: '五、入選權益與義務', body: '<ul class="oc-bullets"><li>完成報名繳費者，無論是否入選，均即可獲得 ALL PASS（含三場巡演演出＋工作坊參與資格）</li><li>入選者可登台共同演出，並須配合演出前彩排、宣傳素材拍攝與提供等相關事宜</li></ul>' },
        s6: { title: '六、活動場次與地點', body: '<ul class="oc-kv"><li><span class="oc-kv__key">2027/2/20（六）台北</span><span class="oc-kv__val">空總國家文化基地</span></li><li><span class="oc-kv__key">2027/2/24（三）台中</span><span class="oc-kv__val">The Pillars 柱</span></li><li><span class="oc-kv__key">2027/2/26（五）高雄</span><span class="oc-kv__val">LIVE WAREHOUSE 小庫</span></li></ul>' },
        s7: { title: '七、票券資訊', body: '<ul class="oc-kv"><li><span class="oc-kv__key">演出票價</span><span class="oc-kv__val">預售 800 元，現場票 1,000 元</span></li><li><span class="oc-kv__key">售票平台</span><span class="oc-kv__val">活動上架中</span></li></ul>' },
        s8: { title: '八、聯絡窗口', body: '<ul class="oc-kv"><li><span class="oc-kv__key">電子郵件</span><span class="oc-kv__val"><a href="mailto:madzinetw@gmail.com">madzinetw@gmail.com</a>（MADZINE）</span></li></ul>' },
        s9: { title: '九、其他注意事項', body: '<h3 class="oc-sub">（一）報名資格限制</h3><ul class="oc-bullets"><li>報名者須年滿 18 歲，未滿 18 歲者須經法定代理人（監護人）同意後方可報名。</li><li>報名者須為可自行安排交通並赴指定場次演出之個人或團體，主辦單位不提供交通、住宿補助。</li><li>入選者須全程配合該場次之彩排及演出流程，無法配合者視同放棄資格，由備取藝術家遞補。</li><li>報名資料如有造假、冒名或重複報名等情事，主辦單位有權取消其參賽資格。</li></ul><h3 class="oc-sub">（二）肖像授權與影像使用</h3><ul class="oc-bullets"><li>報名者同意主辦單位及協辦單位於本活動期間（含報名、彩排、演出、工作坊）拍攝之照片、影片、錄音等素材，主辦單位得無償使用於本活動及後續之宣傳、紀錄、社群媒體、新聞稿、官方網站等用途，不限使用地區及次數。</li><li>前項影像之著作財產權歸主辦單位所有，報名者放棄主張任何形式之報酬或費用。</li><li>報名者於 Open Call 階段所提供之演出 Demo 影音檔案，主辦單位得將其用於街聲（StreetVoice）等合作平台之 Playlist 宣傳曝光，報名者同意授權前述用途。</li><li>若報名者對影像使用範圍有特殊疑慮，請於報名時另行書面告知，主辦單位將個別評估。</li></ul><h3 class="oc-sub">（三）活動取消或異動政策</h3><ul class="oc-bullets"><li>如遇不可抗力因素（如天災、疫情、政府法令限制等），主辦單位得取消、延期或變更場地、場次內容，並將盡速以 E-Mail 或官方管道通知已報名者。</li><li>如因前項因素導致活動取消，已繳交之報名費將依實際情況辦理退費或轉為下期活動抵用，詳細辦法屆時另行公告。</li><li>主辦單位保有依報名與甄選狀況調整徵選名額、場次內容及工作坊形式之權利，異動時將公告於官方宣傳管道。</li><li>入選藝術家如因個人因素無法於演出前完成彩排或如期演出，須提前告知主辦單位，以利安排備取遞補；未告知擅自缺席者，主辦單位保留追究相關責任之權利。</li></ul>' },
        credits: '活動企劃：熊也　／　視覺：<a href="https://www.instagram.com/xinhsin/" target="_blank" rel="noopener">@xinhsin</a>　／　<a href="https://www.patreon.com/madzinetw/posts/171658751" target="_blank" rel="noopener">Patreon 原文</a>'
      },
      brand: {
        tagline: '台灣聲音設計師，現居東京'
      },
      footer: {
        copyright: '\u00A9 {year} MADZINE. 保留所有權利。'
      },
      tutorial: {
        handout: '模組合成器聲音設計',
        handoutDesc: '課程講義下載'
      },
      mod: {
        uni_rhythm: {
          desc: '精簡 4 軌節奏生成器，具備 10 種世界音樂風格、8 聲 Drum Synthesis、Primary-Priority 合併輸出、Master Isolator + Drive，以及 16 聲道 Poly Output 供 Portal 使用',
          feat0: '10 種世界音樂節奏風格，各角色可獨立選擇',
          feat1: '4 種節奏角色：Timeline、Foundation、Groove、Lead',
          feat2: '8 聲 ExtendedDrumSynth（每角色 2 聲）',
          feat3: '各角色 FREQ/DECAY/VEL 控制，帶 CV 輸入',
          feat4: '各角色 EXT IN 外部音源輸入',
          feat5: 'Master 3 頻段 Isolator（LOW/MID/HIGH）與 Tube Drive',
          feat6: 'Stereo MIX L/R 輸出，帶 SPREAD 控制',
          feat7: '16 聲道 POLY 輸出，供 Portal Crossfading 使用',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概述</h3>\n<p style="margin-bottom: 1rem;">精簡的 4 軌跨文化節奏生成器，具備 10 種世界音樂風格與 8 聲整合 Drum Synthesis。4 個角色（Timeline、Foundation、Groove、Lead）各自擁有獨立的 Pattern 序列器與 2 個合成聲部，支援各角色獨立風格選擇、Density 與 Length 控制、外部 Audio 輸入混合及 Fill Pattern。Master 區段提供 3 頻段 Isolator、Tube Drive、Stereo Spread，以及專為 Portal 模組設計的 16 聲道 Polyphonic 輸出。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">4 角色系統</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline</b>（Voice 0-1）: 計時層。鈴鐺、Hi-hat、Ride 鈸，頻率範圍 3-12kHz。</li>\n<li><b>Foundation</b>（Voice 2-3）: Bass 層，40-150Hz。Kick 鼓與低頻 Bass 鼓。</li>\n<li><b>Groove</b>（Voice 4-5）: 中頻 250-700Hz。Snare、Clap、Congas。</li>\n<li><b>Lead</b>（Voice 6-7）: 高頻裝飾與重音。Ghost Note 與 Fill。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">各角色控制</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>: 節奏風格（0-9，整數對齊）。各角色可選不同風格。CV: ±5V 選擇風格。</li>\n<li><b>DENSITY</b>: Pattern 密度（0-100%）。Foundation 預設 20%、Timeline 40%、其他 50%。CV: ±5V 調變。</li>\n<li><b>LENGTH</b>: Pattern 長度（4-32 步，整數對齊）。</li>\n<li><b>FREQ</b>: 頻率修正（-1 至 +1 八度）。CV: ±1V = ±0.2 八度。</li>\n<li><b>DECAY</b>: Decay 倍數（0.2x 至 2.0x）。CV: ±1V = ±0.18x（±5V = ±0.9x）。</li>\n<li><b>MIX</b>: 內部合成（0%）與外部 Audio（100%）之間的混合。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">外部 Audio 輸入</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN 1/2</b>: 各角色兩個外部 Audio 輸入，分別對應 Voice 1 與 Voice 2。</li>\n<li><b>VCA Envelope</b>: 外部 Audio 音量隨 Hit Velocity 變化。較大力度 Decay 較快。</li>\n<li><b>MIX Knob</b>: 在內部 Drum Synthesis 與外部 Audio 之間做 Crossfade。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">全域參數</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Variation</b>: Pattern 變化量（預設 30%）。控制 Pattern 隨時間演化的程度。</li>\n<li><b>Humanize</b>: 時序與 Velocity Humanize（預設 50%）。為節奏添加有機感。</li>\n<li><b>Swing</b>: Swing 量（預設 50%）。調整 Off-beat 音符的時序。</li>\n<li><b>Rest</b>: 休止機率，帶 CV 輸入。以機率方式移除 Pattern 中的 Hit。</li>\n<li><b>Fill</b>: 結合 Fill 機率與強度（預設 30%）。在小節開始時預先決定。</li>\n<li><b>Articulation</b>: Articulation 量。啟用 Ghost、Accent、Rim、Flam、Drag、Buzz、Ruff 演奏技法。</li>\n<li><b>Ghost Notes</b>: Ghost Note 機率。</li>\n<li><b>Accent</b>: Accent 機率。</li>\n<li><b>Spread</b>: Mix 輸出的 Stereo Spread（預設 50%）。</li>\n<li><b>Regenerate</b>: 依據目前設定生成新 Pattern。</li>\n<li><b>Reset</b>: 將所有步數計數器歸零。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master 區段</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low</b>: 3 頻段 Isolator 低頻（250Hz 分頻點）。雙極: -1 = Kill、0 = Unity、+1 = +12dB Boost。</li>\n<li><b>Isolator Mid</b>: 3 頻段 Isolator 中頻（250Hz-4kHz）。相同雙極控制。</li>\n<li><b>Isolator High</b>: 3 頻段 Isolator 高頻（4kHz 分頻點）。相同雙極控制。</li>\n<li><b>Master Drive</b>: 非對稱 Tube Saturation（0-100%）。產生溫暖的偶次諧波，帶 DC Blocker。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Primary-Priority 合併輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>: 各角色兩個 Voice 的音訊總和（Primary + Secondary）。</li>\n<li><b>Gate</b>: 合併的 Gate 輸出。兩個 Voice 同時觸發時，Primary Voice 優先。</li>\n<li><b>Pitch CV</b>: 來自最後觸發 Voice 的 1V/Oct Pitch 輸出（Primary 優先）。C4 = 0V。</li>\n<li><b>Vel/Env</b>: 來自優先 Voice 的 Velocity Envelope CV（0-10V）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Clock 與時序</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLK</b>: 外部 Clock 輸入。Pattern 播放所必需。</li>\n<li><b>RST</b>: Reset 輸入。將所有步數計數器歸零。</li>\n<li><b>REGEN</b>: Regenerate 觸發輸入。依據目前設定生成新 Pattern。</li>\n<li><b>PPQN</b>: 1（四分音符）、2（八分音符）或 4（十六分音符）每四分音符脈衝數。透過右鍵選單設定。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Per-Role Audio</b>: 個別角色 Audio 輸出（2 Voice 總和）。</li>\n<li><b>Per-Role Gate</b>: 各角色合併的 Trigger 輸出。</li>\n<li><b>Per-Role Pitch</b>: 各角色 1V/Oct CV 輸出。</li>\n<li><b>Per-Role Vel/Env</b>: 各角色 Velocity Envelope CV 輸出。</li>\n<li><b>MIX L/R</b>: Stereo Master Mix，含 Isolator、Drive 與 Spread。</li>\n<li><b>POLY</b>: 16 聲道 Polyphonic 輸出。4 角色 x 4 聲道（Audio、Gate、Pitch、VelEnv）。專為 Portal 設計。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Per-Role Parameter Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Style</b>: Timeline 角色節奏風格（0-9，整數對齊）。</li>\n<li><b>Timeline Density</b>: Timeline 角色 Pattern 密度（0-100%，預設 40%）。</li>\n<li><b>Timeline Length</b>: Timeline 角色 Pattern 長度（4-32 步，整數對齊）。</li>\n<li><b>Timeline Freq</b>: Timeline 角色頻率修正（-1 至 +1 八度）。</li>\n<li><b>Timeline Decay</b>: Timeline 角色 Decay 倍數（0.2x 至 2.0x）。</li>\n<li><b>Timeline Mix (Int/Ext)</b>: Timeline 角色內部合成（0%）至外部 Audio（100%）。</li>\n<li><b>Foundation Style</b>: Foundation 角色節奏風格（0-9，整數對齊）。</li>\n<li><b>Foundation Density</b>: Foundation 角色 Pattern 密度（0-100%，預設 20%）。</li>\n<li><b>Foundation Length</b>: Foundation 角色 Pattern 長度（4-32 步，整數對齊）。</li>\n<li><b>Foundation Freq</b>: Foundation 角色頻率修正（-1 至 +1 八度）。</li>\n<li><b>Foundation Decay</b>: Foundation 角色 Decay 倍數（0.2x 至 2.0x）。</li>\n<li><b>Foundation Mix (Int/Ext)</b>: Foundation 角色內部合成（0%）至外部 Audio（100%）。</li>\n<li><b>Groove Style</b>: Groove 角色節奏風格（0-9，整數對齊）。</li>\n<li><b>Groove Density</b>: Groove 角色 Pattern 密度（0-100%，預設 50%）。</li>\n<li><b>Groove Length</b>: Groove 角色 Pattern 長度（4-32 步，整數對齊）。</li>\n<li><b>Groove Freq</b>: Groove 角色頻率修正（-1 至 +1 八度）。</li>\n<li><b>Groove Decay</b>: Groove 角色 Decay 倍數（0.2x 至 2.0x）。</li>\n<li><b>Groove Mix (Int/Ext)</b>: Groove 角色內部合成（0%）至外部 Audio（100%）。</li>\n<li><b>Lead Style</b>: Lead 角色節奏風格（0-9，整數對齊）。</li>\n<li><b>Lead Density</b>: Lead 角色 Pattern 密度（0-100%，預設 50%）。</li>\n<li><b>Lead Length</b>: Lead 角色 Pattern 長度（4-32 步，整數對齊）。</li>\n<li><b>Lead Freq</b>: Lead 角色頻率修正（-1 至 +1 八度）。</li>\n<li><b>Lead Decay</b>: Lead 角色 Decay 倍數（0.2x 至 2.0x）。</li>\n<li><b>Lead Mix (Int/Ext)</b>: Lead 角色內部合成（0%）至外部 Audio（100%）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Input Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Clock</b>: Pattern 播放用 Clock 輸入。</li>\n<li><b>Reset</b>: Reset 輸入。將所有步數計數器歸零。</li>\n<li><b>Regenerate</b>: 生成新 Pattern 的 Trigger 輸入。</li>\n<li><b>Rest CV</b>: 休止機率調變 CV 輸入。</li>\n<li><b>Fill Trigger</b>: Fill 啟動 Trigger 輸入。</li>\n<li><b>Timeline Style CV</b>: Timeline 風格調變 CV 輸入。</li>\n<li><b>Timeline Density CV</b>: Timeline 密度調變 CV 輸入。</li>\n<li><b>Timeline Freq CV</b>: Timeline 頻率調變 CV 輸入。</li>\n<li><b>Timeline Decay CV</b>: Timeline Decay 調變 CV 輸入。</li>\n<li><b>Foundation Style CV</b>: Foundation 風格調變 CV 輸入。</li>\n<li><b>Foundation Density CV</b>: Foundation 密度調變 CV 輸入。</li>\n<li><b>Foundation Freq CV</b>: Foundation 頻率調變 CV 輸入。</li>\n<li><b>Foundation Decay CV</b>: Foundation Decay 調變 CV 輸入。</li>\n<li><b>Groove Style CV</b>: Groove 風格調變 CV 輸入。</li>\n<li><b>Groove Density CV</b>: Groove 密度調變 CV 輸入。</li>\n<li><b>Groove Freq CV</b>: Groove 頻率調變 CV 輸入。</li>\n<li><b>Groove Decay CV</b>: Groove Decay 調變 CV 輸入。</li>\n<li><b>Lead Style CV</b>: Lead 風格調變 CV 輸入。</li>\n<li><b>Lead Density CV</b>: Lead 密度調變 CV 輸入。</li>\n<li><b>Lead Freq CV</b>: Lead 頻率調變 CV 輸入。</li>\n<li><b>Lead Decay CV</b>: Lead Decay 調變 CV 輸入。</li>\n<li><b>Timeline Audio Input 1</b>: Timeline 角色外部 Audio 輸入 1。</li>\n<li><b>Timeline Audio Input 2</b>: Timeline 角色外部 Audio 輸入 2。</li>\n<li><b>Foundation Audio Input 1</b>: Foundation 角色外部 Audio 輸入 1。</li>\n<li><b>Foundation Audio Input 2</b>: Foundation 角色外部 Audio 輸入 2。</li>\n<li><b>Groove Audio Input 1</b>: Groove 角色外部 Audio 輸入 1。</li>\n<li><b>Groove Audio Input 2</b>: Groove 角色外部 Audio 輸入 2。</li>\n<li><b>Lead Audio Input 1</b>: Lead 角色外部 Audio 輸入 1。</li>\n<li><b>Lead Audio Input 2</b>: Lead 角色外部 Audio 輸入 2。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Output Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Audio</b>: Timeline 角色合併 Audio 輸出（2 Voice 總和）。</li>\n<li><b>Timeline Gate</b>: Timeline 角色合併 Gate/Trigger 輸出（Primary 優先）。</li>\n<li><b>Timeline Pitch CV (1V/Oct, C4=0V)</b>: Timeline 角色 Pitch CV 輸出。</li>\n<li><b>Timeline Velocity Envelope</b>: Timeline 角色 Velocity Envelope CV 輸出。</li>\n<li><b>Foundation Audio</b>: Foundation 角色合併 Audio 輸出（2 Voice 總和）。</li>\n<li><b>Foundation Gate</b>: Foundation 角色合併 Gate/Trigger 輸出（Primary 優先）。</li>\n<li><b>Foundation Pitch CV (1V/Oct, C4=0V)</b>: Foundation 角色 Pitch CV 輸出。</li>\n<li><b>Foundation Velocity Envelope</b>: Foundation 角色 Velocity Envelope CV 輸出。</li>\n<li><b>Groove Audio</b>: Groove 角色合併 Audio 輸出（2 Voice 總和）。</li>\n<li><b>Groove Gate</b>: Groove 角色合併 Gate/Trigger 輸出（Primary 優先）。</li>\n<li><b>Groove Pitch CV (1V/Oct, C4=0V)</b>: Groove 角色 Pitch CV 輸出。</li>\n<li><b>Groove Velocity Envelope</b>: Groove 角色 Velocity Envelope CV 輸出。</li>\n<li><b>Lead Audio</b>: Lead 角色合併 Audio 輸出（2 Voice 總和）。</li>\n<li><b>Lead Gate</b>: Lead 角色合併 Gate/Trigger 輸出（Primary 優先）。</li>\n<li><b>Lead Pitch CV (1V/Oct, C4=0V)</b>: Lead 角色 Pitch CV 輸出。</li>\n<li><b>Lead Velocity Envelope</b>: Lead 角色 Velocity Envelope CV 輸出。</li>\n<li><b>Mix L</b>: 左聲道 Stereo Master Mix 輸出（含 Isolator、Drive、Spread）。</li>\n<li><b>Mix R</b>: 右聲道 Stereo Master Mix 輸出（含 Isolator、Drive、Spread）。</li>\n<li><b>Poly Out (16ch for Portal)</b>: 16 聲道 Polyphonic 輸出（4 角色 x 4 聲道）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術規格</h3>\n<ul style="padding-left: 1.5rem;">\n<li>模組寬度: 32HP</li>\n<li>Voice 數量: 8（每角色 2）</li>\n<li>合成模式: SINE（音高）、NOISE（無音高）</li>\n<li>Pattern 長度: 各角色 4-32 步</li>\n<li>Isolator 分頻點: 250Hz / 4kHz（Linkwitz-Riley 4 階）</li>\n<li>Drive: 非對稱 Tube Saturation，含 DC Blocker</li>\n<li>Poly 輸出: 16 聲道（4 角色 x 4 資料類型）</li>\n<li>處理: 32 位元浮點</li>\n</ul>'
        },
        portal: {
          desc: 'UniRhythm 專用 Poly Crossfader，具備 3 頻段 Isolator、Tube Drive、DJ 風格 Cue 監聽與可選 Crossfader 曲線',
          feat0: '2 組 16 聲道 Poly 輸入（來自 UniRhythm 的 A/B Deck）',
          feat1: 'Crossfader 支援 3 種曲線：Linear、Equal Power、Cut',
          feat2: '3 頻段 Isolator（LOW/MID/HIGH），帶 Kill 功能',
          feat3: 'Tube Drive 非對稱飽和',
          feat4: 'DJ 風格 CUE A/B 監聽，帶獨立 Stereo 輸出',
          feat5: '各角色 CV 輸出：Gate、Pitch、Vel/Env（Crossfaded）',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概述</h3>\n<p style="margin-bottom: 1rem;">專為 DJ 風格工作流設計的 Poly Crossfader，用於混合兩台 UniRhythm 模組。接收來自 UniRhythm POLY Output 的兩組 16 聲道 Polyphonic 輸入（Deck A 與 Deck B），提供 3 頻段 Isolator、Tube Drive 與獨立 Cue 監聽輸出的平滑 Crossfading。Crossfader 曲線可透過右鍵選單從三種類型中選擇。各角色 CV 輸出（Gate、Pitch、Vel/Env）同樣經過 Crossfade 處理，供外部合成器控制使用。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Poly 聲道配置</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Channels 0-3</b>: Timeline（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 4-7</b>: Foundation（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 8-11</b>: Groove（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 12-15</b>: Lead（Audio、Gate、Pitch、VelEnv）</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Crossfader</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>XFADE Slider</b>: 水平滑桿。A（左）至 B（右）。預設：中央（50%）。</li>\n<li><b>Cross CV</b>: Crossfader 位置的 CV 輸入。±10V 對應 ±1.0 位置偏移（係數 0.1）。</li>\n<li><b>Linear Curve</b>: 直線增益 Crossfade。A = 1-pos、B = pos。</li>\n<li><b>Equal Power (default)</b>: 等功率 Crossfade，使用 Sine/Cosine。中央無凹陷。</li>\n<li><b>Cut Curve</b>: DJ 風格硬切，帶重疊區。A 在 40% 前維持全量，B 在 60% 後維持全量。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Isolator</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>: 低頻增益（250Hz 以下）。雙極: -1 = Kill、0 = Unity、+1 = +12dB Boost。二次曲線 Cut 提供音樂感。</li>\n<li><b>MID</b>: 中頻增益（250Hz-4kHz）。相同雙極控制。</li>\n<li><b>HIGH</b>: 高頻增益（4kHz 以上）。相同雙極控制。</li>\n<li><b>Filter Type</b>: Linkwitz-Riley 4 階（串聯 2 階 Butterworth），相位一致 Crossover。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Drive</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>: Master Tube Drive（0-100%）。非對稱波形整形：正半週柔和飽和、負半週較硬，產生偶次諧波。</li>\n<li><b>Makeup Gain</b>: 自動增益補償以維持感知音量。</li>\n<li><b>DC Blocker</b>: 1 階高通約 10Hz，消除 Saturation 產生的 DC 偏移。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Cue 監聽</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CUE Button</b>: 在 A 與 B 之間切換。以彩色文字顯示目前選擇。</li>\n<li><b>CUE L/R</b>: 專用 Stereo 耳機監聽輸出。輸出所選 Deck（A 或 B）的原始 Audio，不經 Crossfader、Isolator 或 Drive 處理。</li>\n<li><b>Use Case</b>: 在 Crossfading 前預聽即將進入的 Deck，如同 DJ Mixer。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV 輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Gate</b>: 各角色 Crossfade 後的 Gate 訊號（Timeline、Foundation、Groove、Lead）。</li>\n<li><b>Pitch</b>: 各角色 Crossfade 後的 Pitch CV（1V/Oct）。</li>\n<li><b>Vel/Env</b>: 各角色 Crossfade 後的 Velocity Envelope CV。</li>\n<li><b>Layout</b>: 上半組（Timeline + Groove），下半組（Foundation + Lead）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">輸入</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Poly in A</b>: 來自 UniRhythm Deck A 的 16 聲道 Polyphonic 輸入。</li>\n<li><b>Poly in B</b>: 來自 UniRhythm Deck B 的 16 聲道 Polyphonic 輸入。</li>\n<li><b>Cross CV</b>: Crossfader 位置 CV 調變（±10V，係數 0.1）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Master L/R</b>: Stereo Master 輸出，含 Crossfade、Isolator、Drive 與 Soft Clip。</li>\n<li><b>CUE L/R</b>: Stereo Cue 監聽輸出（原始所選 Deck Audio）。</li>\n<li><b>Per-Role Gate/Pitch/VelEnv</b>: 4 角色 x 3 CV 類型 = 12 個 Crossfade 後的 CV 輸出。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術規格</h3>\n<ul style="padding-left: 1.5rem;">\n<li>模組寬度: 8HP</li>\n<li>Poly 輸入: 每 Deck 16 聲道</li>\n<li>Crossfader 曲線: Linear、Equal Power、Cut</li>\n<li>Isolator 分頻點: 250Hz / 4kHz（Linkwitz-Riley 4 階）</li>\n<li>Drive: 非對稱 Tube Saturation，含 DC Blocker（~10Hz）</li>\n<li>輸出限幅: 透過 tanh 的 Soft Clip</li>\n<li>處理: 32 位元浮點</li>\n<li><b>Crossfader</b>: DJ 風格交叉混合器，Deck A 與 Deck B 之間。0%=完全 A，100%=完全 B。可透過 Crossfader CV 輸入進行 CV 調變。</li>\n<li><b>Cue A/B</b>: Cue 路由切換。選擇將哪個 Deck（A 或 B）送至 Cue 輸出以供監聽。</li>\n<li><b>Deck A (16ch poly)</b>: Deck A 的 16 聲道 Polyphonic 輸入。各聲道解碼為獨立的軌道訊號。</li>\n<li><b>Deck B (16ch poly)</b>: Deck B 的 16 聲道 Polyphonic 輸入。各聲道解碼為獨立的軌道訊號。</li>\n<li><b>Crossfader CV</b>: Crossfader 位置調變的 CV 輸入（&plusmn;10V，係數 0.1，加至 Crossfader 位置偏移）。</li>\n<li><b>Master L</b>: Master 左聲道輸出。經過 Crossfader、Isolator、Drive 與 Soft Clip 後的主立體聲混音。</li>\n<li><b>Master R</b>: Master 右聲道輸出。經過 Crossfader、Isolator、Drive 與 Soft Clip 後的主立體聲混音。</li>\n<li><b>Cue L</b>: Cue 左聲道輸出，用於耳機監聽。</li>\n<li><b>Cue R</b>: Cue 右聲道輸出，用於耳機監聽。</li>\n</ul>'
        }
      },
      common: {
        back: '返回',
        more: '了解更多',
        intro: '功能介紹',
        features: '特色一覽',
        tech: '技術資訊',
        platform: '平台',
        language: '開發語言',
        version: '版本',
        license: '授權',
        sourceCode: '原始碼',
        demo: 'Demo'
      }
    },

    'en': {
      nav: {
        home: 'Home',
        works: 'Works',
        software: 'Programming',
        contact: 'Contact',
        opencall: 'Open Call'
      },
      hero: {
        title: 'MADZINE',
        subtitle: 'Audio. Visual. Programming',
        description: ''
      },
      section: {
        works: {
          title: 'Selected Works',
          desc: 'Music, sound installations, and live performances',
          more: 'View All Works'
        },
        software: {
          title: 'Programming',
          desc: 'Original applications',
          more: 'View All Software',
          filter: {
            empty: 'No works match these filters'
          }
        },
        contact: {
          desc: 'Collaboration inquiries and social links'
        },
        opencall: {
          desc: '2027 Taiwan Tour call for artists'
        }
      },
      software: {
        vcv: {
          title: 'VCV Rack Modules',
          desc: "Modules for VCV Rack for drum synthesis, rhythm generation, mixing and placing sound in space",
          browse: 'Browse Full Module Manual',
          count: '39 modules across 6 categories'
        },
        apps: {
          title: 'Applications',
          desc: 'Original audio tools and creative software'
        }
      },
      apps: {
        visionmod: {
          name: 'Vision MOD',
          desc: "A real-time visual synth where one image or sound reshapes another",
          platform: 'macOS, Windows',
          manual: 'User Manual',
          appstore: 'View on the App Store',
          intro: 'Vision MOD is a real-time visual synthesizer that brings the Complex Oscillator idea from modular synthesis into the visual domain: a Modifier source provides the dynamics, a Carrier source provides the image those dynamics ride, and one footage modulates another to produce a new audio-visual phenomenon. Background removal happens only at the source, and every station after it keeps the subject cut out.<br><br>The signal flow is defined by the Signal Flow list in the main window. Fundamental Vision is pinned to slot 1 as the source anchor; downstream the user freely adds, reorders, bypasses, or removes modules: Stable Diffusion, Chromascope (eight layers, one per audio input), Minimalize, 3D Object, 3D Model (OBJ file or built-in shapes), Particle, Flow Warp, Feedback, Slow Motion, and a Plugin module that runs WGSL plugins (12 built in). The same module kind can be added multiple times, each wired into the chain independently, and every module has its own brush mask.<br><br>The program analyzes contour and color from the live image together with eight audio inputs and built-in LFOs to generate modulation signals that drive internal parameters; the same signals can be sent through CV Output to the audio interface and to a MIDI device for external hardware. Faders that support MIDI can be bound to a hardware controller with MIDI Learn. A project file holds all parameters, MIDI mappings, brush masks, and window positions. macOS runs Stable Diffusion 1.5 with ControlNet and a Hyper-SD15 1-step LoRA; Windows runs Stream Diffusion on CUDA / TensorRT. The Mac App Store version and the Windows version share a single codebase.',
          features: {
            pipeline: 'Modular signal flow with free reordering, bypass, and multiple instances per module',
            modulation: 'Modulation driven by image analysis, eight audio inputs, and built-in LFOs; MIDI Learn for hardware controllers',
            ai: 'Stable Diffusion 1.5 on macOS / Stream Diffusion on Windows',
            effects: 'Chromascope, Minimalize, 3D Object, 3D Model, Particle, Flow Warp, Feedback, Slow Motion',
            plugin: 'WGSL plugin module with 12 built-in plugins; write your own',
            cvmidi: 'CV / MIDI output for external hardware',
            crossplatform: 'On the Mac App Store; macOS and Windows share a single Rust + wgpu codebase'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "One app with six AUv3 plug-ins for use in AUv3-compatible music apps",
          platform: 'iOS, iPadOS, macOS',
          appstore: 'View on the App Store',
          intro: 'MADZINE AU Bundle is one app containing four AUv3 plug-ins, which appear in the host as six items: MOD HUB (MIDI and CV versions), Universal Rhythm (MIDI and built-in drum kit versions), ChaosTrio and Oscilloscope. Requires a host app that supports AUv3.<br><br>MOD HUB is a CV / MIDI modulation signal generator, ported from the HONKI app. It has an 8-stage MARF-style sequencer (two sets, A / B, with CROSSFADE), six LFOs, and DRAW waveforms that can be edited after drawing; a mixer combines the sources into four outputs. The MIDI version sends MIDI CC and notes, with SCALE quantization; the CV version outputs control signals at audio rate.<br><br>Universal Rhythm is the MADZINE signature rhythm workstation, ported from VCV Rack and HONKI. Four roles (Timeline / Foundation / Groove / Lead), nine tracks, and nine rhythm styles that can be assigned freely to the four roles. Each step has its own velocity, probability, decay and ratchet, and notes can be locked. The MIDI version sends notes on MIDI channel 10; the drum kit version has built-in drum sounds, and its sampler loads audio files, slices them and plays them back with granular synthesis. MULTI-OUTPUT sends tracks to separate channels in the host.<br><br>ChaosTrio is a compound effect with three slots running at the same time. Each slot can be DELAY (Delay / Reverb), weiii Documenta (a sampling granular effect ported from VCV Rack) or KARPLUS (a reverb based on Karplus-Strong synthesis). There are five ways to connect the slots, and their positions can be swapped; each effect has its own mix, level and chaos amount, modulated by Lorenz chaos. Two views: SIMPLE and FULL.<br><br>Oscilloscope includes an oscilloscope (with trigger), a spectrum analyzer (reference curves can be loaded), and FOURIER BOX, a 3D oscilloscope that shows how a waveform relates to its overtones. The three panels can be rearranged by dragging, and audio passes through.<br><br>All four plug-ins have a built-in help mode in English, Traditional Chinese and Japanese that explains whichever control you tap; dark or light background with a selectable main color; parameters can be controlled by host automation and MIDI CC.',
          features: {
            format: 'One app, four AUv3 plug-ins, shown as six items in the host',
            modhub: 'MOD HUB: 8-stage sequencer (A / B + CROSSFADE), six LFOs, DRAW, mixed to four outputs (MIDI / CV versions)',
            unirhythm: 'Universal Rhythm: four roles, nine tracks, nine rhythm styles, per-step velocity / probability / decay / ratchet (MIDI / drum kit versions)',
            sampler: 'Drum kit sampler: load audio files, slice, granular synthesis playback, MULTI-OUTPUT',
            chaostrio: 'ChaosTrio: three slots, DELAY / weiii Documenta / KARPLUS, five routings, Lorenz chaos modulation',
            oscilloscope: 'Oscilloscope: oscilloscope, spectrum with reference curves, FOURIER BOX 3D view, audio pass-through',
            help: 'Help mode in English / Traditional Chinese / Japanese',
            theme: 'Dark / light background, selectable main color',
            automation: 'Parameters controllable by host automation and MIDI CC'
          },
          tech: {
            format: 'Format',
            platformDetail: 'iOS / iPadOS, macOS (both available)',
            requirementLabel: 'Requirements',
            requirement: 'A host app that supports AUv3'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "A 3D spatial mixer that places up to 64 tracks in space and spreads them across up to 64 outputs",
          subtitle: '3D spatial mixer',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPad / macOS',
          appstore: 'View on the App Store',
          manual: 'User Manual',
          supportTitle: 'Support and Privacy',
          supportLink: 'Support and Contact',
          privacyLink: 'Privacy Policy',
          requirements: 'System Requirements',
          requirementsValue: 'macOS 14 or later / iPadOS 17 or later (iPad only, not iPhone)',
          intro: 'DECA PYRAMID is a 3D spatial mixer for iPad and macOS, developed in collaboration with HATAKEN. Each track has a sound source with an X, Y and Z position in three-dimensional space, and the app distributes the sound to the output points according to that position using VBAP (Vector Base Amplitude Panning). Tracks can be added from 1 up to 64; the app starts with 1 track, ADD TRACK adds more, and each track can be deleted.<br><br>Output points can be added from 1 up to 64; the default is 8 points at the corners of a cube. Press EDIT in the 3D overview to open the OUTPUT EDITOR, where you drag output points on the isometric view, add or delete points, and set each point\'s OUTPUT LEVEL knob; RESET returns points 1 to 8 to the cube positions. In each track\'s OUTPUT list, the USE checkbox selects which output points the track is sent to, and the INVERT checkbox sets the polarity used by ALL.<br><br>Each track has X, Y, Z, FILTER, SEND A, SEND B and ALL knobs. FILTER is a low-pass to the left and a high-pass to the right; ALL sends the sound equally to every output point, on top of the VBAP output. Double-click (double-tap on iPad) the LEVEL fader to return it to 0.7; the VU meters show pre and post levels. RETURN A and RETURN B each have LEVEL and FILTER, and there is a MASTER knob.<br><br>The X, Y and Z axes each have their own LFO mode: MANUAL, SEQUENCER, RANDOM or ROTATE, with SPEED, SMOOTH, AMOUNT, SEQUENCER SPEED and HOME parameters. Press PAN RECORD and drag the source in the 3D view to record a movement path; after STOP, all three axes switch to SEQUENCER and loop that path. The ACCENT HUE wheel in the header changes the interface accent color, and dragging up or down in its center sets the saturation.<br><br>On macOS, the settings let you assign every output point, SEND A / B, each track input and the RETURNs to any channel of any audio device, so several interfaces can be used at once. On iPad, the app uses one USB audio interface with a fixed channel layout. Setups can be saved as presets and loaded or deleted in the settings screen; the current state is also saved automatically. The DSP core is written in C++17 and the interface in Swift / SwiftUI.',
          captions: {
            macMain: 'macOS: tracks and 3D overview',
            macOutputs: 'macOS: output points',
            macSettings: 'macOS: settings and audio routing',
            ipadMain: 'iPad: tracks and 3D overview',
            ipadOutputs: 'iPad: output points',
            ipadSettings: 'iPad: settings'
          },
          support: {
            title: 'Support',
            contactTitle: 'Contact',
            contactBody: 'If you run into a problem or have a suggestion, please send an email. We usually reply within 48 hours.',
            faqTitle: 'Frequently Asked Questions',
            q1: 'How do I connect an audio interface?',
            a1: 'macOS: click the gear in the header to open the settings, then assign each output point, SEND A, SEND B, each track input and RETURN A / B to any device and channel. Several devices can be used at the same time; press Refresh Devices to list a newly connected device.<br><br>iPad: connect one USB audio interface. The channel layout is fixed. Inputs 1 to 8 are tracks 1 to 8, 9 to 10 are RETURN A, 11 to 12 are RETURN B, and 13 onward are tracks 9 to 64. Outputs 1 to 8 are output points 1 to 8, 9 is SEND A, 10 is SEND B, and 11 onward are output points 9 to 64.',
            q2: 'What is VBAP?',
            a2: 'Vector Base Amplitude Panning distributes a sound to the output points at different levels according to the position of the source in three-dimensional space. DECA PYRAMID starts with 8 output points at the corners of a cube; in the OUTPUT EDITOR you can move, add or delete them, up to 64 points.',
            q3: 'How do I add or delete tracks?',
            a3: 'Press ADD TRACK in the header to add a track, up to 64; the header shows the current track count. Each track\'s DELETE removes the track after confirmation, and the following tracks move up in order. At least 1 track always remains.',
            q4: 'How do I edit output points?',
            a4: 'Press EDIT in the 3D overview to open the OUTPUT EDITOR: drag to move output points, ADD OUTPUT to add, DELETE OUTPUT to delete (at least 1 point remains), and each point has an OUTPUT LEVEL knob. RESET returns points 1 to 8 to the cube positions. In each track\'s OUTPUT list, the USE checkbox selects which output points the track is sent to.',
            q5: 'How does the per-axis LFO work?',
            a5: 'Tap the LFO summary area on a track to open its LFO window. The X, Y and Z axes each select MANUAL, SEQUENCER, RANDOM or ROTATE, with separate SPEED, SMOOTH, AMOUNT and other parameters; the ALL row sets all three axes at once.',
            q6: 'How do I record a movement path?',
            a6: 'Press PAN RECORD on a track to start recording; the button changes to STOP. Drag the source in the 3D view, then press STOP. When a path has been recorded, all three axes switch to SEQUENCER and loop it.',
            q7: 'How do I adjust a track\'s volume?',
            a7: 'Drag the track\'s LEVEL fader. On macOS the fader is inside the track; on iPad it is at the sides of the track. Double-click (double-tap on iPad) the fader to return it to the default value of 0.7.',
            q8: 'How do I change the interface color?',
            a8: 'Click the color swatch next to the gear in the header to open the ACCENT HUE wheel. Drag the outer ring to change the accent color, and the track colors follow; drag up or down in the center circle to set the saturation.',
            q9: 'System Requirements',
            a9: '<ul><li>macOS 14 or later</li><li>iPadOS 17 or later (iPad only, not iPhone)</li><li>A multichannel audio interface is required to use multiple output points</li></ul>'
          },
          privacy: {
            title: 'Privacy Policy',
            updated: 'Last updated: December 8, 2026',
            s1Title: 'Overview',
            s1Body: 'DECA PYRAMID is a 3D spatial mixer developed by MADZINE in collaboration with HATAKEN. This policy explains how DECA PYRAMID handles your data.',
            s2Title: 'Data Collection',
            s2Body: '<p>DECA PYRAMID does not collect, transmit or store any personal data:</p><ul><li>Audio signals are processed entirely on your device. No audio is recorded, uploaded or sent to any server.</li><li>Microphone and audio input access is used only for live audio input processing. No recordings are stored.</li><li>Presets and settings are stored locally on your device. No cloud synchronization is used.</li><li>Audio routing settings stay on your device and are not shared externally.</li></ul>',
            s3Title: 'Third-Party Services',
            s3Body: 'DECA PYRAMID does not use any third-party analytics, advertising or tracking SDKs.',
            s4Title: 'User Control',
            s4Body: '<ul><li>Microphone access can be turned off at any time in System Settings &gt; Privacy &amp; Security &gt; Microphone on Mac, or Settings &gt; Privacy &amp; Security &gt; Microphone on iPad.</li><li>Presets can be deleted in the app\'s settings screen.</li><li>On iPad, deleting the app removes its presets and settings.</li><li>On Mac, presets and settings are kept in the app\'s container folder (~/Library/Containers/com.madzine.DECAPyramid). Deleting this folder removes them.</li></ul>',
            s5Title: 'Children\'s Privacy',
            s5Body: 'DECA PYRAMID does not collect data from any user, including children.',
            s6Title: 'Changes to This Policy',
            s6Body: 'If this policy is updated, the revised version will be posted on this page with an updated date.',
            s7Title: 'Contact',
            s7Body: 'If you have questions about this privacy policy, please write to <a href="mailto:mmmmmmmadman@yahoo.com.tw">mmmmmmmadman@yahoo.com.tw</a>.'
          }
        },
        jazzarchitect: {
          name: 'JazzArchitect',
          desc: 'Jazz chord analysis and music generation AU plugin',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect is a rule-based jazz harmony generator built on the recursive grammar framework proposed by Rohrmeier (2020). At its core, Probabilistic Context-Free Grammar (PCFG) generates chord progressions through recursive expansion and probabilistic selection of non-terminal symbols including Tonic, Dominant, and Subdominant. The system includes built-in jazz substitution rules such as tritone substitution, ii-V progressions, and secondary dominants, producing results with theoretically correct functional harmonic structures.<br><br>The application supports parameterized settings for 9 jazz styles, covering different eras and genres including Bebop, Hard Bop, Modal Jazz, and Cool Jazz. The StyleVector mechanism controls the probability weights for each rule within a given style, allowing users to adjust vector parameters to blend characteristics across styles. After chord progression generation, the system automatically executes a voice leading optimization algorithm that calculates minimum voice movement distances between adjacent chords to ensure smooth voice connections. A built-in chord synthesis engine provides real-time auditioning.<br><br>The application is available both as a standalone app and as an Audio Unit v3 plugin. As an AU plugin, it functions as a MIDI generator within DAWs such as Logic Pro and GarageBand, outputting chord MIDI signals to other tracks. Generated chord progressions can be exported as PDF scores. C++ DSP core with Swift UI frontend, supporting macOS and iOS.',
          features: {
            pcfg: 'PCFG-based jazz chord progression generation',
            styles: '9 jazz styles support',
            voicing: 'Voice leading optimization',
            synth: 'Chord synthesis engine',
            vector: 'Style vector control',
            pdf: 'PDF score export'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: '8-track polymetric complex rhythm machine',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer is an 8-track polymetric compound rhythm machine, ported from the HTML-based TriRhythm to a native macOS/iOS application. At its core is a Least Common Multiple (LCM) multi-clock scheduling algorithm where each track can be assigned arbitrary beat divisions. When multiple tracks run different division settings simultaneously (such as a 3:4:5 combination), the system automatically calculates the LCM across all tracks as the complete cycle length, precisely scheduling each track\'s trigger points within the cycle to produce compound rhythm patterns.<br><br>The interface provides timeline section management, allowing users to save different rhythm configurations as independent sections and arrange multiple sections sequentially to form complete performance structures. Each section can have different track divisions, timbres, and volume parameters. A visual playhead displays real-time beat positions and trigger states across all tracks through animation, providing intuitive rhythmic visual feedback. A built-in drum synthesis engine generates audio output with adjustable pitch, decay, and volume per track.<br><br>The application is available as both a standalone app and an Audio Unit v3 plugin, loadable in DAWs such as Logic Pro. It supports the Ableton Link protocol for beat and tempo synchronization with other Link-compatible devices on the same network. C++ DSP core with Swift/SwiftUI frontend, supporting both macOS and iOS.',
          features: {
            tracks: '8 tracks with independent division settings (arbitrary time signatures, e.g. 3:4:5)',
            lcm: 'LCM-based synchronization grid',
            section: 'Timeline section management',
            playhead: 'Visual playhead',
            au: 'Audio Unit v3 plugin support',
            link: 'Ableton Link synchronization'
          }
        },
        edgy: {
          name: 'Edgy',
          desc: "Photograph your gear, put faders and buttons on the photo, and send MIDI and OSC. Hand gestures work too",
          platform: 'macOS, iOS',
          intro: 'Edgy is a MIDI/OSC controller application for macOS and iOS. Its primary function is converting photographs of physical equipment into operable control panels. Users photograph synthesizers, mixers, or other audio equipment through the camera, set the photo as a background, then freely place touch controls—sliders, knobs, buttons—over the image, with each element independently assignable to a specific MIDI CC number or OSC address.<br><br>The application integrates the MediaPipe gesture detection engine, supporting real-time hand landmark tracking and gesture recognition with detected gestures mappable to MIDI signal output. Multi-touch functionality allows simultaneous operation of multiple controls. Grid mode provides a grid control interface for up to 200 signals, with each cell independently configurable as Continuous (continuous value), Trigger (single fire), or Gate (sustained fire) mode. The grid\'s X and Y axes can be set to different control behaviors separately, enabling two-dimensional control mapping.<br><br>All control signals are output via MIDI or OSC protocol to external software and hardware devices. The preset management system supports saving and loading different control configurations, with iCloud Drive synchronization across devices. The application offers 10 color themes. Supports both macOS and iOS, developed with Swift/SwiftUI.',
          features: {
            gesture: 'Real-time gesture analysis',
            canvas: 'Multi-touch canvas',
            grid: 'Customizable grid controller (sliders, circular fill)',
            midi: 'MIDI / OSC output mapping',
            preset: 'Preset management',
            gridxy: 'Grid X/Y independent mode',
            icloud: 'iCloud Drive preset sync',
            themes: '10 color themes'
          }
        },
        honki: {
          name: 'HONKI',
          desc: "An 8-track sequencer with built-in sounds and a mixer that also makes visuals",
          subtitle: '8-track sequencer and sound-source workstation',
          platform: 'iPad / macOS',
          appstore: 'View on the App Store',
          manual: 'User Manual',
          intro: 'HONKI is an 8-track sequencer and sound-source workstation for iPad and macOS. Each pattern has 8 tracks: tracks 1 to 4 are melodic, tracks 5 to 8 are drums, and every track has 8 segments that can be chained in order or at random. Each segment can remember its own sound-source settings, so the sound changes together with the segment. Melodic tracks have TRACK DELAY, which pushes the whole track\'s triggers later by 0 to 500 ms, or in beat divisions from 1/64 to 1 BAR with SYNC on; MIDI OUT and CV OUT are delayed with the track. The interface is divided into six pages: MAIN, VOICE, MIXER, UTILITY, PERFORM and VISUAL.<br><br>Each track uses one of four sound sources: SYNTH is a wavetable oscillator; SAMPLE supports slicing, multi-sample drum kits, live recording and granular synthesis, a SYNC LOOP mode keeps the sample loop following the BPM without changing pitch, and each track has an 8-slot MAGAZINE for switching samples during a performance; PHYSICAL is a resonator model; AU hosts Audio Unit instruments with 8 MACRO knobs. On drum tracks the MULTI pads can use LOOP or GATE launch modes, a built-in Acoustic drum kit is included, and every lane in the drum editor has its own mute.<br><br>MIXER has 8 channel strips, each with a 3-band EQ, compressor with sidechain, filter, and three sends: DELAY, REVERB and FX CHAIN. FX CHAIN is a three-slot send effect chain that can hold granular, KARPLUS and other effects; the DELAY TIME knob glides like tape, sliding the pitch instead of jumping. MASTER FX chains Audio Unit effects.<br><br>UTILITY provides an 8-stage envelope SEQUENCER, 6 LFOs and 4 OUTPUTs; the OUTPUTs can send CV through an audio interface. PERFORM lets you build custom performance controls from knobs, buttons, faders and XY pads; a long press on a control opens MOD ROUTE, which overlays the SEQUENCER, LFOs and envelopes onto parameters in real time. The same control can also send MIDI OUT: set a channel and a CC or NOTE, and it drives an external device while moving its internal parameter.<br><br>The fixed side panel on PERFORM has six tabs, GRID, TRACK, VOICE, SEND, EFFECT and LOOPER: GRID is a trigger grid; TRACK holds LOCK, DENSITY and DECAY faders for all 8 tracks; VOICE edits the selected track\'s sound-source parameters as faders; SEND holds the send and aux bus faders for all 8 tracks; EFFECT holds the effect and FX CHAIN parameters; LOOPER records 1, 2, 4 or 8 bars of the master output, applies a 3-band EQ to the loop and crossfades between LIVE and LOOP. Every control in the side panel can be assigned from PERFORM and MIDI. In SETUP any key of a physical keyboard can be assigned to the same function list as PERFORM MAPPING, including previous / next page, and each assignment can be MOMENTARY or LATCH.<br><br>The SEQUENCER curve and the LFO waveforms in UTILITY can be drawn by hand, and a drawn LFO can be stepped with S&H / T&H. Each track\'s DECAY envelope is available as a MOD ROUTE source. In MIXER each track can be sent to MASTER or to one of three aux buses, A1 to A3, each mapped to a physical output of the audio interface. The SYNTH oscillator plays the wavetable directly, with a pure sine at the leftmost POSITION.<br><br>VISUAL takes the camera, a photo or a video as its source and processes it through four stations, CHROMASCOPE, PARTICLE, MESH and FEEDBACK, driven by the audio, with output to an external display. Controls support MIDI Learn for external controllers, and recording writes the 8 track stems plus the master as WAV files. External audio can feed the tracks, and INPUT COMP aligns the return delay of the external input; CV can output CLOCK OUT and RESET OUT pulses, and the transport can follow an external CV clock and RESET IN.',
          captions: {
            main: 'MAIN: phrase editor and segment chaining',
            keys: 'MAIN: KEYS mode',
            voice: 'VOICE: sound source selection and parameters',
            mixer: 'MIXER: 8 channel strips, sends and master effects',
            utility: 'UTILITY: 8-stage envelope SEQUENCER, LFOs and OUTPUTs',
            perform: 'PERFORM: custom performance controls',
            visual: 'VISUAL: audio-driven visuals'
          }
        },
        honkiexperiment: {
          name: 'HONKI Experiment',
          desc: "Draw lines on screen and send them to your synths as CV and MIDI, up to 8 tracks",
          subtitle: 'Experimental-sound version of HONKI: a hand-drawn CV and envelope sequencer',
          platform: 'iPad / macOS',
          appstore: 'View on the App Store',
          manual: 'User Manual',
          intro: 'HONKI Experiment is the experimental-sound version of HONKI, a standalone app for iPad and macOS. The interface has three pages: MAIN, MIXER and VISUAL.<br><br>MAIN has up to 8 tracks. Each track is a horizontal canvas, stacked from top to bottom, and with fewer tracks the canvases fill the full height. You draw lines directly on the canvas, with time running horizontally and voltage vertically. A track can hold several unconnected line segments but only one value at any point in time; redrawing a range replaces the old line, and undrawn positions output 0 V. SPEED sets the time for one pass from left to right (0.1 to 60 seconds), and each track has a speed ratio with 15 steps from /8 to x8, so every track loops on its own. OFFSET adds or subtracts voltage on the lines of all tracks (±10 V).<br><br>Each track has a THRESHOLD; when the line crosses it upward, a Decay envelope is triggered, with adjustable DECAY (10 to 2000 ms), SHAPE and ATTACK (0.5 to 100 ms), and GLOBAL DECAY sets all tracks at once. Each track can apply S&H stepping, and its voltage range switches between -10 to +10 V and 0 to +10 V. A track can also switch from DRAW to EUCLID: LENGTH, FILL and SHIFT generate a Euclidean rhythm, every hit triggers the envelope, and the envelope height of each hit can be set on the canvas.<br><br>The line voltage (CV) and the envelope (ENV) of each track are two separate outputs, and SETTING routes them to any channel of the audio interface. MIDI OUT sends CC and notes per track, to a virtual MIDI source or an external device. Almost every fader and button supports MIDI Learn, and projects are saved as .honkiexp files.<br><br>MIXER has 4 channels, each with GAIN, FILTER, sidechain, PAN, MUTE, LEVEL and DIRECT OUT; MASTER has LIMITER DRIVE, volume and RECORD, which writes the 4 track stems and the master as 32-bit float WAV files. There is also a LOOPER (1, 2, 4 or 8 bars, 3-band LOOP EQ, LIVE / LOOP CROSSFADE) and a DELAY (TIME L / R, FEEDBACK, MIX, CHAOS, RATE). Each channel can take audio input or an Audio Unit (instrument or MIDI effect) as its source: one track\'s CV sets the pitch and one track\'s triggers play the notes, quantized with AMOUNT, OFFSET, SCALE and ROOT before reaching the AU; the AU window has 8 MACRO FADERS plus GLIDE, MOD and SUSTAIN.<br><br>VISUAL takes the camera, a photo or a video as its source and processes it through four stations, CHROMASCOPE, PARTICLE, MESH and FEEDBACK, driven by the audio of the 4 MIXER channels, with output to an external display; on Mac the output can also open in its own window.',
          captions: {
            main: 'MAIN: multi-track hand-drawn line canvas',
            euclid: 'MAIN: EUCLID track and hit heights',
            mixer: 'MIXER: 4 channels, LOOPER and DELAY',
            au: 'AU window: instrument, quantizer and MACRO FADERS',
            visual: 'VISUAL: audio-driven visuals'
          }
        },
        trans3: {
          name: "Trans3",
          desc: "Translate text and convert currencies from the Mac menu bar. You pick the languages and currencies. Open source (MIT License)",
          subtitle: "Menu bar translation and currency conversion for Mac, free to download, open source",
          platform: "macOS",
          download: "Download for macOS (DMG)",
          requirements: "Requirements",
          requirementsValue: "macOS 26 or later",
          captions: { translate: "Translation window", menu: "Language and currency settings in the menu bar", currency: "Currency conversion" },
          intro: "Trans3 is a translation and currency conversion tool that runs in the Mac menu bar, free to download. The interface is in English. Press and release Command and Option together twice in a row to open the translation window; you can also click the Trans3 icon in the menu bar and choose \"Open Translator\".<br><br>You choose the three translation languages in the \"Language 1\", \"Language 2\" and \"Language 3\" submenus of the Trans3 menu bar icon. 13 languages are available (Traditional Chinese, Simplified Chinese, English, Japanese, Korean, French, German, Spanish, Italian, Portuguese, Thai, Vietnamese, Indonesian); the defaults are Traditional Chinese, English and Japanese. Text you enter is translated into the other two selected languages; if the input language is not one of the three, it is translated into all three. Up to three options are listed per language, with a short note when options differ in tone or usage. Each option can be copied on its own. Each translation language has a \"More\" button in its heading row, which fetches up to three further translations that differ from those already listed and adds them below; when there are no more, the button shows \"No more\". Japanese translations show the hiragana reading in full-width parentheses after the kanji, for example 冷蔵庫（れいぞうこ）; \"Copy\" copies the translation without the readings. No readings are added when the original text is Japanese. Translation requires Claude Code installed on the computer and signed in with your own Claude account; translation uses that account's usage.<br><br>Enter an amount with a currency, for example \"15000 JPY\", to convert it into the other checked currencies. Check currencies in the \"Currencies\" submenu: several can be checked, with a minimum of 2, out of 13 (JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB). JPY / TWD / USD / EUR are checked by default. Exchange rates are updated daily and require an internet connection.<br><br>Requires macOS 26 or later. The shortcut requires the Accessibility permission: the first time, turn on Trans3 in System Settings &gt; Privacy &amp; Security &gt; Accessibility. Trans3 starts automatically when you log in. Notarized by Apple (Developer ID).<br><br>The source code is published on GitHub (github.com/mmmmmmmadman/Trans3) under the MIT License."
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "The Mac screen recorder MADZINE made for personal use. Screen, mic and computer audio are saved as separate files, and a transcript is written while you record",
          subtitle: "The Mac screen recorder MADZINE uses itself, free to download",
          platform: "macOS",
          download: "Download for macOS (DMG)",
          requirements: "Requirements",
          requirementsValue: "macOS 26 or later",
          caption: "Recording settings, mixer faders and transcript",
          intro: "EZ Tuber is the Mac screen recorder MADZINE uses for its own work, free to download. It records the entire screen or a single window. Microphone and system audio each have a fader, mute and level meter.<br><br>Each recording automatically creates a folder named with the date and time inside the output folder (Desktop by default). It contains a screen-only video, a microphone WAV, a system audio WAV, and subtitle and transcript files. The video and the two WAV files start at the same point, so they can be aligned at the start and combined in an editing or music production app.<br><br>While recording, a live transcript is generated with the speech recognition built into macOS. Every line of the transcript can be edited directly in the app; edits made after recording automatically update the subtitle and transcript files in the folder.<br><br>English and Japanese subtitle translation requires Claude Code installed on the computer and signed in with your own Claude account; translation uses that account's usage. Without it, recording and the original-language transcript work as usual. The interface language can be switched between EN / JP / TW.<br><br>Requires macOS 26 or later. On the first recording, allow the Screen &amp; System Audio Recording and Microphone permissions; after turning on screen recording permission, the app needs to be reopened. Notarized by Apple (Developer ID)."
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "A conducting tool for band improvisation. Cues and the bars left show up on every member's phone at once",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'Session Guide is a browser tool for band improvisation and live performance. The band leader sends cues from a phone and every member sees them at the same moment, replacing hand signals and eye contact that rarely carry across a stage.<br><br>The leader creates a room and receives a four-character code; members join by entering that code. Connections are peer-to-peer over WebRTC, so no server relays the data. A local mode is also available, running everything on a single device as a visual metronome.<br><br>Tempo is set by tapping, averaging the last four intervals to derive BPM, with five time signatures: 4/4, 3/4, 6/8, 7/8 and 5/4. The metronome is purely visual — one dot per beat, the downbeat marked in the accent color — with an optional click tone.<br><br>Cues are built from pads in three groups — editable text actions, intensity and tempo. The text pads can be renamed, added to and deleted, and are stored in the browser. Instant cues flash full-screen on every device immediately; bar cues start a countdown showing the remaining bars in oversized type, turning red on the final bar and flashing the cue when it reaches zero.<br><br>Each device derives beats and countdowns locally from timestamps rather than depending on the network beat by beat, with periodic clock synchronization correcting drift between devices. The interface is dark and minimal, available in Traditional Chinese, English and Japanese, and keeps the screen awake during performance via the Wake Lock API.',
          features: {
            sync: 'Peer-to-peer WebRTC, join with a four-character room code, no accounts',
            tap: 'Tap tempo, synced across all devices',
            meter: 'Five time signatures: 4/4, 3/4, 6/8, 7/8, 5/4',
            metronome: 'Visual metronome with accented downbeat, optional click',
            cues: 'Cues are composed from four pads — when, instantly or gradually, what, then what — and sent with START',
            ramp: 'Gradual cues: crescendo, diminuendo, accelerando and ritardando across bars, shown full-screen with progress',
            roles: 'Each member joins as conductor or follower, and can hand over mid-performance',
            countdown: 'Full-screen bar countdown with red final-bar warning',
            local: 'Local mode works offline as a standalone visual metronome',
            wakelock: 'Wake Lock keeps the screen on during performance',
            multilang: 'Trilingual interface (ZH / EN / JP)'
          }
        },
        watchnext: {
          name: 'WatchNext',
          desc: "Pick a streaming service and a region to see which movies and shows you can watch there",
          platform: 'macOS, iOS',
          intro: 'WatchNext is a cross-platform streaming search tool for movies and TV shows, available on macOS and iOS. The application integrates the TMDB API Watch Providers interface to query content catalogs across major streaming platforms including Apple TV, Netflix, Prime Video, and Disney+. After selecting a specific platform and region, the system automatically lists all available movies and shows for that platform in that region, with sorting by popularity, rating, release date, and other dimensions.<br><br>Search results display TMDB rating information alongside IMDb scores and Rotten Tomatoes freshness indexes integrated through the OMDb API, providing side-by-side comparison across three rating sources. Genre filtering narrows results to specific categories. Region selection supports 120 regions worldwide, with the system automatically filtering available content per platform based on the selected region and placing recently used regions at the top for quick switching. Keyword search by movie title, actor, or director is supported.<br><br>A favorites feature allows users to bookmark movies and shows of interest, with favorites data syncing across devices via iCloud. The interface supports English, Japanese, and Traditional Chinese. Built with Swift/SwiftUI using SwiftData for the data layer. Open-source project released under MIT license on GitHub.',
          features: {
            search: 'Multi-platform search (Apple TV, Netflix, Prime Video, Disney+)',
            rating: 'IMDb / Rotten Tomatoes rating comparison',
            genre: 'Genre filtering',
            region: 'Region selection (120 regions)',
            favorites: 'Favorites collection (iCloud sync)',
            multilang: 'Multi-language interface (EN / JA / ZH)'
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "Turns images or video into stop-motion animation, with AI upscaling and frame interpolation",
          platform: 'macOS, Windows',
          intro: 'AnyAni is a stop motion animation maker. Convert image sequences into video, or import video and extract frames to create stop-motion animation. Supports per-frame scale, offset, rotation, and chroma key background removal, with built-in Fade/Dissolve transitions.<br><br>Video import supports mp4, mov, avi, mkv, webm and more. Frames are extracted at the configured FPS, with playback speed control (including reverse) for different stop-motion styles. Built-in SNS resolution presets (4K, YouTube, Reels/Shorts/TikTok, Instagram Feed, etc.) with portrait/landscape toggle.<br><br>AI upscaling uses Real-ESRGAN models. On macOS, CoreML drives the Apple Neural Engine for 2-6x faster processing compared to traditional Vulkan, using 512x512 tiling with overlap blending to preserve original aspect ratios. On Windows, ncnn-vulkan supports NVIDIA, AMD, and Intel GPUs.<br><br>RIFE AI interpolation boosts frame count by 2-16x and works simultaneously with transitions. Hardware video encoding prioritizes VideoToolbox (macOS) or NVENC/AMF/QSV (Windows), with OpenH264 (BSD licensed, no GPL dependencies) as software fallback.<br><br>Built with Rust + egui, GPU compositing via wgpu compute shader. Interface supports English, Japanese, and Traditional Chinese.',
          features: {
            videoimport: 'Video Import → Stop Motion (mp4/mov/avi/mkv/webm and more)',
            upscale: 'AI Upscale (Real-ESRGAN, 2x/4x, Photo/Anime models)',
            rife: 'AI Interpolation (RIFE, 2x/4x/8x/16x)',
            speed: 'Playback Speed Control (forward / reverse)',
            resolution: 'SNS Resolution Presets (4K / YouTube / Reels / TikTok / Instagram)',
            transition: 'Transitions (Fade / Dissolve)',
            chromakey: 'Chroma Key (click-to-pick color + tolerance)',
            transform: 'Per-frame transforms (Scale / Offset / Rotation)',
            batch: 'Multi-select batch operations',
            multilang: 'Trilingual interface (EN / JP / TW)'
          }
        },
        mado: {
          name: 'MADO',
          desc: "A borderless window that shows a live camera feed or plays a video playlist, with a choice of audio output device",
          platform: 'macOS, Windows',
          download: 'Download — macOS / Windows',
          intro: 'MADO is a borderless camera & video preview tool. The window has no title bar or frame — the picture is the content — making it ideal as a floating reference image over other apps, a live webcam monitor, or a projection source for live performance.<br><br>The source switches between a live webcam and video playback. The webcam captures via AVFoundation with selectable camera devices. Video files are loaded by drag-and-drop; multiple files append to the playlist rather than replacing existing items, and each clip can be reordered, removed, or flipped independently in the playlist drawer. A three-state loop button cycles between play-through, repeat-one, and repeat-all.<br><br>All window operations happen on the borderless surface: drag anywhere to move the window, double-click to toggle fullscreen, drag the bottom-right corner to resize, and toggle always-on-top. The keyboard handles blackout, pause/resume, and return-to-start.<br><br>Audio output device and volume are configurable; RtAudio enumerates every CoreAudio output device (including External Headphones / HDMI). The accent colour is adjusted live with a HUE wheel, with four presets (Coral / Mint / Sky / Violet) that persist across launches.<br><br>Built with Rust + egui, video decoding via ffmpeg-next, audio output via RtAudio, and camera frames fed as RGBA via a Python AVFoundation service. Interface and manual support English, Japanese, and Traditional Chinese.',
          features: {
            borderless: 'Borderless window: drag anywhere to move, double-click fullscreen, corner resize, always-on-top',
            camera: 'Live webcam source (AVFoundation, selectable camera device)',
            dragdrop: 'Drag-drop video files; multiple files append to the playlist (never replaces existing items)',
            playlist: 'Playlist drawer: reorder, remove, per-clip flip',
            loop: 'Three-state loop: play-through / repeat-one / repeat-all',
            flip: 'Horizontal / vertical flip (UV-based, per-clip in video mode)',
            audio: 'Audio output device selection & volume (RtAudio enumerates all CoreAudio outputs)',
            hue: 'HUE wheel: live accent colour with Coral / Mint / Sky / Violet presets',
            keyboard: 'Keyboard control: blackout, pause/resume, return-to-start',
            multilang: 'Trilingual interface & manual (EN / JP / TW)'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "Place characters in your phone browser and a bouncing ball plays each one it hits. The higher a character sits, the higher its note",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'OSC Bounce is an interactive music toy that runs in the browser, designed mainly for phones in portrait. A ball bounces around the field; each hit on a character makes a sound, and a higher spot gives a higher note. Drag the four walls inward to shrink the field and the ball gets faster.<br><br>There are four waveform characters: SINE, TRI, SAW and PULSE. Pick one, tap to place it and its panel opens; drag to move. Each character has LENGTH, SPACE and ECHO faders plus SLIP. BALL switches between nine balls: steel, glass, marble, gum, tennis ball, sponge, cotton, watermelon and stone, each with its own physics and sound. Big balls ring several characters at once, small ones are faster, soft ones sound mellow.<br><br>RANDOM makes a new random set of characters, their settings, the ball and the walls; CLEAR removes all characters and puts the walls back to the full field. The palm button turns on tilt mode: the ball stops bouncing on its own and rolls as you tilt the phone; a higher SLIP rolls faster. The panel in the top-right switches between black and white backgrounds and Chinese, Japanese and English.<br><br>Character art, hand lettering and logo by OSC兄弟; programming by MADZINE. Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          copyright: 'Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          features: {
            bounce: 'A bouncing ball plays characters on hit; higher spot, higher note',
            characters: 'Four waveform characters: SINE / TRI / SAW / PULSE, tap to place, drag to move',
            walls: 'Drag the four walls to shrink the field; a smaller frame makes the ball faster',
            balls: 'Nine balls: steel, glass, marble, gum, tennis ball, sponge, cotton, watermelon, stone, each with its own physics and sound',
            panel: 'Each character has LENGTH / SPACE / ECHO faders and SLIP',
            random: 'RANDOM: new random characters, settings, ball and walls',
            clear: 'CLEAR: removes all characters and restores the full-field walls',
            tilt: 'Palm button: tilt mode, roll the ball by tilting the phone; higher SLIP rolls faster',
            theme: 'Black / white background toggle',
            multilang: 'Trilingual interface (Chinese / Japanese / English)'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "Patch the random modules you are dealt to make sound. More complex patches hit harder. Fight the computer or players online",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'Modular Fighters is a fighting game that runs in the browser, designed mainly for phones in portrait. The top of the screen shows the two fighters and their HP; the bottom is a case filled with random modules every round. Drag cables from outputs to inputs; the sound plays as soon as it reaches OUT, so you hear it while you patch.<br><br>Attack power comes from patch complexity: more modules, more cables and more modulation mean more damage. AUTO wires a simple patch for you; press SEND to attack. SEND attacks and gives you new modules, the sound you sent loops as the music, and higher power makes your fighter move faster. The opponent\'s sound plays together with yours.<br><br>Create a room and give the code to a friend to fight online; with no opponent, fight the computer at one of three difficulties. Choose from six fighters, and use a photo or video from your device as the background; it stays on your device only. The sound of the whole match is recorded and can be downloaded as MP3 after KO. The top-right of the home screen switches between Chinese, Japanese and English and sets the hue with a colour ring; the help page switches between black and white themes.<br><br>Character art and logo by OSC兄弟; programming by MADZINE. Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          copyright: 'Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          features: {
            layout: 'Portrait layout: two fighters and their HP on top, random modules below every round',
            patch: 'Drag cables from outputs to inputs; the sound plays as soon as it reaches OUT',
            power: 'Attack power comes from patch complexity: more modules, cables and modulation mean more damage',
            send: 'SEND attacks and gives you new modules; AUTO wires a simple patch for you',
            modules: 'Modules: VCO/LFO, 4-channel mixer, low-pass filter, wavefolder, stereo delay, ADSR, AR, 5-step sequencer, draw modulator',
            net: 'Room code play: create a room, give the code to a friend and fight online',
            cpu: 'Fight the computer when no opponent is around, three difficulties',
            characters: 'Six fighters to choose from; use a photo or video from your device as the background',
            record: 'The whole match is recorded; download it as MP3 after KO',
            theme: 'Black / white theme and a hue ring; fighters, HP bars and cables follow the hue',
            multilang: 'Trilingual interface (Chinese / Japanese / English)'
          }
        },
        oscilloscope: {
          name: 'Oscilloscope',
          desc: "See the waveform and spectrum of your mic or an audio file. Tap the 3D view to turn from one to the other",
          platform: 'Web'
        },
        vfm: {
          name: 'Visual Feedback Machine',
          desc: "Changes the sound from your microphone in real time in the browser, driven by a Lorenz chaos system or by the outlines or movement your camera sees",
          intro: 'Visual Feedback Machine is a browser-based real-time audio processing tool, developed in collaboration with Liora.<br><br>Signal chain: microphone → delay loop (with feedback) → granular engine (chaos-modulated) → bandpass filter → output. Three chaos sources switchable: Lorenz strange attractor (x/y/z axes), webcam real-time contour detection (X-distance, Y-distance, turning angle), or webcam motion detection (frame difference: horizontal position, vertical position and amount of movement).<br><br>Three chaos channels independently control different audio parameters: A → BPF frequency + grain position, B → delay time wobble, C → grain size + trigger density. The Chaos Amount fader controls the master modulation depth for all three channels.<br><br>No installation required — open in a browser to use. Requires microphone permission; Camera and Movement modes require camera permission.<br><br>If feedback gets out of control: lower the Feedback fader first and the loop decays within a few seconds; if the speaker output is re-entering the microphone and keeps building, lower the Volume, move the microphone away from the speaker, or use headphones; pressing Stop clears the delay loop, then press Start to begin again.',
          features: {
            chaos: 'Three chaos sources: Lorenz attractor + camera contour detection + camera motion detection',
            threechannel: 'Three independent chaos modulation channels (BPF / delay time / grain parameters)',
            granular: 'Granular engine: 16 grains, random direction and pitch shift (0.25x–4x)',
            camera: 'Real-time Sobel edge detection + Moore neighbor contour tracing',
            visual: 'Lorenz phase-space butterfly plot / contour scan preview / motion area and centroid preview',
            multilang: 'Trilingual interface (Traditional Chinese / EN / JP)'
          },
          launch: 'Launch App'
        },
        vav: {
          name: 'VAV',
          desc: 'Vision-Audio-Visual System for Eurorack — camera/audio input with CV output',
          intro: 'VAV (Vision-Audio-Visual System for Eurorack) is a real-time visual and audio integration system designed for modular synthesizers. Through a DC-coupled audio interface, contour detection and audio analysis are routed back to the Eurorack rack as CV/Gate.<br><br>The audio side includes a 4-track mixer, stereo Delay, Granular sampler, Reverb, Glitch, and Chaos modulation. The visual side uses OpenGL real-time rendering with 4-channel audio-reactive visuals (V2: load 4 images into the four camera regions), Stable Diffusion Img2Img real-time AI generation, and a Glitch Shader (Region Tear / Scanline Jitter / Block Shuffle).<br><br>CV output includes contour-driven 2-channel CV and 3-channel Decay Envelopes; every control can be MIDI-Learned to an external CC / Note via right-click.',
          features: {
            io: 'Camera + audio input, CV/Gate output to Eurorack via DC-coupled interface',
            audio: '4-track mixer + Stereo Delay / Granular / Reverb / Glitch / Chaos',
            visual: 'OpenGL real-time rendering + 4-channel audio-reactive visuals + Glitch Shader',
            ai: 'Stable Diffusion Img2Img real-time AI generation',
            cv: 'Contour-driven 2-channel CV + 3-channel Decay Envelope',
            midi: 'MIDI Learn on any control via right-click (CC / Note Toggle)'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "A live interpretation web app for talks. It translates the speaker into another language, and you can load notes beforehand so names and terms come out right",
          intro: 'Artist Talk Translator is a real-time speech translation tool designed for artist talks and lecture events. It uses ElevenLabs Scribe v2 for high-accuracy speech recognition (WER 2.3%) and Claude AI for high-quality real-time translation.<br><br>The key feature is "Preloaded Text": before the talk begins, import multiple text files (artist statements, artwork descriptions, glossaries, etc.). The translation engine references this content to correctly translate proper nouns, artwork names, and art terminology — like giving an interpreter reference materials beforehand.<br><br>Supports 16 languages with fully automatic detection and bidirectional translation (code-switching). The UI is available in English, Chinese, and Japanese. No software installation required — just open it in Chrome.',
          features: {
            realtime: 'ElevenLabs Scribe v2 speech recognition + Claude AI real-time translation',
            preloaded: 'Multiple file preloading for accurate terminology translation',
            languages: '16 languages with auto-detection and code-switching',
            ui: 'Trilingual UI (English, Chinese, Japanese)',
            stability: 'Long-session stable: auto-reconnect, mic hot-swap, continuous-speech commit, instant account-balance alert, in-app log download',
            noinstall: 'No installation required — runs in browser',
            cost: 'ElevenLabs: 2.5 hrs/month free. Claude API: ~$0.50–1.00/hr'
          },
          launch: 'Launch App',
          guideTitle: 'How to Use',
          guide: '<h3>Step 1: Get an ElevenLabs API Key</h3><ol><li>Go to <a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a> and create an account (free, no credit card required)</li><li>Go to <a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>Click "Create API Key" and copy it</li></ol><h3>Step 2: Get an Anthropic API Key</h3><ol><li>Go to <a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a> and create an account</li><li>Go to <a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>Click "Create Key" and copy it (starts with sk-ant-api03-)</li></ol><h3>Step 3: Add Anthropic Credits</h3><ol><li>The API key requires prepaid credits (separate from Claude Pro/Max subscription)</li><li>Go to <a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a> and add credits (minimum $5 USD)</li><li>Cost estimate: ~$0.50–1.00 USD per hour of translation</li><li>ElevenLabs includes 2.5 hours/month free</li></ol><h3>Step 4: Setup</h3><ol><li>Paste both API keys in the app</li><li>Select a model (Haiku = fastest/cheapest, Sonnet = balanced, Opus = highest quality)</li><li>Select two languages (Language A = primary speaker, Language B = other)</li><li>Optional: load text files with the artist\'s prepared statement for context-aware translation</li></ol><h3>Step 5: Start Translating</h3><ol><li>Click "Start Session"</li><li>Allow microphone access when prompted</li><li>The app automatically detects the spoken language and translates to the other</li><li>Click "Stop" to end the session</li></ol><h3>Notes</h3><ul><li>Requires internet connection</li><li>Best used in Google Chrome</li><li>API keys are stored locally in your browser only — never sent to any third-party server</li><li>Speech recognition accuracy: ~97.7% (WER 2.3%)</li><li>Supports automatic language detection and code-switching</li></ul>'
        }
      },
      works: {
        title: 'Works',
        desc: 'A complete archive of music, sound installations, and live performances',
        residency: {
          title: 'Residency'
        },
        filter: {
          all: 'All',
          music: 'Music',
          installation: 'Installation',
          performance: 'Performance'
        },
        mu: {
          desc: 'Interactive moving-image work for Murky Ghost\'s solo exhibition.',
          tagline: 'Interactive moving-image work for Murky Ghost\'s solo exhibition',
          venue: 'Sapporo Tenjinyama Art Studio · 2026',
          hero: '',
          intro1: 'In April 2026, artist Murky Ghost (周穆) was in residency at Sapporo Tenjinyama Art Studio. Over nine days, she invited daily visitors to tell her "something they had not said." The collected stories were broken apart, keeping only their keyword fragments, inner states, and contradictions — transformed into a flock of crows circling in the space.',
          intro2: 'At the rear of the exhibition, MADZINE produced a moving-image piece that turns Murky Ghost\'s handwritten residency notes into real-time imagery, where typed characters compose the shape of handwritten strokes. Pages auto-rotate every minute. When a viewer enters the frame, the text shrinks away from the body — words held in the act of flight, not yet formed or already broken.',
          intro3: '',
          program: {
            title: 'About Calligram Video',
            desc: 'The program used in this work was custom-built by MADZINE for this exhibition. It turns any handwritten text into a real-time interactive image where typed characters compose the shape of handwritten strokes, with person-silhouette interaction and video export built in.'
          },
          features: {
            calligram: 'Handwriting photo background removal → auto sentence segmentation → calligram layout',
            glyph: 'Glyph size scales with stroke thickness — larger characters on thick strokes, smaller on thin',
            pages: 'Multi-page text system, auto-switching by elapsed time',
            person: 'Real-time person segmentation; text shrinks and shifts away from the body',
            export: 'FullHD video export (AVAssetWriter, hardware H.264)',
            params: 'Live parameter adjustment: glyph size, density, interaction radius'
          },
          tech: {
            algoLabel: 'Calligram algorithm',
            algoDesc: 'Distance transform + greedy placement + two-stage hole filling; 11-level multi-resolution placement metadata',
            renderLabel: 'Real-time rendering',
            renderDesc: '884-character CoreText glyph atlas (1920×1920); GPU instanced quad sampling; mipmap to resolve sub-pixel disappearance',
            personLabel: 'Person interaction',
            personDesc: 'Apple Vision (VNGeneratePersonSegmentationRequest); shader samples mask gradient to repel and shrink characters',
            videoLabel: 'Video pipeline',
            videoDesc: 'AVAssetWriter + CVMetalTextureCache zero-copy; VideoToolbox hardware H.264'
          }
        },
        music: {
          title: 'Music',
          desc: 'Original music albums and EPs',
          albums: {
            dissolvingSounds: {
              desc: 'Classical foundations blended with electronic sounds, perfectly balancing electronic and real instruments. Synthesizer and piano serve as equal partners, creating a unique listening experience.'
            },
            fragranceLiang: {
              desc: 'Fragrance Liang, a fictional character manifested from past memories, appearing in different forms based on each individual\'s inner desires. Crafted by MAD and vocalist Alfa, using water as a medium to dissolve the bonds between human and non-human entities.'
            },
            helsinkiSapporo: {
              desc: 'Recording of conversations between a 3D printer and synthesizer in Sapporo, and a techno live set in Helsinki following the concept of STARMAN RETURNs. These two tracks represent two different approaches to the modular synth universe after studying in digital and physical domains.'
            },
            ovOct: {
              desc: 'Combining a robot drummer (Polyend Perc), Buchla, and ambient sampling collage, a watershed moment in the transition from musician to new media artist, and the beginning of works not created from musical notes.'
            },
            starmanReturns: {
              desc: 'Organic breathing techno pieces revealing one\'s feedback of the universe.'
            },
            matsu: {
              desc: 'Influenced by Berlin techno and Synth Wave, created while gazing at pine trees, merging inorganic techno with organic, living sensations and emotions.'
            },
            monologueInAnalogue: {
              desc: 'A new frontier created without dependence on beats. Expressing observation of the inner world and uncertainty, a spiritual journey through multiverses.'
            }
          }
        },
        performance: {
          title: 'Live Performance',
          desc: 'Modular synthesizer live performance selections',
          works: {
            utsurobune: {
              desc: 'A Butoh piece in collaboration with Butoh painter AKIYO. Responsible for visuals, sound, and stage design.'
            }
          }
        },
        audiovisual: {
          title: 'Motion and Pictures and Motion Pictures',
          desc: 'A series of visual works done in April 2024, while doing residency in Sapporo Tenjinyama Art Studio.'
        },
        tutorial: {
          title: 'Tutorials',
          desc: 'Modular synthesizer tutorial resources',
          vcvrack: {
            title: 'VCV Rack from Scratch',
            desc: 'VCV Rack beginner tutorial series, 8 episodes'
          }
        },
        interactive: {
          title: 'Physical Interaction',
          desc: 'Using sounds collected from human behaviour to drive the vibration of objects, further influencing a series of sound/image/device/performance works corresponding to the behaviour.',
          works: {
            kopiLuwak: {
              title: 'Conflicting Experience: Kopi Luwak',
              source: 'Civet Coffee: Brewing the Next Pandemic'
            },
            egg: {
              title: 'Conflicting Experience: Egg',
              source: 'What\'s behind Britain\'s egg shortage? - BBC Newsnight'
            },
            egg2: {
              title: 'Conflicting Experience: Egg #2'
            },
            salmon: {
              title: 'Conflicting Experience: Salmon',
              source: 'Salmon shortages in Alaska\'s Yukon River are changing Native ways of life'
            },
            standSteady: {
              desc: 'The performer performs a three-point headstand with head immersed in a bucket, using the performer\'s breath signals to strike the bucket.'
            },
            observingTofu: {
              desc: 'A series of observations conducted during the process of squeezing out excess water from tofu.'
            },
            nose: {
              title: 'Nose',
              desc: 'Using the snoring signals during sleep to tap on the pot lid.'
            },
            painting: {
              desc: 'Using a small knife to shave pigment from a pastel, the sound of the knife serves as a signal to vibrate the paper, allowing the pigment to naturally fall and become a painting.'
            }
          }
        },
        dance: {
          title: 'Dance Sound Design',
          desc: 'Sound and music design for contemporary dance and butoh performance'
        },
        research: {
          title: 'Research'
        },
        bandcamp: 'Listen on Bandcamp',
        youtube: 'Watch on YouTube'
      },
      contact: {
        title: 'Contact',
        desc: 'Open to collaborations, performance invitations, and any exchange',
        course: {
          title: 'Course',
          modular: 'Modular Synth Sound Design Online Course Registration',
          handout: 'Course handout download'
        },
        email: 'Email',
        social: 'Social',
        bandcamp: 'Bandcamp',
        youtube: 'YouTube',
        instagram: 'Instagram',
        github: 'GitHub',
        about: {
          title: 'About',
          bio: 'MADZINE is a multimedia artist from Kaohsiung, Taiwan, based between Europe and Japan. He creates through improvisation and balance of natural, electronic, acoustic, and digital elements. His artistic career began in Tokyo and Berlin, extending to numerous exhibitions and residency programs across Europe and Japan. With over a decade of experience in sound design education, he serves as an endorsed artist for the Soundfreak modular synthesizer brand. Additionally, he began software development in 2025, and has since developed more than a dozen custom audiovisual applications and over thirty digital modular synthesizers.'
        }
      },
      opencall: {
        title: 'Open Call',
        desc: 'HATAKEN × SAKAGUCHI × MADZINE 2027 Taiwan Tour — Call for Artists',
        closed: 'Applications are closed. Results will be announced on Tue, December 15, 2026.',
        facts: {
          dates: { label: 'Tour dates', value: '20 Feb 2027 Taipei · 24 Feb Taichung · 26 Feb Kaohsiung' },
          slots: { label: 'Places', value: '6 in total, 2 per city' },
          period: { label: 'Application period', value: '20 Oct – 1 Dec 2026' },
          fee: { label: 'Application fee', value: 'NT$1,000, includes a three-show ALL PASS and the workshop' },
          announce: { label: 'Results', value: 'Tue 15 Dec 2026' },
          apply: 'Apply now'
        },
        artists: {
          title: 'Artists',
          hataken: { name: 'HATAKEN', role: 'Co-founder, Tokyo Festival of Modular', bio: 'Tokyo-based modular synthesizer performer and electronic music producer. Active since the 1990s at festivals and clubs across North America, Europe and Asia, he moved from vintage analogue synth performances to modular systems and is widely regarded as Japan’s foremost modular synthesizer evangelist. His projects include the duo Wåveshåper with Greg Hunter, the collaboration SUGIZO × HATAKEN, and a seven-hour continuous set at Boom Festival 2012. In 2013 he co-founded the Tokyo Festival of Modular (TFoM) to build a catalyst for a new generation of modular artists and fans at a time when Tokyo had no modular scene; in 2024 TFoM and the Kansai Festival of Modular were united as Festival of Modular (FoM). He continues to perform and teach at events such as DOMMUNE and Modular Commune in Beijing.', video: 'HATAKEN at Modular Commune 24 (Beijing, 2024)' },
          sakaguchi: { name: 'Masayoshi Sakaguchi', role: 'Organiser, Festival of Modular', bio: 'Kansai-based modular synthesizer improviser and DJ whose sets move freely between industrial, noise, drone, ambient and minimal techno. After twenty years of personal research in music and sound, he found in modular synthesizers the instrument for creating IDM, ambient, glitch and sample manipulation. Driven by a strong curiosity for hardware synthesizers, he runs workshops and discussion events across Japan. He launched the Kansai Festival of Modular (KFoM) in 2019, took over the Tokyo Festival of Modular in 2024 and united the two as Festival of Modular (FoM), which he now organises; in 2025 he curated Festival of Modular at EXPO 2025 Osaka, Kansai. He also runs the DIY outdoor festival BonDisco and has appeared at the Setouchi Triennale 2019 and Okayama Art Summit 2022.', video: 'Masayoshi Sakaguchi Live at NOON Osaka' }
        },
        s1: { title: '1. About the Tour', body: '<p>HATAKEN and SAKAGUCHI, organisers of TFoM, are joining MADZINE for a Taiwan tour with performances and workshops in Taipei, Taichung and Kaohsiung. Local artists are invited to apply through this open call. Each selected artist performs a 30-minute set.</p><ul class="oc-kv"><li><span class="oc-kv__key">Tour dates</span><span class="oc-kv__val">Sat 20 Feb 2027 Taipei, Wed 24 Feb Taichung, Fri 26 Feb Kaohsiung</span></li><li><span class="oc-kv__key">Line-up</span><span class="oc-kv__val">TFoM organisers HATAKEN and SAKAGUCHI, MADZINE, and the artists selected through this open call (two per city)</span></li></ul>' },
        s2: { title: '2. Places and Eligibility', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Places</span><span class="oc-kv__val">6 in total (2 each in Taipei, Taichung and Kaohsiung)</span></li><li><span class="oc-kv__key">Who can apply</span><span class="oc-kv__val">Primarily artists working with modular synthesizers. Artists running software modular systems such as VCV Rack on a computer or iPad are also welcome, and other instruments may be combined in the performance. Any style is welcome. Applicants must be able to arrange their own travel to the venue.</span></li></ul>' },
        s3: { title: '3. How to Apply', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Application period</span><span class="oc-kv__val">20 October to 1 December 2026</span></li><li><span class="oc-kv__key">How</span><span class="oc-kv__val"><a href="https://docs.google.com/forms/d/e/1FAIpQLSd-4GeCF0UU6O9Q1B5Atlmgwxje7bVctSFMkFLC6OjJR5UbVA/viewform" target="_blank" rel="noopener">Online application form</a> (Google Forms, opens in a new tab)</span></li><li><span class="oc-kv__key">What to submit</span><span class="oc-kv__val"><ul class="oc-bullets"><li>Basic information: name, email, contact details, city of residence</li><li>Demo of your work or performance: a 20–30 minute audio-only recording (to be uploaded to StreetVoice as promotional material), plus a video that clearly shows the instruments and sound sources used throughout the piece</li><li>Preferred show: Taipei, Taichung or Kaohsiung</li></ul></span></li><li><span class="oc-kv__key">Application fee</span><span class="oc-kv__val">NT$1,000 (includes an ALL PASS valid for all three tour shows and workshop participation)</span></li></ul>' },
        s4: { title: '4. Selection', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Review</span><span class="oc-kv__val">Applications are reviewed jointly by HATAKEN, SAKAGUCHI and MADZINE. Criteria: completeness, sound design, and the proportion of modular synthesis used</span></li><li><span class="oc-kv__key">Announcement</span><span class="oc-kv__val">Tue 15 Dec 2026 on the MADZINE Facebook page, with selected artists notified by email</span></li></ul>' },
        s5: { title: '5. Rights and Obligations of Selected Artists', body: '<ul class="oc-bullets"><li>Everyone who completes registration and payment receives an ALL PASS (all three tour shows plus workshop participation), whether or not selected</li><li>Selected artists perform on stage alongside the line-up and are expected to attend the pre-show rehearsal and to cooperate with promotional material shoots and submissions</li></ul>' },
        s6: { title: '6. Dates and Venues', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Sat 20 Feb 2027, Taipei</span><span class="oc-kv__val">Taiwan Contemporary Culture Lab (C-LAB)</span></li><li><span class="oc-kv__key">Wed 24 Feb 2027, Taichung</span><span class="oc-kv__val">The Pillars</span></li><li><span class="oc-kv__key">Fri 26 Feb 2027, Kaohsiung</span><span class="oc-kv__val">LIVE WAREHOUSE (small hall)</span></li></ul>' },
        s7: { title: '7. Tickets', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Prices</span><span class="oc-kv__val">Advance NT$800, door NT$1,000</span></li><li><span class="oc-kv__key">Ticketing platform</span><span class="oc-kv__val">To be announced</span></li></ul>' },
        s8: { title: '8. Contact', body: '<ul class="oc-kv"><li><span class="oc-kv__key">Email</span><span class="oc-kv__val"><a href="mailto:madzinetw@gmail.com">madzinetw@gmail.com</a> (MADZINE)</span></li></ul>' },
        s9: { title: '9. Terms and Conditions', body: '<h3 class="oc-sub">(1) Eligibility</h3><ul class="oc-bullets"><li>Applicants must be at least 18 years old. Applicants under 18 may apply only with the consent of a legal guardian.</li><li>Applicants, whether individuals or groups, must arrange their own transport to the assigned show. The organiser does not provide travel or accommodation support.</li><li>Selected artists must take part in the full rehearsal and performance schedule of their show. Those unable to do so forfeit their place, which passes to an alternate artist.</li><li>The organiser may disqualify any application found to contain false information, impersonation or duplicate submissions.</li></ul><h3 class="oc-sub">(2) Image Rights and Use of Recordings</h3><ul class="oc-bullets"><li>Applicants agree that photographs, video and audio recorded by the organiser and co-organisers during the event (including registration, rehearsals, performances and workshops) may be used free of charge for the promotion and documentation of this and future events, on social media, in press releases and on official websites, without limit on region or number of uses.</li><li>Copyright in such material belongs to the organiser. Applicants waive any claim to remuneration or fees of any kind.</li><li>Demo audio and video submitted at the open call stage may be used by the organiser for playlist promotion on partner platforms such as StreetVoice. Applicants consent to this use.</li><li>Applicants with specific concerns about the scope of image use should notify the organiser separately in writing when applying. Each case will be assessed individually.</li></ul><h3 class="oc-sub">(3) Cancellation and Changes</h3><ul class="oc-bullets"><li>In the event of force majeure (natural disaster, epidemic, government restrictions and the like), the organiser may cancel, postpone or change the venue or programme, and will notify registered applicants as soon as possible by email or through official channels.</li><li>If the event is cancelled for such reasons, application fees already paid will be refunded or credited toward a future event as circumstances allow. Details will be announced at that time.</li><li>The organiser reserves the right to adjust the number of places, the programme and the workshop format according to applications and selection. Changes will be announced through official channels.</li><li>Selected artists who, for personal reasons, cannot complete the rehearsal or perform as scheduled must inform the organiser in advance so that an alternate can be arranged. The organiser reserves the right to pursue liability for unannounced absence.</li></ul>' },
        credits: 'Event planning: 熊也 　/　 Visual: <a href="https://www.instagram.com/xinhsin/" target="_blank" rel="noopener">@xinhsin</a> 　/　 <a href="https://www.patreon.com/madzinetw/posts/171658751" target="_blank" rel="noopener">Original post on Patreon</a>'
      },
      brand: {
        tagline: 'Taiwanese Sound Designer based in Tokyo'
      },
      footer: {
        copyright: '\u00A9 {year} MADZINE. All rights reserved.'
      },
      tutorial: {
        handout: 'Modular Synth Sound Design',
        handoutDesc: 'Course handout download'
      },
      mod: {
        uni_rhythm: {
          desc: 'Compact 4-track rhythm generator with 10 world music styles, 8-voice drum synthesis, primary-priority merged outputs, master isolator and drive, and 16-channel poly output for Portal',
          feat0: '10 world music rhythm styles with per-role selection',
          feat1: '4 rhythmic roles: Timeline, Foundation, Groove, Lead',
          feat2: '8-voice ExtendedDrumSynth (2 voices per role)',
          feat3: 'Per-role FREQ/DECAY/VEL controls with CV',
          feat4: 'EXT IN for external sound sources per role',
          feat5: 'Master 3-band isolator (LOW/MID/HIGH) and tube drive',
          feat6: 'Stereo MIX L/R output with SPREAD control',
          feat7: '16-channel POLY output for Portal crossfading',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Overview</h3>\n<p style="margin-bottom: 1rem;">Compact 4-track cross-cultural rhythm generator with 10 world music styles and 8-voice integrated drum synthesis. Each of the 4 roles (Timeline, Foundation, Groove, Lead) features independent pattern sequencing with 2 synthesized voices, supporting per-role style selection, density and length control, external audio input mixing, and fill patterns. The master section provides a 3-band isolator, tube drive, stereo spread, and a 16-channel polyphonic output designed for seamless crossfading with the Portal module.</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">4-Role System</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline</b> (Voices 0-1): Time-keeping layer. Bells, hi-hats, and ride cymbals in the 3-12kHz range.</li>\n<li><b>Foundation</b> (Voices 2-3): Bass layer at 40-150Hz. Kick drums and low-frequency bass drums.</li>\n<li><b>Groove</b> (Voices 4-5): Mid-range 250-700Hz. Snare drums, claps, and congas.</li>\n<li><b>Lead</b> (Voices 6-7): High-frequency embellishments and accents. Ghost notes and fills.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Per-Role Controls</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>: Rhythm style (0-9, snapped to integers). Each role can have a different style. CV: ±5V selects style.</li>\n<li><b>DENSITY</b>: Pattern density (0-100%). Foundation default 20%, Timeline 40%, others 50%. CV: ±5V modulation.</li>\n<li><b>LENGTH</b>: Pattern length (4-32 steps, integer snap).</li>\n<li><b>FREQ</b>: Frequency modifier (-1 to +1 octave). CV: ±1V = ±0.2 octave.</li>\n<li><b>DECAY</b>: Decay multiplier (0.2x to 2.0x). CV: ±1V = ±0.18x (±5V = ±0.9x).</li>\n<li><b>MIX</b>: Blend between internal synth (0%) and external audio (100%).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">External Audio Inputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN 1/2</b>: Two external audio inputs per role, corresponding to voice 1 and voice 2.</li>\n<li><b>VCA Envelope</b>: External audio volume responds to hit velocity with natural dynamics. Decay is faster for louder hits.</li>\n<li><b>MIX Knob</b>: Crossfades between internal drum synthesis and external audio sources.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Global Parameters</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Variation</b>: Pattern variation amount (default 30%). Controls how much patterns evolve over time.</li>\n<li><b>Humanize</b>: Humanize timing and velocity (default 50%). Adds organic feel to rhythms.</li>\n<li><b>Swing</b>: Swing amount (default 50%). Adjusts timing of off-beat notes.</li>\n<li><b>Rest</b>: Rest probability with CV input. Removes hits from patterns probabilistically.</li>\n<li><b>Fill</b>: Combined fill probability and intensity (default 30%). Pre-determined at bar start.</li>\n<li><b>Articulation</b>: Articulation amount. Enables Ghost, Accent, Rim, Flam, Drag, Buzz, Ruff articulations.</li>\n<li><b>Ghost Notes</b>: Ghost note probability.</li>\n<li><b>Accent</b>: Accent probability.</li>\n<li><b>Spread</b>: Stereo spread for mix output (default 50%).</li>\n<li><b>Regenerate</b>: Generate new patterns based on current settings.</li>\n<li><b>Reset</b>: Reset all step counters to zero.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master Section</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low</b>: 3-band isolator low band (250Hz crossover). Bipolar: -1 = kill, 0 = unity, +1 = +12dB boost.</li>\n<li><b>Isolator Mid</b>: 3-band isolator mid band (250Hz-4kHz). Same bipolar control.</li>\n<li><b>Isolator High</b>: 3-band isolator high band (4kHz crossover). Same bipolar control.</li>\n<li><b>Master Drive</b>: Asymmetric tube saturation (0-100%). Creates warm even harmonics with DC blocker.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Primary-Priority Merged Outputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>: Sum of both voices per role (primary + secondary).</li>\n<li><b>Gate</b>: Merged gate output. When both voices trigger simultaneously, primary voice takes priority.</li>\n<li><b>Pitch CV</b>: 1V/Oct pitch output from the last triggered voice (primary priority). C4 = 0V.</li>\n<li><b>Vel/Env</b>: Velocity envelope CV (0-10V) from the priority voice.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Clock and Timing</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLK</b>: External clock input. Required for pattern playback.</li>\n<li><b>RST</b>: Reset input. Returns all step counters to zero.</li>\n<li><b>REGEN</b>: Regenerate trigger input. Generates new patterns based on current settings.</li>\n<li><b>PPQN</b>: 1 (quarter), 2 (8th), or 4 (16th note) pulses per quarter. Set via right-click menu.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Outputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Per-Role Audio</b>: Individual role audio output (sum of 2 voices).</li>\n<li><b>Per-Role Gate</b>: Merged trigger output per role.</li>\n<li><b>Per-Role Pitch</b>: 1V/Oct CV output per role.</li>\n<li><b>Per-Role Vel/Env</b>: Velocity envelope CV output per role.</li>\n<li><b>MIX L/R</b>: Stereo master mix with isolator, drive, and spread applied.</li>\n<li><b>POLY</b>: 16-channel polyphonic output. 4 roles x 4 channels (Audio, Gate, Pitch, VelEnv). Designed for Portal.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Per-Role Parameter Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Style</b>: Timeline role rhythm style (0-9, integer snap).</li>\n<li><b>Timeline Density</b>: Timeline role pattern density (0-100%, default 40%).</li>\n<li><b>Timeline Length</b>: Timeline role pattern length (4-32 steps, integer snap).</li>\n<li><b>Timeline Freq</b>: Timeline role frequency modifier (-1 to +1 octave).</li>\n<li><b>Timeline Decay</b>: Timeline role decay multiplier (0.2x to 2.0x).</li>\n<li><b>Timeline Mix (Int/Ext)</b>: Timeline role internal synth (0%) to external audio (100%).</li>\n<li><b>Foundation Style</b>: Foundation role rhythm style (0-9, integer snap).</li>\n<li><b>Foundation Density</b>: Foundation role pattern density (0-100%, default 20%).</li>\n<li><b>Foundation Length</b>: Foundation role pattern length (4-32 steps, integer snap).</li>\n<li><b>Foundation Freq</b>: Foundation role frequency modifier (-1 to +1 octave).</li>\n<li><b>Foundation Decay</b>: Foundation role decay multiplier (0.2x to 2.0x).</li>\n<li><b>Foundation Mix (Int/Ext)</b>: Foundation role internal synth (0%) to external audio (100%).</li>\n<li><b>Groove Style</b>: Groove role rhythm style (0-9, integer snap).</li>\n<li><b>Groove Density</b>: Groove role pattern density (0-100%, default 50%).</li>\n<li><b>Groove Length</b>: Groove role pattern length (4-32 steps, integer snap).</li>\n<li><b>Groove Freq</b>: Groove role frequency modifier (-1 to +1 octave).</li>\n<li><b>Groove Decay</b>: Groove role decay multiplier (0.2x to 2.0x).</li>\n<li><b>Groove Mix (Int/Ext)</b>: Groove role internal synth (0%) to external audio (100%).</li>\n<li><b>Lead Style</b>: Lead role rhythm style (0-9, integer snap).</li>\n<li><b>Lead Density</b>: Lead role pattern density (0-100%, default 50%).</li>\n<li><b>Lead Length</b>: Lead role pattern length (4-32 steps, integer snap).</li>\n<li><b>Lead Freq</b>: Lead role frequency modifier (-1 to +1 octave).</li>\n<li><b>Lead Decay</b>: Lead role decay multiplier (0.2x to 2.0x).</li>\n<li><b>Lead Mix (Int/Ext)</b>: Lead role internal synth (0%) to external audio (100%).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Input Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Clock</b>: Clock input for pattern playback.</li>\n<li><b>Reset</b>: Reset input. Returns all step counters to zero.</li>\n<li><b>Regenerate</b>: Trigger input to generate new patterns.</li>\n<li><b>Rest CV</b>: CV input for rest probability modulation.</li>\n<li><b>Fill Trigger</b>: Trigger input for fill activation.</li>\n<li><b>Timeline Style CV</b>: CV input for Timeline style modulation.</li>\n<li><b>Timeline Density CV</b>: CV input for Timeline density modulation.</li>\n<li><b>Timeline Freq CV</b>: CV input for Timeline frequency modulation.</li>\n<li><b>Timeline Decay CV</b>: CV input for Timeline decay modulation.</li>\n<li><b>Foundation Style CV</b>: CV input for Foundation style modulation.</li>\n<li><b>Foundation Density CV</b>: CV input for Foundation density modulation.</li>\n<li><b>Foundation Freq CV</b>: CV input for Foundation frequency modulation.</li>\n<li><b>Foundation Decay CV</b>: CV input for Foundation decay modulation.</li>\n<li><b>Groove Style CV</b>: CV input for Groove style modulation.</li>\n<li><b>Groove Density CV</b>: CV input for Groove density modulation.</li>\n<li><b>Groove Freq CV</b>: CV input for Groove frequency modulation.</li>\n<li><b>Groove Decay CV</b>: CV input for Groove decay modulation.</li>\n<li><b>Lead Style CV</b>: CV input for Lead style modulation.</li>\n<li><b>Lead Density CV</b>: CV input for Lead density modulation.</li>\n<li><b>Lead Freq CV</b>: CV input for Lead frequency modulation.</li>\n<li><b>Lead Decay CV</b>: CV input for Lead decay modulation.</li>\n<li><b>Timeline Audio Input 1</b>: External audio input 1 for Timeline role.</li>\n<li><b>Timeline Audio Input 2</b>: External audio input 2 for Timeline role.</li>\n<li><b>Foundation Audio Input 1</b>: External audio input 1 for Foundation role.</li>\n<li><b>Foundation Audio Input 2</b>: External audio input 2 for Foundation role.</li>\n<li><b>Groove Audio Input 1</b>: External audio input 1 for Groove role.</li>\n<li><b>Groove Audio Input 2</b>: External audio input 2 for Groove role.</li>\n<li><b>Lead Audio Input 1</b>: External audio input 1 for Lead role.</li>\n<li><b>Lead Audio Input 2</b>: External audio input 2 for Lead role.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Output Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Audio</b>: Timeline role merged audio output (sum of 2 voices).</li>\n<li><b>Timeline Gate</b>: Timeline role merged gate/trigger output (primary priority).</li>\n<li><b>Timeline Pitch CV (1V/Oct, C4=0V)</b>: Timeline role pitch CV output.</li>\n<li><b>Timeline Velocity Envelope</b>: Timeline role velocity envelope CV output.</li>\n<li><b>Foundation Audio</b>: Foundation role merged audio output (sum of 2 voices).</li>\n<li><b>Foundation Gate</b>: Foundation role merged gate/trigger output (primary priority).</li>\n<li><b>Foundation Pitch CV (1V/Oct, C4=0V)</b>: Foundation role pitch CV output.</li>\n<li><b>Foundation Velocity Envelope</b>: Foundation role velocity envelope CV output.</li>\n<li><b>Groove Audio</b>: Groove role merged audio output (sum of 2 voices).</li>\n<li><b>Groove Gate</b>: Groove role merged gate/trigger output (primary priority).</li>\n<li><b>Groove Pitch CV (1V/Oct, C4=0V)</b>: Groove role pitch CV output.</li>\n<li><b>Groove Velocity Envelope</b>: Groove role velocity envelope CV output.</li>\n<li><b>Lead Audio</b>: Lead role merged audio output (sum of 2 voices).</li>\n<li><b>Lead Gate</b>: Lead role merged gate/trigger output (primary priority).</li>\n<li><b>Lead Pitch CV (1V/Oct, C4=0V)</b>: Lead role pitch CV output.</li>\n<li><b>Lead Velocity Envelope</b>: Lead role velocity envelope CV output.</li>\n<li><b>Mix L</b>: Left stereo master mix output (with isolator, drive, spread).</li>\n<li><b>Mix R</b>: Right stereo master mix output (with isolator, drive, spread).</li>\n<li><b>Poly Out (16ch for Portal)</b>: 16-channel polyphonic output (4 roles x 4 channels).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Technical Specifications</h3>\n<ul style="padding-left: 1.5rem;">\n<li>Module width: 32HP</li>\n<li>Voice count: 8 (2 per role)</li>\n<li>Synth modes: SINE (pitched), NOISE (unpitched)</li>\n<li>Pattern length: 4-32 steps per role</li>\n<li>Isolator crossovers: 250Hz / 4kHz (Linkwitz-Riley 4th order)</li>\n<li>Drive: Asymmetric tube saturation with DC blocker</li>\n<li>Poly output: 16 channels (4 roles x 4 data types)</li>\n<li>Processing: 32-bit floating point</li>\n</ul>'
        },
        portal: {
          desc: 'Poly crossfader for UniRhythm with 3-band isolator, tube drive, DJ-style cue monitoring, and selectable crossfader curve',
          feat0: '2x 16-channel poly input (A/B decks from UniRhythm)',
          feat1: 'Crossfader with 3 curve types: Linear, Equal Power, Cut',
          feat2: '3-band isolator (LOW/MID/HIGH) with kill capability',
          feat3: 'Tube drive with asymmetric saturation',
          feat4: 'DJ-style CUE A/B monitoring with dedicated stereo output',
          feat5: 'Per-role CV outputs: Gate, Pitch, Vel/Env (crossfaded)',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Overview</h3>\n<p style="margin-bottom: 1rem;">Poly crossfader designed for mixing between two UniRhythm modules in a DJ-style workflow. Accepts two 16-channel polyphonic inputs (Deck A and Deck B) from UniRhythm\'s POLY output, providing smooth crossfading between rhythm generators with a 3-band isolator, tube drive, and dedicated cue monitoring output. The crossfader curve can be selected from three types via the right-click menu. Per-role CV outputs (Gate, Pitch, Vel/Env) are also crossfaded for external synthesis control.</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Poly Channel Layout</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Channels 0-3</b>: Timeline (Audio, Gate, Pitch, VelEnv)</li>\n<li><b>Channels 4-7</b>: Foundation (Audio, Gate, Pitch, VelEnv)</li>\n<li><b>Channels 8-11</b>: Groove (Audio, Gate, Pitch, VelEnv)</li>\n<li><b>Channels 12-15</b>: Lead (Audio, Gate, Pitch, VelEnv)</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Crossfader</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>XFADE Slider</b>: Horizontal slider. A (left) to B (right). Default: center (50%).</li>\n<li><b>Cross CV</b>: CV input for crossfader position. ±10V maps to ±1.0 position offset (coefficient 0.1).</li>\n<li><b>Linear Curve</b>: Straight gain crossfade. A = 1-pos, B = pos.</li>\n<li><b>Equal Power (default)</b>: Constant power crossfade using sine/cosine. No dip at center.</li>\n<li><b>Cut Curve</b>: DJ-style hard cut with overlap zone. A stays at full until 40%, B stays at full after 60%.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Isolator</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>: Low band gain (below 250Hz). Bipolar: -1 = kill, 0 = unity, +1 = +12dB boost. Quadratic cut for musical feel.</li>\n<li><b>MID</b>: Mid band gain (250Hz-4kHz). Same bipolar control.</li>\n<li><b>HIGH</b>: High band gain (above 4kHz). Same bipolar control.</li>\n<li><b>Filter Type</b>: Linkwitz-Riley 4th order (cascaded 2nd order Butterworth) for phase-coherent crossover.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Drive</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>: Master tube drive (0-100%). Asymmetric waveshaping: soft saturation on positive, harder on negative for even harmonics.</li>\n<li><b>Makeup Gain</b>: Automatic gain compensation to maintain perceived volume.</li>\n<li><b>DC Blocker</b>: 1st order high-pass at ~10Hz removes DC offset from saturation.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Cue Monitoring</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CUE Button</b>: Toggle between A and B. Displays current selection as colored text.</li>\n<li><b>CUE L/R</b>: Dedicated stereo output for headphone monitoring. Outputs raw audio from selected deck (A or B) without crossfader, isolator, or drive processing.</li>\n<li><b>Use Case</b>: Pre-listen to the incoming deck before crossfading, just like a DJ mixer.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV Outputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Gate</b>: Crossfaded gate signal per role (Timeline, Foundation, Groove, Lead).</li>\n<li><b>Pitch</b>: Crossfaded pitch CV per role (1V/Oct).</li>\n<li><b>Vel/Env</b>: Crossfaded velocity envelope CV per role.</li>\n<li><b>Layout</b>: Upper group (Timeline + Groove), Lower group (Foundation + Lead).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Inputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Poly in A</b>: 16-channel polyphonic input from UniRhythm Deck A.</li>\n<li><b>Poly in B</b>: 16-channel polyphonic input from UniRhythm Deck B.</li>\n<li><b>Cross CV</b>: Crossfader position CV modulation (±10V, coefficient 0.1).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Outputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Master L/R</b>: Stereo master output with crossfade, isolator, drive, and soft clip applied.</li>\n<li><b>CUE L/R</b>: Stereo cue monitoring output (raw selected deck audio).</li>\n<li><b>Per-Role Gate/Pitch/VelEnv</b>: 4 roles x 3 CV types = 12 crossfaded CV outputs.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Technical Specifications</h3>\n<ul style="padding-left: 1.5rem;">\n<li>Module width: 8HP</li>\n<li>Poly input: 16 channels per deck</li>\n<li>Crossfader curves: Linear, Equal Power, Cut</li>\n<li>Isolator crossovers: 250Hz / 4kHz (Linkwitz-Riley 4th order)</li>\n<li>Drive: Asymmetric tube saturation with DC blocker (~10Hz)</li>\n<li>Output limiting: Soft clip via tanh</li>\n<li>Processing: 32-bit floating point</li>\n<li><b>Crossfader</b>: DJ-style crossfader between Deck A and Deck B. 0%=full A, 100%=full B. CV modulated via Crossfader CV input.</li>\n<li><b>Cue A/B</b>: Cue routing switch. Selects which deck (A or B) is sent to the Cue output for monitoring.</li>\n<li><b>Deck A (16ch poly)</b>: 16-channel polyphonic input for Deck A. Channels are decoded into individual track signals.</li>\n<li><b>Deck B (16ch poly)</b>: 16-channel polyphonic input for Deck B. Channels are decoded into individual track signals.</li>\n<li><b>Crossfader CV</b>: CV input for crossfader position modulation (&plusmn;10V, coefficient 0.1, adds offset to crossfader position).</li>\n<li><b>Master L</b>: Master left channel output. Main stereo mix after crossfader, isolator, drive, and soft clip.</li>\n<li><b>Master R</b>: Master right channel output. Main stereo mix after crossfader, isolator, drive, and soft clip.</li>\n<li><b>Cue L</b>: Cue left channel output for headphone monitoring.</li>\n<li><b>Cue R</b>: Cue right channel output for headphone monitoring.</li>\n</ul>'
        }
      },
      common: {
        back: 'Back',
        more: 'Learn More',
        intro: 'Introduction',
        features: 'Highlights',
        tech: 'Technical Info',
        platform: 'Platform',
        language: 'Language',
        version: 'Version',
        license: 'License',
        sourceCode: 'Source Code',
        demo: 'Demo'
      }
    },

    'ja': {
      nav: {
        home: 'ホーム',
        works: '作品',
        software: 'プログラミング',
        contact: 'お問い合わせ',
        opencall: 'Open Call'
      },
      hero: {
        title: 'MADZINE',
        subtitle: 'Audio. Visual. Programming',
        description: ''
      },
      section: {
        works: {
          title: '主な作品',
          desc: '音楽、サウンドインスタレーション、ライブパフォーマンス',
          more: 'すべての作品を見る'
        },
        software: {
          title: 'プログラミング',
          desc: 'オリジナルアプリケーション',
          more: 'すべてのソフトウェアを見る',
          filter: {
            empty: '条件に合う作品はありません'
          }
        },
        contact: {
          desc: 'コラボレーションのお問い合わせとソーシャルリンク'
        },
        opencall: {
          desc: '2027 Taiwan Tour アーティスト公募'
        }
      },
      software: {
        vcv: {
          title: 'VCV Rack モジュール',
          desc: "VCV Rack 用モジュール。ドラムの音作り、リズム生成、ミキシング、音の配置に使えます",
          browse: '完全なモジュールマニュアルを見る',
          count: '6カテゴリ、39モジュール'
        },
        apps: {
          title: 'アプリケーション',
          desc: 'オリジナルオーディオツールとクリエイティブソフトウェア'
        }
      },
      apps: {
        visionmod: {
          name: 'Vision MOD',
          desc: "リアルタイム映像シンセ。ある映像や音で別の映像を変化させます",
          platform: 'macOS, Windows',
          manual: 'ユーザーマニュアル',
          appstore: 'App Store で見る',
          intro: 'Vision MOD はモジュラーシンセサイザーの Complex Oscillator——一方のオシレーターでもう一方を整形する仕組み——を映像領域に持ち込んだリアルタイム映像シンセサイザーです。Modifier の素材が動きを与え、Carrier の素材はその動きに乗る映像。ある素材が別の素材を変調し、新しい視聴覚現象が生まれます。背景除去は素材の起点でのみ行い、それ以降の各 station でも切り抜きが維持されます。<br><br>シグナルフローはメインウィンドウのシグナルフロー一覧で定義します。Fundamental Vision は素材の起点としてスロット 1 に固定、それ以降はモジュールを自由に追加・並べ替え・bypass・削除できます：Stable Diffusion、Chromascope（8 層、各層が 1 つの音声入力に対応）、Minimalize、3D Object、3D Model（OBJ ファイルまたは内蔵形状）、Particle、Flow Warp、Feedback、Slow Motion、そして WGSL プラグインを実行する Plugin モジュール（12 個内蔵）。同じ種類のモジュールを複数追加でき、各モジュールは独立して直列接続され、それぞれ独自のブラシマスクを持ちます。<br><br>映像から輪郭と色を解析し、8 トラックの音声入力と内蔵 LFO と合わせてモジュレーション信号を生成、本体のパラメータを駆動するほか、同じ信号を CV Output で音声インターフェースと MIDI 装置に送出して外部機器の制御にも使えます。MIDI 対応フェーダーは MIDI Learn でハードウェアコントローラーにバインドできます。プロジェクトファイルには全パラメータ、MIDI 割り当て、ブラシマスク、ウィンドウ位置が含まれます。macOS は Stable Diffusion 1.5 + ControlNet + Hyper-SD15 1-step LoRA、Windows は Stream Diffusion + CUDA／TensorRT で実行。Mac App Store 版と Windows 版は同一ソースです。',
          features: {
            pipeline: 'モジュール式シグナルフロー、並べ替え・bypass 自由、同種モジュールの複数追加',
            modulation: '映像解析、8 トラック音声入力、内蔵 LFO で駆動するモジュレーション、MIDI Learn でハードウェアに対応',
            ai: 'macOS Stable Diffusion 1.5 / Windows Stream Diffusion',
            effects: 'Chromascope、Minimalize、3D Object、3D Model、Particle、Flow Warp、Feedback、Slow Motion',
            plugin: 'WGSL プラグインモジュール、12 個内蔵、自作も可能',
            cvmidi: 'CV／MIDI 出力で外部機器を制御',
            crossplatform: 'Mac App Store で配信、macOS と Windows は Rust + wgpu の同一ソース'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "AUv3 プラグインを 6 つ収めたアプリ。AUv3 対応の音楽アプリで使います",
          platform: 'iOS, iPadOS, macOS',
          appstore: 'App Store で見る',
          intro: 'MADZINE AU Bundle は 4 つの AUv3 プラグインを収めた 1 つのアプリで、ホストでは 6 項目として表示されます：MOD HUB（MIDI 版、CV 版）、Universal Rhythm（MIDI 版、内蔵ドラムキット版）、ChaosTrio、Oscilloscope。AUv3 対応のホストアプリが必要です。<br><br>MOD HUB は CV / MIDI モジュレーション信号ジェネレーターで、HONKI アプリから移植しました。8 ステージの MARF 風シーケンサー（A / B の 2 組、CROSSFADE 可）、6 つの LFO、手描き後に修正できる DRAW 波形を備え、ミキサーで各ソースを混ぜて 4 つの出力へ送ります。MIDI 版は MIDI CC とノートを送り、SCALE クオンタイズがあります。CV 版はオーディオレートで制御信号を出力します。<br><br>Universal Rhythm は VCV Rack と HONKI から移植した MADZINE の看板リズムワークステーションです。4 つのロール（Timeline / Foundation / Groove / Lead）、9 トラック、9 種類のリズムスタイルを 4 つのロールに自由に割り当てられます。ステップごとに velocity、probability、decay、ratchet を調整でき、ノートをロックすることもできます。MIDI 版は MIDI チャンネル 10 でノートを送ります。ドラムキット版はドラム音源を内蔵し、サンプラーでオーディオファイルを読み込み、スライスしてグラニュラー合成で再生できます。MULTI-OUTPUT でトラックをホストの別チャンネルへ送れます。<br><br>ChaosTrio は 3 つのスロットが同時に動く複合エフェクトです。各スロットで DELAY（Delay / Reverb）、weiii Documenta（VCV Rack から移植したサンプリング・グラニュラーエフェクト）、KARPLUS（Karplus-Strong 合成法にもとづくリバーブ）を選べます。スロット間の接続は 5 種類、位置の入れ替えも可能。エフェクトごとに mix、level、chaos 量を持ち、Lorenz chaos で変調します。画面は SIMPLE / FULL の 2 種類。<br><br>Oscilloscope はオシロスコープ（トリガー付き）、スペクトラム（参照カーブを読み込み可）、そして波形と倍音の関係を 3D オシロスコープで表示する FOURIER BOX を備えます。3 つのパネルはドラッグで並べ替えでき、オーディオはスルーで出力されます。<br><br>4 つのプラグインすべてに英語・繁体字中国語・日本語のヘルプモードを内蔵し、触れた機能の説明が表示されます。黒背景 / 白背景とメインカラーを選べ、パラメーターはホストのオートメーションと MIDI CC で操作できます。',
          features: {
            format: '1 つのアプリに 4 つの AUv3 プラグイン、ホストでは 6 項目として表示',
            modhub: 'MOD HUB：8 ステージシーケンサー（A / B + CROSSFADE）、6 つの LFO、DRAW、4 出力へミックス（MIDI 版 / CV 版）',
            unirhythm: 'Universal Rhythm：4 ロール、9 トラック、9 種類のリズムスタイル、ステップごとの velocity / probability / decay / ratchet（MIDI 版 / ドラムキット版）',
            sampler: 'ドラムキット版サンプラー：オーディオファイル読み込み、スライス、グラニュラー合成再生、MULTI-OUTPUT',
            chaostrio: 'ChaosTrio：3 スロット、DELAY / weiii Documenta / KARPLUS、5 種類の接続、Lorenz chaos 変調',
            oscilloscope: 'Oscilloscope：オシロスコープ、参照カーブ付きスペクトラム、FOURIER BOX 3D 表示、オーディオスルー',
            help: '英語 / 繁体字中国語 / 日本語のヘルプモード',
            theme: '黒背景 / 白背景、メインカラー選択',
            automation: 'パラメーターはホストのオートメーションと MIDI CC で操作可能'
          },
          tech: {
            format: 'フォーマット',
            platformDetail: 'iOS / iPadOS、macOS（いずれも配信中）',
            requirementLabel: '動作要件',
            requirement: 'AUv3 対応のホストアプリ'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "3D 空間ミキサー。最大 64 トラックを空間に置き、最大 64 の出力に振り分けます",
          subtitle: '3D 空間ミキサー',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPad / macOS',
          appstore: 'App Store で見る',
          manual: 'ユーザーマニュアル',
          supportTitle: 'サポートとプライバシー',
          supportLink: 'サポート・お問い合わせ',
          privacyLink: 'プライバシーポリシー',
          requirements: 'システム要件',
          requirementsValue: 'macOS 14 以降 / iPadOS 17 以降（iPad のみ、iPhone 非対応）',
          intro: 'DECA PYRAMID は iPad と macOS 用の 3D 空間ミキサーで、HATAKEN と共同開発しました。各トラックの音源は三次元空間内に X、Y、Z の位置を持ち、VBAP（Vector Base Amplitude Panning）によって位置に応じて各出力ポイントへ音を分配します。トラック数は 1 から 64 まで増やせます。起動時は 1 トラックで、ADD TRACK で追加し、各トラックは削除できます。<br><br>出力ポイントは 1 から 64 まで増やせます。初期状態は立方体の 8 つの頂点に置かれた 8 ポイントです。3D 全体表示で EDIT を押すと OUTPUT EDITOR が開き、アイソメトリック表示上で出力ポイントをドラッグして移動、追加、削除でき、各ポイントに OUTPUT LEVEL ノブがあります。RESET でポイント 1〜8 を立方体の位置に戻します。各トラックの OUTPUT リストでは、USE チェックボックスでそのトラックを送る出力ポイントを選び、INVERT チェックボックスで ALL 送出時の極性を設定します。<br><br>各トラックには X、Y、Z、FILTER、SEND A、SEND B、ALL のノブがあります。FILTER は左でローパス、右でハイパス。ALL は全出力ポイントへ均等に送り、VBAP 出力に重ねます。LEVEL フェーダーはダブルクリックで 0.7 に戻り、VU メーターは pre と post を表示します。RETURN A と RETURN B にはそれぞれ LEVEL と FILTER があり、MASTER ノブもあります。<br><br>X、Y、Z の各軸で LFO モードを個別に選べます：MANUAL、SEQUENCER、RANDOM、ROTATE。パラメーターは SPEED、SMOOTH、AMOUNT、SEQUENCER SPEED、HOME です。PAN RECORD を押して 3D 表示で音源をドラッグすると移動パスを録音し、STOP 後は 3 軸すべてが SEQUENCER に切り替わってそのパスをループ再生します。ヘッダーの ACCENT HUE カラーホイールでインターフェースのアクセントカラーを変え、中央を上下にドラッグして彩度を調整します。<br><br>macOS 版では設定で各出力ポイント、SEND A / B、各トラック入力、RETURN を任意のオーディオデバイスの任意のチャンネルに割り当てられ、複数のインターフェースを同時に使えます。iPad 版は USB オーディオインターフェース 1 台を使い、チャンネル割り当ては固定です。設定はプリセットとして保存し、設定画面で読み込み・削除でき、現在の状態も自動保存されます。DSP コアは C++17、インターフェースは Swift / SwiftUI で書かれています。',
          captions: {
            macMain: 'macOS：トラックと 3D 全体表示',
            macOutputs: 'macOS：出力ポイント',
            macSettings: 'macOS：設定とオーディオルーティング',
            ipadMain: 'iPad：トラックと 3D 全体表示',
            ipadOutputs: 'iPad：出力ポイント',
            ipadSettings: 'iPad：設定'
          },
          support: {
            title: 'サポート',
            contactTitle: 'お問い合わせ',
            contactBody: '問題やご提案がございましたら、メールでご連絡ください。通常 48 時間以内に返信します。',
            faqTitle: 'よくある質問',
            q1: 'オーディオインターフェースを接続するには？',
            a1: 'macOS：ヘッダーの歯車で設定を開き、各出力ポイント、SEND A、SEND B、各トラック入力、RETURN A / B を任意のデバイスとチャンネルに割り当てます。複数のデバイスを同時に使えます。新しく接続したデバイスは Refresh Devices で一覧に表示されます。<br><br>iPad：USB オーディオインターフェースを 1 台接続します。チャンネル割り当ては固定です。入力 1〜8 がトラック 1〜8、9〜10 が RETURN A、11〜12 が RETURN B、13 以降がトラック 9〜64。出力 1〜8 が出力ポイント 1〜8、9 が SEND A、10 が SEND B、11 以降が出力ポイント 9〜64 です。',
            q2: 'VBAP とは？',
            a2: 'Vector Base Amplitude Panning は、三次元空間内の音源位置に応じて、各出力ポイントへ異なる音量で音を分配する方式です。DECA PYRAMID の初期状態は立方体の頂点に置かれた 8 ポイントで、OUTPUT EDITOR で移動・追加・削除でき、最大 64 ポイントです。',
            q3: 'トラックを追加・削除するには？',
            a3: 'ヘッダーの ADD TRACK でトラックを追加します（最大 64）。ヘッダーに現在のトラック数が表示されます。各トラックの DELETE は確認後にそのトラックを削除し、後ろのトラックが順に繰り上がります。最低 1 トラックは残ります。',
            q4: '出力ポイントを編集するには？',
            a4: '3D 全体表示で EDIT を押して OUTPUT EDITOR を開きます。ドラッグで出力ポイントを移動、ADD OUTPUT で追加、DELETE OUTPUT で削除（最低 1 ポイントは残ります）、各ポイントに OUTPUT LEVEL ノブがあります。RESET でポイント 1〜8 を立方体の位置に戻します。各トラックの OUTPUT リストでは USE チェックボックスで送り先の出力ポイントを選びます。',
            q5: '軸ごとの LFO はどう動作しますか？',
            a5: 'トラックの LFO サマリー部分をタップすると LFO ウィンドウが開きます。X、Y、Z の各軸で MANUAL、SEQUENCER、RANDOM、ROTATE を選び、SPEED、SMOOTH、AMOUNT などを個別に調整します。ALL 行で 3 軸をまとめて設定できます。',
            q6: '移動パスを録音するには？',
            a6: 'トラックの PAN RECORD を押すと録音が始まり、ボタンが STOP に変わります。3D 表示で音源をドラッグし、終わったら STOP を押します。パスが録音されていれば、3 軸すべてが SEQUENCER に切り替わってループ再生します。',
            q7: 'トラックの音量を調整するには？',
            a7: 'トラックの LEVEL フェーダーをドラッグします。macOS 版ではトラック内、iPad 版ではトラックの両側にあります。ダブルクリックで初期値 0.7 に戻ります。',
            q8: 'インターフェースの色を変えるには？',
            a8: 'ヘッダーの歯車横の色見本をクリックすると ACCENT HUE カラーホイールが開きます。外側のリングをドラッグしてアクセントカラーを変えると、各トラックの色も変わります。中央の円を上下にドラッグして彩度を調整します。',
            q9: 'システム要件',
            a9: '<ul><li>macOS 14 以降</li><li>iPadOS 17 以降（iPad のみ、iPhone 非対応）</li><li>複数の出力ポイントを使うにはマルチチャンネルのオーディオインターフェースが必要です</li></ul>'
          },
          privacy: {
            title: 'プライバシーポリシー',
            updated: '最終更新日：2026 年 12 月 8 日',
            s1Title: '概要',
            s1Body: 'DECA PYRAMID は、MADZINE が HATAKEN と共同開発した 3D 空間ミキサーです。本ポリシーでは、DECA PYRAMID がデータをどのように取り扱うかを説明します。',
            s2Title: 'データ収集',
            s2Body: '<p>DECA PYRAMID は、いかなる個人データも収集、送信、保存しません：</p><ul><li>オーディオ信号はすべてデバイス上で処理されます。録音、アップロード、サーバーへの送信は行いません。</li><li>マイクとオーディオ入力へのアクセスはライブ入力処理のみに使用し、録音は保存しません。</li><li>プリセットと設定はデバイス内に保存され、クラウド同期は使用しません。</li><li>オーディオルーティング設定はデバイス上に保持され、外部に共有されません。</li></ul>',
            s3Title: 'サードパーティサービス',
            s3Body: 'DECA PYRAMID は、サードパーティの分析、広告、トラッキング SDK を一切使用していません。',
            s4Title: 'ユーザーによる管理',
            s4Body: '<ul><li>マイクへのアクセスはいつでもオフにできます。Mac では「システム設定 &gt; プライバシーとセキュリティ &gt; マイク」、iPad では「設定 &gt; プライバシーとセキュリティ &gt; マイク」から変更できます。</li><li>プリセットはアプリの設定画面で削除できます。</li><li>iPad では、アプリを削除するとプリセットと設定も削除されます。</li><li>Mac では、プリセットと設定はアプリのコンテナフォルダ（~/Library/Containers/com.madzine.DECAPyramid）に保存されます。このフォルダを削除すると消去されます。</li></ul>',
            s5Title: 'お子様のプライバシー',
            s5Body: 'DECA PYRAMID は、お子様を含むすべてのユーザーからデータを収集しません。',
            s6Title: 'ポリシーの変更',
            s6Body: '本ポリシーが更新された場合、更新日とともに改訂版をこのページに掲載します。',
            s7Title: 'お問い合わせ',
            s7Body: '本プライバシーポリシーに関するご質問は、<a href="mailto:mmmmmmmadman@yahoo.com.tw">mmmmmmmadman@yahoo.com.tw</a> までご連絡ください。'
          }
        },
        jazzarchitect: {
          name: 'JazzArchitect',
          desc: 'ジャズコード分析と音楽生成 AU プラグイン',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect は Rohrmeier（2020）が提唱した再帰文法フレームワークに基づくルールベースのジャズハーモニー生成器です。確率的文脈自由文法（PCFG）をコアとし、Tonic、Dominant、Subdominant などの非終端記号の再帰的展開と確率的選択により、ジャズ和声理論に準拠したコード進行を生成します。トライトーン代理、ii-V 進行、セカンダリードミナントなどのジャズ代理規則を内蔵し、理論的に正しい機能和声構造を持つ結果を出力します。<br><br>9種のジャズスタイルのパラメータ化設定に対応し、Bebop、Hard Bop、Modal Jazz、Cool Jazz など異なる時代・ジャンルをカバー。StyleVector メカニズムが各スタイル内の規則の生成確率ウェイトを制御し、ベクトルパラメータの調整により異なるスタイルの特徴をブレンドできます。コード進行生成後、システムが自動的にヴォイスリーディング最適化アルゴリズムを実行し、隣接コード間の最小声部移動距離を計算して滑らかな声部接続を確保。内蔵コード合成エンジンがリアルタイム試聴機能を提供します。<br><br>スタンドアロンアプリと Audio Unit v3 プラグインの両形式で提供。AU プラグインとしては Logic Pro や GarageBand などの DAW で MIDI ジェネレーターとして機能し、コードの MIDI 信号を他のトラックに出力します。生成したコード進行を PDF 楽譜としてエクスポート可能。C++ DSP コアと Swift UI フロントエンドの構成で、macOS と iOS に対応。',
          features: {
            pcfg: 'PCFGベースのジャズコード進行生成',
            styles: '9種ジャズスタイル対応',
            voicing: 'ヴォイスリーディング最適化',
            synth: 'コード合成エンジン',
            vector: 'スタイルベクトルコントロール',
            pdf: 'PDF 楽譜エクスポート'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: '8トラック ポリメトリック複合リズムマシン',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer は HTML 版 TriRhythm からネイティブ macOS/iOS アプリケーションへ移植された 8トラック ポリメトリック複合リズムマシンです。コアとなるのは最小公倍数（LCM）ベースのマルチクロックスケジューリングアルゴリズムで、各トラックに任意の拍子分割を設定できます。複数トラックが異なる分割設定で同時に動作する場合（例：3:4:5 の組み合わせ）、システムが全トラックの最小公倍数を自動計算し、完全な周期長として各トラックのトリガーポイントを周期内で正確にスケジューリングし、複合リズムパターンを生成します。<br><br>インターフェースはタイムラインセクション管理機能を提供し、異なるリズム構成を独立したセクションとして保存し、複数セクションを順番に配置して完全な演奏構造を構築できます。各セクションはトラック分割、音色、音量パラメータをそれぞれ設定可能。ビジュアルプレイヘッドがアニメーションで全トラックのビート位置とトリガー状態をリアルタイム表示し、直感的なリズムの視覚的フィードバックを提供します。内蔵ドラムシンセシスエンジンがオーディオ出力を生成し、トラックごとにピッチ、ディケイ、音量を調整可能。<br><br>スタンドアロンアプリと Audio Unit v3 プラグインの両形式で提供され、Logic Pro などの DAW に読み込んで使用できます。Ableton Link プロトコルに対応し、同一ネットワーク内の他の Link 対応デバイスとのビート・テンポ同期が可能。C++ DSP コアと Swift/SwiftUI フロントエンドの構成で、macOS と iOS の両プラットフォームに対応。',
          features: {
            tracks: '8トラック独立分割設定（任意拍子、例 3:4:5）',
            lcm: '最小公倍数ベースの同期グリッド',
            section: 'タイムラインセクション管理',
            playhead: 'ビジュアルプレイヘッド',
            au: 'Audio Unit v3 プラグイン対応',
            link: 'Ableton Link 同期'
          }
        },
        edgy: {
          name: 'Edgy',
          desc: "機材を撮影し、写真の上にフェーダーやボタンを置いて MIDI と OSC を送ります。手の動きでも操作できます",
          platform: 'macOS, iOS',
          intro: 'Edgy は macOS と iOS に対応した MIDI/OSC コントローラーアプリケーションです。主な機能は実機の写真を操作可能なコントロールパネルに変換することです。カメラでシンセサイザー、ミキサー、その他のオーディオ機器を撮影し、写真を背景に設定した上で、画像上にスライダー、ノブ、ボタンなどのタッチコントロール要素を自由に配置でき、各要素に MIDI CC 番号または OSC アドレスを個別に割り当てられます。<br><br>MediaPipe ジェスチャー検出エンジンを統合し、リアルタイムの手のランドマーク追跡とジェスチャー認識に対応、検出されたジェスチャーを MIDI 信号出力にマッピングできます。マルチタッチ機能により複数のコントロールを同時に操作可能。グリッドモードでは最大 200 信号のグリッドコントロールインターフェースを提供し、各セルを Continuous（連続値）、Trigger（単発トリガー）、Gate（持続トリガー）モードに個別設定可能。グリッドの X 軸と Y 軸にそれぞれ異なる制御動作を設定でき、二次元のコントロールマッピングを実現します。<br><br>すべての制御信号は MIDI または OSC プロトコルで外部ソフトウェア・ハードウェアデバイスに出力されます。プリセット管理システムで異なるコントロール構成の保存・読み込みが可能で、iCloud Drive によるデバイス間同期に対応。10種のカラーテーマを搭載。macOS と iOS の両プラットフォームに対応し、Swift/SwiftUI で開発。',
          features: {
            gesture: 'リアルタイムジェスチャー分析',
            canvas: 'マルチタッチキャンバス',
            grid: 'カスタマイズ可能なグリッドコントローラー（スライダー、円形フィル）',
            midi: 'MIDI / OSC 出力マッピング',
            preset: 'プリセット管理',
            gridxy: 'グリッド X/Y 独立モード',
            icloud: 'iCloud Drive プリセット同期',
            themes: '10種カラーテーマ'
          }
        },
        honki: {
          name: 'HONKI',
          desc: "音源とミキサーを内蔵した 8 トラックのシーケンサー。映像も作れます",
          subtitle: '8 トラックシーケンサー兼音源ワークステーション',
          platform: 'iPad / macOS',
          appstore: 'App Store で見る',
          manual: 'ユーザーマニュアル',
          intro: 'HONKI は iPad と macOS 用の 8 トラックシーケンサー兼音源ワークステーションです。各パターンは 8 トラックで構成され、トラック 1〜4 はメロディ、5〜8 はドラム。各トラックは 8 セグメントを持ち、順番またはランダムに連結できます。各セグメントは自身の音源設定を記憶でき、セグメントの切り替えと同時に音色も切り替わります。メロディトラックには TRACK DELAY があり、トラック全体のトリガーを 0〜500 ms 遅らせ、SYNC をオンにすると 1/64〜1 BAR の拍単位で遅らせます。MIDI OUT と CV OUT もトラックと一緒に遅れます。画面は MAIN、VOICE、MIXER、UTILITY、PERFORM、VISUAL の 6 ページに分かれています。<br><br>各トラックの音源は 4 種類から選択：SYNTH はウェーブテーブルオシレーター。SAMPLE はスライス・マルチサンプルのドラムキット・リアルタイム録音・グラニュラー合成に対応し、SYNC LOOP モードではサンプルループがピッチを変えずに BPM に追従、各トラックに 8 スロットの MAGAZINE があり演奏中にサンプルを切り替えられます。PHYSICAL はレゾネーターモデル。AU は Audio Unit 音源をホストし 8 つの MACRO ノブで操作します。ドラムトラックの MULTI パッドは LOOP または GATE の発音モードを選べ、内蔵の Acoustic ドラムキットを備え、ドラムエディターの各レーンは個別にミュートできます。<br><br>MIXER には 8 本のチャンネルストリップがあり、各トラックに 3 バンド EQ、サイドチェイン付きコンプレッサー、フィルター、DELAY・REVERB・FX CHAIN の 3 系統センドを備えます。FX CHAIN は 3 段直列のセンドエフェクトで、グラニュラーや KARPLUS などを配置できます。DELAY の TIME ノブはテープのように滑らかに動き、ピッチが飛ばずにスライドします。MASTER FX は Audio Unit エフェクトをチェーン接続します。<br><br>UTILITY には 8 ステージのエンベロープ SEQUENCER、6 基の LFO、4 系統の OUTPUT があり、OUTPUT はオーディオインターフェース経由で CV を出力できます。PERFORM ではノブ・ボタン・フェーダー・XY パッドでパフォーマンス用の操作子を自由に構成でき、長押しで MOD ROUTE を開き、SEQUENCER・LFO・エンベロープをパラメーターにリアルタイムで重ねられます。同じ操作子から MIDI OUT も同時に送信でき、チャンネルと CC または NOTE を設定すると、内部パラメーターを動かしながら外部機器も駆動します。<br><br>PERFORM 右側の固定パネルには GRID、TRACK、VOICE、SEND、EFFECT、LOOPER の 6 タブがあります。GRID はトリガーグリッド、TRACK は 8 トラックの LOCK・DENSITY・DECAY フェーダー、VOICE は選択トラックの音源パラメーターをフェーダーで編集、SEND は 8 トラックのセンドと AUX バスのフェーダー、EFFECT はエフェクトと FX CHAIN のパラメーター、LOOPER はマスター出力を 1・2・4・8 小節で録音し、ループに 3 バンド EQ をかけ、LIVE / LOOP のクロスフェードで切り替えます。パネル内のすべての操作子は PERFORM と MIDI から割り当てできます。SETUP では物理キーボードの任意のキーを PERFORM MAPPING と同じ機能リストに割り当てられ、前のページ / 次のページの切り替えも含み、各割り当ては MOMENTARY か LATCH を選べます。<br><br>UTILITY の SEQUENCER カーブと LFO 波形は手描きでき、手描きの LFO には S&H / T&H のステップ処理を加えられます。各トラックの DECAY エンベロープは MOD ROUTE のソースとして使えます。MIXER では各トラックを MASTER または A1〜A3 の 3 系統の AUX バスへ送れ、それぞれオーディオインターフェースの物理出力に対応します。SYNTH のオシレーターは wavetable をそのまま発音し、POSITION の左端は純正弦波です。<br><br>VISUAL はカメラ・写真・動画をソースに、CHROMASCOPE、PARTICLE、MESH、FEEDBACK の 4 ステーションで処理し、オーディオで駆動、外部ディスプレイへ出力できます。操作子は MIDI Learn で外部コントローラーに対応し、録音では 8 トラックのステムとマスターを WAV で書き出します。外部オーディオは各トラックへ送れ、INPUT COMP で外部入力の戻り遅延を揃えます。CV は CLOCK OUT と RESET OUT のパルスを出力でき、外部 CV クロックと RESET IN への追従も可能です。',
          captions: {
            main: 'MAIN：フレーズエディターとセグメント連結',
            keys: 'MAIN：KEYS モード',
            voice: 'VOICE：音源選択とパラメーター',
            mixer: 'MIXER：8 チャンネルストリップ、センドとマスターエフェクト',
            utility: 'UTILITY：8 ステージエンベロープ SEQUENCER、LFO、OUTPUT',
            perform: 'PERFORM：カスタムパフォーマンス操作子',
            visual: 'VISUAL：オーディオ駆動の映像'
          }
        },
        honkiexperiment: {
          name: 'HONKI Experiment',
          desc: "画面に描いた線を CV や MIDI にしてシンセに送ります。最大 8 トラック",
          subtitle: 'HONKI の実験音響版：手描きラインの CV／エンベロープシーケンサー',
          platform: 'iPad / macOS',
          appstore: 'App Store で見る',
          manual: 'ユーザーマニュアル',
          intro: 'HONKI Experiment は HONKI の実験音響版で、iPad と macOS 用のスタンドアロンアプリです。画面は MAIN、MIXER、VISUAL の 3 ページに分かれています。<br><br>MAIN は最大 8 トラック。各トラックは横長のキャンバスで上から下へ並び、トラック数が少ないときはキャンバスが高さいっぱいに広がります。キャンバスに直接線を描き、横軸が時間、縦軸が電圧です。1 トラックに離れた複数の線を描けますが、同じ時点の値は 1 つだけで、描き直すと新しい線が古い線を置き換え、線のない位置は 0 V を出力します。SPEED は画面を左から右へ 1 周する時間（0.1〜60 秒）を設定し、各トラックには /8〜x8 の 15 段階の速度倍率があり、トラックごとに独立してループします。OFFSET は全トラックの線の電圧を上げ下げします（±10 V）。<br><br>各トラックに THRESHOLD を設定でき、線が下から上へ閾値を越えると Decay エンベロープがトリガーされます。DECAY（10〜2000 ms）、SHAPE、ATTACK（0.5〜100 ms）を調整でき、GLOBAL DECAY で全トラックを一度に設定します。各トラックで S&H のステップ処理を使え、電圧範囲は -10〜+10 V と 0〜+10 V を切り替えられます。トラックは DRAW から EUCLID に切り替えることもでき、LENGTH、FILL、SHIFT でユークリッドリズムを生成し、各ヒットがエンベロープをトリガー、ヒットごとのエンベロープの高さをキャンバス上で個別に設定できます。<br><br>各トラックの線の電圧（CV）とエンベロープ（ENV）は別々の出力で、SETTING でオーディオインターフェースの任意のチャンネルに割り当てられます。MIDI OUT はトラックごとに CC とノートを仮想 MIDI ソースまたは外部機器へ送信します。ほぼすべてのフェーダーとボタンは MIDI Learn に対応し、プロジェクトは .honkiexp ファイルとして保存できます。<br><br>MIXER は 4 チャンネルで、各チャンネルに GAIN、FILTER、サイドチェイン、PAN、MUTE、LEVEL、DIRECT OUT を備えます。MASTER には LIMITER DRIVE、音量、RECORD があり、4 トラックのステムとマスターを 32-bit float WAV で録音します。さらに LOOPER（1・2・4・8 小節、3 バンド LOOP EQ、LIVE / LOOP CROSSFADE）と DELAY（TIME L / R、FEEDBACK、MIX、CHAOS、RATE）を搭載。各チャンネルのソースはオーディオ入力か Audio Unit（音源または MIDI エフェクト）を選べ、あるトラックの CV を音高、あるトラックのトリガーをノートとして、AMOUNT・OFFSET・SCALE・ROOT で量子化して AU へ送ります。AU ウィンドウには 8 本の MACRO FADERS と GLIDE、MOD、SUSTAIN があります。<br><br>VISUAL はカメラ・写真・動画をソースに、CHROMASCOPE、PARTICLE、MESH、FEEDBACK の 4 ステーションで処理し、MIXER 4 チャンネルのオーディオで駆動、外部ディスプレイへ出力できます。Mac 版では専用の出力ウインドウも開けます。',
          captions: {
            main: 'MAIN：マルチトラックの手描きラインキャンバス',
            euclid: 'MAIN：EUCLID トラックとヒットの高さ',
            mixer: 'MIXER：4 チャンネル、LOOPER と DELAY',
            au: 'AU ウィンドウ：音源、量子化、MACRO FADERS',
            visual: 'VISUAL：オーディオ駆動の映像'
          }
        },
        trans3: {
          name: "Trans3",
          desc: "Mac のメニューバーで翻訳と為替換算ができます。言語と通貨は自分で選べます。オープンソース（MIT ライセンス）",
          subtitle: "Mac のメニューバーで使う翻訳と為替換算のツール、無料ダウンロード、オープンソース",
          platform: "macOS",
          download: "macOS 版をダウンロード（DMG）",
          requirements: "動作環境",
          requirementsValue: "macOS 26 以降",
          captions: { translate: "翻訳ウインドウ", menu: "メニューバーの言語と通貨の設定", currency: "為替換算" },
          intro: "Trans3 は Mac のメニューバーで動作する翻訳と為替換算のツールで、無料でダウンロードできます。インターフェイスは英語です。Command と Option を同時に押して離す操作を 2 回続けると、翻訳ウインドウが開きます。メニューバーの Trans3 アイコンをクリックし、「Open Translator」を選んでも開けます。<br><br>翻訳する 3 つの言語は、メニューバーの Trans3 アイコンの「Language 1」「Language 2」「Language 3」サブメニューで選べます。選べる言語は 13 種類（繁体字中国語、簡体字中国語、英語、日本語、韓国語、フランス語、ドイツ語、スペイン語、イタリア語、ポルトガル語、タイ語、ベトナム語、インドネシア語）で、初期設定は繁体字中国語、英語、日本語です。入力した文章は、選択したほかの 2 つの言語に翻訳されます。入力した言語が 3 つに含まれない場合は、3 つすべてに翻訳されます。言語ごとに最大 3 つの訳を表示し、訳ごとに語調や用法が違う場合は短い説明が付き、それぞれの訳を個別にコピーできます。各翻訳言語の見出しの右側に「More」ボタンがあり、押すと表示中の訳と重複しない別の訳を最大 3 つ取得し、下に追加します。ほかの訳がない場合、ボタンは「No more」と表示されます。日本語訳では、漢字の後ろに全角括弧でひらがなの読みが付きます（例：冷蔵庫（れいぞうこ））。「Copy」でコピーされるのは読みを含まない訳文です。原文が日本語の場合、読みは付きません。翻訳には、パソコンに Claude Code がインストールされ、自分の Claude アカウントでログインしている必要があり、翻訳にはそのアカウントの利用枠が使われます。<br><br>金額と通貨を入力すると（例：「15000 JPY」）、チェックしたほかの通貨に換算します。換算する通貨は「Currencies」サブメニューでチェックします。複数選択でき、最低 2 つ必要です。選べる通貨は 13 種類（JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB）で、初期設定は JPY / TWD / USD / EUR です。為替レートは毎日更新され、インターネット接続が必要です。<br><br>動作環境は macOS 26 以降です。ショートカットにはアクセシビリティの権限が必要です。初めて使うときに、システム設定のプライバシーとセキュリティにあるアクセシビリティで Trans3 をオンにしてください。Trans3 はログイン時に自動で起動します。Apple の公証（Developer ID）済みです。<br><br>ソースコードは GitHub（github.com/mmmmmmmadman/Trans3）で MIT ライセンスのもと公開しています。"
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "MADZINE が自分用に作った Mac の画面録画アプリ。画面、マイク、パソコンの音を別々のファイルに保存し、録画しながら文字起こしを作ります",
          subtitle: "MADZINE が自分で使う Mac 用画面録画アプリ、無料ダウンロード",
          platform: "macOS",
          download: "macOS 版をダウンロード（DMG）",
          requirements: "動作環境",
          requirementsValue: "macOS 26 以降",
          caption: "録画設定、ミキサーのフェーダーと文字起こし",
          intro: "EZ Tuber は MADZINE が自分で使うための Mac 用画面録画アプリで、無料でダウンロードできます。画面全体または単一のウィンドウを録画できます。マイクとパソコンの音声にはそれぞれフェーダー、ミュート、レベルメーターがあります。<br><br>録画のたびに、出力フォルダ（初期設定はデスクトップ）の中に日時を名前にしたフォルダが自動で作られ、画面のみの動画、マイク音声の WAV、パソコン音声の WAV、字幕ファイルと文字起こしが入ります。動画と 2 つの WAV の 3 ファイルは開始位置が同じなので、編集ソフトや音楽制作ソフトで先頭を揃えて合わせられます。<br><br>録画中は macOS 内蔵の音声認識でリアルタイムに文字起こしを生成します。文字起こしは一文ずつアプリ内で直接修正でき、録画後に修正するとフォルダ内の字幕ファイルと文字起こしも自動で更新されます。<br><br>英語と日本語の字幕翻訳には、パソコンに Claude Code がインストールされ、自分の Claude アカウントでログインしている必要があり、翻訳にはそのアカウントの利用枠が使われます。インストールされていない場合も、録画と元の言語の文字起こしは通常どおり動作します。インターフェース言語は EN / JP / TW を切り替えられます。<br><br>動作環境は macOS 26 以降です。初回の録画時に、画面とシステム音声の録音、およびマイクの使用を許可する必要があります。画面収録の許可をオンにした後はアプリの再起動が必要です。Apple の公証（Developer ID）済みです。"
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "バンドの即興演奏で使う指揮ツール。合図と残りの小節数が全員のスマホに同時に表示されます",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'Session Guide はバンドの即興演奏とライブのために設計されたブラウザツールです。バンドリーダーがスマートフォンからキューを送ると、全メンバーの画面に同時に表示され、ステージ上で伝わりにくいハンドサインやアイコンタクトを代替します。<br><br>リーダーがルームを作成すると4文字のルームコードが発行され、メンバーはそのコードを入力して参加します。接続は WebRTC によるピアツーピアで、サーバーがデータを中継しません。接続せずに単体のビジュアルメトロノームとして使うローカルモードも用意しています。<br><br>テンポはタップで設定し、直近4回の間隔の平均から BPM を算出します。拍子は 4/4、3/4、6/8、7/8、5/4 の5種類に対応。メトロノームは音を出さないドット表示で、拍子の分子と同数のドットが並び、1拍目はアクセントカラーで示されます。クリック音は任意でオンにできます。<br><br>キューはパッドで組み立てます。パッドは文言を編集できるアクション、強弱、テンポの3グループに分かれ、テキストパッドは変更・追加・削除が可能で、設定はブラウザに保存されます。即時キューは押した瞬間に全員の画面へ全画面表示され、小節キューはカウントダウンを開始して残り小節数を特大表示、最終小節で赤く警告し、ゼロでキュー内容を表示します。<br><br>各デバイスはタイムスタンプからビートとカウントダウンをローカルに算出するため、1拍ごとにネットワークへ依存しません。定期的な時刻同期によりデバイス間のずれを補正します。インターフェースはダークでミニマルな設計、繁体字中国語・英語・日本語に対応し、演奏中は Wake Lock API で画面の点灯を維持します。',
          features: {
            sync: 'WebRTC ピアツーピア接続、4文字のルームコードで参加、アカウント不要',
            tap: 'タップテンポでテンポ設定、全員に同期',
            meter: '5種類の拍子：4/4、3/4、6/8、7/8、5/4',
            metronome: 'ビジュアルメトロノーム、1拍目アクセント、クリック音は任意',
            cues: 'キューは4つのパッドで組み立て：どれくらい後・すぐに/徐々に・何を・その後に何を、START で送信',
            ramp: '漸次変化キュー：クレッシェンド、ディミヌエンド、アッチェレランド、リタルダンドを全画面で進行表示',
            roles: '参加時にキュー送信可か追従のみかを選択、演奏中の交代も可能',
            countdown: '小節カウントダウンを全画面表示、最終小節は赤で警告',
            local: 'ローカルモード、オフラインでも単体ビジュアルメトロノームとして使用可',
            wakelock: 'Wake Lock で画面常時点灯、ライブ演奏に対応',
            multilang: '3言語インターフェース（繁体字中国語 / EN / JP）'
          }
        },
        watchnext: {
          name: 'WatchNext',
          desc: "配信サービスと地域を選ぶと、そこで見られる映画やドラマが一覧で出ます",
          platform: 'macOS, iOS',
          intro: 'WatchNext は macOS と iOS に対応したクロスプラットフォーム ストリーミング検索ツールです。TMDB API の Watch Providers インターフェースを統合し、Apple TV、Netflix、Prime Video、Disney+ などの主要ストリーミングプラットフォームのコンテンツカタログを一括検索できます。特定のプラットフォームと地域を選択すると、システムがその地域で視聴可能な全映画・番組を自動的にリスト表示し、人気度、評価、公開日など複数の基準でソート可能。<br><br>検索結果には TMDB 評価情報が表示され、OMDb API を通じて IMDb スコアと Rotten Tomatoes フレッシュネス指数も統合、3つの評価ソースの並列比較を提供します。ジャンルフィルタリングで結果を特定カテゴリに絞り込み可能。地域選択は世界 120 地域に対応し、選択した地域に基づいて各プラットフォームの利用可能コンテンツを自動フィルタリング、最近使用した地域を上位に表示して素早い切り替えを実現。映画タイトル、俳優、監督によるキーワード検索に対応。<br><br>お気に入り機能でユーザーが興味のある映画・番組をブックマークでき、お気に入りデータは iCloud を通じてデバイス間で同期されます。インターフェースは英語、日本語、繁体字中国語の 3言語に対応。Swift/SwiftUI で開発され、データ層に SwiftData を採用。MIT ライセンスで GitHub にて公開されているオープンソースプロジェクトです。',
          features: {
            search: 'マルチプラットフォーム検索（Apple TV、Netflix、Prime Video、Disney+）',
            rating: 'IMDb / Rotten Tomatoes 評価比較',
            genre: 'ジャンルフィルタリング',
            region: '地域選択（120地域）',
            favorites: 'お気に入りコレクション（iCloud 同期）',
            multilang: '多言語インターフェース（EN / JA / ZH）'
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "画像や動画からストップモーション動画を作ります。AI による高解像度化とフレーム補間に対応",
          platform: 'macOS, Windows',
          intro: 'AnyAni はストップモーションアニメーション制作ツールです。画像シーケンスを動画に変換するだけでなく、動画を取り込んでフレーム抽出し、ストップモーションアニメーションに変換することもできます。フレームごとのスケール、オフセット、回転、クロマキー背景除去に対応し、Fade/Dissolve トランジション効果を内蔵しています。<br><br>動画取り込みは mp4、mov、avi、mkv、webm などに対応。設定した FPS でフレームを自動抽出し、再生速度コントロール（逆再生を含む）でさまざまなストップモーションスタイルを実現します。SNS 解像度プリセット（4K、YouTube、Reels/Shorts/TikTok、Instagram Feed など）を内蔵し、縦横切り替えにも対応。<br><br>AI 超解像機能は Real-ESRGAN モデルを使用。macOS 版では CoreML が Apple Neural Engine を駆動し、従来の Vulkan と比べ 2-6 倍高速に処理します。512x512 タイル分割とオーバーラップブレンディングにより、元のアスペクト比を維持します。Windows 版は ncnn-vulkan を使用し、NVIDIA、AMD、Intel GPU に対応。<br><br>RIFE AI 補間でフレーム数を 2-16 倍に増加でき、トランジション効果と同時に動作します。ハードウェアエンコードは VideoToolbox（macOS）または NVENC/AMF/QSV（Windows）を優先使用し、ソフトウェアフォールバックには OpenH264（BSD ライセンス、GPL 依存なし）を使用します。<br><br>Rust + egui で開発、wgpu compute shader による GPU 合成。英語、日本語、繁体字中国語の 3 言語インターフェースに対応。',
          features: {
            videoimport: '動画取り込み → ストップモーション（mp4/mov/avi/mkv/webm 等）',
            upscale: 'AI 超解像（Real-ESRGAN、2x/4x、Photo/Anime モデル）',
            rife: 'AI フレーム補間（RIFE、2x/4x/8x/16x）',
            speed: '再生速度コントロール（順方向 / 逆方向）',
            resolution: 'SNS 解像度プリセット（4K / YouTube / Reels / TikTok / Instagram）',
            transition: 'トランジション（Fade / Dissolve）',
            chromakey: 'クロマキー（クリックで色選択 + 許容範囲調整）',
            transform: 'フレームごとの変形（スケール / オフセット / 回転）',
            batch: '複数選択バッチ操作',
            multilang: '3 言語インターフェース（EN / JP / TW）'
          }
        },
        mado: {
          name: 'MADO',
          desc: "枠のないウィンドウでカメラ映像や動画のプレイリストを表示します。音声の出力先を選べます",
          platform: 'macOS, Windows',
          download: 'ダウンロード — macOS / Windows',
          intro: 'MADO はボーダーレスのカメラ＆動画プレビューツールです。ウィンドウにはタイトルバーも枠もなく、映像そのものが画面になります。他のアプリの上に重ねる参照映像、ライブ webcam モニター、ライブパフォーマンスの投影ソースに最適です。<br><br>ソースはライブ webcam と動画再生を切り替えできます。webcam は AVFoundation で取り込み、カメラデバイスを選択可能。動画はファイルをドラッグ＆ドロップで読み込み、複数ファイルは既存項目を置き換えずプレイリストに追加され、並び替え・削除・クリップ毎の反転を一覧で設定できます。3 状態のループボタンで「最後まで再生して停止 / 1 本リピート / 全体リピート」を切り替えます。<br><br>ウィンドウ操作はすべてボーダーレス画面上で完結：任意の位置をドラッグして移動、ダブルクリックでフルスクリーン切替、右下隅をドラッグでリサイズ、常に最前面の切替。キーボードでブラックアウト、一時停止／再開、先頭に戻る操作が可能です。<br><br>音声の出力デバイスと音量を指定でき、RtAudio がすべての CoreAudio 出力デバイス（External Headphones / HDMI 等を含む）を列挙します。アクセントカラーは HUE ホイールでリアルタイムに調整でき、Coral / Mint / Sky / Violet の 4 プリセットを内蔵、選択は保存されます。<br><br>Rust + egui で開発、動画デコードは ffmpeg-next、音声出力は RtAudio、カメラは Python AVFoundation service が RGBA フレームを供給。英語・日本語・繁体字中国語の 3 言語インターフェースと説明書に対応。',
          features: {
            borderless: 'ボーダーレスウィンドウ：任意の位置でドラッグ移動、ダブルクリックでフルスクリーン、隅でリサイズ、常に最前面',
            camera: 'ライブ webcam ソース（AVFoundation、カメラデバイス選択可）',
            dragdrop: '動画ファイルをドラッグ＆ドロップで読み込み、複数ファイルはプレイリストに追加（既存項目を置き換えない）',
            playlist: 'プレイリスト一覧：並び替え、削除、クリップ毎の反転',
            loop: '3 状態ループ：最後まで再生して停止 / 1 本リピート / 全体リピート',
            flip: '水平 / 垂直反転（UV ベース、Video モードではクリップ単位）',
            audio: '音声出力デバイス選択と音量（RtAudio がすべての CoreAudio 出力を列挙）',
            hue: 'HUE ホイール：Coral / Mint / Sky / Violet プリセット付きのリアルタイムアクセントカラー',
            keyboard: 'キーボード操作：ブラックアウト、一時停止／再開、先頭に戻る',
            multilang: '3 言語インターフェースと説明書（EN / JP / TW）'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "スマホのブラウザでキャラクターを置くと、跳ねるボールが当たるたびに音が鳴ります。高い位置に置くほど高い音になります",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'OSC Bounce はブラウザで動くインタラクティブな音楽トイで、スマホの縦向き操作を主にしています。ボールがフィールド内を跳ね回り、キャラクターに当たると音が鳴り、高い位置ほど高い音になります。四方の枠を内側にドラッグして狭めると、ボールが速くなります。<br><br>キャラクターは SINE、TRI、SAW、PULSE の 4 種類の波形。キャラクターを選んでタップで配置すると調整パネルが開き、ドラッグで移動できます。各キャラクターには LENGTH、SPACE、ECHO のフェーダーと SLIP があります。BALL で 9 種類のボール（スチール、ガラス、ビー玉、ガム、テニスボール、スポンジ、わた、スイカ、いし）に変更でき、それぞれ物理挙動と音色が異なります。大きいと何人も同時に鳴り、小さいと速く、やわらかいとまろやかな音になります。<br><br>RANDOM ボタンはキャラクター、その設定、ボール、枠をランダムに作り直します。CLEAR ボタンは置いたキャラクターをすべて消し、枠をフィールド全体に戻します。手のひらボタンで傾きモードをオンにすると、ボールは自分では跳ねず、スマホを傾けて転がします。SLIP が大きいほど速く転がります。右上のパネルで黒背景／白背景と中国語・日本語・英語を切り替えられます。<br><br>キャラクターのイラスト、手描き文字、ロゴは OSC兄弟、プログラムは MADZINE が制作。キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          copyright: 'キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          features: {
            bounce: 'ボールがキャラクターに当たると音が鳴り、高い位置ほど高い音に',
            characters: '4 種類の波形キャラクター：SINE / TRI / SAW / PULSE、タップで配置、ドラッグで移動',
            walls: '四方の枠をドラッグしてフィールドを狭めると、ボールが速くなる',
            balls: '9 種類のボール：スチール、ガラス、ビー玉、ガム、テニスボール、スポンジ、わた、スイカ、いし。それぞれ物理挙動と音色が異なる',
            panel: '各キャラクターに LENGTH / SPACE / ECHO フェーダーと SLIP',
            random: 'RANDOM：キャラクター、設定、ボール、枠をランダムに作り直す',
            clear: 'CLEAR：キャラクターをすべて消し、枠をフィールド全体に戻す',
            tilt: '手のひらボタン：傾きモード、スマホを傾けてボールを転がす。SLIP が大きいほど速い',
            theme: '黒背景／白背景の切り替え',
            multilang: '3 言語インターフェース（中国語 / 日本語 / 英語）'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "配られたモジュールをつないで音を作ります。複雑につなぐほど攻撃が強くなり、CPU やオンラインの相手と対戦できます",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'Modular Fighters はブラウザで動く対戦ゲームで、スマホの縦向き操作を主にしています。画面の上半分は二人のキャラクターと HP、下半分は毎回ランダムなモジュールが入るケースです。出力ジャックから入力ジャックへケーブルをドラッグし、OUT につながるとすぐ音が鳴るので、つなぎながら聴けます。<br><br>攻撃力はパッチの複雑さで決まります。モジュール、ケーブル、モジュレーションが多いほどダメージが大きくなります。AUTO はかんたんなパッチをつないでくれます。攻撃するには SEND を押します。SEND で攻撃し、新しいモジュールに入れ替わり、送った音はループして音楽になります。攻撃力が高いほどキャラクターの動きが速くなります。相手の音はあなたの音と一緒に鳴ります。<br><br>ルームを作成して 4 文字のコードを友だちに伝えればオンラインで対戦できます。相手がいないときは CPU と対戦でき、難易度は 3 段階です。キャラクターは 6 人から選べ、背景には端末内の写真や動画を使えます。端末の外には送信されません。試合の音は全部録音され、KO のあとに MP3 でダウンロードできます。ホーム画面の右上で中国語・日本語・英語の切り替えと色相リングによるメインカラーの変更ができ、あそびかたの画面で黒背景／白背景を切り替えられます。<br><br>キャラクターのイラストとロゴは OSC兄弟、プログラムは MADZINE が制作。キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          copyright: 'キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          features: {
            layout: '縦画面：上に二人のキャラクターと HP、下に毎回ランダムなモジュール',
            patch: '出力ジャックから入力ジャックへケーブルをドラッグ、OUT につながるとすぐ音が鳴る',
            power: '攻撃力はパッチの複雑さで決まる：モジュール、ケーブル、モジュレーションが多いほどダメージが大きい',
            send: 'SEND で攻撃し、新しいモジュールに入れ替わる。AUTO はかんたんなパッチをつないでくれる',
            modules: 'モジュール：VCO/LFO、4ch ミキサー、ローパスフィルター、ウェーブフォルダー、ステレオディレイ、ADSR、AR、5 ステップシーケンサー、手描きモジュレーター',
            net: 'ルームコード対戦：ルームを作成してコードを友だちに伝えればオンラインで対戦',
            cpu: '相手がいないときは CPU と対戦、難易度は 3 段階',
            characters: 'キャラクターは 6 人から選択、背景には端末内の写真や動画を使える',
            record: '試合の音を全部録音、KO のあとに MP3 でダウンロード',
            theme: '黒背景／白背景のテーマと色相リング。キャラクター、HP バー、ケーブルが色相に追従',
            multilang: '3 言語インターフェース（中国語 / 日本語 / 英語）'
          }
        },
        oscilloscope: {
          name: 'Oscilloscope',
          desc: "マイクや音声ファイルの波形とスペクトラムを表示します。3D 画面をタップすると両者の間で回転します",
          platform: 'Web'
        },
        vfm: {
          name: 'Visual Feedback Machine',
          desc: "マイクから入った音をブラウザでリアルタイムに変化させます。変化はローレンツ方程式のカオス、またはカメラが捉えた輪郭や動きで決まります",
          intro: 'Visual Feedback Machine は、Liora とのコラボレーションで開発されたブラウザベースのリアルタイム音声処理ツールです。<br><br>信号経路：マイク → ディレイループ（フィードバック付き）→ グラニュラーエンジン（カオス変調）→ バンドパスフィルター → 出力。3つのカオスソースを切り替え可能：ローレンツストレンジアトラクター（x/y/z 3軸）、Webカメラのリアルタイム輪郭検出（X距離・Y距離・転回角度）、またはWebカメラの動き検出（フレーム差分：動きの左右位置・上下位置・動きの量）。<br><br>3つのカオスチャンネルが異なる音声パラメータを独立制御：A → BPF周波数+グレイン位置、B → ディレイタイム揺らぎ、C → グレインサイズ+トリガー密度。カオス量フェーダーで3チャンネルの変調深度を一括制御。<br><br>インストール不要 — ブラウザで開くだけで使用可能。マイク権限が必要、CameraおよびMovementモードではカメラ権限が必要。<br><br>フィードバックが強すぎるとき：まず「フィードバック量」を下げると、ループは数秒で減衰します。スピーカーの音がマイクに戻って増幅し続ける場合は、「音量」を下げる、マイクをスピーカーから離す、またはヘッドフォンを使ってください。「停止」を押すとディレイループが消去され、「開始」で再開できます。',
          features: {
            chaos: '3つのカオスソース：ローレンツアトラクター + カメラ輪郭検出 + カメラ動き検出',
            threechannel: '3チャンネル独立カオス変調（BPF / ディレイタイム / グレインパラメータ）',
            granular: 'グラニュラーエンジン：16グレイン、ランダム方向とピッチシフト（0.25x〜4x）',
            camera: 'リアルタイムSobelエッジ検出 + Moore近傍輪郭追跡',
            visual: 'ローレンツ相空間バタフライプロット / 輪郭スキャンプレビュー / 動き領域と重心プレビュー',
            multilang: '3言語インターフェース（繁體中文 / EN / JP）'
          },
          launch: 'アプリを開く'
        },
        vav: {
          name: 'VAV',
          desc: 'Eurorack 向け Vision-Audio-Visual システム — カメラ/オーディオ入力と CV 出力',
          intro: 'VAV（Vision-Audio-Visual System for Eurorack）はモジュラーシンセ向けに設計されたリアルタイム映像・音声統合システムです。DC-coupled オーディオインターフェースを介して、輪郭検出と音声解析の結果を CV/Gate として Eurorack に返送します。<br><br>オーディオ側は 4 トラックミキサー、ステレオディレイ、グラニュラーサンプラー、リバーブ、グリッチ、Chaos モジュレーションを含みます。映像側は OpenGL リアルタイムレンダリング、4 チャンネル オーディオリアクティブ映像（V2：4 枚の画像をカメラ領域に充填）、Stable Diffusion Img2Img リアルタイム AI 画像生成、グリッチシェーダー（Region Tear / Scanline Jitter / Block Shuffle）を備えています。<br><br>CV 出力は輪郭検出による 2 チャンネル CV と 3 チャンネル Decay Envelope。すべてのコントロールに右クリックで MIDI Learn が可能。',
          features: {
            io: 'カメラ + オーディオ入力、DC-coupled インターフェースで Eurorack へ CV/Gate 出力',
            audio: '4 トラックミキサー + ステレオディレイ / グラニュラー / リバーブ / グリッチ / Chaos',
            visual: 'OpenGL リアルタイムレンダリング + 4 チャンネル オーディオリアクティブ映像 + グリッチシェーダー',
            ai: 'Stable Diffusion Img2Img リアルタイム AI 画像生成',
            cv: '輪郭検出による 2 チャンネル CV + 3 チャンネル Decay Envelope',
            midi: '右クリックで任意のコントロールを MIDI Learn（CC / Note Toggle）'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "トークイベント用の同時通訳ウェブアプリ。話し手の言葉を別の言語に訳します。原稿を先に読み込めば、固有名詞も正しく訳せます",
          intro: 'Artist Talk Translator は、アーティストトークや講演イベント向けのリアルタイム音声翻訳ツールです。ElevenLabs Scribe v2 による高精度音声認識（WER 2.3%）と、Claude AI による高品質なリアルタイム翻訳を組み合わせています。<br><br>核となる機能は「プリロードテキスト」です。トーク開始前にアーティストの原稿、作品説明、用語集など複数のテキストファイルを読み込ませることで、翻訳エンジンが固有名詞、作品名、美術用語を正確に翻訳します。通訳者に事前に資料を渡すようなものです。<br><br>16言語の自動検出と双方向翻訳に対応し、言語の切り替えは完全自動（コードスイッチング）です。UIは英語・中国語・日本語の3言語切替が可能。ソフトウェアのインストール不要 — Chromeブラウザで開くだけで使用できます。',
          features: {
            realtime: 'ElevenLabs Scribe v2 音声認識 + Claude AI リアルタイム翻訳',
            preloaded: '複数ファイルのプリロードで専門用語を正確に翻訳',
            languages: '16言語の自動検出と双方向翻訳（コードスイッチング）',
            ui: '3言語UI（英語・中国語・日本語）',
            stability: '長時間安定動作：自動再接続、マイク切替対応、連続発話対応、アカウント残高不足の即時通知、アプリ内ログダウンロード',
            noinstall: 'インストール不要 — ブラウザで動作',
            cost: 'ElevenLabs: 月2.5時間無料。Claude API: 約$0.50〜1.00/時間'
          },
          launch: 'アプリを起動',
          guideTitle: '使用方法',
          guide: '<h3>ステップ1：ElevenLabs APIキーの取得</h3><ol><li><a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a> でアカウントを作成（無料、クレジットカード不要）</li><li><a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a> を開く</li><li>「Create API Key」をクリックし、キーをコピー</li></ol><h3>ステップ2：Anthropic APIキーの取得</h3><ol><li><a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a> でアカウントを作成</li><li><a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a> を開く</li><li>「Create Key」をクリックし、キーをコピー（sk-ant-api03- で始まる）</li></ol><h3>ステップ3：Anthropicクレジットの追加</h3><ol><li>APIキーにはプリペイドクレジットが必要（Claude Pro/Maxサブスクリプションとは別課金）</li><li><a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a> でクレジットを追加（最低$5 USD）</li><li>費用目安：翻訳1時間あたり約$0.50〜1.00 USD</li><li>ElevenLabsは月2.5時間無料</li></ol><h3>ステップ4：設定</h3><ol><li>アプリに2つのAPIキーを貼り付け</li><li>AIモデルを選択（Haiku＝最速・最安、Sonnet＝バランス、Opus＝最高品質）</li><li>2つの言語を選択（言語A＝主な話者、言語B＝相手方）</li><li>任意：アーティストの原稿テキストファイルを読み込み、翻訳精度を向上</li></ol><h3>ステップ5：翻訳開始</h3><ol><li>「セッション開始」をクリック</li><li>マイクへのアクセスを許可</li><li>アプリが自動的に言語を検出し、もう一方の言語に翻訳</li><li>「停止」をクリックして終了</li></ol><h3>注意事項</h3><ul><li>インターネット接続が必要</li><li>Google Chromeの使用を推奨</li><li>APIキーはブラウザのローカルにのみ保存され、第三者サーバーには送信されません</li><li>音声認識精度：約97.7%（WER 2.3%）</li><li>自動言語検出とコードスイッチングに対応</li></ul>'
        }
      },
      works: {
        title: '作品集',
        desc: '音楽制作、サウンドインスタレーション、ライブパフォーマンスの記録',
        residency: {
          title: 'レジデンス'
        },
        filter: {
          all: 'すべて',
          music: '音楽',
          installation: 'インスタレーション',
          performance: 'パフォーマンス'
        },
        mu: {
          desc: '周穆（Murky Ghost）個展のために制作したインタラクティブ映像。',
          tagline: '周穆（Murky Ghost）個展のために制作したインタラクティブ映像',
          venue: 'Sapporo Tenjinyama Art Studio · 2026',
          hero: '',
          intro1: '2026 年 4 月、アーティスト周穆（Murky Ghost）は札幌天神山アートスタジオに滞在し、九日間にわたり来場者へ「言いそびれた一つのこと」を語ってもらいました。集められた言葉は断片的なキーワード、状態、そして内なる矛盾へと分解され、空間を旋回する鴉の群れへと変換されました。',
          intro2: '会場の奥に展示された映像作品は MADZINE が制作。周穆の滞在中の手書きノートを、「タイプ文字が手書き文字のかたちを構成する」リアルタイム映像へと変換しました。一分ごとにページが自動で切り替わり、観者が画面に近づくと、文字は人体を避けて縮小し、まだ言葉になっていない、あるいはすでに崩れた「飛行中の状態」として現れます。',
          intro3: '',
          program: {
            title: 'Calligram Video について',
            desc: '本作品で使用したプログラムは、本展のために MADZINE が自作したツールです。任意の手書きテキストを「タイプ文字が手書き文字を構成する」リアルタイム映像に変換し、人体インタラクションと映像書き出しに対応します。'
          },
          features: {
            calligram: '手書き写真の背景除去 → 自動文切り → カリグラム配置',
            glyph: '線の太さに応じて文字サイズを配分。太い箇所は大きく、細い箇所は小さく',
            pages: '複数段落のページ切替システム、時間に応じて自動遷移',
            person: 'リアルタイム人体検出。文字が身体を避けて縮小',
            export: 'FullHD 映像書き出し（AVAssetWriter ハードウェア H.264）',
            params: '文字サイズ、密度、インタラクション範囲などをリアルタイム調整'
          },
          tech: {
            algoLabel: 'Calligram アルゴリズム',
            algoDesc: '距離変換＋貪欲配置＋二段階の穴埋め。11 段階のマルチ解像度配置メタデータ',
            renderLabel: 'リアルタイムレンダリング',
            renderDesc: 'CoreText で 884 字の glyph atlas（1920×1920）を生成。GPU インスタンス化 quad でサンプリング。mipmap によりサブピクセル消失を解決',
            personLabel: '人体インタラクション',
            personDesc: 'Apple Vision（VNGeneratePersonSegmentationRequest）。shader で mask の gradient をサンプリングし、文字を押し出し縮小',
            videoLabel: '映像パイプライン',
            videoDesc: 'AVAssetWriter + CVMetalTextureCache のゼロコピー。VideoToolbox ハードウェア H.264'
          }
        },
        music: {
          title: '音楽作品',
          desc: 'オリジナル音楽アルバムとEP',
          albums: {
            dissolvingSounds: {
              desc: 'クラシック音楽の素養に電子音響を融合し、電子楽器と生楽器を完璧にバランスさせている。シンセサイザーとピアノが互いに主役となり、これまでにない聴取体験をもたらす。'
            },
            fragranceLiang: {
              desc: '架空の人物・梁香（フレグランス・リャン）は過去の記憶から生まれ、各人の内なる欲望に応じて異なる姿で現れる。MADとボーカルのAlfaによって創り上げられ、水を媒介として人間と非人間の間の絆を浄化し溶かそうと試みる。'
            },
            helsinkiSapporo: {
              desc: '札幌での3Dプリンターとシンセサイザーの対話の記録と、《STARMAN RETURNs》のコンセプトに沿ったヘルシンキでのテクノライブセット。デジタルとフィジカルの領域で学んだ後の、モジュラーシンセの世界への二つの異なるアプローチを表している。'
            },
            ovOct: {
              desc: 'ロボットドラマー（Polyend Perc）、Buchla、環境サンプリングのコラージュを組み合わせ、ミュージシャンからニューメディアアーティストへの転身の分岐点となり、音符から創作しない作品の始まりでもある。'
            },
            starmanReturns: {
              desc: '有機的な呼吸を持つテクノ作品、宇宙への個人のフィードバックを表現している。'
            },
            matsu: {
              desc: 'ベルリンテクノとシンセウェーブの影響を受け、松の木を見つめながら創作。無機的なテクノと有機的な生命の感覚と感情を融合させている。'
            },
            monologueInAnalogue: {
              desc: 'ビートに依存せず作り上げた新境地。内なる世界と不確実さの観察、多宇宙への精神世界の旅を表現している。'
            }
          }
        },
        performance: {
          title: 'ライブパフォーマンス',
          desc: 'モジュラーシンセサイザー ライブパフォーマンス選集',
          works: {
            utsurobune: {
              desc: '舞踏画家AKIYOとのコラボレーションによる舞踏作品。映像、サウンド、舞台デザインを担当。'
            }
          }
        },
        audiovisual: {
          title: 'Motion and Pictures and Motion Pictures',
          desc: '2024年4月、札幌天神山アートスタジオでのレジデンシー中に制作した一連の映像作品。'
        },
        tutorial: {
          title: 'チュートリアル',
          desc: 'モジュラーシンセサイザー チュートリアルリソース',
          vcvrack: {
            title: 'ゼロから始める VCV Rack',
            desc: 'VCV Rack 入門チュートリアルシリーズ、全8回'
          }
        },
        interactive: {
          title: 'Physical Interaction',
          desc: '人間の行動から収集した音を用いて物体の振動を駆動し、その行動に対応する一連の音響・映像・装置・パフォーマンス作品にさらなる影響を与える。',
          works: {
            kopiLuwak: {
              title: '対立する体験：コピルアック',
              source: 'ジャコウネコのコーヒー：次のパンデミックを醸成する'
            },
            egg: {
              title: '対立する体験：たまご',
              source: 'イギリスの卵不足の裏側とは？- BBC Newsnight'
            },
            egg2: {
              title: '対立する体験：たまご #2'
            },
            salmon: {
              title: '対立する体験：サーモン',
              source: 'アラスカ・ユーコン川の鮭不足が先住民の生活様式を変えている'
            },
            standSteady: {
              desc: 'パフォーマーはバケツに頭を浸し、三点倒立を行い、パフォーマーの呼吸の信号を使ってバケツを叩きます。'
            },
            observingTofu: {
              desc: '豆腐の余分な水分を絞り出す過程で行われた一連の観察'
            },
            nose: {
              title: '鼻',
              desc: '睡眠中のいびきの信号を使って鍋蓋をたたく。'
            },
            painting: {
              desc: '粉彩筆から小刀で顔料を削り出し、小刀の音が紙を振動させる合図となり、顔料が自然に落ちて絵画となる。'
            }
          }
        },
        dance: {
          title: 'ダンス・サウンドデザイン',
          desc: 'コンテンポラリーダンスと舞踏のための音楽・サウンドデザイン'
        },
        research: {
          title: '研究'
        },
        bandcamp: 'Bandcampで聴く',
        youtube: 'YouTubeで見る'
      },
      contact: {
        title: 'お問い合わせ',
        desc: 'コラボレーション、パフォーマンスへの招待、その他のお問い合わせ',
        course: {
          title: 'コース',
          modular: 'モジュラーシンセ サウンドデザイン オンラインコース申し込み',
          handout: 'コース講義ダウンロード'
        },
        email: 'メール',
        social: 'ソーシャル',
        bandcamp: 'Bandcamp',
        youtube: 'YouTube',
        instagram: 'Instagram',
        github: 'GitHub',
        about: {
          title: 'About',
          bio: 'MADZINEは台湾・高雄出身、ヨーロッパと日本を拠点とするメディアアーティスト。自然・電子・音響・デジタルの要素を即興的にバランスさせ制作する。東京とベルリンでキャリアを始め、欧州と日本で展覧会やレジデンスを展開。サウンドデザインの教育経験は10年以上、Soundfreakモジュラーシンセの推薦アーティスト。2025年よりソフトウェア開発を開始し、十数種の音像アプリケーションと30種以上のデジタルモジュールを開発している。'
        }
      },
      opencall: {
        title: 'Open Call',
        desc: 'HATAKEN × SAKAGUCHI × MADZINE 2027 Taiwan Tour 出演アーティスト公募',
        closed: '応募は締め切りました。結果は 2026/12/15（火）に発表します。',
        facts: {
          dates: { label: 'ツアー日程', value: '2027/2/20 台北 · 2/24 台中 · 2/26 高雄' },
          slots: { label: '募集人数', value: '計 6 名、各都市 2 名' },
          period: { label: '応募期間', value: '2026/10/20 – 12/1' },
          fee: { label: '応募費', value: '1,000 台湾ドル、3 公演 ALL PASS とワークショップを含む' },
          announce: { label: '結果発表', value: '2026/12/15（火）' },
          apply: '応募フォームへ'
        },
        artists: {
          title: '出演アーティスト',
          hataken: { name: 'HATAKEN', role: 'Tokyo Festival of Modular 共同創設者', bio: '東京を拠点とするモジュラーシンセサイザー奏者、エレクトロニックミュージック・プロデューサー。1990 年代から北米、欧州、アジアのフェスティバルやクラブで活動し、ヴィンテージアナログシンセのライブからモジュラーシンセへと表現を移してきた、日本のモジュラーシーンを牽引する存在。Greg Hunter とのデュオ Wåveshåper、SUGIZO × HATAKEN としての共演、Boom Festival 2012 での 7 時間ノンストップライブなどで知られる。2013 年、まだ東京にモジュラーシーンがなかった時代に Tokyo Festival of Modular（TFoM）を共同で立ち上げ、新世代のモジュラーアーティストとファンを育てる場をつくった。2024 年に TFoM と Kansai Festival of Modular は Festival of Modular（FoM）として統合。近年も DOMMUNE や Modular Commune（北京）などでライブとワークショップを続けている。', video: 'HATAKEN at Modular Commune 24（北京、2024）' },
          sakaguchi: { name: 'Masayoshi Sakaguchi', role: 'Festival of Modular 主催', bio: '関西を拠点とするモジュラーシンセサイザーの即興演奏者、DJ。インダストリアル、ノイズ、ドローン、アンビエント、ミニマルテクノを行き来するプレイスタイルで、20 年にわたる音楽と音響の探求の末、IDM、アンビエント、グリッチ、サンプル操作を生み出す楽器としてモジュラーシンセにたどり着いた。ハードウェアシンセサイザーへの強い好奇心から、全国各地でワークショップやディスカッション形式のイベントを実施。2019 年に Kansai Festival of Modular（KFoM）を立ち上げ、2024 年に Tokyo Festival of Modular を引き継いで両者を Festival of Modular（FoM）として統合、主催を務める。2025 年には EXPO 2025 大阪・関西万博で Festival of Modular をキュレーション。DIY 野外フェス BonDisco の主催のほか、瀬戸内国際芸術祭 2019、岡山芸術交流 2022 にも参加。', video: 'Masayoshi Sakaguchi Live at NOON Osaka' }
        },
        s1: { title: '一、イベント概要', body: '<p>TFoM 主宰の HATAKEN、SAKAGUCHI が MADZINE とともに台湾ツアーを行い、台北・台中・高雄の 3 都市でライブとワークショップを開催します。あわせて各地のアーティストを公募し、選出されたアーティストは 30 分のライブを行います。</p><ul class="oc-kv"><li><span class="oc-kv__key">ツアー日程</span><span class="oc-kv__val">2027/2/20（土）台北、2/24（水）台中、2/26（金）高雄</span></li><li><span class="oc-kv__key">出演</span><span class="oc-kv__val">TFoM 主宰 HATAKEN、SAKAGUCHI、MADZINE、および本公募で選出されたアーティスト（各都市 2 名）</span></li></ul>' },
        s2: { title: '二、募集人数と対象', body: '<ul class="oc-kv"><li><span class="oc-kv__key">募集人数</span><span class="oc-kv__val">計 6 名（台北・台中・高雄 各 2 名）</span></li><li><span class="oc-kv__key">対象</span><span class="oc-kv__val">モジュラーシンセサイザーで制作するアーティストを中心に、PC や iPad で VCV Rack などのソフトウェアモジュラーを使用するアーティストも歓迎します。他の楽器との共演も可。ジャンル不問。会場までの移動を自身で手配できる方に限ります。</span></li></ul>' },
        s3: { title: '三、応募方法', body: '<ul class="oc-kv"><li><span class="oc-kv__key">応募期間</span><span class="oc-kv__val">2026 年 10 月 20 日から 2026 年 12 月 1 日まで</span></li><li><span class="oc-kv__key">応募方法</span><span class="oc-kv__val"><a href="https://docs.google.com/forms/d/e/1FAIpQLSd-4GeCF0UU6O9Q1B5Atlmgwxje7bVctSFMkFLC6OjJR5UbVA/viewform" target="_blank" rel="noopener">オンライン応募フォームに記入</a>（Google フォーム、新しいタブで開きます）</span></li><li><span class="oc-kv__key">提出資料</span><span class="oc-kv__val"><ul class="oc-bullets"><li>基本情報：氏名、メールアドレス、連絡先、居住都市</li><li>作品・ライブのデモ：20〜30 分の音源（PR 素材として StreetVoice にアップロードされます）と、作品全体で使用している楽器と発音方法がはっきり分かる映像</li><li>希望する公演：台北／台中／高雄</li></ul></span></li><li><span class="oc-kv__key">応募費</span><span class="oc-kv__val">1,000 台湾ドル（3 公演共通の ALL PASS とワークショップ参加資格を含む）</span></li></ul>' },
        s4: { title: '四、審査方法', body: '<ul class="oc-kv"><li><span class="oc-kv__key">審査</span><span class="oc-kv__val">HATAKEN、SAKAGUCHI、MADZINE の 3 名による共同審査。評価基準は完成度、サウンドデザイン、モジュラーの使用比率</span></li><li><span class="oc-kv__key">発表</span><span class="oc-kv__val">2026 年 12 月 15 日（火）に MADZINE の Facebook ページで発表し、選出者にはメールで通知します</span></li></ul>' },
        s5: { title: '五、選出者の権利と義務', body: '<ul class="oc-bullets"><li>応募と支払いを完了した方は、選出の有無にかかわらず ALL PASS（3 公演の観覧とワークショップ参加資格）を取得できます</li><li>選出者は出演者とともにステージに立ち、公演前のリハーサル、宣伝素材の撮影・提供などに協力していただきます</li></ul>' },
        s6: { title: '六、公演日程と会場', body: '<ul class="oc-kv"><li><span class="oc-kv__key">2027/2/20（土）台北</span><span class="oc-kv__val">空總國家文化基地（C-LAB）</span></li><li><span class="oc-kv__key">2027/2/24（水）台中</span><span class="oc-kv__val">The Pillars 柱</span></li><li><span class="oc-kv__key">2027/2/26（金）高雄</span><span class="oc-kv__val">LIVE WAREHOUSE 小庫</span></li></ul>' },
        s7: { title: '七、チケット', body: '<ul class="oc-kv"><li><span class="oc-kv__key">料金</span><span class="oc-kv__val">前売 800 台湾ドル、当日 1,000 台湾ドル</span></li><li><span class="oc-kv__key">販売プラットフォーム</span><span class="oc-kv__val">準備中</span></li></ul>' },
        s8: { title: '八、お問い合わせ', body: '<ul class="oc-kv"><li><span class="oc-kv__key">メール</span><span class="oc-kv__val"><a href="mailto:madzinetw@gmail.com">madzinetw@gmail.com</a>（MADZINE）</span></li></ul>' },
        s9: { title: '九、注意事項', body: '<h3 class="oc-sub">（一）応募資格</h3><ul class="oc-bullets"><li>応募者は 18 歳以上であること。18 歳未満の方は法定代理人（保護者）の同意を得た上で応募してください。</li><li>個人・グループを問わず、指定公演の会場まで自身で交通を手配できること。主催者は交通費・宿泊費を負担しません。</li><li>選出者は当該公演のリハーサルと本番の進行にすべて参加すること。参加できない場合は辞退とみなし、補欠アーティストが繰り上がります。</li><li>応募内容に虚偽、なりすまし、重複応募などがあった場合、主催者は資格を取り消すことがあります。</li></ul><h3 class="oc-sub">（二）肖像権と映像の使用</h3><ul class="oc-bullets"><li>応募者は、本イベント期間中（応募、リハーサル、公演、ワークショップを含む）に主催者および共催者が撮影した写真、映像、録音を、主催者が本イベントおよび今後の宣伝、記録、SNS、プレスリリース、公式サイトなどに、地域や回数の制限なく無償で使用することに同意するものとします。</li><li>前項の素材の著作財産権は主催者に帰属し、応募者はいかなる形式の報酬・費用も請求しません。</li><li>応募時に提出されたデモの音源・映像は、StreetVoice などの提携プラットフォームのプレイリストでの宣伝に使用されることがあり、応募者はこれに同意するものとします。</li><li>映像の使用範囲について特別な懸念がある場合は、応募時に別途書面でお知らせください。個別に検討します。</li></ul><h3 class="oc-sub">（三）中止・変更について</h3><ul class="oc-bullets"><li>天災、感染症、法令による制限などの不可抗力により、主催者はイベントの中止、延期、会場や内容の変更を行うことがあります。その場合は応募者にメールまたは公式チャンネルで速やかに通知します。</li><li>前項の理由でイベントが中止となった場合、お支払いいただいた応募費は状況に応じて返金、または次回イベントへの充当とし、詳細は改めて告知します。</li><li>主催者は応募・審査状況に応じて募集人数、公演内容、ワークショップの形式を調整する権利を有し、変更は公式チャンネルで告知します。</li><li>選出アーティストが個人的な事情でリハーサルや本番に参加できない場合は、補欠の手配のため事前に主催者へ連絡してください。連絡なく欠席した場合、主催者は責任を追及する権利を留保します。</li></ul>' },
        credits: '企画：熊也　／　ビジュアル：<a href="https://www.instagram.com/xinhsin/" target="_blank" rel="noopener">@xinhsin</a>　／　<a href="https://www.patreon.com/madzinetw/posts/171658751" target="_blank" rel="noopener">Patreon の原文</a>'
      },
      brand: {
        tagline: '東京在住の台湾人サウンドデザイナー'
      },
      footer: {
        copyright: '\u00A9 {year} MADZINE. All rights reserved.'
      },
      tutorial: {
        handout: 'モジュラーシンセ サウンドデザイン',
        handoutDesc: 'コース講義ダウンロード'
      },
      mod: {
        uni_rhythm: {
          desc: '10種のワールドミュージックスタイル、8ボイスドラム合成、プライマリプライオリティ統合出力、マスターアイソレーター+ドライブ、Portal用16チャンネルポリ出力を備えたコンパクト4トラックリズムジェネレーター',
          feat0: '10種のワールドミュージックリズムスタイル、ロール別選択可能',
          feat1: '4つのリズムロール：タイムライン、ファウンデーション、グルーヴ、リード',
          feat2: '8ボイスExtendedDrumSynth（ロールあたり2ボイス）',
          feat3: 'ロール別FREQ/DECAY/VELコントロール、CV入力対応',
          feat4: 'ロール別EXT IN外部音源入力',
          feat5: 'マスター3バンドアイソレーター（LOW/MID/HIGH）とチューブドライブ',
          feat6: 'ステレオMIX L/R出力、SPREADコントロール付き',
          feat7: 'Portal用16チャンネルポリ出力',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概要</h3>\n<p style="margin-bottom: 1rem;">10種のワールドミュージックスタイルと8ボイス統合ドラム合成を備えたコンパクト4トラッククロスカルチャーリズムジェネレーター。4つのロール（タイムライン、ファウンデーション、グルーヴ、リード）はそれぞれ独立したパターンシーケンサーと2つの合成ボイスを備え、ロール別スタイル選択、Density・Lengthコントロール、外部オーディオ入力ミキシング、フィルパターンをサポート。マスターセクションは3バンドアイソレーター、チューブドライブ、ステレオスプレッド、Portal用16チャンネルポリフォニック出力を搭載。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">4ロールシステム</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline</b>（ボイス0-1）: タイムキーピングレイヤー。ベル、ハイハット、ライドシンバル。3-12kHz帯域。</li>\n<li><b>Foundation</b>（ボイス2-3）: ベースレイヤー、40-150Hz。キックドラムと低域ベースドラム。</li>\n<li><b>Groove</b>（ボイス4-5）: 中域250-700Hz。スネアドラム、クラップ、コンガ。</li>\n<li><b>Lead</b>（ボイス6-7）: 高域装飾音とアクセント。ゴーストノートとフィル。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ロール別コントロール</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>: リズムスタイル（0-9、整数スナップ）。各ロールで異なるスタイル選択可能。CV: ±5Vでスタイル選択。</li>\n<li><b>DENSITY</b>: パターン密度（0-100%）。Foundationデフォルト20%、Timeline 40%、その他50%。CV: ±5V変調。</li>\n<li><b>LENGTH</b>: パターン長（4-32ステップ、整数スナップ）。</li>\n<li><b>FREQ</b>: 周波数修正（-1～+1オクターブ）。CV: ±1V = ±0.2オクターブ。</li>\n<li><b>DECAY</b>: ディケイ倍率（0.2x～2.0x）。CV: ±1V = ±0.18x（±5V = ±0.9x）。</li>\n<li><b>MIX</b>: 内部シンセ（0%）と外部オーディオ（100%）のブレンド。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">外部オーディオ入力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN 1/2</b>: ロールごとに2つの外部オーディオ入力、ボイス1とボイス2に対応。</li>\n<li><b>VCA Envelope</b>: 外部オーディオの音量がヒットベロシティに応じて変化。強いヒットほどディケイが速い。</li>\n<li><b>MIX Knob</b>: 内部ドラムシンセと外部オーディオソースのクロスフェード。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">グローバルパラメータ</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Variation</b>: パターンバリエーション量（デフォルト30%）。パターンの時間経過に伴う変化を制御。</li>\n<li><b>Humanize</b>: タイミング・ベロシティヒューマナイズ（デフォルト50%）。リズムにオーガニック感を付加。</li>\n<li><b>Swing</b>: スウィング量（デフォルト50%）。オフビートノートのタイミングを調整。</li>\n<li><b>Rest</b>: 休符確率、CV入力対応。確率的にパターンからヒットを除去。</li>\n<li><b>Fill</b>: フィル確率+強度の統合パラメータ（デフォルト30%）。小節開始時に事前決定。</li>\n<li><b>Articulation</b>: アーティキュレーション量。Ghost、Accent、Rim、Flam、Drag、Buzz、Ruff技法を有効化。</li>\n<li><b>Ghost Notes</b>: ゴーストノート確率。</li>\n<li><b>Accent</b>: アクセント確率。</li>\n<li><b>Spread</b>: ミックス出力のステレオスプレッド（デフォルト50%）。</li>\n<li><b>Regenerate</b>: 現在の設定に基づいて新パターンを生成。</li>\n<li><b>Reset</b>: 全ステップカウンターをゼロにリセット。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">マスターセクション</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low</b>: 3バンドアイソレーター低域（250Hzクロスオーバー）。バイポーラ: -1 = Kill、0 = Unity、+1 = +12dBブースト。</li>\n<li><b>Isolator Mid</b>: 3バンドアイソレーター中域（250Hz-4kHz）。同じバイポーラコントロール。</li>\n<li><b>Isolator High</b>: 3バンドアイソレーター高域（4kHzクロスオーバー）。同じバイポーラコントロール。</li>\n<li><b>Master Drive</b>: 非対称チューブサチュレーション（0-100%）。DCブロッカー付きの暖かい偶数倍音を生成。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">プライマリプライオリティ統合出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>: ロールあたり両ボイスのオーディオ合計（プライマリ+セカンダリ）。</li>\n<li><b>Gate</b>: 統合ゲート出力。両ボイスが同時トリガーの場合、プライマリボイスが優先。</li>\n<li><b>Pitch CV</b>: 最後にトリガーされたボイスの1V/Octピッチ出力（プライマリ優先）。C4 = 0V。</li>\n<li><b>Vel/Env</b>: 優先ボイスのベロシティエンベロープCV（0-10V）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">クロックとタイミング</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLK</b>: 外部クロック入力。パターン再生に必須。</li>\n<li><b>RST</b>: リセット入力。全ステップカウンターをゼロに戻す。</li>\n<li><b>REGEN</b>: リジェネレートトリガー入力。現在の設定に基づいて新パターンを生成。</li>\n<li><b>PPQN</b>: 1（四分音符）、2（八分音符）、または4（十六分音符）。右クリックメニューで設定。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Per-Role Audio</b>: 個別ロールオーディオ出力（2ボイス合計）。</li>\n<li><b>Per-Role Gate</b>: ロール別統合トリガー出力。</li>\n<li><b>Per-Role Pitch</b>: ロール別1V/Oct CV出力。</li>\n<li><b>Per-Role Vel/Env</b>: ロール別ベロシティエンベロープCV出力。</li>\n<li><b>MIX L/R</b>: ステレオマスターミックス（アイソレーター、ドライブ、スプレッド適用済み）。</li>\n<li><b>POLY</b>: 16チャンネルポリフォニック出力。4ロール×4チャンネル（Audio、Gate、Pitch、VelEnv）。Portal用に設計。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Per-Role Parameter Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Style</b>: Timelineロールリズムスタイル（0-9、整数スナップ）。</li>\n<li><b>Timeline Density</b>: Timelineロールパターン密度（0-100%、デフォルト40%）。</li>\n<li><b>Timeline Length</b>: Timelineロールパターン長（4-32ステップ、整数スナップ）。</li>\n<li><b>Timeline Freq</b>: Timelineロール周波数修正（-1～+1オクターブ）。</li>\n<li><b>Timeline Decay</b>: Timelineロールディケイ倍率（0.2x～2.0x）。</li>\n<li><b>Timeline Mix (Int/Ext)</b>: Timelineロール内部シンセ（0%）から外部オーディオ（100%）。</li>\n<li><b>Foundation Style</b>: Foundationロールリズムスタイル（0-9、整数スナップ）。</li>\n<li><b>Foundation Density</b>: Foundationロールパターン密度（0-100%、デフォルト20%）。</li>\n<li><b>Foundation Length</b>: Foundationロールパターン長（4-32ステップ、整数スナップ）。</li>\n<li><b>Foundation Freq</b>: Foundationロール周波数修正（-1～+1オクターブ）。</li>\n<li><b>Foundation Decay</b>: Foundationロールディケイ倍率（0.2x～2.0x）。</li>\n<li><b>Foundation Mix (Int/Ext)</b>: Foundationロール内部シンセ（0%）から外部オーディオ（100%）。</li>\n<li><b>Groove Style</b>: Grooveロールリズムスタイル（0-9、整数スナップ）。</li>\n<li><b>Groove Density</b>: Grooveロールパターン密度（0-100%、デフォルト50%）。</li>\n<li><b>Groove Length</b>: Grooveロールパターン長（4-32ステップ、整数スナップ）。</li>\n<li><b>Groove Freq</b>: Grooveロール周波数修正（-1～+1オクターブ）。</li>\n<li><b>Groove Decay</b>: Grooveロールディケイ倍率（0.2x～2.0x）。</li>\n<li><b>Groove Mix (Int/Ext)</b>: Grooveロール内部シンセ（0%）から外部オーディオ（100%）。</li>\n<li><b>Lead Style</b>: Leadロールリズムスタイル（0-9、整数スナップ）。</li>\n<li><b>Lead Density</b>: Leadロールパターン密度（0-100%、デフォルト50%）。</li>\n<li><b>Lead Length</b>: Leadロールパターン長（4-32ステップ、整数スナップ）。</li>\n<li><b>Lead Freq</b>: Leadロール周波数修正（-1～+1オクターブ）。</li>\n<li><b>Lead Decay</b>: Leadロールディケイ倍率（0.2x～2.0x）。</li>\n<li><b>Lead Mix (Int/Ext)</b>: Leadロール内部シンセ（0%）から外部オーディオ（100%）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Input Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Clock</b>: パターン再生用クロック入力。</li>\n<li><b>Reset</b>: リセット入力。全ステップカウンターをゼロに戻す。</li>\n<li><b>Regenerate</b>: 新パターン生成トリガー入力。</li>\n<li><b>Rest CV</b>: 休符確率変調CV入力。</li>\n<li><b>Fill Trigger</b>: フィル発動トリガー入力。</li>\n<li><b>Timeline Style CV</b>: Timelineスタイル変調CV入力。</li>\n<li><b>Timeline Density CV</b>: Timeline密度変調CV入力。</li>\n<li><b>Timeline Freq CV</b>: Timeline周波数変調CV入力。</li>\n<li><b>Timeline Decay CV</b>: Timelineディケイ変調CV入力。</li>\n<li><b>Foundation Style CV</b>: Foundationスタイル変調CV入力。</li>\n<li><b>Foundation Density CV</b>: Foundation密度変調CV入力。</li>\n<li><b>Foundation Freq CV</b>: Foundation周波数変調CV入力。</li>\n<li><b>Foundation Decay CV</b>: Foundationディケイ変調CV入力。</li>\n<li><b>Groove Style CV</b>: Grooveスタイル変調CV入力。</li>\n<li><b>Groove Density CV</b>: Groove密度変調CV入力。</li>\n<li><b>Groove Freq CV</b>: Groove周波数変調CV入力。</li>\n<li><b>Groove Decay CV</b>: Grooveディケイ変調CV入力。</li>\n<li><b>Lead Style CV</b>: Leadスタイル変調CV入力。</li>\n<li><b>Lead Density CV</b>: Lead密度変調CV入力。</li>\n<li><b>Lead Freq CV</b>: Lead周波数変調CV入力。</li>\n<li><b>Lead Decay CV</b>: Leadディケイ変調CV入力。</li>\n<li><b>Timeline Audio Input 1</b>: Timelineロール外部オーディオ入力1。</li>\n<li><b>Timeline Audio Input 2</b>: Timelineロール外部オーディオ入力2。</li>\n<li><b>Foundation Audio Input 1</b>: Foundationロール外部オーディオ入力1。</li>\n<li><b>Foundation Audio Input 2</b>: Foundationロール外部オーディオ入力2。</li>\n<li><b>Groove Audio Input 1</b>: Grooveロール外部オーディオ入力1。</li>\n<li><b>Groove Audio Input 2</b>: Grooveロール外部オーディオ入力2。</li>\n<li><b>Lead Audio Input 1</b>: Leadロール外部オーディオ入力1。</li>\n<li><b>Lead Audio Input 2</b>: Leadロール外部オーディオ入力2。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Output Reference</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Timeline Audio</b>: Timelineロール統合オーディオ出力（2ボイス合計）。</li>\n<li><b>Timeline Gate</b>: Timelineロール統合ゲート/トリガー出力（プライマリ優先）。</li>\n<li><b>Timeline Pitch CV (1V/Oct, C4=0V)</b>: TimelineロールピッチCV出力。</li>\n<li><b>Timeline Velocity Envelope</b>: TimelineロールベロシティエンベロープCV出力。</li>\n<li><b>Foundation Audio</b>: Foundationロール統合オーディオ出力（2ボイス合計）。</li>\n<li><b>Foundation Gate</b>: Foundationロール統合ゲート/トリガー出力（プライマリ優先）。</li>\n<li><b>Foundation Pitch CV (1V/Oct, C4=0V)</b>: FoundationロールピッチCV出力。</li>\n<li><b>Foundation Velocity Envelope</b>: FoundationロールベロシティエンベロープCV出力。</li>\n<li><b>Groove Audio</b>: Grooveロール統合オーディオ出力（2ボイス合計）。</li>\n<li><b>Groove Gate</b>: Grooveロール統合ゲート/トリガー出力（プライマリ優先）。</li>\n<li><b>Groove Pitch CV (1V/Oct, C4=0V)</b>: GrooveロールピッチCV出力。</li>\n<li><b>Groove Velocity Envelope</b>: GrooveロールベロシティエンベロープCV出力。</li>\n<li><b>Lead Audio</b>: Leadロール統合オーディオ出力（2ボイス合計）。</li>\n<li><b>Lead Gate</b>: Leadロール統合ゲート/トリガー出力（プライマリ優先）。</li>\n<li><b>Lead Pitch CV (1V/Oct, C4=0V)</b>: LeadロールピッチCV出力。</li>\n<li><b>Lead Velocity Envelope</b>: LeadロールベロシティエンベロープCV出力。</li>\n<li><b>Mix L</b>: 左ステレオマスターミックス出力（アイソレーター、ドライブ、スプレッド適用済み）。</li>\n<li><b>Mix R</b>: 右ステレオマスターミックス出力（アイソレーター、ドライブ、スプレッド適用済み）。</li>\n<li><b>Poly Out (16ch for Portal)</b>: 16チャンネルポリフォニック出力（4ロール×4チャンネル）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術仕様</h3>\n<ul style="padding-left: 1.5rem;">\n<li>モジュール幅: 32HP</li>\n<li>ボイス数: 8（ロールあたり2）</li>\n<li>シンセモード: SINE（ピッチあり）、NOISE（ピッチなし）</li>\n<li>パターン長: ロールあたり4-32ステップ</li>\n<li>アイソレータークロスオーバー: 250Hz / 4kHz（リンクウィッツ・ライリー4次）</li>\n<li>ドライブ: 非対称チューブサチュレーション、DCブロッカー付き</li>\n<li>ポリ出力: 16チャンネル（4ロール×4データタイプ）</li>\n<li>処理: 32ビット浮動小数点</li>\n</ul>'
        },
        portal: {
          desc: '3バンドアイソレーター、チューブドライブ、DJスタイルキューモニタリング、選択可能なクロスフェーダーカーブを備えたUniRhythm用ポリクロスフェーダー',
          feat0: '2系統16チャンネルポリ入力（UniRhythmのA/Bデッキ）',
          feat1: '3種のカーブ対応クロスフェーダー：リニア、イコールパワー、カット',
          feat2: '3バンドアイソレーター（LOW/MID/HIGH）、Kill機能付き',
          feat3: 'チューブドライブ非対称サチュレーション',
          feat4: 'DJスタイルCUE A/Bモニタリング、専用ステレオ出力',
          feat5: 'ロール別CV出力：Gate、Pitch、Vel/Env（クロスフェード済み）',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概要</h3>\n<p style="margin-bottom: 1rem;">2台のUniRhythmモジュールをDJスタイルでミキシングするためのポリクロスフェーダー。UniRhythmのPOLY出力から2系統の16チャンネルポリフォニック入力（デッキA・デッキB）を受け取り、3バンドアイソレーター、チューブドライブ、専用キューモニタリング出力を備えたスムーズなクロスフェードを提供。クロスフェーダーカーブは右クリックメニューから3種類を選択可能。ロール別CV出力（Gate、Pitch、Vel/Env）もクロスフェード処理され、外部シンセ制御に使用可能。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ポリチャンネルレイアウト</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Channels 0-3</b>: Timeline（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 4-7</b>: Foundation（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 8-11</b>: Groove（Audio、Gate、Pitch、VelEnv）</li>\n<li><b>Channels 12-15</b>: Lead（Audio、Gate、Pitch、VelEnv）</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">クロスフェーダー</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>XFADE Slider</b>: 水平スライダー。A（左）からB（右）。デフォルト：中央（50%）。</li>\n<li><b>Cross CV</b>: クロスフェーダー位置のCV入力。±10Vが±1.0の位置オフセットに対応（係数0.1）。</li>\n<li><b>Linear Curve</b>: ストレートゲインクロスフェード。A = 1-pos、B = pos。</li>\n<li><b>Equal Power (default)</b>: サイン/コサインによる定電力クロスフェード。中央でのディップなし。</li>\n<li><b>Cut Curve</b>: DJスタイルハードカット。Aは40%までフル、Bは60%以降フル。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">アイソレーター</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>: 低域ゲイン（250Hz以下）。バイポーラ: -1 = Kill、0 = Unity、+1 = +12dBブースト。二次曲線カットで音楽的な操作感。</li>\n<li><b>MID</b>: 中域ゲイン（250Hz-4kHz）。同じバイポーラコントロール。</li>\n<li><b>HIGH</b>: 高域ゲイン（4kHz以上）。同じバイポーラコントロール。</li>\n<li><b>Filter Type</b>: リンクウィッツ・ライリー4次（カスケード2次バターワース）、位相コヒーレントクロスオーバー。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ドライブ</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>: マスターチューブドライブ（0-100%）。非対称ウェーブシェーピング：正側ソフトサチュレーション、負側ハードで偶数倍音を生成。</li>\n<li><b>Makeup Gain</b>: 知覚音量を維持する自動ゲイン補正。</li>\n<li><b>DC Blocker</b>: 1次ハイパス約10Hz、サチュレーションによるDCオフセットを除去。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">キューモニタリング</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CUE Button</b>: AとBを切り替え。カラーテキストで現在の選択を表示。</li>\n<li><b>CUE L/R</b>: 専用ステレオヘッドフォンモニタリング出力。クロスフェーダー、アイソレーター、ドライブ処理なしの、選択デッキ（AまたはB）の生オーディオを出力。</li>\n<li><b>Use Case</b>: DJミキサーのように、クロスフェード前に次のデッキをプリリスン。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Gate</b>: ロール別クロスフェード済みゲート信号（Timeline、Foundation、Groove、Lead）。</li>\n<li><b>Pitch</b>: ロール別クロスフェード済みピッチCV（1V/Oct）。</li>\n<li><b>Vel/Env</b>: ロール別クロスフェード済みベロシティエンベロープCV。</li>\n<li><b>Layout</b>: 上段グループ（Timeline + Groove）、下段グループ（Foundation + Lead）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">入力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Poly in A</b>: UniRhythmデッキAからの16チャンネルポリフォニック入力。</li>\n<li><b>Poly in B</b>: UniRhythmデッキBからの16チャンネルポリフォニック入力。</li>\n<li><b>Cross CV</b>: クロスフェーダー位置CV変調（±10V、係数0.1）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Master L/R</b>: ステレオマスター出力（クロスフェード、アイソレーター、ドライブ、ソフトクリップ適用済み）。</li>\n<li><b>CUE L/R</b>: ステレオキューモニタリング出力（選択デッキの生オーディオ）。</li>\n<li><b>Per-Role Gate/Pitch/VelEnv</b>: 4ロール×3 CVタイプ = 12個のクロスフェード済みCV出力。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術仕様</h3>\n<ul style="padding-left: 1.5rem;">\n<li>モジュール幅: 8HP</li>\n<li>ポリ入力: デッキあたり16チャンネル</li>\n<li>クロスフェーダーカーブ: リニア、イコールパワー、カット</li>\n<li>アイソレータークロスオーバー: 250Hz / 4kHz（リンクウィッツ・ライリー4次）</li>\n<li>ドライブ: 非対称チューブサチュレーション、DCブロッカー付き（~10Hz）</li>\n<li>出力リミッティング: tanhによるソフトクリップ</li>\n<li>処理: 32ビット浮動小数点</li>\n<li><b>Crossfader</b>: DJスタイルのクロスフェーダー。Deck AとDeck Bの間を制御。0%=完全A、100%=完全B。Crossfader CV入力でCV変調可能。</li>\n<li><b>Cue A/B</b>: キュールーティングスイッチ。モニタリング用にどのデッキ（AまたはB）をキュー出力に送るかを選択。</li>\n<li><b>Deck A (16ch poly)</b>: Deck Aの16チャンネルポリフォニック入力。チャンネルは個別のトラック信号にデコードされます。</li>\n<li><b>Deck B (16ch poly)</b>: Deck Bの16チャンネルポリフォニック入力。チャンネルは個別のトラック信号にデコードされます。</li>\n<li><b>Crossfader CV</b>: クロスフェーダー位置変調用CV入力（&plusmn;10V、係数0.1、クロスフェーダー位置にオフセットを加算）。</li>\n<li><b>Master L</b>: マスター左チャンネル出力。クロスフェーダー、アイソレーター、ドライブ、ソフトクリップ後のメインステレオミックス。</li>\n<li><b>Master R</b>: マスター右チャンネル出力。クロスフェーダー、アイソレーター、ドライブ、ソフトクリップ後のメインステレオミックス。</li>\n<li><b>Cue L</b>: ヘッドフォンモニタリング用キュー左チャンネル出力。</li>\n<li><b>Cue R</b>: ヘッドフォンモニタリング用キュー右チャンネル出力。</li>\n</ul>'
        }
      },
      common: {
        back: '戻る',
        more: 'もっと見る',
        intro: '機能紹介',
        features: 'ハイライト',
        tech: '技術情報',
        platform: 'プラットフォーム',
        language: '開発言語',
        version: 'バージョン',
        license: 'ライセンス',
        sourceCode: 'ソースコード',
        demo: 'デモ'
      }
    }
  },

  /**
   * 初始化 i18n 系統
   * 優先順序：localStorage > 瀏覽器語系 > 預設 en
   */
  init() {
    var saved = localStorage.getItem('madzine-lang');

    if (saved && this.translations[saved]) {
      this.currentLang = saved;
    } else {
      var browserLang = navigator.language || navigator.userLanguage || '';
      if (browserLang.startsWith('zh')) {
        this.currentLang = 'zh-TW';
      } else if (browserLang.startsWith('ja')) {
        this.currentLang = 'ja';
      } else if (browserLang.startsWith('en')) {
        this.currentLang = 'en';
      } else {
        this.currentLang = 'en';
      }
    }

    document.documentElement.lang = this.currentLang;
    this.updateDOM();
    this._updateLangButtons();
  },

  /**
   * 切換語言
   * @param {string} lang - 語系代碼：'zh-TW' | 'en' | 'ja'
   */
  setLang(lang) {
    if (!this.translations[lang]) return;

    this.currentLang = lang;
    localStorage.setItem('madzine-lang', lang);
    document.documentElement.lang = lang;
    this.updateDOM();
    this._updateLangButtons();
  },

  /**
   * 取得翻譯文字
   * 支援 dot notation，例如 t('nav.home')
   * 找不到時回傳 key 本身
   * @param {string} key
   * @returns {string}
   */
  t(key) {
    var dict = this.translations[this.currentLang];
    if (!dict) return key;

    var parts = key.split('.');
    var result = dict;
    for (var i = 0; i < parts.length; i++) {
      if (result == null || typeof result !== 'object') return key;
      result = result[parts[i]];
    }

    if (result == null || typeof result === 'object') return key;
    // {year} = current year (footer copyright updates itself every year)
    return String(result).replace(/\{year\}/g, String(new Date().getFullYear()));
  },

  /**
   * 更新所有帶有 data-i18n 系列屬性的 DOM 元素
   */
  updateDOM() {
    // Hard-coded footer copyright (pages without data-i18n): keep the year current
    var cps = document.querySelectorAll('.bottom-bar__copyright:not([data-i18n])');
    for (var c = 0; c < cps.length; c++) {
      cps[c].textContent = cps[c].textContent.replace(/\b(19|20)\d{2}\b/, String(new Date().getFullYear()));
    }

    // data-i18n → textContent
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      els[i].textContent = this.t(key);
    }

    // data-i18n-html → innerHTML
    els = document.querySelectorAll('[data-i18n-html]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-html');
      els[i].innerHTML = this.t(key);
    }

    // data-i18n-placeholder → placeholder
    els = document.querySelectorAll('[data-i18n-placeholder]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-placeholder');
      els[i].placeholder = this.t(key);
    }

    // data-i18n-alt → alt
    els = document.querySelectorAll('[data-i18n-alt]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-alt');
      els[i].alt = this.t(key);
    }

    // data-i18n-title → title
    els = document.querySelectorAll('[data-i18n-title]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-title');
      els[i].title = this.t(key);
    }
  },

  /**
   * 更新語言切換按鈕的 active 狀態
   * 按鈕需帶有 [data-lang] 屬性
   * @private
   */
  _updateLangButtons() {
    var buttons = document.querySelectorAll('[data-lang]');
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i].getAttribute('data-lang') === this.currentLang) {
        buttons[i].classList.add('active');
      } else {
        buttons[i].classList.remove('active');
      }
    }
  }
};

// 頁面載入時自動初始化
document.addEventListener('DOMContentLoaded', function () {
  I18N.init();
});
