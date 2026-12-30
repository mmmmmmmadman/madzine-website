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
          count: '40 個模組，6 大分類'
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
          intro: 'Vision MOD 是即時影像合成器，借用模組合成器 Complex Oscillator 的做法：Modifier 素材提供動態，Carrier 素材是承載這些動態的影像。兩者都可以是攝影機、影片或照片。第一站可開啟去背，之後每一站都保留去背結果。<br><br>主視窗左側的訊號流列表決定處理順序。Fundamental Vision 固定在第一站，後面的模組可以自由加入、排序、bypass、刪除：Stable Diffusion、Chromascope（8 層，每層對應一路音訊輸入）、Minimalize、3D Object、3D Model（載入 OBJ 檔或使用內建形狀）、Particle、Flow Warp、Feedback、Slow Motion，以及執行 WGSL 外掛的 Plugin 模組（內建 12 個外掛）。除了 Stable Diffusion，同一種模組可以加入多份，各自串接。每個模組有自己的筆刷遮罩。<br><br>程式分析畫面的輪廓與顏色，加上 8 路音訊輸入與 4 個 LFO，產生調變訊號來控制參數。同一組訊號可經 CV Output 從音訊介面送出，也可送成 MIDI CC，控制外部硬體。支援 MIDI 的推桿可用 MIDI Learn 對應硬體控制器。專案檔會存下全部參數、MIDI 對應、筆刷遮罩與視窗位置。<br><br>macOS 版使用 Stable Diffusion 1.5、ControlNet 與 Hyper-SD15 1-step LoRA。Windows 版使用 Stream Diffusion，在 CUDA 上執行，可用時使用 TensorRT。Mac App Store 版與 Windows 版用同一份原始碼。',
          features: {
            pipeline: '模組化訊號流，可自由排序、bypass，多數模組可加入多份',
            modulation: '畫面分析、8 路音訊輸入與 4 個 LFO 產生調變訊號，推桿可用 MIDI Learn 對應硬體控制器',
            ai: 'macOS Stable Diffusion 1.5 / Windows Stream Diffusion',
            effects: 'Chromascope、Minimalize、3D Object、3D Model、Particle、Flow Warp、Feedback、Slow Motion',
            plugin: 'WGSL 外掛模組，內建 12 個外掛，也可載入自己寫的外掛',
            cvmidi: '從音訊介面送出 CV，也可送出 MIDI CC，控制外部設備',
            crossplatform: 'macOS 版在 Mac App Store 上架，macOS 與 Windows 版用同一份 Rust + wgpu 程式碼'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "一個 app 內含六個 AUv3 外掛，在支援 AUv3 的音樂軟體裡使用",
          platform: 'iOS, iPadOS, macOS',
          appstore: '前往 App Store',
          intro: 'MADZINE AU Bundle 是一個 app，內含六個 AUv3 外掛，安裝後在支援 AUv3 的宿主 app 裡載入使用。宿主裡會出現八個項目：MOD HUB（MIDI 版、CV 版）、Universal Rhythm（MIDI 版、內建鼓聲版）、ChaosTrio、Oscilloscope、theKICK、weiii Documenta Instrument。<br><br>MOD HUB 產生調變訊號，共有六軌。每一軌可以手繪一條電壓線，線跟著宿主的拍子循環；線升到 THRESHOLD 時觸發該軌的 envelope。每一軌送出兩路訊號：CV 是手繪的電壓，ENV 是 envelope。ATTACK、DECAY、SHAPE 直接在 envelope 的圖形上拖曳調整。EUCLID 把一圈分成 16 步，FILL 設定觸發的比例，SHIFT 旋轉節奏型。SPEED 從 /8 到 x8，S&amp;H 把線變成階梯。PRESET 內建 SINE、TRIANGLE、SQUARE、SAWTOOTH UP、SAWTOOTH DOWN、S&amp;H 六種形狀，也可以存自己畫的形狀。FOCUS 把一軌放大到視窗的 60%。MIDI 版以 MIDI CC 送出 CV 與 ENV；CV 版從 12 個音訊輸出聲道送出，也可以選擇 MIDI CC。兩個版本都可以把 CV 以 MIDI 音符送出，並用 SCALE 量化。<br><br>Universal Rhythm 產生節奏。Timeline、Foundation、Groove、Lead 四個角色共有九個聲部。九種風格可以一次套用到全部角色，也可以每個角色分開指定。STEP EDIT 可逐步調整 velocity、probability、decay、ratchet，也可以鎖定單格。MIDI 版在 MIDI 第 10 頻道送出音符。內建鼓聲版的每個聲部都有 sampler，可載入音訊檔、切片、以粒子合成播放；MULTI-OUTPUT 把各聲部送到宿主的不同輸出。<br><br>ChaosTrio 是有三個 slot 的音訊效果器。每個 slot 可選 DELAY、KARPLUS、weiii Documenta 或 NONE。DELAY 是左右聲道時間分開設定的立體聲延遲，內含 reverb。KARPLUS 是 24 條由輸入聲音激發的共鳴弦。weiii Documenta 錄下輸入的聲音，切片後最多以 8 個聲部播放。五種接法決定三個 slot 怎麼連接。每個 slot 有自己的 DRY WET、PAN、LEVEL，以及由 Lorenz attractor 產生的 chaos 調變。FULL 畫面可拖曳 slot 交換位置；SIMPLE 只使用一個 slot，可選 SLOT 1、2 或 3，另外兩個 slot 不處理聲音。<br><br>Oscilloscope 只顯示輸入的聲音，不改變聲音。共三個面板：OSCILLOSCOPE 顯示波形，有 trigger；SPECTRUM 顯示左右聲道的頻譜，可載入音訊檔作為參考曲線；FOURIER BOX 把波形拆成頻率成分，以 3D 顯示。面板可拖曳換位置。<br><br>theKICK 是大鼓合成器，放在樂器軌，用 MIDI 音符演奏。PITCH 範圍 20 到 200 Hz，有音高包絡（FREQ AMT、FREQ DECAY）。可載入 WAV 檔作為調變來源，有 PHASE MODULATION、RING MODULATION、EXPONENTIAL FM、HARD SYNC 四種模式。另有 DRIVE、FEEDBACK、4 極低通濾波器、DECAY 與 2X OVERSAMPLING 開關。<br><br>weiii Documenta Instrument 是切片取樣器，放在樂器軌，用 MIDI 音符演奏。載入 WAV 檔後自動切片。KEY MODE 選 SLICE 時每個琴鍵播放一個切片；選 PITCH 時以琴鍵音高播放 SCAN 選到的切片。最多 8 個聲部。SPEED 從 -8 倍（反向）到 8 倍。另有 FEEDBACK、SHAPE、Lorenz chaos 調變、MORPH，輸出端有三段 EQ。<br><br>六個外掛都有說明模式，可選英文、繁體中文、日文；開啟後，指到或點到的控制項會顯示說明。介面可切換 DARK / LIGHT，色相、飽和度、亮度可調。參數可在宿主中寫入 automation。',
          features: {
            format: '一個 app 內含六個 AUv3 外掛，在宿主中顯示為八個項目',
            modhub: 'MOD HUB：六軌手繪電壓，每軌有 CV 與 ENV 兩路輸出，EUCLID，形狀 PRESET 可自存（MIDI 版 / CV 版）',
            unirhythm: 'Universal Rhythm：四個角色、九個聲部、九種風格，逐步調整 velocity / probability / decay / ratchet（MIDI 版 / 內建鼓聲版）',
            sampler: '內建鼓聲版 sampler：載入音訊檔、切片、粒子合成播放，MULTI-OUTPUT 分聲部輸出',
            chaostrio: 'ChaosTrio：三個 slot，DELAY / KARPLUS / weiii Documenta，五種接法，Lorenz chaos 調變',
            oscilloscope: 'Oscilloscope：波形（含 trigger）、頻譜與參考曲線、FOURIER BOX 3D 顯示，不改變聲音',
            thekick: 'theKICK：大鼓合成器，PITCH 20 到 200 Hz，以 WAV 檔做四種調變，用 MIDI 音符演奏',
            weiiiinst: 'weiii Documenta Instrument：WAV 自動切片，SLICE / PITCH 兩種琴鍵模式，最多 8 個聲部，用 MIDI 音符演奏',
            help: '英文 / 繁體中文 / 日文說明模式',
            theme: 'DARK / LIGHT 介面，色相、飽和度、亮度可調',
            automation: '參數可在宿主中寫入 automation'
          },
          tech: {
            format: '格式',
            platformDetail: 'iOS / iPadOS、macOS（皆已上架）',
            requirementLabel: '需求',
          requirement: 'macOS 14 以上，或 iOS / iPadOS 17 以上；需要支援 AUv3 的宿主 app'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "3D 空間混音器，把最多 64 軌聲音擺進空間，分配到最多 64 個輸出點",
          subtitle: '3D 空間混音器',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPhone / iPad / macOS',
          appstore: '前往 App Store',
          manual: '使用手冊',
          supportTitle: '支援與隱私權',
          supportLink: '支援與聯絡',
          privacyLink: '隱私權政策',
          requirements: '系統需求',
          requirementsValue: 'macOS 14 以上 / iOS 17 以上 / iPadOS 17 以上',
          intro: 'DECA PYRAMID 是 iPhone、iPad 與 macOS 上的 3D 空間混音器，與 HATAKEN 合作開發。每一軌的聲源在空間中有 X、Y、Z 位置，程式依聲源和每個輸出點的距離分配音量，離得越近越大聲。軌道從 1 軌開始，按 ADD TRACK 增加，最多 64 軌，每一軌都可以刪除，至少保留 1 軌。<br><br>輸出點最多 64 個，預設 8 個，放在立方體的八個角。在 3D 總覽按 EDIT 開啟 OUTPUT EDITOR，可以拖曳移動輸出點，也可以新增或刪除，每個點有 OUTPUT LEVEL 旋鈕；RESET 把第 1 到 8 點放回立方體的位置。每一軌的 OUTPUT 清單用 USE 勾選要送往哪些輸出點；勾選 INVERT 的點，ALL 送過去的訊號會反相。<br><br>每一軌有 X、Y、Z、XYZ、SEND、ALL 旋鈕與 FILTER 橫桿。XYZ 同時移動三軸。FILTER 往左是低通，往右是高通。ALL 把聲音以相同音量送到 USE 勾選的每個輸出點，和依位置分配的聲音相加。LEVEL 推桿雙擊回到 0.7，VU 表分 pre 與 post。勾選 GROUP 的軌道，拖曳其中一支 LEVEL，其他支依比例一起變動。<br><br>SEND 把各軌的聲音送進 SEND FX，也就是 App 內的 Audio Unit 效果鏈，處理後由 RETURN 回到輸出點。效果使用裝置上已安裝的 Audio Unit，App 本身不附效果。RETURN 有 LEVEL 與 FILTER，RETURN TO 選擇回到哪些輸出點。勾選 PER OUTPUT 後，每個輸出各有一份效果，處理後的聲音回到同一個輸出；編輯時可選 ALL、GROUP、INDIVIDUAL，決定改一個輸出時哪些輸出跟著改。<br><br>X、Y、Z 三軸各自選擇 LFO 模式：MANUAL、SEQUENCER、RANDOM、ROTATE。按 PAN RECORD 後在 3D 視圖拖曳聲源，會錄下移動路徑；按 STOP 後三軸切換為 SEQUENCER，循環播放這條路徑。<br><br>SAVE、SAVE AS、LOAD 儲存與載入預設檔，RESET ALL 把控制項恢復為預設值。目前狀態也會自動儲存。齒輪旁的色塊開啟 ACCENT HUE 色相環，可以改介面主色，在中央上下拖曳可調飽和度。<br><br>macOS 版可把每個輸出點與各軌輸入指定到任一音訊裝置的任一聲道，可同時使用多台介面。iPhone 與 iPad 版一次使用一台音訊介面，每一軌的輸入聲道與每個輸出點的輸出聲道在設定中選擇，App 進入背景後繼續發聲。iPhone 版支援直式與橫式，分為 TRACK、MIXER、OUTPUTS 三頁。<br><br>設定中的 LIMITER 在輸出超過滿刻度時，把所有輸出一起降低相同的量。iPhone 與 iPad 版另有 SOFT CLIP，各聲道分開處理。DSP 核心以 C++17 撰寫，介面以 Swift / SwiftUI 撰寫。',
          captions: {
            macMain: 'macOS：軌道與 3D 總覽',
            macOutputs: 'macOS：輸出點',
            macSettings: 'macOS：設定與音訊路由',
            ipadMain: 'iPad：軌道與 3D 總覽',
            ipadOutputs: 'iPad：輸出點',
            ipadSettings: 'iPad：設定',
            iphoneTrack: 'iPhone：TRACK 頁，單一軌道的控制',
            iphoneMixer: 'iPhone：MIXER 頁，各軌 LEVEL 與 GROUP',
            iphoneOutputs: 'iPhone：OUTPUTS 頁，3D 總覽、輸出音量與 RETURN',
            iphoneEditor: 'iPhone：OUTPUT EDITOR',
            iphoneSettings: 'iPhone：設定'
          },
          support: {
            title: '支援',
            contactTitle: '聯絡方式',
            contactBody: '使用上遇到問題或有建議，請以電子郵件聯絡，通常在 48 小時內回覆。',
            faqTitle: '常見問題',
            q1: '如何連接音訊介面？',
            a1: 'macOS：按標題列的齒輪開啟設定，把每個輸出點（Speaker）與各軌輸入（Track）指定到任一裝置與聲道，可同時使用多台裝置；新接上的裝置按 Refresh Devices 重新列出。<br><br>iPhone / iPad：一次使用一台音訊介面。按齒輪開啟設定，在 Audio Device 選擇裝置，在 Input Mapping 選擇每一軌的輸入聲道，在 Output Mapping 選擇每個輸出點的輸出聲道，不使用的選 None。初始對應是軌道 1 至 8 使用輸入 1 至 8，輸出點 1 至 8 使用輸出 1 至 8。',
            q2: '聲音怎麼分配到各個輸出點？',
            a2: '依聲源和每個輸出點的距離決定音量，離得越近越大聲。聲源接近空間邊緣時，另一側的輸出點音量會逐漸降到零。只有該軌 USE 勾選的輸出點參與分配。預設 8 個輸出點位於立方體頂點，可在 OUTPUT EDITOR 移動、新增或刪除，最多 64 點。',
            q3: '如何增加或刪除軌道？',
            a3: '按 ADD TRACK 新增軌道，最多 64 軌。macOS 與 iPad 的 ADD TRACK 在標題列；iPhone 在 TRACK 頁軌道編號列的末端，MIXER 頁也有。每軌的 DELETE 在確認後刪除該軌，後面的軌道依序往前遞補；至少保留 1 軌。',
            q4: '如何編輯輸出點？',
            a4: '在 3D 總覽按 EDIT 開啟 OUTPUT EDITOR（iPhone 的 3D 總覽在 OUTPUTS 頁）：拖曳移動輸出點、ADD OUTPUT 新增，選取一點後按 DELETE OUTPUT 刪除（至少保留 1 點），每點有 OUTPUT LEVEL 旋鈕。按 RESET 把 1 至 8 點放回立方體位置。每軌的 OUTPUT 清單以 USE 勾選框選擇送往哪些輸出點。',
            q5: '每軸 LFO 如何運作？',
            a5: '點軌道上的 LFO 摘要區開啟設定視窗。X、Y、Z 三軸各自選擇 MANUAL、SEQUENCER、RANDOM 或 ROTATE；ALL 列可一次設定三軸。SPEED 用於 RANDOM 與 ROTATE，SMOOTH 用於 RANDOM，AMOUNT 用於 MANUAL 以外的模式。SEQUENCER SPEED 與 HOME 由三軸共用。',
            q6: '如何錄製空間移動路徑？',
            a6: '按軌道上的 PAN RECORD 開始錄製，按鈕變為 STOP。在 3D 視圖拖曳移動聲源，完成後按 STOP，三軸切換為 SEQUENCER 循環播放。已有路徑時再按 PAN RECORD，只會改寫拖動過的軸。CLEAR 清除錄好的路徑。',
            q7: '如何調整軌道音量？',
            a7: '拖曳每軌的 LEVEL 推桿。macOS 版的推桿在軌道下方，iPad 版在軌道下半部右側，iPhone 版在 TRACK 頁右側，MIXER 頁可同時看到多軌的推桿。雙擊推桿回到預設值 0.7。',
            q8: '如何同時調整多軌的音量？',
            a8: '在要一起調整的軌道勾選 GROUP，拖曳其中任一支 LEVEL，其他勾選的軌道依比例變動。其中一支到達頂端時，整組停止上升。GROUP 只有一組。',
            q9: '如何使用 SEND 效果？',
            a9: '開啟 SEND FX 面板（macOS 與 iPad 是 SEND 旁的清單圖示按鈕，iPhone 是 OUTPUTS 頁的 SEND FX），按 ADD EFFECT 選擇裝置上已安裝的 Audio Unit 效果，再轉動軌道的 SEND 旋鈕。App 本身不附效果；沒有加入效果時，RETURN 沒有聲音。OPEN 開啟效果的操作畫面。效果的乾濕比設為 100% wet，否則原音會重複。勾選 SEND 的 PRE，SEND 取自 LEVEL 之前的訊號；不勾選則取自 LEVEL 之後。RETURN TO 選擇效果聲回到哪些輸出點。',
            q10: '如何讓每個輸出各自有殘響？',
            a10: '<ul><li>開啟 SEND FX 面板，勾選 PER OUTPUT。</li><li>按 ADD EFFECT 選擇殘響 Audio Unit，並設為 100% wet。每個輸出會各有一份，處理後的聲音回到同一個輸出。</li><li>選擇連動方式：ALL 是改一個輸出，全部跟著改；GROUP 是同組（A 至 D）跟著改；INDIVIDUAL 是只改該輸出。</li><li>點輸出編號選取輸出，再按 OPEN 編輯它的效果。推桿調整各輸出的 RETURN 音量。</li><li>COPY 把選取輸出的全部效果設定複製到所有輸出或某一組。複製時殘響的尾音會短暫中斷。</li><li>在 RETURN TO 沒有勾選的輸出點不執行效果。</li></ul>',
            q11: '如何存檔與歸零？',
            a11: '<ul><li>macOS 與 iPad 的 SAVE、SAVE AS、LOAD、RESET ALL 在標題列；iPhone 按 MASTER 旁的 PRESET 開啟。</li><li>SAVE 覆寫目前的預設檔；還沒有預設檔時會要求輸入名稱。SAVE AS 以新名稱儲存。</li><li>LOAD 列出已儲存的預設檔，點一下載入，每一列的 DELETE 在確認後刪除。iPhone 的清單直接顯示在 PRESET 頁。</li><li>RESET ALL 在確認後把控制項恢復為預設值，並移除錄好的路徑與 SEND FX 的效果。軌道數、輸出點位置、裝置與聲道設定、LIMITER 與 SOFT CLIP 會保留，已儲存的預設檔不受影響。</li><li>macOS 版的預設檔包含裝置路由，iPhone 與 iPad 版不包含。</li></ul>',
            q12: 'LIMITER 與 SOFT CLIP 有什麼不同？',
            a12: '兩者都在設定的 Output Protection，用來處理超過滿刻度的輸出。LIMITER 把所有輸出一起降低相同的量，各輸出之間的比例不變，開啟時增加約 2 ms 延遲，預設關閉。SOFT CLIP 只有 iPhone 與 iPad 版有，各聲道分開處理，較大聲的輸出降低較多，預設開啟。兩者一次只能開一個，也可以都關閉；都關閉時，超過滿刻度的訊號會失真。',
            q13: '切換到其他 App 時會停止發聲嗎？',
            a13: 'iPhone 與 iPad 版進入背景後繼續發聲，也可以和其他 App 的聲音同時播放。',
            q14: '如何改變介面顏色？',
            a14: '點齒輪旁的色塊開啟 ACCENT HUE 色相環。拖曳外環改變主色，各軌顏色跟著變動；在中央圓上下拖曳調整飽和度。',
            q15: '系統需求',
            a15: '<ul><li>macOS 14 以上</li><li>iOS 17 以上（iPhone）</li><li>iPadOS 17 以上（iPad）</li><li>使用多個輸出點時需要多聲道音訊介面</li><li>使用 SEND FX 時需要已安裝的 Audio Unit 效果</li></ul>'
          },
          privacy: {
            title: '隱私權政策',
            updated: '最後更新：2026 年 12 月 25 日',
            s1Title: '概述',
            s1Body: 'DECA PYRAMID 是 MADZINE 與 HATAKEN 合作開發的 3D 空間混音器。本政策說明 DECA PYRAMID 如何處理你的資料。',
            s2Title: '資料收集',
            s2Body: '<p>DECA PYRAMID 不收集、傳輸或儲存任何個人資料：</p><ul><li>音訊訊號完全在你的裝置上處理，不會錄音、上傳或傳送到任何伺服器。</li><li>麥克風與音訊輸入權限只用於即時音訊輸入處理，不儲存錄音。</li><li>預設檔與設定儲存在裝置本機，不使用雲端同步。</li><li>音訊路由設定保留在你的裝置上，不對外分享。</li></ul>',
            s3Title: '第三方服務',
            s3Body: 'DECA PYRAMID 不使用任何第三方分析、廣告或追蹤 SDK。SEND FX 可載入你裝置上已安裝的 Audio Unit 效果；其他開發者提供的效果如何處理資料，依該開發者的隱私權政策。',
            s4Title: '使用者控制',
            s4Body: '<ul><li>麥克風權限可隨時關閉：Mac 在「系統設定 &gt; 隱私權與安全性 &gt; 麥克風」，iPhone 與 iPad 在「設定 &gt; 隱私權與安全性 &gt; 麥克風」。</li><li>預設檔可在 App 的設定畫面或 LOAD 清單刪除；iPhone 的清單在 PRESET 頁。</li><li>在 iPhone 或 iPad 上刪除 App，會一併移除其預設檔與設定。</li><li>在 Mac 上，預設檔與設定保存在 App 的容器資料夾（~/Library/Containers/com.madzine.DECAPyramid），刪除此資料夾即可移除。</li></ul>',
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
          desc: '以機率文法生成爵士和弦進行的 App 與 AU MIDI 插件',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect 是爵士和弦進行生成程式。生成規則依據 Rohrmeier（2020）的爵士和聲遞迴文法，用機率上下文無關文法（PCFG）把主、屬、下屬功能逐層展開成和弦。文法包含二五進行、副屬和弦（V/V）、三全音替代、半音趨近和弦與減七經過和弦。生成後依風格再加入 backdoor 替代、Coltrane 替代與屬和弦變化音（b9、#9、#11、b13）。每個和弦的長度由節奏文法決定，為半小節、一小節或兩小節。<br><br>風格預設有 9 種：Bebop、Cool、Modal、Hard Bop、Post-Bop、Swing、Fusion、Contemporary、Blues。每種風格是一組 15 個參數，決定各條規則出現的機率。介面上的 8 支推桿可調整這些參數，調整後會自動重新生成。Extension 推桿高於中間時，程式會計算相鄰和弦 3 度音與 7 度音的移動距離，若把屬和弦換成三全音替代能讓移動變小，就自動替換。<br><br>生成後可以鎖定部分和弦、只重新生成其餘部分，也可以改轉位、在五線譜上拖曳單一音符、調整和弦順序與長度。程式會在 V–I 終止處切分段落，自動加上反覆與 Coda 記號。獨立版可用電鋼琴、風琴、Pad 三種音色試聽，並可匯出 MIDI 檔與 PDF 和弦譜（含和弦名稱、級數與五線譜）。<br><br>提供獨立 App 與 Audio Unit v3 MIDI 插件（類型為 MIDI 處理器）。在 Logic Pro 等支援 AU MIDI 插件的宿主中，會跟隨宿主的速度與播放位置，把和弦以 MIDI 音符送到其他樂器發聲。支援 macOS 14 以上與 iOS 17 以上。',
          features: {
            pcfg: '以機率文法（PCFG）生成爵士和弦進行',
            styles: '9 種風格預設，從 Bebop 到 Contemporary',
            voicing: '依 3 度、7 度音的移動距離自動做三全音替代',
            synth: '獨立版內建電鋼琴、風琴、Pad 三種試聽音色',
            vector: '8 支推桿調整替代、二五進行、調式借用等規則的機率',
            pdf: '匯出 MIDI 檔與 PDF 和弦譜'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: '最多 8 軌、每軌每拍響的次數可各自設定的複合節奏節拍器',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer 是複合節奏節拍器，從 HTML 版 TriRhythm 移植而來。最多 8 軌，每軌設定每拍響幾下（0.5 到 16，每格 0.5）。例如三軌設 3、4、5，就是 3:4:5 的複合節奏。程式取各軌數值的最小公倍數當共同格線，每軌依自己的間隔在格線上發聲，各軌從同一拍開始。每軌有音量、靜音（M）、獨奏（S）。每軌的聲音是短促的正弦波點擊，各軌音高固定且不同。速度 30 到 300 BPM。<br><br>下方的時間軸是另一條獨立的節拍器軌。最多可加 32 個段落，每段設定拍號（每小節 1 到 15 拍）和小節數（1 到 32），並可點選哪幾拍加重音。段落依序播放，可循環；也可加 Repeat 讓指定段落重複幾次，加 Coda 指定結尾段落。播放時，時間軸上的播放線標示目前位置，各軌左側的圓點在發聲時亮起。<br><br>每一軌和時間軸可各自送到音訊介面的不同輸出聲道（單聲道或立體聲對）。Mac 版可選輸出裝置，也可存檔與開檔。支援 Ableton Link，可和同一網路內的 Link 裝置同步速度與開始、停止。',
          features: {
            tracks: '最多 8 軌，每軌每拍 0.5 到 16 下（如 3:4:5）',
            lcm: '以各軌數值的最小公倍數為共同格線',
            section: '時間軸最多 32 段，可設拍號、小節數、重音、Repeat 與 Coda',
            playhead: '時間軸播放線與各軌發聲指示燈',
            au: '每軌可指定輸出聲道',
            link: 'Ableton Link 速度與開始、停止同步'
          }
        },
        edgy: {
          name: 'Edgy',
          appstore: '前往 App Store',
          desc: "拍下器材，在照片上放推桿和按鈕，送出 MIDI 和 OSC，也能用手勢操作",
          platform: 'macOS, iOS',
          intro: 'Edgy 可以在 macOS 和 iOS 上使用。用相機拍下合成器、混音台或其他器材，也可以匯入現有的照片。Edgy 會找出照片裡的輪廓，沿著輪廓自動放上控制元件。元件的數量和分散程度可以調整，也可以自己拖曳新增、移動或刪除。<br><br>控制元件有三種。推桿送出連續的數值。Trigger 按一下送出一次。Gate 按住時音符持續，放開才結束。每個元件可以各自設定送出 MIDI、OSC 或 CV，也可以同時送出。MIDI 可以選 CC、Note 或 Pitch Bend，並設定頻道和數值範圍。OSC 可以設定位址和數值範圍。CV 要接能輸出直流的音訊介面，例如 Expert Sleepers ES-8，最多 16 個聲道。觸控螢幕上可以多指同時操作。<br><br>手勢操作用 Apple Vision 偵測手部，可以同時追蹤兩隻手。把拇指尖移到元件上。推桿的數值由拇指和食指的距離決定。捏合手指會觸發 Trigger；Gate 在捏住的期間保持開啟。推桿要等手指距離和目前數值一致後才開始跟著動，所以數值不會突然跳動。<br><br>Grid 模式是方格控制器，最多 10 × 10 格。每格可以設成 XY Pad、Trigger 或 Gate。XY Pad 的 X 軸和 Y 軸各自設定輸出。<br><br>Theremin 模式用雙手演奏。右手靠近鏡頭時音高變高。左手的位置控制音量，手指張開的程度控制音色。內建合成器會直接發出聲音，同時也可以送出 MIDI（Note、Pitch Bend、CC）和 CV。也可以從 16 種音階中選一種並指定根音，讓音高對齊音階。<br><br>控制元件的配置可以存成預設檔，並匯出或匯入。介面有 10 種色彩主題。',
          features: {
            capture: '拍照或匯入照片，沿輪廓自動放上控制元件',
            canvas: '推桿、Trigger、Gate 三種元件，可多指同時操作',
            gesture: '用 Apple Vision 追蹤雙手來操作元件',
            grid: 'Grid 模式：最多 10 × 10 格，每格可設為 XY Pad、Trigger 或 Gate',
            output: '每個元件可送出 MIDI、OSC、CV',
            theremin: 'Theremin 模式：用雙手控制音高、音量和音色',
            preset: '預設檔可儲存、匯出、匯入',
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
          intro: 'HONKI 是 iPad 與 macOS 上的 8 軌 sequencer，1 至 4 軌是旋律軌，5 至 8 軌是鼓軌。每軌有 8 個段落，一個段落最長 64 小節，可以只播一段、在指定範圍內依序播放，或在選定的段落中隨機挑選。音符由 Turing machine 產生，LOCK 決定重複或變化，也可以鎖住單一格。MAIN 的 KEYS 鍵盤可以即時彈奏、錄進段落或逐格輸入，也可以匯入 MIDI 檔。介面分為 MAIN、VOICE、MIXER、UTILITY、PERFORM、VISUAL 六個分頁。<br><br>旋律軌有 TRACK DELAY，把整軌延後 0 至 500 ms；開啟 SYNC 時改用拍值延後，最長 1 BAR。MIDI、CV、取樣與 AU 都一起延後。在 VOICE 頁按 SAVE，可以把目前的音源設定存進段落，之後切到這個段落時音色跟著換；AU 外掛本身、OCT / TUNE 與 PHYSICAL 的模型選擇不在儲存範圍內。<br><br>每軌音源四選一。SYNTH 在 1 至 5 軌是 wavetable 振盪器，POSITION 轉到最左是正弦波；在 6 至 8 軌是內建的鼓合成器。SAMPLE 可以切片（2 至 36 片）、做多取樣鼓墊（最多 36 個）、即時錄音與粒子合成，SYNC LOOP 模式讓循環跟著 BPM，每軌另有 8 格 MAGAZINE，演出中可以換取樣。MULTI 每個鼓墊的觸發方式可選 TRIGGER、GATE、LOOP、REVERSE。PHYSICAL 移植自 Mutable Instruments Rings 共振器。AU 可以載入 Audio Unit 樂器，用 8 個 MACRO 旋鈕控制。鼓軌內建 Acoustic 鼓組，鼓編輯器每條 lane 可以單獨靜音。<br><br>MIXER 有 8 個聲道條，每軌有三段 EQ、壓縮器（可接旁鏈）、單一旋鈕的 LPF / HPF，以及 DELAY、REVERB、FX CHAIN 三組 send。FX CHAIN 有 3 格，每格可放 GRANULAR、KARPLUS 或 GLITCH。轉動 DELAY 的 TIME 時，音高像磁帶一樣滑動。MASTER FX 可以串接 Audio Unit 效果器。每軌送往 A1、A2、A3 三條 aux bus 的音量各自獨立，每條 bus 是單聲道，對應音訊介面的一個實體輸出。<br><br>UTILITY 有 8 段 SEQUENCER、6 個 LFO 與 4 個 OUTPUT。SEQUENCER 的曲線與 LFO 的波形可以手繪，手繪 LFO 可以加 S&H 或 T&H。OUTPUT 可以經音訊介面輸出 CV。<br><br>PERFORM 可以自己排旋鈕、按鈕、推桿、XY PAD 與四向鍵，每個控件也能同時送出 MIDI（設定頻道與 CC 或 NOTE）。按底部列的 MOD 鈕進入 MOD 模式，再點任何可調變的控件，就會打開 MOD ROUTE，把 6 個 LFO、SEQUENCER 與 8 軌的 DECAY 包絡疊加到這個參數上。<br><br>PERFORM 右側固定欄有 GRID、TRACK、VOICE、SEND、EFFECT、LOOPER 六個分頁：GRID 是觸發格；TRACK 是 8 軌的 LOCK、DENSITY、DECAY 推桿；VOICE 用推桿調所選軌的音源；SEND 是 8 軌的 send 與 aux bus 推桿；EFFECT 是效果器與 FX CHAIN 的參數；LOOPER 錄下 1、2、4 或 8 小節的 master 輸出（也可以改錄 A1 至 A3），有三段 EQ 與 LIVE / LOOP 交叉推桿。SETUP 可以把實體鍵盤的按鍵指派到 PERFORM 的功能，包括上一頁與下一頁，每個按鍵可選 MOMENTARY 或 LATCH。<br><br>VISUAL 以攝影機、照片或影片為來源，經 CHROMASCOPE、PARTICLE、MESH、FEEDBACK 四個效果站處理，由聲音驅動，可以輸出到外接螢幕；Mac 版另有獨立的輸出視窗。控件支援 MIDI Learn，MIDI clock 可以收也可以送。外部音訊可以送進各軌，INPUT COMP 用來對齊外部輸入的延遲。CV 可以輸出 CLOCK 與 RESET 脈衝，也可以跟隨外部 CV clock 與 RESET。錄音輸出 32-bit float WAV：8 軌、master、各軌的外部輸入與 A1 至 A3，每個檔案可在 SETUP 關掉。專案存成 .honki 檔，另有 A-00 至 Z-09 的專案格。',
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
          desc: "四條手繪 CV、最多八軌的音訊輸入或取樣器，以及含循環錄音、延遲與 Audio Unit 效果器的主輸出，都在同一個畫面",
          subtitle: "混音器、取樣器與手繪 CV",
          platform: 'iPad / macOS',
          appstore: "前往 App Store",
          manual: "使用手冊",
          intro: "HONKI Experiment 把混音器、取樣器與四條手繪 CV 放在同一個畫面。畫一條線，它就輸出成控制電壓，也成為播放取樣的包絡。iPad 與 Mac 上的單機 App。<br><br>混音器：一到八軌。每軌可選 INPUT（音訊介面的一個聲道）或 SAMPLER。每軌有三段 EQ、旁鏈（來源與深度）、增益、聲像、靜音、獨奏、音量與示波器。在示波器上左右拖曳可捲動軌道。<br><br>取樣器：載入自己的音檔，在波形上設定 START 與 END。可調 PITCH、GAIN、PAN，並可選 ONE SHOT 或 LOOP、REVERSE。VCA 選擇由四條手繪包絡中的哪一條播放取樣。PITCH、GAIN、PAN、START、END 各自可用 CV 1–4、ENV 1–4 或 RANDOM 調變，幅度 -100 到 100 %。App 不附取樣音檔。<br><br>DRAW CV：四條線。用手指畫線，播放線把它讀成 0 到 +10 V 的 CV。線條向上超過 THRESHOLD 時，啟動含 ATTACK 與 DECAY 的包絡。每條線各有 /8 到 x8 的速度倍率，以及最多 64 格的取樣保持。EUCLID 模式為 16 步，可調 FILL 與 SHIFT。要把 CV 與包絡送出 App，需要 DC 耦合的音訊介面。<br><br>主輸出：MASTER FX：Audio Unit 效果器串接。主輸出循環錄音附交叉淡化與兩段 EQ，延遲含 CHAOS 與 S&amp;H，另有主濾波器、頻譜與左右相關顯示。<br><br>段落：段落 1–8 存入與叫回手繪線條與設定。播放中叫回的段落從下一小節開始。速度 20 到 300 BPM。<br><br>錄音：依 SETTING 的勾選，每軌與主輸出各錄一個 WAV 檔。也可錄下 App 畫面與 VISUAL 輸出的影片。<br><br>VISUAL：來自 HONKI 的即時影像頁。相機、照片或影片經過 CHROMASCOPE、PARTICLE、MESH、FEEDBACK，隨混音器各軌反應，可輸出到外接螢幕。<br><br>控制：MIDI learn。專案可存檔、讀檔，並自動存檔。HUE 面板可調整介面的色相、飽和度與亮度。<br><br>Mac 版：所有控制都可用滑鼠或觸控板操作。每次按 RECORD 都會開啟資料夾選擇視窗，起點為上次使用的資料夾。影片只錄 VISUAL 輸出。<br><br>需要 iPadOS 17 以上（橫向），或搭載 Apple 晶片的 Mac 與 macOS 14 以上。無 App 內購買，無訂閱。",
          captions: {
            main: "MAIN：四條 DRAW CV、軌道與 MASTER",
            sampler: "SAMPLER：波形與調變設定",
            channel: "DRAW CV 的 EUCLID 模式與 CHANNEL 面板",
            masterfx: "MASTER FX：Audio Unit 效果器串接",
            midilearn: "MIDI Learn：可指定的控件以虛線框標示",
            setaudio: "SETTING：AUDIO 與 CV OUTPUT",
            setmixer: "SETTING：MIXER",
            visual: "VISUAL：CHROMASCOPE、PARTICLE、MESH、FEEDBACK",
            mac: "Mac 版主畫面",
            macSampler: "Mac 版 SAMPLER",
            macChannel: "Mac 版 CHANNEL 面板"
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
          intro: "Trans3 是在 Mac 選單列執行的翻譯與匯率換算工具，免費下載，介面為英文。<br><br>同時按下 Command 和 Option 後放開，0.4 秒內再做一次，會打開翻譯視窗；用同樣的方式或按 Esc 關閉。也可以點選單列的 Trans3 圖示，選「Open Translator」。輸入文字後停頓 0.5 秒會自動翻譯，按 Return 立即翻譯。<br><br>翻譯語言有三種，在 Trans3 選單的「Language 1」「Language 2」「Language 3」設定。共 13 種語言可選（繁體中文、簡體中文、英文、日文、韓文、法文、德文、西班牙文、義大利文、葡萄牙文、泰文、越南文、印尼文），預設為繁體中文、英文、日文。某一格選了另一格正在用的語言時，兩格會互換。<br><br>輸入的文字會翻成另外兩種語言；輸入的語言不在三種之內時，三種都會翻。每種語言最多列出三種譯法，譯法之間有差異時，會附上簡短的英文說明，例如 formal、casual。每個譯法都可以按「Copy」單獨複製。每種語言的標題列右側有「More」鍵，每按一次再列出最多三種不重複的譯法；沒有更多時顯示「No more」。日文譯文的漢字後面會用全形括號加上平假名讀音，例如「冷蔵庫（れいぞうこ）」；「Copy」複製的內容不含讀音。原文是日文時不加讀音。<br><br>翻譯需要電腦上已安裝 Claude Code，並以自己的 Claude 帳號登入，使用的是該帳號的額度。<br><br>只輸入金額和幣別時會換算匯率，例如「15000 JPY」「¥15000」「1.5萬日圓」「$20」。幣別可以寫代碼、符號或名稱，放在數字前面或後面都可以。只寫 ¥ 視為日圓，只寫 $ 視為美元，只寫「元」視為台幣。金額寫在句子裡時，整句會當成一般文字翻譯。<br><br>換算的幣別在「Currencies」勾選，至少 2 種，共 13 種可選（JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB），預設為 JPY / TWD / USD / EUR。日圓、韓圓、台幣顯示到整數，其他幣別顯示到小數點後兩位。按「Copy」只複製數字。匯率在開啟程式或輸入金額時取得，每天最多一次，需要網路連線；離線時使用上次存下的匯率。<br><br>系統需求為 macOS 26 以上。快速鍵需要「輔助使用」權限。第一次開啟時系統會詢問，請在「系統設定 &gt; 隱私權與安全性 &gt; 輔助使用」開啟 Trans3，開啟後不必重新啟動程式。Trans3 會在登入時自動啟動；要結束程式，請在選單選「Quit Trans3」。本程式已通過 Apple 公證（Developer ID）。<br><br>原始碼公開在 GitHub（github.com/mmmmmmmadman/Trans3），採用 MIT 授權。"
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "MADZINE 自用的 Mac 與 Windows 錄影程式，畫面、麥克風和電腦聲音各存一個檔，錄影時同步產生逐字稿",
          subtitle: "MADZINE 自用的 Mac 與 Windows 螢幕錄影程式，免費下載",
          platform: "macOS, Windows",
          download: "下載 macOS 版（DMG）",
          downloadWin: "下載 Windows 版（安裝程式）",
          requirements: "系統需求",
          requirementsValue: "macOS 26 以上<br>Windows 10（2004）以上，64 位元，顯示卡需支援硬體影片編碼",
          caption: "錄影設定、攝影機、音量表與逐字稿",
          intro: "EZ Tuber 是 MADZINE 自用的螢幕錄影程式，有 Mac 版與 Windows 版，免費下載。<br><br>可錄整個螢幕或單一視窗；接了多個螢幕時，可以選要錄哪一個。畫面以螢幕原本的解析度錄製，最高每秒 60 格，包含滑鼠游標。麥克風與電腦聲音各有一個音量表，沒有錄影時也會動。Mac 版的電腦聲音不包含 EZ Tuber 自己發出的聲音。<br><br>可同時錄最多 3 台攝影機，每台各存成一個影片檔，起點與畫面相同。每台可左右或上下翻轉。<br><br>按「開始錄影」開始，再按一次停止。快捷鍵 Mac 版是 ⌘⇧R；Windows 版是 Ctrl+Shift+R，在 EZ Tuber 視窗位於最前面時有效。每次錄影會在輸出資料夾裡建立一個以日期時間命名的資料夾。輸出資料夾預設是桌面，可以用「選擇資料夾」更改。資料夾裡有只有畫面、沒有聲音的影片，麥克風聲音（mic.wav），電腦聲音（system.wav），勾選的每台攝影機各一個影片，原語言、英文、日文三個字幕檔（.srt），以及逐字稿（.txt）。沒有選麥克風時不會有 mic.wav。影片與兩個 WAV 起點相同，放進剪輯或編曲軟體時對齊開頭即可。<br><br>錄影時在電腦上產生逐字稿，Mac 版與 Windows 版使用的語音辨識不同（見下方）。辨識的語言在「說話語言」選單設定，預設為繁體中文。點一下逐字稿的任一句就能修改，原文、英文、日文都可以改。錄完後修改，會更新最近一次錄影資料夾裡的字幕檔和逐字稿。<br><br>英文和日文翻譯透過電腦上的 Claude Code 進行，需要已安裝並以自己的 Claude 帳號登入，使用的是該帳號的額度。錄影時每說完一句就送出翻譯；按停止後，程式最多等 60 秒讓翻譯完成再存檔。沒有翻譯到的句子，英文和日文字幕會放原文。沒有安裝 Claude Code 時，錄影和原語言逐字稿照常運作。<br><br>介面語言可切換 EN / JP / TW。<br><br>Mac 版：用 macOS 內建的語音辨識產生逐字稿。可選的說話語言依 Mac 而定，第一次使用某個語言時可能需要先下載。畫面與攝影機影片為 .mov。系統需求為 macOS 26 以上。程式開啟時會要求「螢幕與系統錄音」和「麥克風」權限；開啟螢幕錄製權限後，要重新開啟程式。Mac 版已通過 Apple 公證（Developer ID）。<br><br>Windows 版：畫面與攝影機影片為 .mp4（H.264；畫面超過 4096×2304 時用 HEVC）。逐字稿用在電腦上執行的 Whisper 產生；第一次按「開始錄影」時會下載語音模型（574 MB），下載時狀態列顯示「準備中」與百分比。逐字稿無法使用時（例如模型下載失敗），程式顯示錯誤後照常錄影，這次不產生字幕檔和逐字稿。電腦聲音錄的是預設輸出裝置；錄影中切換輸出裝置時，會繼續從原本的裝置錄。在 Windows 10 上錄影時，被錄的畫面周圍會有黃框。系統需求為 Windows 10（2004）以上、64 位元，顯示卡需支援硬體影片編碼。麥克風或攝影機無法使用時，請到 Windows「設定 &gt; 隱私權與安全性」的「麥克風」或「相機」，開啟讓桌面應用程式存取。安裝程式沒有數位簽章，安裝時 Windows 會顯示 SmartScreen 警告。"
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "樂團即興用的指揮工具，指令和剩下幾小節會同時顯示在每位團員的手機上",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'Session Guide 是在瀏覽器上使用的樂團即興指揮工具。負責下指令的人在手機上組好一句指令送出，每位團員的手機會同時顯示這句指令，並倒數還剩幾小節。<br><br>一人建立房間後會得到四個字元的房號，其他人輸入房號加入，不需要帳號。手機之間用 WebRTC 直接連線。加入時可選「可下指令」或「只跟隨」，演出中可以切換。速度和拍號只有建立房間的人能改，改速度的指令也只有他能送。不連線時可用本地模式，在一台裝置上使用全部功能。<br><br>速度用 Tap 鍵設定：敲四下以上，程式取最近四個間隔的平均值。拍號有 4/4、3/4、6/8、7/8、5/4。節拍器用圓點顯示每一拍，第一拍用強調色，提示音可開可關。每台裝置用自己的時鐘推算節拍，並定期和建立房間的裝置對時。<br><br>一句指令有四格：經過多久、馬上或逐漸、做什麼、然後做什麼。只有「做什麼」必選，選好後按「開始」送出。不選時間時，所有人的畫面立刻全螢幕顯示指令。選了「N 小節後」，畫面會全螢幕倒數剩下的小節，最後一小節變紅並閃爍，數到零時顯示指令。選了「N 小節內逐漸」，畫面顯示進度條；如果指令是改速度，速度會在這幾小節內漸漸改變。「然後做什麼」只能接在「逐漸」後面，在進度條走完時執行。<br><br>「做什麼」分三組。第一組是動作格，預設有 SOLO、回主題、結尾、停止、自由，可以改名、新增、刪除。第二組是力度，數字 1 到 9 和 100。第三組是速度，先選快或慢，再選 10%、20%、30%、2 倍、3 倍或 4 倍。<br><br>另有以秒計算的段落時間軸，由建立房間的人開始和停止，所有人看到同一個進度，可以全螢幕顯示。段落、格子、速度、拍號、音效與顏色可以存檔，也可以匯出成檔案。介面可切換繁體中文、英文、日文。瀏覽器支援時，演出中螢幕會保持常亮。整個程式就是一個 HTML 檔，首頁可以下載原始碼。',
          features: {
            sync: '輸入四個字元的房號加入，不需要帳號，手機之間用 WebRTC 直接連線',
            tap: '敲 Tap 鍵設定速度，所有人的節拍跟著改',
            meter: '五種拍號：4/4、3/4、6/8、7/8、5/4',
            metronome: '圓點節拍器，第一拍用強調色，提示音可開關',
            cues: '一句指令四格：經過多久、馬上或逐漸、做什麼、然後做什麼，按「開始」送出',
            ramp: '逐漸：在指定小節內顯示進度條，改速度的指令會讓速度漸漸改變',
            roles: '加入時選「可下指令」或「只跟隨」，演出中可切換',
            countdown: '全螢幕倒數剩下的小節，最後一小節變紅',
            local: '本地模式：不連線，在一台裝置上使用全部功能',
            timeline: '以秒計算的段落時間軸，所有人看到同一個進度',
            saves: '設定可存檔，也可匯出、匯入檔案',
            wakelock: '瀏覽器支援時，演出中螢幕保持常亮',
            multilang: '介面可切換繁體中文、英文、日文'
          }
        },
        watchnext: {
          name: 'WatchNext',
          appstore: '前往 App Store',
          desc: "選一個串流平台和地區，列出在那裡能看的電影和影集",
          platform: 'macOS, iOS',
          intro: 'WatchNext 是 macOS 與 iOS 上的找片工具。選一個串流平台和地區，程式會列出這個平台在該地區能看的電影或影集。平台有 Apple TV、Netflix、Prime Video、Disney+ 四個。地區共 120 個，選單只列出所選平台有提供服務的地區；預設是台灣，最近用過的地區排在最前面。<br><br>可以切換電影或影集、依類型篩選，並依片名或上映日期排序；預設是最新上映的排在最前面。詳細頁有劇情簡介與三顆按鈕：「Search on（平台名稱）」用 Google 在該平台的網站上搜尋這部片；「IMDb」開啟這部片的 IMDb 頁面，查不到 IMDb 編號時不顯示；「Search Rotten Tomatoes」用 Google 以原文片名、年份加上 Rotten Tomatoes 搜尋。App 本身不顯示任何評分。<br><br>想看的片可以加入收藏。收藏只存在這台裝置上，不會同步到其他裝置。在類型選單選 Favorites，會先列出收藏，接著列出依收藏推薦的片。<br><br>打開就能使用，不需要申請或輸入任何金鑰。程式畫面是英文。<br><br>以 Swift / SwiftUI 開發，收藏用 SwiftData 存在本機。電影與影集資料來自 TMDB。',
          features: {
            search: '四個串流平台：Apple TV、Netflix、Prime Video、Disney+',
            genre: '電影／影集切換、類型篩選，可依片名或上映日期排序，預設最新上映優先',
            region: '120 個地區，最近用過的排在最前面',
            favorites: '收藏存在本機，可列出依收藏推薦的片',
            multilang: '程式畫面為英文',
            setup: '打開即可使用，不需要申請或輸入金鑰'
          },
          subtitle: "電影與影集找片工具",
          supportLink: "支援與聯絡",
          privacyLink: "隱私權政策",
          support: {
            title: "支援",
            contactTitle: "聯絡方式",
            contactBody: "使用上遇到問題或有建議，請以電子郵件聯絡。",
            faqTitle: "使用方式與常見問題",
            q1: "開始使用需要什麼？",
            a1: "不需要申請或輸入任何金鑰。打開 App、連上網路，在畫面上方選好串流平台與地區，就會列出作品。",
            q2: "設定裡有什麼？",
            a2: "按主畫面右上角的齒輪開啟設定。設定中有 iCloud Sync 狀態（顯示 Not available，收藏不會同步）、TMDB 資料來源聲明，以及 About 區的版本號與 Support、Privacy 兩個連結，分別開啟本網站的支援頁與隱私權政策。按 Done 關閉設定。",
            q4: "如何找片？",
            a4: "在畫面上方選串流平台（Apple TV、Netflix、Prime Video、Disney+）與地區，切換 Movies 或 TV Shows，再選類型與排序方式（Title (A-Z)、Title (Z-A)、Oldest First、Newest First）。預設是 Newest First，最新上映的排在最前面。地區選單只列出所選平台有提供服務的地區，最近用過的地區排在最前面。重設按鈕會把類型改回 All Genres、排序改回 Newest First。點作品開啟詳細頁，可看劇情簡介。",
            q5: "詳細頁的按鈕會開啟什麼？",
            a5: "<ul><li>「Search on（平台名稱）」：在瀏覽器開啟 Google 搜尋，在該平台的網站範圍內搜尋這部片的片名，不會直接開啟串流平台的 App。</li><li>「IMDb」：在瀏覽器開啟這部片的 IMDb 頁面。TMDB 查不到這部片的 IMDb 編號時，這顆按鈕不顯示。</li><li>「Search Rotten Tomatoes」：在瀏覽器開啟 Google 搜尋，搜尋內容是原文片名、年份與 rotten tomatoes。</li></ul><p>App 本身不顯示任何評分。</p>",
            q6: "如何使用收藏？",
            a6: "在詳細頁按愛心按鈕加入或取消收藏。按主畫面右上角的愛心開啟收藏清單，可切換 Movies 與 TV Shows；在作品上開啟選單（Mac 按右鍵，iPhone 與 iPad 長按）選 Remove 即可移除。在類型選單選 Favorites，會先列出收藏，接著列出依收藏推薦的作品。收藏只存在這台裝置上，不會同步到其他裝置。",
            q7: "系統需求",
            a7: "<ul><li>macOS 14 以上</li><li>iOS 17 以上（iPhone）、iPadOS 17 以上（iPad）</li><li>需要網路連線</li></ul>"
          },
          privacy: {
            title: "隱私權政策",
            updated: "最後更新：2026 年 12 月 20 日",
            s1Title: "概述",
            s1Body: "WatchNext 是 MADZINE 開發的電影與影集找片工具，可在 macOS、iPhone 與 iPad 上使用。本政策說明 WatchNext 如何處理你的資料。開發者沒有營運任何伺服器，WatchNext 不會把任何資料傳送給開發者。",
            s2Title: "儲存在你裝置上的資料",
            s2Body: "<p>以下資料只儲存在你的裝置上：</p><ul><li>設定：選擇的串流平台、地區，以及最近用過的地區。</li><li>收藏：你加入收藏的電影與影集（TMDB 編號、片名、海報路徑、年份、加入時間）。收藏不會同步到 iCloud 或其他裝置。</li></ul><p>WatchNext 不收集個人身分資料、位置資料或使用分析資料，也沒有帳號系統。</p>",
            s3Title: "第三方服務",
            s3Body: "<p>WatchNext 不使用任何第三方分析、廣告或追蹤 SDK。App 直接連線到以下服務取得資料，這些服務收到的資料依各自的隱私權政策處理。</p><h3>TMDB（The Movie Database）</h3><ul><li>用途：電影與影集資訊、類型清單、海報、各地區的串流平台資料、推薦作品。</li><li>App 使用開發者提供、內建在 App 中的 TMDB API key 向 TMDB 送出請求，你不需要提供自己的 key。</li><li>送出的資料：開發者的 TMDB API key、選擇的地區、串流平台、電影或影集、類型篩選與排序方式。在類型選單選 Favorites 時，會送出收藏作品的 TMDB 編號以取得推薦作品。開啟詳細頁時，會送出這部片的 TMDB 編號，以取得它的 IMDb 編號。</li><li>隱私權政策：<a href=\"https://www.themoviedb.org/privacy-policy\" target=\"_blank\" rel=\"noopener\">https://www.themoviedb.org/privacy-policy</a></li></ul><h3>Google</h3><ul><li>在詳細頁按「Search on（平台名稱）」時，WatchNext 會在你的預設瀏覽器開啟 Google 搜尋，搜尋內容是片名加上所選串流平台的網站網域，因此 Google 會收到這部片的片名。</li><li>按「Search Rotten Tomatoes」時，同樣在預設瀏覽器開啟 Google 搜尋，搜尋內容是原文片名、年份與 rotten tomatoes。</li><li>這次搜尋由瀏覽器進行，適用 Google 隱私權政策：<a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">https://policies.google.com/privacy</a></li></ul><h3>IMDb</h3><ul><li>在詳細頁按「IMDb」時，WatchNext 會在你的預設瀏覽器開啟這部片的 IMDb 頁面（imdb.com）。App 本身不向 IMDb 送出任何請求。</li><li>這次瀏覽由瀏覽器進行，適用 IMDb 的隱私權政策。</li></ul>",
            s4Title: "使用者控制",
            s4Body: "<ul><li>收藏：在詳細頁按愛心按鈕取消收藏，或在收藏清單的作品上開啟選單（Mac 按右鍵，iPhone 與 iPad 長按）選 Remove。</li><li>在 iPhone 或 iPad 上刪除 App，會一併移除上述所有資料。</li><li>在 Mac 上，上述資料保存在 App 的容器資料夾（~/Library/Containers/com.madzine.WatchNext），刪除此資料夾即可移除。</li><li>使用 WatchNext 不需要建立帳號。</li></ul>",
            s5Title: "兒童隱私",
            s5Body: "WatchNext 不收集任何使用者的資料，包括兒童。App 顯示的電影與影集資訊來自 TMDB，可能包含成人主題。",
            s6Title: "政策變更",
            s6Body: "本政策若有更新，修訂版本會連同更新日期公布在此頁面。",
            s7Title: "聯絡方式",
            s7Body: "對本隱私權政策有任何疑問，請寄信至 <a href=\"mailto:mmmmmmmadman@yahoo.com.tw\">mmmmmmmadman@yahoo.com.tw</a>。"
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "把圖片或影片做成定格動畫，可用 AI 放大畫面和補幀",
          platform: 'macOS, Windows',
          intro: 'AnyAni 是定格動畫製作工具。可以把一張張圖片排成影片，也可以匯入影片，依設定的 FPS 抽出畫格，再當成定格動畫編輯。<br><br>每一格可以單獨設定縮放（10% 到 500%）、位移、旋轉（0、90、180、270 度）與色鍵去背。色鍵去背是在畫面上點選顏色，再調整容差。格與格之間可以加 Cut、Fade、Dissolve 轉場，並設定轉場格數。FEEDBACK 殘影在 FEEDBACK 軌道上用節點設定每一格的殘影量：雙擊新增節點，拖曳調整，右鍵刪除，匯出時套用。<br><br>可匯入的圖片格式有 png、jpg、bmp、gif、webp、tiff、tga，影片格式有 mp4、mov、avi、mkv、webm、flv、wmv、m4v。FPS 可設 1 到 60。播放速度可設 -10 到 10 倍，負值為反向播放；速度只影響預覽，不影響匯出的影片。輸出解析度有預設可選：4K、1920x1080（YouTube、X）、1280x720、1080x1920（Reels、Shorts、TikTok）、1080x1350（Instagram 動態）、1080x1080、640x480，並可切換直式或橫式。<br><br>AI 放大使用 Real-ESRGAN，可選 2 倍或 4 倍，有 Photo 與 Anime 兩種模型。macOS 版優先使用 CoreML，Windows 版使用 ncnn-vulkan。AI 補幀使用 RIFE（ncnn-vulkan），可把格數增加為 2、4、8 或 16 倍，也可以和轉場一起使用。<br><br>匯出格式為 H.264 影片。macOS 優先使用 VideoToolbox 硬體編碼；Windows 依序嘗試 NVENC、AMF、QSV、Media Foundation；都不能用時改用 OpenH264 軟體編碼。程式以 Rust 與 egui 開發，畫面合成透過 wgpu 在 GPU 上執行。介面語言有英文、日文、繁體中文。',
          features: {
            videoimport: '匯入影片，依 FPS 抽格做成定格動畫（mp4、mov、avi、mkv、webm 等）',
            upscale: 'AI 放大（Real-ESRGAN，2x / 4x，Photo / Anime 模型）',
            rife: 'AI 補幀（RIFE，2x / 4x / 8x / 16x）',
            speed: '預覽播放速度 -10 到 10 倍，可反向播放（不影響匯出）',
            resolution: '解析度預設（4K / YouTube / Reels / TikTok / Instagram），可切換直式或橫式',
            transition: '轉場（Cut / Fade / Dissolve，可設格數）',
            chromakey: '色鍵去背（點選顏色、調整容差）',
            transform: '逐格縮放、位移、旋轉',
            feedback: 'FEEDBACK 殘影：用節點設定每一格的殘影量',
            batch: '多選畫格後一起調整',
            multilang: '介面語言：英文 / 日文 / 繁體中文'
          }
        },
        mado: {
          name: 'MADO',
          desc: "沒有邊框的視窗，顯示相機畫面或播放影片清單，可以選聲音輸出裝置",
          platform: 'macOS, Windows',
          download: '下載 macOS 版（DMG）',
          downloadWin: '下載 Windows 版（安裝程式）',
          manual: '說明書（英日中）',
          intro: 'MADO 是 macOS 上沒有邊框的視窗。視窗沒有標題列，只顯示畫面。可以顯示相機的即時畫面，也可以播放影片。<br><br>相機可以從清單中選擇。影片用拖曳載入：把影片檔拖進視窗，就會加到播放清單的最後，不會取代原有的項目。播放清單可以排序和移除，每支影片可以各自設定左右或上下翻轉。循環有三種：播完清單就停止、重複目前這支、重複整個清單。<br><br>拖曳畫面或工具列可以移動視窗。雙擊畫面切換全螢幕，拖曳右下角調整大小。也可以讓視窗一直留在最上層。鍵盤上，向下鍵讓畫面變全黑，相機和影片會繼續執行；向上鍵恢復畫面。空白鍵暫停或繼續播放，向左鍵回到開頭。<br><br>影片的聲音可以選擇從哪個輸出裝置播出，也可以調整音量。介面的強調色用色相環調整，有 Coral、Mint、Sky、Violet 四個預設色。選好的顏色下次開啟時會保留。<br><br>說明書有英文、日文、繁體中文三種語言。',
          features: {
            borderless: '無邊框視窗：拖曳移動、雙擊全螢幕、拖曳右下角調整大小、可保持在最上層',
            camera: '相機即時畫面，可選擇相機',
            dragdrop: '拖曳影片檔載入，新的影片加在清單最後',
            playlist: '播放清單可排序、移除',
            loop: '三種循環：播完就停、重複單支、重複整個清單',
            flip: '每支影片可各自左右或上下翻轉',
            audio: '可選擇聲音輸出裝置和音量',
            hue: '用色相環調整強調色，有四個預設色',
            keyboard: '鍵盤操作：畫面全黑、恢復、暫停或繼續、回到開頭',
            multilang: '說明書有英文、日文、繁體中文'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "在手機瀏覽器放角色，彈跳的球撞到角色就發出聲音，角色放得越高音越高",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'OSC Bounce 是在手機瀏覽器玩的音樂玩具，以直向畫面操作。球在場內彈跳，碰到角色就發出聲音。角色放得越高，音越高，音高落在 C3 到 C6 的五聲音階上；放在左邊或右邊，聲音也會偏向那一側。把四面牆往內拖，場地變小，球會變快。<br><br>角色有 SINE、TRI、SAW、PULSE 四種，各自對應一種波形，最多可放 16 個。選好角色後點畫面放下，會開啟調整面板，有長度、空間、回音三支推桿，分別調整聲音長短、殘響和回音。角色可以拖曳移動。<br><br>BALL 可以換球，共九種：鋼珠、玻璃珠、彈珠、口香糖、網球、海綿、棉花、西瓜、石頭。大球能一次碰到好幾個角色一起響，小球比較快，軟的球聲音比較柔和。有些球會變化：棉花每撞一次就變小，石頭連續撞同一個角色三次會把角色撞碎，西瓜在短時間內撞太多次會裂開。BALL 面板裡的滑度推桿調整所有球的速度。<br><br>RANDOM 隨機產生角色、角色設定、球和牆的位置。CLEAR 移除所有角色，並把牆放回全場。手掌按鈕切換傾斜模式：球不再自己彈跳，改成傾斜手機讓球滾動，滑度越高滾得越快。上方的 ? 按鈕打開玩法說明，也能切換黑底或白底，以及中文、日文、英文。所有聲音都由程式即時合成。<br><br>角色插圖、手繪字與 logo 由 OSC兄弟繪製，程式由 MADZINE 開發。角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          copyright: '角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          features: {
            bounce: '球碰到角色就發聲，位置越高音越高，放在左右會讓聲音偏左或偏右',
            characters: '四種角色 SINE / TRI / SAW / PULSE，各對應一種波形，最多 16 個',
            walls: '四面牆可往內拖，場地越小球越快',
            balls: '九種球：鋼珠、玻璃珠、彈珠、口香糖、網球、海綿、棉花、西瓜、石頭，大小、軟硬和聲音各不相同',
            panel: '每個角色有長度、空間、回音三支推桿',
            slip: '滑度推桿：一次調整所有球的速度',
            random: 'RANDOM：隨機產生角色、角色設定、球和牆的位置',
            clear: 'CLEAR：移除所有角色，牆放回全場',
            tilt: '手掌按鈕：傾斜手機讓球滾動，滑度越高滾得越快',
            theme: '黑底／白底切換',
            multilang: '介面可切換中文、日文、英文'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "用隨機發到的模組接線做出聲音，接得越複雜攻擊越強，可和電腦或線上玩家對打",
          platform: 'Web',
          launch: '開啟應用程式',
          intro: 'Modular Fighters 是在瀏覽器執行的對戰遊戲，以手機直向操作為主。畫面上半是兩位角色與血量，下半是一台 6U 機箱，每回合隨機放入模組。從輸出孔拖線到輸入孔，聲音接到 OUT 就會發出，接線時就聽得到。<br><br>攻擊力來自接線的複雜度：模組越多、線越多、調變越多，傷害越高。AUTO 會幫你接好一組簡單的線。按 SEND 才會攻擊，同時換一批新模組；送出的聲音會循環播放成為配樂，攻擊力越高，角色動作越快。對手的聲音會和你的一起播放。<br><br>對戰方式有三種。隨機對戰：先輸入玩家名稱，排隊期間先和電腦對打；找到對手時會詢問要不要離開目前這場，雙方都確認後開始對戰。隨機對戰的勝敗會記到排行榜，排行榜顯示前 50 名。建立房間：把 4 碼房號給朋友，朋友按加入房間輸入房號。對戰電腦：有簡單、普通、困難三種難度。<br><br>六個角色任選。背景可用裝置內的照片或影片，也可以直接拍照，只留在你的裝置上。整場對戰的聲音會錄下來，KO 後可下載 MP3，也可下載雙方最後送出的接線圖。首頁右上角可切換中、日、英三語，並用色相圈改主色；說明頁可切換黑底／白底。<br><br>角色圖像與 logo 由 OSC兄弟繪製，程式由 MADZINE 開發。角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          copyright: '角色圖像與 logo 之著作權屬 OSC兄弟，程式著作權屬 MADZINE，未經許可請勿轉載。',
          features: {
            layout: '直式畫面：上方兩位角色與血量，下方每回合隨機放入的模組',
            patch: '從輸出孔拖線到輸入孔，接到 OUT 就發聲，接線時就聽得到',
            power: '攻擊力來自接線的複雜度：模組越多、線越多、調變越多，傷害越高',
            send: 'SEND 送出攻擊並換一批新模組；AUTO 幫你接好一組簡單的線',
            modules: '模組：VCO/LFO、四軌混音器、低通濾波器、波形摺疊、立體聲延遲、ADSR、AR、五步音序器、手繪調變',
            net: '建立房間：把 4 碼房號給朋友，朋友輸入房號加入',
            random: '隨機對戰：排隊時先打電腦，找到對手、雙方確認後開戰',
            leaderboard: '排行榜：記錄隨機對戰的勝敗，顯示前 50 名',
            cpu: '對戰電腦，簡單／普通／困難三種難度',
            characters: '六個角色任選；背景可用裝置內的照片、影片，或直接拍照',
            record: '整場對戰自動錄音，KO 後可下載 MP3 與雙方接線圖',
            theme: '黑底／白底切換；色相圈改主色，你的角色、血量條與接線跟著變色',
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
          intro: 'Visual Feedback Machine 是在瀏覽器裡即時處理麥克風聲音的工具，與 Liora 協作。不用安裝，打開網頁就能用。<br><br>麥克風的聲音先進入帶回饋的延遲，再送進粒子合成與帶通濾波器（中心頻率 750 Hz）。「Gratch 混合」調整兩者的比例：0 只有延遲的聲音，1（預設）只有粒子合成與濾波後的聲音。<br><br>調變來源有三種，可以切換。Lorenz 使用 Lorenz 方程式的 x、y、z。Camera 使用相機畫面中輪廓的 X 距離、Y 距離與轉角角度。Movement 比較前後兩格畫面，使用移動位置的左右、上下與移動量。<br><br>這三個值分別送到 A、B、C 三個通道。A 控制濾波器頻率（500 到 1000 Hz）與粒子讀取位置，B 控制延遲時間，C 控制粒子長度與觸發密度。「混沌量」決定調變的深度，預設為 0，往上推才會有調變。「混沌速度」調整調變變化的快慢，在 Movement 模式下沒有作用。<br><br>需要麥克風權限。切換到 Camera 或 Movement 時會要求相機權限，使用前鏡頭。<br><br>回饋太強時，先把「回饋強度」往下拉，聲音會逐漸衰減。這支推桿最大只到 0.95，迴路本身不會無限增強。如果是喇叭的聲音又被麥克風收進去，把「音量」調低、讓麥克風離喇叭遠一點，或改用耳機。按「停止」會清空延遲，再按「開始」重來。',
          features: {
            chaos: '三種調變來源：Lorenz、相機輪廓（Camera）、相機動作（Movement）',
            threechannel: '三個通道分別調變濾波器頻率、延遲時間與粒子參數',
            granular: '粒子合成：最多 16 個粒子，隨機正向或反向播放；觸發密度超過 0.5 時，粒子會隨機改用 0.25、0.5、2 或 4 倍的音高',
            camera: '輪廓偵測使用 Sobel 邊緣偵測與 Moore neighbor 輪廓追蹤',
            visual: '預覽畫面：Lorenz 軌跡（按「開始」後顯示）、輪廓掃描、移動區域與重心',
            multilang: '介面語言：繁中 / EN / JP'
          },
          launch: '開啟應用程式'
        },
        vav: {
          name: 'VAV',
          desc: '給 Eurorack 用的即時影像與聲音程式，從攝影機畫面產生 CV',
          intro: 'VAV（Vision-Audio-Visual System for Eurorack）是給模組合成器用的即時影像與聲音程式，在 macOS 上以 Python 執行，原始碼公開在 GitHub。程式沿著畫面中的輪廓掃描，產生 2 路 CV（SEQ1、SEQ2）與 4 路 Decay Envelope，從 DC-coupled 音訊介面的第 3 到第 8 個輸出聲道送回 Eurorack。畫面來源可以是攝影機或影片檔。<br><br>聲音：4 路音訊輸入各有音量，混合後送進移植自 VCV Rack Alien4 模組的處理器，包含循環錄音、切片、多聲部播放、三段 EQ、立體聲 Delay、Reverb 與粒子合成。Lorenz chaos 可調變 Delay 與粒子合成。<br><br>畫面：以 OpenGL 把 4 路音訊輸入畫成波形，與攝影機畫面混合。畫面依亮度分成 4 個區域；V2 版選一個資料夾後，會從中隨機挑 4 個圖片或影片填入這些區域。Stable Diffusion img2img 依設定的間隔重繪畫面。Glitch Shader 有 Region Tear、Block Shuffle、Scanline Jitter 三種效果，強度跟著 ENV1 到 ENV3 變化。<br><br>推桿按右鍵可做 MIDI Learn，對應 MIDI CC。循環錄音的 REC 按鈕可對應 CC 或 Note。',
          features: {
            io: '攝影機或影片輸入，經 DC-coupled 音訊介面送出 CV 至 Eurorack',
            audio: '4 路輸入混音，Alien4 循環錄音與切片、Delay、Reverb、粒子合成、Chaos 調變',
            visual: 'OpenGL 音訊波形畫面、依亮度分區、Glitch Shader',
            ai: 'Stable Diffusion img2img 依設定間隔重繪畫面',
            cv: '輪廓掃描產生 2 路 CV 與 4 路 Decay Envelope',
            midi: '右鍵 MIDI Learn（CC / Note）'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "座談用的即時口譯網頁，把講者的話翻成另一種語言，可先載入講稿讓專有名詞翻對",
          intro: 'Artist Talk Translator 是座談和講座用的即時口譯網頁。語音辨識使用 ElevenLabs Scribe v2，翻譯使用 Anthropic 的 Claude。講者每說完一句，也就是停頓約 1.5 秒，或連續說滿 12 秒，就會送出翻譯。<br><br>開始前可以載入講稿、作品說明、術語表等檔案，可一次載入多個，支援 txt、md、pdf、docx、srt 等格式。翻譯時會參考這些內容來處理人名、作品名稱和術語。所有檔案合計只會用到前 4000 字。<br><br>語言選單有 16 種語言。設定語言 A（主講者）和語言 B 後，程式會判斷每一句是哪一種語言，再翻成另一種；講者和提問者輪流用不同語言說話也可以。勾選第三種語言時，會同時翻成另外兩種。介面語言可切換中文、英文、日文。<br><br>不需要安裝，用瀏覽器開啟即可。支援的瀏覽器：macOS 的 Chrome、Safari 14.1 以上、Firefox、Edge；Windows 的 Chrome、Edge、Firefox；Linux 的 Chrome、Firefox；iOS 與 iPadOS 14.5 以上的 Safari；Android 8 以上的 Chrome。需要自己的 ElevenLabs 與 Anthropic API Key，費用由這兩個帳號支付。',
          features: {
            realtime: 'ElevenLabs Scribe v2 語音辨識，Claude 逐句翻譯',
            preloaded: '可預先載入多個檔案，翻譯時參考其中的專有名詞（合計前 4000 字）',
            languages: '16 種語言可選，在選定的兩種語言之間自動判斷並互譯，也可加入第三種語言',
            ui: '介面語言：中文、英文、日文',
            stability: '斷線時自動重連，最多 6 次，之後可按「重連」；麥克風拔插時改用系統預設的麥克風；ElevenLabs 餘額不足時會提示；可下載除錯用的 Log',
            noinstall: '不需安裝，用瀏覽器開啟',
            cost: '需要自己的 ElevenLabs 與 Anthropic API Key，費用依兩個帳號的用量計算'
          },
          launch: '開啟應用程式',
          guideTitle: '使用說明',
          guide: '<h3>步驟一：申請 ElevenLabs API Key</h3><ol><li>前往 <a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a> 建立帳號</li><li>前往 <a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>建立一組 API Key 並複製</li></ol><h3>步驟二：申請 Anthropic API Key</h3><ol><li>前往 <a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a> 建立帳號</li><li>前往 <a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>點「Create Key」，複製金鑰</li></ol><h3>步驟三：Anthropic 加值</h3><ol><li>API Key 需要預付額度，與 Claude Pro/Max 訂閱分開計費</li><li>在 <a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a> 加值</li></ol><h3>步驟四：設定</h3><ol><li>在網頁中貼上兩組 API Key</li><li>選擇模型：Claude Haiku 4.5（預設，最快、費用最低）、Claude Sonnet 5（平衡）、Claude Opus 5（品質最高）。選擇會被記住</li><li>選擇語言 A（主講者）和語言 B，兩者可用中間的按鈕互換。需要時勾選第三種語言</li><li>需要時載入講稿等檔案</li></ol><h3>步驟五：開始翻譯</h3><ol><li>點「開始翻譯」</li><li>允許使用麥克風</li><li>程式會判斷每一句的語言，翻成另一種</li><li>點「停止」結束</li></ol><h3>注意事項</h3><ul><li>需要網路連線</li><li>API Key 以未加密的方式存在這個瀏覽器裡。Anthropic Key 直接送到 Anthropic；ElevenLabs Key 會經過 MADZINE 的 Cloudflare Worker，用來向 ElevenLabs 取得連線用的臨時憑證</li><li>畫面上只保留最近 500 句，沒有匯出逐字稿的功能。「下載 Log」下載的是除錯紀錄</li></ul>'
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
          online: {
            title: '線上版本',
            desc: '在瀏覽器中執行，不需安裝。用手指或滑鼠拖曳可推開文字；手機可開啟陀螺儀，傾斜畫面讓文字滑動。可開啟聲音，被推動的字會以 F 利底亞音階的正弦音發聲。也可開啟相機，畫面中會出現鏡像的人像，文字從臉前方飛過，碰到臉會彈開。',
            open: '開啟線上版本'
          },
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
          desc: 'Universal Rhythm 精簡版，每角色一組輸出，含 Isolator、Drive 與給 Portal 的 Poly 輸出。',
          feat0: '9 種節奏風格，各角色可個別選擇',
          feat1: '4 種角色：Timeline、Foundation、Groove、Lead',
          feat2: '8 聲鼓音合成（每角色 2 聲），GROOVE 另有內建合成的第 3 聲',
          feat3: '各角色 STYLE、DENSITY、FREQ、DECAY 帶 CV',
          feat4: '各角色 EXT IN（第 1 聲）',
          feat5: 'Master 三頻段 Isolator（LOW/MID/HIGH）與 Drive',
          feat6: '立體聲 MIX L/R 輸出，帶 SPREAD',
          feat7: '給 Portal 的 16 聲道 POLY 輸出',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概述</h3>\n<p style="margin-bottom: 1rem;">Universal Rhythm 的精簡版，9 種風格、8 聲鼓音合成。4 個角色各有自己的風格、密度、步數與 2 個聲部，每角色合併為一組輸出。播放方式依 Universal Rhythm AU：四小節樂句，含 DEVELOP、播放變化 VARIATION、REST、GHOST、ACCENT，以及第 4 小節的過門。Master 區有三頻段 Isolator、Drive、立體聲寬度與給 Portal 的 16 聲道 Poly 輸出。面板角色由左至右：FOUNDATION、TIMELINE、GROOVE、LEAD。GROOVE 另有第 3 聲部，與 AU 相同：只用內建合成，加進 GROOVE 音訊輸出（因此也進混音），跟隨 GROOVE 的 FREQ、DECAY、MIX，不觸發 GROOVE gate。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">角色（各 2 聲）</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>TIMELINE</b>（第 1-2 聲）：計時層。DEVELOP 與過門都不改變它。</li>\n<li><b>FOUNDATION</b>（第 3-4 聲）：低音鼓。</li>\n<li><b>GROOVE</b>（第 5-6 聲）：中音鼓。</li>\n<li><b>LEAD</b>（第 7-8 聲）：裝飾。過門類型跟隨 LEAD 的風格。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">各角色控制</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>：0-8（West African、Afro-Cuban、Brazilian、Balkan、Indian、Gamelan、Electronic、Breakbeat、Techno）。CV：1V = 1 種風格。改變時該角色產生新的節奏。</li>\n<li><b>DENSITY</b>：0-90%。新放模組時為 TIMELINE 45%、FOUNDATION 10%、GROOVE 40%、LEAD 25%；雙擊或 Initialize 歸位為 0%。CV：1V = 10%。變動超過 4% 或設為 0 時，該角色產生新的節奏。</li>\n<li><b>LENGTH</b>：一小節的步數，1-16（預設 16）。每個角色切同一小節，步數不同的角色依時間對齊。改變時該角色產生新的節奏。</li>\n<li><b>FREQ</b>：音高偏移，-1 到 +1 八度。CV：1V = 0.2 八度。</li>\n<li><b>DECAY</b>：衰減倍率，0.2x 到 2.0x。CV：1V = 0.18x。</li>\n<li><b>MIX</b>：內建合成（0%）到外部音訊（100%），預設 0%。</li>\n</ul>\n\n<p style="margin-bottom: 1rem;">此版本之前存的 patch：爵士（舊風格 6）讀取為 West African，舊風格 7-9 讀取為 6-8，LENGTH 大於 16 讀取為 16。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">四小節樂句播放</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>每個角色的節奏是一小節。播放時以它組成四小節樂句循環，順序為：DEVELOP，再套 VARIATION、REST、GHOST、ACCENT，最後第 4 小節的過門。</li>\n<li><b>DEVELOP</b>（固定量，沒有旋鈕）：第 1 小節照產生的節奏演奏；第 2、3 小節小幅變化，第 4 小節變化最多。依該角色風格的節奏產生規則增加或拿掉打點。TIMELINE 不變；FOUNDATION 變化最少，其次 GROOVE，LEAD 最多。</li>\n<li>VARIATION、REST、GHOST、ACCENT、SWING、FILL 只作用在播放，轉動時不重新產生節奏。</li>\n<li>節奏顯示區顯示正在播放的小節。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">全域參數</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>VARIATION</b>（預設 0%）：把打點移到相鄰的步，並把附近的打點複製到空步。相同設定得到相同結果。</li>\n<li><b>GHOST</b>（預設 0%）：在空的弱拍步加入小聲的音（鬼音，力度 35/127）。哪些步加入鬼音，每次樂句回到開頭時重新決定。</li>\n<li><b>SWING</b>（預設 50%）：把每兩步中的第二步往後延 SWING x 40 ms，最多 0.95 步。速度確定後（第二個 clock 脈衝起）才開始作用。只改時間點。</li>\n<li><b>REST</b>（預設 0%）：移除整步；第 1、5、9、13 步較少被移除。REST CV 每伏特加 10%。相同設定得到相同結果。</li>\n<li><b>FILL</b>（預設 50%）：過門量。過門在第 4 小節結束。過門長度：0 / 25 / 50 / 75 / 100% = 0 / 1 / 2 / 4 / 8 拍，中間線性；超過 4 拍的過門從第 3 小節開始。數值也決定該風格使用哪一種有出處的音型，所以調高不一定音更多。各角色參與量固定：TIMELINE 0（不變）、FOUNDATION 30%、GROOVE 80%、LEAD 100%。轉動 FILL 不重抽過門；REGEN 才會。</li>\n<li><b>ACCENT</b>（預設 0%）：降低弱拍步打點的力度（100% 時降為一半），讓強拍突出。</li>\n<li><b>SPREAD</b>（預設 100%）：MIX L/R 的立體聲寬度。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">各風格過門</h3>\n<p style="margin-bottom: 1rem;">過門類型跟隨 LEAD 角色的風格。角色的步數符合該風格條件時才參與，否則照原節奏演奏。規則與出處見 Universal Rhythm 論文第六章。依 clock 量得的速度決定部分 Afro-Cuban 與 Balkan 過門是否用快速型。</p>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>West African</b>：16 或 12 步。échauffement，接一小節 break。</li>\n<li><b>Afro-Cuban</b>：只有 LEAD，16 或 12 步。ponche、abanico、cierre 與兩小節 tutti。TIMELINE 不是 16 步或無法判定 clave 方向時，只用 ponche、rim shot、cierre。速度快時以 rim shot 取代 abanico。</li>\n<li><b>Brazilian</b>：16 或 12 步。batucada 的 cut 音型；過門越長越早開始，最長兩小節進場；chamada；12 步時用 paradinha。</li>\n<li><b>Balkan</b>：只有 7 或 14 步。小節線前的引入擊與落點。</li>\n<li><b>Indian</b>：5-12、15 或 16 步。mukhra 與 tihai。</li>\n<li><b>Gamelan</b>：LEAD 為 8 或 16 步。angsel 音型（Kemong、Jauk）。</li>\n<li><b>Electronic</b>：build-up。FOUNDATION 退出，GROOVE 由二分音符漸密到十六分音符（GROOVE 為 16 步）；較大的過門最後留一拍空拍。</li>\n<li><b>Breakbeat</b>：16 步。Amen break 第 3、4 小節，或 GROOVE 小鼓滾奏。</li>\n<li><b>Techno</b>：4 的倍數步。大鼓降低力度或抽掉，或 GROOVE 加密；不打落點。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">節奏產生</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>四個角色以互鎖方式產生新節奏：加入模組、初始化或隨機化時。</li>\n<li><b>REGEN</b> 按鈕或觸發輸入：四個角色產生新節奏，並重抽過門。</li>\n<li>單一角色在 STYLE 或 LENGTH 改變、DENSITY 變動超過 4% 或歸零時產生新節奏，並只重抽該角色的過門。</li>\n<li>右鍵選單 <b>Random Exclusive</b>：勾選的角色在模組隨機化時保留設定與節奏。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Clock 與 Reset</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLOCK</b>：推進樂句。重置後第一個脈衝 = 第 1 小節第 1 拍。速度由脈衝間隔與 PPQN 算出。</li>\n<li>脈衝之間依上一個間隔內插位置，且不越過下一個脈衝；clock 停止時播放也停止。</li>\n<li><b>PPQN</b>：1（四分音符）、2（八分音符）或 4（十六分音符），預設 4。在右鍵選單設定。</li>\n<li><b>RESET</b> 按鈕或輸入：回到樂句開頭。</li>\n<li>播放中改 LENGTH 時保持時間位置。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">外部音訊</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN</b>：每個角色一個輸入，由該角色第 1 聲使用。</li>\n<li><b>VCA</b>：第 1 聲每次打擊以包絡打開輸入；衰減 = 200 ms x DECAY，力度越小衰減越短；音量 = 打擊力度，重音時 x1.5。</li>\n<li><b>MIX</b>：在內建合成與外部音訊之間交叉混合。第 2 聲在面板上沒有外部輸入，MIX 100% 時第 2 聲的打擊沒有聲音。GROOVE 的第 3 聲只用內建合成，MIX 100% 時同樣沒有聲音。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master 區</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low / Mid / High</b>：以 250Hz 與 4kHz 分成三個頻段。-1 = 該頻段關閉，0 = 不變，+1 = 約 +12dB。</li>\n<li><b>Master Drive</b>：不對稱 tanh 飽和（0-100%），含音量補償與 DC blocker。低於 1% 時不作用。</li>\n<li>MIX L/R 的順序：角色定位（SPREAD）→ Isolator → Drive → 軟削波（tanh x 5V）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">輸出（每角色合併）</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>：該角色兩個聲部相加的音訊，軟限幅在 ±10V 內。GROOVE 的 Audio 也包含第 3 聲。一個聲部的新觸發不會切斷另一個聲部的尾音。</li>\n<li><b>Gate</b>：任一聲部每次打擊 1 ms、10V 觸發。</li>\n<li><b>Pitch CV</b>：1V/Oct，C4 = 0V，取自最後被觸發的聲部。</li>\n<li><b>Velocity Envelope</b>：峰值 = 力度 x 8V 的包絡，衰減跟隨 DECAY。</li>\n<li><b>MIX L/R</b>：立體聲總輸出，含角色定位、Isolator、Drive 與軟削波。</li>\n<li><b>POLY</b>：16 聲道。TIMELINE 1-4、FOUNDATION 5-8、GROOVE 9-12、LEAD 13-16；每角色依序為 Audio、Gate、Pitch、Velocity Envelope。給 Portal 使用。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術規格</h3>\n<ul style="padding-left: 1.5rem;">\n<li>模組寬度：32HP</li>\n<li>聲部：8（每角色 2）</li>\n<li>節奏長度：每角色一小節 1-16 步</li>\n<li>樂句：4 小節，第 4 小節過門</li>\n<li>Isolator 分頻點：250Hz / 4kHz（串接二階 Butterworth）</li>\n<li>Poly 輸出：16 聲道（4 角色 x 4 訊號）</li>\n<li>處理：32 位元浮點</li>\n</ul>'
        },
        portal: {
          desc: '兩台 UniRhythm POLY 輸出的 Crossfader，含三頻段 Isolator、Drive、Cue 輸出與各角色 CV。',
          feat0: '2 組 16 聲道 Poly 輸入，接 UniRhythm 的 POLY 輸出（Deck A 與 B）',
          feat1: 'Crossfader 有 3 種曲線：Linear、Equal Power、Cut',
          feat2: '三頻段 Isolator（LOW/MID/HIGH），每個頻段可完全關掉',
          feat3: '不對稱 tanh Drive，含 DC blocker',
          feat4: 'CUE L/R 輸出，可在 Deck A 與 B 之間切換',
          feat5: '各角色 Gate、Pitch、Vel/Env 輸出，與音訊同樣經過 Crossfader',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概述</h3>\n<p style="margin-bottom: 1rem;">給兩台 UniRhythm 用的 Crossfader。把一台 UniRhythm 的 POLY 輸出接到 Poly in A，另一台接到 Poly in B。Crossfader 把兩個 Deck 的各角色音訊混合後送到 Master L/R，並以同樣方式混合各角色的 Gate、Pitch、Vel/Env。Master 有三頻段 Isolator 與 Drive。CUE L/R 播放 Deck A 或 Deck B，不經過 Crossfader、Isolator 與 Drive。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Poly 聲道配置</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Portal 依 UniRhythm POLY 輸出的聲道配置讀取：</li>\n<li><b>Channels 1-4</b>：Timeline（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 5-8</b>：Foundation（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 9-12</b>：Groove（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 13-16</b>：Lead（Audio、Gate、Pitch、Vel/Env）</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Crossfader</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Crossfader</b>（A 與 B 之間的水平滑桿）：0% = 只有 Deck A，100% = 只有 Deck B，預設 50%。滑桿移動速度是滑鼠的一半。</li>\n<li><b>Cross CV</b>：加到滑桿位置上，1V = 10%。結果限制在 0-100%。</li>\n<li><b>Crossfader Curve</b>（右鍵選單，隨 patch 儲存）：Linear、Equal Power（預設）或 Cut。</li>\n<li><b>Linear</b>：A 直線下降、B 直線上升。中央時兩邊各為一半音量。</li>\n<li><b>Equal Power</b>：總功率維持不變。中央時兩邊各約 -3dB。</li>\n<li><b>Cut</b>：40% 以下 A 維持全量，B 從 0 升到全量。40% 到 60% 之間 A 淡出、B 淡入。60% 以上 B 維持全量，A 從全量降到 0。音量在 40% 與 60% 處會跳變。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Isolator</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>：250Hz 以下的頻段。</li>\n<li><b>MID</b>：250Hz 到 4kHz 的頻段。</li>\n<li><b>HIGH</b>：4kHz 以上的頻段。</li>\n<li>每顆旋鈕：-1 到 +1，預設 0。-1 = 該頻段關掉（顯示 Kill），0 = 不變，+1 = 約增加 12dB。往負方向轉時，音量一開始降得慢，接近 -1 時降得快。</li>\n<li>分頻濾波器：4 階 Linkwitz-Riley（兩個 2 階 Butterworth 串接）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Drive</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>：0-100%，預設 0%。低於 1% 時不作用。</li>\n<li>不對稱 tanh 飽和。輸入最多放大 3 倍，正半週的削波比負半週柔和。</li>\n<li>DRIVE 越大輸出音量降得越多，100% 時為 2/3。</li>\n<li>飽和之後以約 10Hz 的 1 階高通去除直流偏移。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master 輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>訊號流程：A 與 B 的各角色音訊 → Crossfader → 固定角色定位 → Isolator → Drive → 軟削波（tanh）→ <b>Master L/R</b>，最大 ±5V。</li>\n<li>固定角色定位：Timeline 偏右 20%、Foundation 置中、Groove 偏左 30%、Lead 偏左 40%。沒有定位旋鈕。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Cue</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Cue Out 按鈕</b>：點一下在 A 與 B 之間切換，預設 A。按鈕上顯示目前選的 Deck。</li>\n<li><b>CUE L/R</b>：所選 Deck 的各角色音訊，套用相同的固定角色定位與軟削波（最大 ±5V），不經過 Crossfader、Isolator 與 Drive。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV 輸出</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Timeline、Foundation、Groove、Lead 各有 <b>Gate</b>、<b>Pitch</b>、<b>Vel / Env</b>，共 12 個輸出。</li>\n<li>每個輸出都是 Deck A 與 Deck B 以和音訊相同的 Crossfader 音量混合。Crossfader 在任一端時只有一個 Deck。在中間時，Pitch 是兩個 Deck 的加權和，Gate 與 Vel/Env 則是兩個 Deck 降低後相加。</li>\n<li>面板配置：上半為 Timeline 與 Groove，下半為 Foundation 與 Lead。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術規格</h3>\n<ul style="padding-left: 1.5rem;">\n<li>模組寬度：8HP</li>\n<li>輸入：2 個 16 聲道 Poly、1 個 CV</li>\n<li>輸出：12 個 CV、Master L/R、CUE L/R</li>\n<li>Crossfader 曲線：Linear、Equal Power、Cut</li>\n<li>Isolator 分頻點：250Hz / 4kHz</li>\n<li>隨 patch 儲存：Crossfader 曲線、面板主題</li>\n</ul>'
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
          count: '40 modules in 6 categories'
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
          intro: 'Vision MOD is a real-time visual synthesizer built on the Complex Oscillator idea from modular synths. The Modifier source supplies the motion, and the Carrier source is the image that motion is applied to. Each can be a camera, a video or a photo. Background removal can be turned on at the first station, and every station after it keeps the cut-out.<br><br>The Signal Flow list on the left of the main window sets the processing order. Fundamental Vision is fixed as the first station. After it you can add, reorder, bypass and remove modules: Stable Diffusion, Chromascope (8 layers, one per audio input), Minimalize, 3D Object, 3D Model (load an OBJ file or use a built-in shape), Particle, Flow Warp, Feedback, Slow Motion, and the Plugin module, which runs WGSL plugins (12 included). Every module except Stable Diffusion can be added more than once, each copy in its own place in the chain. Each module has its own brush mask.<br><br>Vision MOD analyzes the contours and colors in the image and combines them with 8 audio inputs and 4 LFOs to make modulation signals that control parameters. The same signals can go out through CV Output on your audio interface, or as MIDI CC, to control external hardware. Faders with MIDI support can be mapped to a hardware controller with MIDI Learn. A project file stores every parameter, MIDI mapping, brush mask and window position.<br><br>The macOS version uses Stable Diffusion 1.5 with ControlNet and the Hyper-SD15 1-step LoRA. The Windows version uses Stream Diffusion on CUDA, with TensorRT when available. The Mac App Store version and the Windows version are built from the same source code.',
          features: {
            pipeline: 'Modular signal flow: reorder and bypass freely; most modules can be added more than once',
            modulation: 'Modulation from image analysis, 8 audio inputs and 4 LFOs; MIDI Learn for hardware controllers',
            ai: 'Stable Diffusion 1.5 on macOS / Stream Diffusion on Windows',
            effects: 'Chromascope, Minimalize, 3D Object, 3D Model, Particle, Flow Warp, Feedback, Slow Motion',
            plugin: 'WGSL Plugin module with 12 built-in plugins; load your own',
            cvmidi: 'CV out through your audio interface, plus MIDI CC out, for external hardware',
            crossplatform: 'On the Mac App Store; the macOS and Windows versions share one Rust + wgpu codebase'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "One app with six AUv3 plug-ins for use in AUv3-compatible music apps",
          platform: 'iOS, iPadOS, macOS',
          appstore: 'View on the App Store',
          intro: 'MADZINE AU Bundle is one app with six AUv3 plug-ins. After installing it, you load the plug-ins in a host app that supports AUv3. The host lists eight entries: MOD HUB (MIDI and CV versions), Universal Rhythm (MIDI and built-in drums versions), ChaosTrio, Oscilloscope, theKICK and weiii Documenta Instrument.<br><br>MOD HUB generates modulation with six sequencers. On each one you draw a voltage curve that repeats in time with the host, and an envelope is triggered when the curve rises to THRESHOLD. Every sequencer sends two signals: CV, the drawn voltage, and ENV, the envelope. ATTACK, DECAY and SHAPE are set by dragging the envelope graph itself. EUCLID divides the loop into 16 steps: FILL sets the share of steps that trigger and SHIFT rotates the pattern. SPEED runs from /8 to x8, and S&amp;H turns the curve into steps. PRESET has six built-in shapes, SINE, TRIANGLE, SQUARE, SAWTOOTH UP, SAWTOOTH DOWN and S&amp;H, and also stores shapes you draw. FOCUS enlarges one sequencer to 60% of the window. The MIDI version sends CV and ENV as MIDI CC. The CV version sends them on 12 audio output channels, and MIDI CC can also be selected. Both versions can send CV as MIDI notes, quantized with SCALE.<br><br>Universal Rhythm generates rhythms. Four roles, Timeline, Foundation, Groove and Lead, share nine voices. Nine styles can be set for all roles at once or for each role separately. STEP EDIT sets velocity, probability, decay and ratchet step by step, and single cells can be locked. The MIDI version sends notes on MIDI channel 10. In the built-in drums version each voice has a sampler that loads an audio file, slices it and plays it with granular synthesis. MULTI-OUTPUT sends each voice to its own output in the host.<br><br>ChaosTrio is an audio effect with three slots. Each slot runs DELAY, KARPLUS, weiii Documenta or NONE. DELAY is a stereo delay with separate left and right times and a built-in reverb. KARPLUS is 24 resonating strings excited by the incoming sound. weiii Documenta records the incoming sound, cuts it into slices and plays them with up to 8 voices. Five routings set how the three slots are connected. Each slot has its own DRY WET, PAN and LEVEL, and its own chaos modulation from a Lorenz attractor. In the FULL view you can drag slots to swap them. SIMPLE uses a single slot, which can be SLOT 1, 2 or 3; the other two do not process sound.<br><br>Oscilloscope displays the incoming audio and leaves it unchanged. It has three panels. OSCILLOSCOPE shows the waveform and has a trigger. SPECTRUM shows the left and right spectrum and can show an audio file as a reference curve. FOURIER BOX is a 3D view of the waveform split into its frequency components. Panels can be moved by dragging.<br><br>theKICK is a kick drum synthesizer for instrument tracks, played with MIDI notes. PITCH runs from 20 to 200 Hz, with a pitch envelope (FREQ AMT, FREQ DECAY). A WAV file can be loaded as a modulation source in four modes: PHASE MODULATION, RING MODULATION, EXPONENTIAL FM and HARD SYNC. It also has DRIVE, FEEDBACK, a 4-pole low-pass filter, DECAY and a 2X OVERSAMPLING switch.<br><br>weiii Documenta Instrument is a slice sampler for instrument tracks, played with MIDI notes. A loaded WAV file is sliced automatically. With KEY MODE set to SLICE, each key plays one slice. With PITCH, the keys play the slice chosen with SCAN at their own pitch. Up to 8 voices. SPEED runs from -8x (reverse) to 8x. It also has FEEDBACK, SHAPE, Lorenz chaos modulation, MORPH and a three-band EQ on the output.<br><br>All six plug-ins have a help mode in English, Traditional Chinese and Japanese. When it is on, pointing at or tapping a control shows what it does. The interface switches between DARK and LIGHT, and its hue, saturation and brightness can be changed. Parameters can be automated in the host.',
          features: {
            format: 'One app, six AUv3 plug-ins, shown as eight entries in the host',
            modhub: 'MOD HUB: six hand-drawn sequencers, each with CV and ENV outputs, EUCLID, shape PRESET with user shapes (MIDI / CV versions)',
            unirhythm: 'Universal Rhythm: four roles, nine voices, nine styles, per-step velocity / probability / decay / ratchet (MIDI / built-in drums versions)',
            sampler: 'Built-in drums sampler: load audio files, slice, granular synthesis playback, MULTI-OUTPUT per voice',
            chaostrio: 'ChaosTrio: three slots, DELAY / KARPLUS / weiii Documenta, five routings, Lorenz chaos modulation',
            oscilloscope: 'Oscilloscope: waveform with trigger, spectrum with reference curve, FOURIER BOX 3D view, audio left unchanged',
            thekick: 'theKICK: kick drum synthesizer, PITCH 20 to 200 Hz, four WAV modulation modes, played with MIDI notes',
            weiiiinst: 'weiii Documenta Instrument: automatic WAV slicing, SLICE / PITCH key modes, up to 8 voices, played with MIDI notes',
            help: 'Help mode in English / Traditional Chinese / Japanese',
            theme: 'DARK / LIGHT interface with adjustable hue, saturation and brightness',
            automation: 'Parameters can be automated in the host'
          },
          tech: {
            format: 'Format',
            platformDetail: 'iOS / iPadOS, macOS (both available)',
            requirementLabel: 'Requirements',
          requirement: 'macOS 14 or later, or iOS / iPadOS 17 or later; a host app that supports AUv3'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "A 3D spatial mixer that places up to 64 tracks in space and spreads them across up to 64 outputs",
          subtitle: '3D spatial mixer',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPhone / iPad / macOS',
          appstore: 'View on the App Store',
          manual: 'User Manual',
          supportTitle: 'Support and Privacy',
          supportLink: 'Support and Contact',
          privacyLink: 'Privacy Policy',
          requirements: 'System Requirements',
          requirementsValue: 'macOS 14 or later / iOS 17 or later / iPadOS 17 or later',
          intro: 'DECA PYRAMID is a 3D spatial mixer for iPhone, iPad and macOS, developed with HATAKEN. Each track has a sound source with an X, Y and Z position in space. The app sets the level sent to each output point from the distance between the source and that point: the closer the point, the louder it is. You start with 1 track and add more with ADD TRACK, up to 64. Any track can be deleted; at least 1 always remains.<br><br>There can be up to 64 output points. The default is 8 points at the corners of a cube. Press EDIT in the 3D overview to open the OUTPUT EDITOR, where you can drag output points, add or delete them, and set each point\'s OUTPUT LEVEL knob. RESET puts points 1 to 8 back on the cube. In each track\'s OUTPUT list, the USE checkboxes choose which output points the track goes to. For points with INVERT checked, the signal sent by ALL is inverted.<br><br>Each track has X, Y, Z, XYZ, SEND and ALL knobs and a FILTER bar. XYZ moves all three axes together. FILTER is a low-pass to the left and a high-pass to the right. ALL sends the sound at the same level to every output point checked in USE, added to the position-based level. Double-click (double-tap on iPhone and iPad) the LEVEL fader to return it to 0.7. The VU meters show pre and post levels. When tracks have GROUP checked, dragging one of their LEVEL faders moves the others in proportion.<br><br>SEND feeds each track into SEND FX, a chain of Audio Unit effects inside the app, and the result comes back to the output points through RETURN. The effects are the Audio Units installed on your device; the app does not include effects of its own. RETURN has LEVEL and FILTER, and RETURN TO chooses which output points it goes to. With PER OUTPUT checked, every output has its own copy of the effects, and the processed sound returns to the same output. ALL, GROUP and INDIVIDUAL set which outputs follow when you edit one.<br><br>Each of the X, Y and Z axes has its own LFO mode: MANUAL, SEQUENCER, RANDOM or ROTATE. Press PAN RECORD and drag the source in the 3D view to record a movement path. After STOP, all three axes switch to SEQUENCER and loop that path.<br><br>SAVE, SAVE AS and LOAD store and recall presets, and RESET ALL returns the controls to their defaults. The current state is also saved automatically. The color swatch next to the gear opens the ACCENT HUE wheel, which changes the interface color; drag up or down in its center to set the saturation.<br><br>On macOS, you can assign every output point and each track input to any channel of any audio device, and use several interfaces at once. On iPhone and iPad, the app uses one audio interface at a time; you choose the input channel of each track and the output channel of each output point in the settings, and the app keeps playing in the background. The iPhone version works in portrait and landscape and has three pages: TRACK, MIXER and OUTPUTS.<br><br>LIMITER, in the settings, turns all outputs down by the same amount when an output goes above full scale. The iPhone and iPad versions also have SOFT CLIP, which works on each channel separately. The DSP core is written in C++17 and the interface in Swift / SwiftUI.',
          captions: {
            macMain: 'macOS: tracks and 3D overview',
            macOutputs: 'macOS: output points',
            macSettings: 'macOS: settings and audio routing',
            ipadMain: 'iPad: tracks and 3D overview',
            ipadOutputs: 'iPad: output points',
            ipadSettings: 'iPad: settings',
            iphoneTrack: 'iPhone: TRACK page, the controls of one track',
            iphoneMixer: 'iPhone: MIXER page, LEVEL and GROUP of each track',
            iphoneOutputs: 'iPhone: OUTPUTS page, 3D overview, output levels and RETURN',
            iphoneEditor: 'iPhone: OUTPUT EDITOR',
            iphoneSettings: 'iPhone: settings'
          },
          support: {
            title: 'Support',
            contactTitle: 'Contact',
            contactBody: 'If you run into a problem or have a suggestion, please send an email. We usually reply within 48 hours.',
            faqTitle: 'Frequently Asked Questions',
            q1: 'How do I connect an audio interface?',
            a1: 'macOS: click the gear in the header to open the settings, then assign each output point (Speaker) and each track input (Track) to any device and channel. Several devices can be used at the same time; press Refresh Devices to list a newly connected device.<br><br>iPhone / iPad: the app uses one audio interface at a time. Tap the gear to open the settings, choose the device in Audio Device, the input channel of each track in Input Mapping, and the output channel of each output point in Output Mapping. Choose None for the ones you do not use. At first, tracks 1 to 8 use inputs 1 to 8, and output points 1 to 8 use outputs 1 to 8.',
            q2: 'How is the sound spread across the output points?',
            a2: 'The level sent to each output point depends on its distance from the source: the closer the point, the louder it is. When the source is near an edge of the space, the points on the opposite side fade down to silence. Only the output points checked in the track\'s USE list take part. DECA PYRAMID starts with 8 output points at the corners of a cube; in the OUTPUT EDITOR you can move, add or delete them, up to 64 points.',
            q3: 'How do I add or delete tracks?',
            a3: 'Press ADD TRACK to add a track, up to 64. On macOS and iPad, ADD TRACK is in the header; on iPhone, it is at the end of the track numbers on the TRACK page, and also on the MIXER page. Each track\'s DELETE removes the track after confirmation, and the following tracks move up in order. At least 1 track always remains.',
            q4: 'How do I edit output points?',
            a4: 'Press EDIT in the 3D overview to open the OUTPUT EDITOR (on iPhone, the 3D overview is on the OUTPUTS page): drag to move output points, ADD OUTPUT to add, or select a point and press DELETE OUTPUT to delete it (at least 1 point remains). Each point has an OUTPUT LEVEL knob. RESET returns points 1 to 8 to the cube positions. In each track\'s OUTPUT list, the USE checkbox selects which output points the track is sent to.',
            q5: 'How does the per-axis LFO work?',
            a5: 'Tap the LFO summary area on a track to open its LFO window. The X, Y and Z axes each select MANUAL, SEQUENCER, RANDOM or ROTATE; the ALL row sets all three axes at once. SPEED applies to RANDOM and ROTATE, SMOOTH to RANDOM, and AMOUNT to every mode except MANUAL. SEQUENCER SPEED and HOME are shared by the three axes.',
            q6: 'How do I record a movement path?',
            a6: 'Press PAN RECORD on a track to start recording; the button changes to STOP. Drag the source in the 3D view, then press STOP. All three axes switch to SEQUENCER and loop the path. If the track already has a path, pressing PAN RECORD again rewrites only the axes you move. CLEAR removes the recorded path.',
            q7: 'How do I adjust a track\'s volume?',
            a7: 'Drag the track\'s LEVEL fader. On macOS it is at the bottom of the track; on iPad, on the right side of the track\'s lower half; on iPhone, on the right side of the TRACK page, and the MIXER page shows the faders of several tracks. Double-click (double-tap on iPhone and iPad) the fader to return it to the default value of 0.7.',
            q8: 'How do I adjust the volume of several tracks together?',
            a8: 'Check GROUP on the tracks you want to move together, then drag the LEVEL fader of any one of them. The other checked tracks move in proportion. When one of them reaches the top, the whole group stops rising. There is one group.',
            q9: 'How do I use SEND effects?',
            a9: 'Open the SEND FX panel (the list icon button by SEND on macOS and iPad, SEND FX on the OUTPUTS page on iPhone), press ADD EFFECT to choose an Audio Unit effect installed on your device, then turn up the SEND knob of a track. The app does not include effects of its own; with no effect added, RETURN is silent. OPEN shows the effect\'s own controls. Set the effect to 100% wet, or the dry sound doubles. With PRE checked for SEND, SEND takes the signal before LEVEL; unchecked, after LEVEL. RETURN TO chooses which output points the effect sound goes to.',
            q10: 'How do I give each output its own reverb?',
            a10: '<ul><li>Open the SEND FX panel and check PER OUTPUT.</li><li>Press ADD EFFECT, choose a reverb Audio Unit and set it to 100% wet. Every output gets its own copy, and the processed sound returns to the same output.</li><li>Choose how edits are linked. ALL: editing one output changes all outputs. GROUP: it changes the outputs in the same group (A to D). INDIVIDUAL: it changes only that output.</li><li>Tap an output number to select that output, then press OPEN to edit its effect. The faders set the RETURN level of each output.</li><li>COPY copies all effect settings of the selected output to all outputs or to one group. Reverb tails cut out briefly while copying.</li><li>Output points left unchecked in RETURN TO do not run the effects.</li></ul>',
            q11: 'How do I save my setup or reset it?',
            a11: '<ul><li>On macOS and iPad, SAVE, SAVE AS, LOAD and RESET ALL are in the header. On iPhone, press PRESET next to MASTER.</li><li>SAVE overwrites the current preset, or asks for a name if there is none yet. SAVE AS saves under a new name.</li><li>LOAD lists the saved presets. Tap one to load it; DELETE on each row removes it after confirmation. On iPhone, the list is on the PRESET page itself.</li><li>RESET ALL, after confirmation, returns the controls to their defaults and removes recorded paths and SEND FX effects. The number of tracks, the output point positions, the device and channel settings, LIMITER and SOFT CLIP are kept, and saved presets are not affected.</li><li>On macOS, presets include the device routing. On iPhone and iPad, they do not.</li></ul>',
            q12: 'What is the difference between LIMITER and SOFT CLIP?',
            a12: 'Both are under Output Protection in the settings and handle outputs that go above full scale. LIMITER turns all outputs down by the same amount, so the balance between outputs stays the same. It adds about 2 ms of latency while on, and is off by default. SOFT CLIP is only in the iPhone and iPad versions. It works on each channel separately, so louder outputs are turned down more, and it is on by default. Only one can be on at a time, and both can be off; with both off, signals above full scale distort.',
            q13: 'Does the sound stop when I switch to another app?',
            a13: 'On iPhone and iPad, DECA PYRAMID keeps playing in the background, and it can play at the same time as other apps.',
            q14: 'How do I change the interface color?',
            a14: 'Click the color swatch next to the gear to open the ACCENT HUE wheel. Drag the outer ring to change the accent color, and the track colors follow; drag up or down in the center circle to set the saturation.',
            q15: 'System Requirements',
            a15: '<ul><li>macOS 14 or later</li><li>iOS 17 or later (iPhone)</li><li>iPadOS 17 or later (iPad)</li><li>A multichannel audio interface is required to use multiple output points</li><li>SEND FX requires Audio Unit effects installed on your device</li></ul>'
          },
          privacy: {
            title: 'Privacy Policy',
            updated: 'Last updated: December 25, 2026',
            s1Title: 'Overview',
            s1Body: 'DECA PYRAMID is a 3D spatial mixer developed by MADZINE in collaboration with HATAKEN. This policy explains how DECA PYRAMID handles your data.',
            s2Title: 'Data Collection',
            s2Body: '<p>DECA PYRAMID does not collect, transmit or store any personal data:</p><ul><li>Audio signals are processed entirely on your device. No audio is recorded, uploaded or sent to any server.</li><li>Microphone and audio input access is used only for live audio input processing. No recordings are stored.</li><li>Presets and settings are stored locally on your device. No cloud synchronization is used.</li><li>Audio routing settings stay on your device and are not shared externally.</li></ul>',
            s3Title: 'Third-Party Services',
            s3Body: 'DECA PYRAMID does not use any third-party analytics, advertising or tracking SDKs. SEND FX can load Audio Unit effects installed on your device. How effects from other developers handle data is covered by those developers\' privacy policies.',
            s4Title: 'User Control',
            s4Body: '<ul><li>Microphone access can be turned off at any time in System Settings &gt; Privacy &amp; Security &gt; Microphone on Mac, or Settings &gt; Privacy &amp; Security &gt; Microphone on iPhone and iPad.</li><li>Presets can be deleted in the app\'s settings screen or in the LOAD list. On iPhone, the list is on the PRESET page.</li><li>On iPhone and iPad, deleting the app removes its presets and settings.</li><li>On Mac, presets and settings are kept in the app\'s container folder (~/Library/Containers/com.madzine.DECAPyramid). Deleting this folder removes them.</li></ul>',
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
          desc: 'Jazz chord progression generator, as an app and an AU MIDI plug-in',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect generates jazz chord progressions. Its rules follow Rohrmeier\'s (2020) recursive grammar of jazz harmony: a probabilistic context-free grammar (PCFG) expands tonic, dominant and subdominant functions step by step into chords. The grammar includes ii-V progressions, secondary dominants (V/V), tritone substitutions, chromatic approach chords and diminished passing chords. After generation, backdoor and Coltrane substitutions and altered dominants (b9, #9, #11, b13) are added depending on the style. A rhythm grammar sets each chord to half a bar, one bar or two bars.<br><br>There are 9 style presets: Bebop, Cool, Modal, Hard Bop, Post-Bop, Swing, Fusion, Contemporary and Blues. Each style is a set of 15 parameters that set how often each rule is used. Eight sliders adjust these parameters, and the progression is regenerated when you move them. When the Extension slider is above the middle, the app measures how far the 3rds and 7ths move between neighboring chords and replaces a dominant with its tritone substitute whenever that makes the movement smaller.<br><br>You can lock chords and regenerate the rest, change inversions, drag single notes on the staff, and reorder or resize chords. The app splits the progression into sections at V-I cadences and adds repeat and coda markings automatically. The standalone app plays the progression with three sounds (electric piano, organ and pad) and exports MIDI files and PDF chord charts with chord names, Roman numerals and staff notation.<br><br>JazzArchitect comes as a standalone app and as an Audio Unit v3 MIDI plug-in (MIDI processor type). In hosts that support AU MIDI plug-ins, such as Logic Pro, it follows the host tempo and playback position and sends the chords as MIDI notes to another instrument. Requires macOS 14 or later, or iOS 17 or later.',
          features: {
            pcfg: 'Jazz chord progressions from a probabilistic grammar (PCFG)',
            styles: '9 style presets, from Bebop to Contemporary',
            voicing: 'Automatic tritone substitution based on 3rd and 7th movement',
            synth: 'Electric piano, organ and pad sounds for preview in the standalone app',
            vector: 'Eight sliders for substitution, ii-V, modal interchange and other rule weights',
            pdf: 'MIDI file and PDF chord chart export'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: 'Polyrhythm metronome with up to 8 tracks, each set to its own number of clicks per beat',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer is a polyrhythm metronome, ported from TriRhythm, an earlier HTML version. You can run up to 8 tracks, and each track sets how many times it clicks per beat (0.5 to 16, in steps of 0.5). Set three tracks to 3, 4 and 5 and you get a 3:4:5 polyrhythm. The app uses the least common multiple of the track values as a shared grid, and each track clicks at its own interval on that grid, all starting on the same beat. Each track has volume, mute (M) and solo (S). Every track plays a short sine click at its own fixed pitch. Tempo ranges from 30 to 300 BPM.<br><br>The timeline below is a separate click track. Add up to 32 sections, give each one a time signature (1 to 15 beats per bar) and a number of bars (1 to 32), and tap beats to accent them. Sections play in order and can loop. Add a Repeat to play a range of sections several times, or a Coda to set the ending. During playback a line shows the current position on the timeline, and a dot next to each track lights up when it clicks.<br><br>Each track and the timeline can go to its own output channel on your audio interface, as mono or a stereo pair. On Mac you can choose the output device and save and open project files. With Ableton Link you can sync tempo and start/stop with other Link devices on the same network.',
          features: {
            tracks: 'Up to 8 tracks, 0.5 to 16 clicks per beat each (e.g. 3:4:5)',
            lcm: 'Shared grid based on the least common multiple of the track values',
            section: 'Timeline of up to 32 sections with time signature, bar count, accents, Repeat and Coda',
            playhead: 'Timeline playhead and per-track click indicators',
            au: 'Separate output channel for each track',
            link: 'Ableton Link tempo and start/stop sync'
          }
        },
        edgy: {
          name: 'Edgy',
          appstore: 'View on the App Store',
          desc: "Photograph your gear, put faders and buttons on the photo, and send MIDI and OSC. Hand gestures work too",
          platform: 'macOS, iOS',
          intro: 'Edgy runs on macOS and iOS. Take a photo of a synth, a mixer or any other gear with the camera, or import a photo you already have. Edgy finds the outlines in the photo and places controls along them. You can change how many controls it places and how widely they are spread, and you can add, move or delete controls by hand.<br><br>There are three kinds of control. A fader sends a continuous value. A trigger sends once each time you tap it. A gate holds the note while you press it and ends it when you let go. Each control can send MIDI, OSC or CV, or several of them at once. For MIDI you choose CC, Note or Pitch Bend, and set the channel and value range. For OSC you set the address and value range. CV needs a DC-coupled audio interface such as the Expert Sleepers ES-8, and supports up to 16 channels. On a touch screen you can use several fingers at once.<br><br>Hand tracking uses Apple Vision and can follow both hands at the same time. Move your thumb tip over a control. On a fader, the distance between your thumb and index finger sets the value. A pinch fires a trigger, and a gate stays on while you hold the pinch. A fader only starts following your fingers once their distance matches its current value, so the value never jumps.<br><br>Grid mode gives you a grid of up to 10 × 10 cells. Each cell can be an XY pad, a trigger or a gate. The X and Y axes of an XY pad have their own output settings.<br><br>Theremin mode is played with both hands. Bring your right hand closer to the camera to raise the pitch. The position of your left hand sets the volume, and how far you spread its fingers sets the tone. A built-in synth makes the sound, and Edgy can send MIDI (notes, pitch bend, CC) and CV at the same time. You can also choose one of 16 scales and a root note to keep the pitch in key.<br><br>Layouts can be saved as presets, and presets can be exported and imported. There are 10 color themes.',
          features: {
            capture: 'Take or import a photo, and controls are placed along its outlines',
            canvas: 'Faders, triggers and gates, with multi-touch',
            gesture: 'Hand tracking with Apple Vision, both hands at once',
            grid: 'Grid mode: up to 10 × 10 cells, each an XY pad, trigger or gate',
            output: 'MIDI, OSC and CV output for each control',
            theremin: 'Theremin mode: pitch, volume and tone from your hands',
            preset: 'Save, export and import presets',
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
          intro: 'HONKI is an 8-track sequencer for iPad and macOS. Tracks 1 to 4 are melodic and tracks 5 to 8 are drums. Each track has 8 segments, and a segment can be up to 64 bars long. You can play a single segment, step through a range in order, or pick at random from the segments you select. Notes come from a Turing machine: LOCK sets how much the pattern repeats or changes, and you can also lock individual steps. The KEYS keyboard on MAIN lets you play live, record into a segment or enter notes step by step, and you can import MIDI files. The interface has six pages: MAIN, VOICE, MIXER, UTILITY, PERFORM and VISUAL.<br><br>Melodic tracks have TRACK DELAY, which delays the whole track by 0 to 500 ms, or by note values up to 1 BAR with SYNC on. MIDI, CV, samples and AU are delayed along with it. Press SAVE on the VOICE page to store the current sound settings in a segment; when that segment comes up, the sound changes with it. The AU plug-in itself, OCT / TUNE and the PHYSICAL model choice are not stored.<br><br>Each track uses one of four sound sources. SYNTH is a wavetable oscillator on tracks 1 to 5, with a sine wave at the leftmost POSITION; on tracks 6 to 8 it is a built-in drum synth. SAMPLE handles slicing (2 to 36 slices), multi-sample pads (up to 36), live recording and granular synthesis. SYNC LOOP mode keeps loops in time with the BPM, and each track has an 8-slot MAGAZINE for swapping samples during a set. Each MULTI pad can be set to TRIGGER, GATE, LOOP or REVERSE. PHYSICAL is a port of the Mutable Instruments Rings resonator. AU loads Audio Unit instruments, with 8 MACRO knobs to control them. The drum tracks include a built-in Acoustic kit, and every lane in the drum editor can be muted on its own.<br><br>MIXER has 8 channel strips. Each track has a 3-band EQ, a compressor with sidechain input, a single-knob LPF / HPF, and three sends: DELAY, REVERB and FX CHAIN. FX CHAIN has 3 slots, each holding GRANULAR, KARPLUS or GLITCH. Turning the DELAY TIME knob bends the pitch the way tape does. MASTER FX chains Audio Unit effects. Each track also has its own level to each of the three aux buses, A1, A2 and A3. Each bus is mono and goes to one physical output of your audio interface.<br><br>UTILITY has an 8-stage SEQUENCER, 6 LFOs and 4 OUTPUTs. You can draw the SEQUENCER curve and the LFO waveforms by hand, and add S&H or T&H to a drawn LFO. The OUTPUTs can send CV through an audio interface.<br><br>On PERFORM you lay out your own knobs, buttons, faders, XY pads and 4-way pads, and any control can also send MIDI (set a channel and a CC or NOTE). Press the MOD button in the bottom bar to enter MOD mode, then tap any control that can be modulated to open MOD ROUTE. From there you can add the 6 LFOs, the SEQUENCER and the DECAY envelopes of all 8 tracks to that parameter.<br><br>The fixed side panel on PERFORM has six tabs. GRID is a trigger grid. TRACK has LOCK, DENSITY and DECAY faders for all 8 tracks. VOICE edits the selected track’s sound with faders. SEND has the send and aux bus faders for all 8 tracks. EFFECT holds the effect and FX CHAIN parameters. LOOPER records 1, 2, 4 or 8 bars of the master output (or A1 to A3 instead), with a 3-band EQ and a LIVE / LOOP crossfader. In SETUP you can assign keys on a computer keyboard to PERFORM functions, including previous and next page, each as MOMENTARY or LATCH.<br><br>VISUAL takes the camera, a photo or a video and runs it through four stations, CHROMASCOPE, PARTICLE, MESH and FEEDBACK, driven by the audio. It can output to an external display, and the Mac version also has a separate output window. Controls support MIDI Learn, and MIDI clock can be received and sent. External audio can be fed into each track, and INPUT COMP lines up the latency of the external input. CV can output CLOCK and RESET pulses and can follow an external CV clock and RESET. Recording writes 32-bit float WAV files: the 8 tracks, the master, each track’s external input and A1 to A3. Each file can be turned off in SETUP. Projects are saved as .honki files, with project slots from A-00 to Z-09.',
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
          desc: "Four hand-drawn CV lines, up to eight tracks of audio input or sampler, and a master section with looper, delay and Audio Unit effects, on one screen",
          subtitle: "Mixer, sampler and drawn CV",
          platform: 'iPad / macOS',
          appstore: "View on the App Store",
          manual: "User Manual",
          intro: "HONKI Experiment is a mixer, a sampler and four hand-drawn CV lines in one screen. Draw a line, and it plays as control voltage and as an envelope that opens your samples. A standalone app for iPad and Mac.<br><br>MIXER: One to eight tracks. Each track is either INPUT (a channel of your audio interface) or SAMPLER. Each track has a three-band EQ, sidechain with source and depth, gain, pan, mute, solo, level and an oscilloscope. Drag across the oscilloscopes to scroll through the tracks.<br><br>SAMPLER: Load your own audio file and set START and END on the waveform. PITCH, GAIN, PAN, ONE SHOT or LOOP, and REVERSE. VCA selects which of the four drawn envelopes plays the sample. PITCH, GAIN, PAN, START and END can each be modulated by CV 1-4, ENV 1-4 or RANDOM, with an amount from -100 to 100 %. The app does not include samples.<br><br>DRAW CV: Four lines. Draw with your finger and the playhead reads the line as CV from 0 to +10 V. When the line rises through THRESHOLD, an envelope with ATTACK and DECAY starts. Each line has its own speed ratio from /8 to x8 and sample and hold with up to 64 steps. EUCLID mode has FILL and SHIFT over 16 steps. Sending CV and envelopes out of the app requires a DC-coupled audio interface.<br><br>MASTER: MASTER FX: a chain of Audio Unit effects. Master looper with crossfade and a two-band EQ, delay with CHAOS and S&amp;H, master filter, spectrum and stereo correlation display.<br><br>PHRASES: Phrases 1-8 store and recall the drawn lines and settings. While playing, a recalled phrase starts at the next bar. Tempo from 20 to 300 BPM.<br><br>RECORD: One WAV file for each track and one for the master, as selected in SETTING. Video of the app screen and of the VISUAL output can be recorded as well.<br><br>VISUAL: The real-time visual page from HONKI. Camera, photo or video goes through CHROMASCOPE, PARTICLE, MESH and FEEDBACK, reacting to the mixer tracks, with output to an external display.<br><br>CONTROL: MIDI learn. Projects save and load as files, with autosave. The HUE panel sets the colour, saturation and brightness of the interface.<br><br>On the Mac: all controls work with the mouse or trackpad. Each time you press RECORD, a folder picker opens at the last folder you used. Video records the VISUAL output only.<br><br>Requires iPadOS 17 or later (landscape), or a Mac with Apple silicon and macOS 14 or later. No in-app purchase, no subscription.",
          captions: {
            main: "MAIN: four DRAW CV lines, tracks and MASTER",
            sampler: "SAMPLER: waveform and modulation settings",
            channel: "DRAW CV in EUCLID mode and the CHANNEL panel",
            masterfx: "MASTER FX: chain of Audio Unit effects",
            midilearn: "MIDI Learn: assignable controls shown with dashed frames",
            setaudio: "SETTING: AUDIO and CV OUTPUT",
            setmixer: "SETTING: MIXER",
            visual: "VISUAL: CHROMASCOPE, PARTICLE, MESH, FEEDBACK",
            mac: "Main screen on the Mac",
            macSampler: "SAMPLER on the Mac",
            macChannel: "CHANNEL panel on the Mac"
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
          intro: "Trans3 is a translation and currency conversion tool for the Mac menu bar. It is free to download, and the interface is in English.<br><br>To open the translation window, press Command and Option together and release them, then do it again within 0.4 seconds. Do the same or press Esc to close it. You can also click the Trans3 icon in the menu bar and choose \"Open Translator\". Text is translated after you pause typing for 0.5 seconds. Press Return to translate right away.<br><br>You set three translation languages in the \"Language 1\", \"Language 2\" and \"Language 3\" submenus of the Trans3 menu. There are 13 to choose from (Traditional Chinese, Simplified Chinese, English, Japanese, Korean, French, German, Spanish, Italian, Portuguese, Thai, Vietnamese, Indonesian). The defaults are Traditional Chinese, English and Japanese. If you pick a language that another slot already uses, the two slots swap.<br><br>Your text is translated into the other two languages. If it is in none of the three, it is translated into all three. Each language shows up to three translations. When they differ, each one gets a short note such as formal or casual. Each translation has its own \"Copy\" button. The \"More\" button at the right of each language heading adds up to three more translations each time you press it. When there are none left, it shows \"No more\". Japanese translations show the hiragana reading in full-width parentheses after the kanji, for example 冷蔵庫（れいぞうこ）. \"Copy\" leaves the readings out. No readings are added when the original text is Japanese.<br><br>Translation requires Claude Code installed on the computer and signed in with your own Claude account. It uses that account's usage.<br><br>If you enter only an amount and a currency, Trans3 converts it, for example \"15000 JPY\", \"¥15000\" or \"$20\". The currency can be a code, a symbol or a name, before or after the number. A lone ¥ is read as yen, a lone $ as US dollars and a lone 元 as Taiwan dollars. An amount inside a sentence is translated as ordinary text.<br><br>Check the currencies to convert into in the \"Currencies\" submenu. At least 2 must be checked, out of 13 (JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB). JPY / TWD / USD / EUR are checked by default. JPY, KRW and TWD are shown as whole numbers, other currencies with two decimal places. \"Copy\" copies the number only. Rates are fetched when the app opens or when you enter an amount, at most once a day, and need an internet connection. Offline, the last saved rates are used.<br><br>Requires macOS 26 or later. The shortcut needs the Accessibility permission. macOS asks for it the first time you open Trans3: turn on Trans3 in System Settings &gt; Privacy &amp; Security &gt; Accessibility. You do not need to restart the app afterwards. Trans3 starts automatically when you log in. To quit it, choose \"Quit Trans3\" in the menu. Notarized by Apple (Developer ID).<br><br>The source code is on GitHub (github.com/mmmmmmmadman/Trans3) under the MIT License."
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "The Mac and Windows screen recorder MADZINE made for personal use. Screen, mic and computer audio are saved as separate files, and a transcript is written while you record",
          subtitle: "The Mac and Windows screen recorder MADZINE uses itself, free to download",
          platform: "macOS, Windows",
          download: "Download for macOS (DMG)",
          downloadWin: "Download for Windows (installer)",
          requirements: "Requirements",
          requirementsValue: "macOS 26 or later<br>Windows 10 (2004) or later, 64-bit, with a graphics card that supports hardware video encoding",
          caption: "Recording settings, cameras, level meters and transcript",
          intro: "EZ Tuber is the screen recorder MADZINE uses for its own work, available for Mac and Windows. It is free to download.<br><br>It records the entire screen or a single window. With more than one display, you choose which one to record. Video is recorded at the display's native resolution at up to 60 frames per second, with the mouse pointer. Microphone and system audio each have a level meter. The meters also move when you are not recording. On the Mac version, system audio does not include sound from EZ Tuber itself.<br><br>Up to 3 cameras can be recorded at the same time. Each camera is saved as its own video file and starts at the same moment as the screen video. Each camera can be flipped horizontally or vertically.<br><br>Click \"Record\" to start, and click again to stop. The shortcut is ⌘⇧R on Mac, and Ctrl+Shift+R on Windows while the EZ Tuber window is in front. Each recording creates a folder named with the date and time inside the output folder. The output folder is the Desktop by default; change it with \"Choose Folder\". The folder contains a screen-only video with no sound, the microphone audio (mic.wav), the system audio (system.wav), one video for each selected camera, subtitle files (.srt) in the original language, English and Japanese, and a transcript (.txt). If no microphone is selected, there is no mic.wav. The video and the two WAV files start at the same moment, so you can line up their starts in an editing or music app.<br><br>While you record, a transcript is written on your computer. The Mac and Windows versions use different speech recognition (see below). Set the language in the \"Speech Language\" menu; the default is Traditional Chinese. Click any line of the transcript to edit it. The original, English and Japanese lines can all be edited. Edits made after recording update the subtitle and transcript files of the most recent recording.<br><br>English and Japanese translation runs through Claude Code on your computer. It must be installed and signed in with your own Claude account, and it uses that account's usage. During recording, each sentence is sent for translation once it is finished. After you stop, the app waits up to 60 seconds for translations before saving. Lines without a translation appear in the original language in the English and Japanese subtitles. Without Claude Code, recording and the original-language transcript work as usual.<br><br>The interface language can be switched between EN / JP / TW.<br><br>Mac version: The transcript is written by the speech recognition built into macOS. Which languages are available depends on the Mac, and a language may need to be downloaded the first time. Screen and camera videos are .mov files. Requires macOS 26 or later. When the app opens, it asks for the Screen &amp; System Audio Recording and Microphone permissions. After you turn on screen recording, reopen the app. The Mac version is notarized by Apple (Developer ID).<br><br>Windows version: Screen and camera videos are .mp4 files (H.264; screens larger than 4096×2304 use HEVC). The transcript is written by Whisper running on your computer. The speech model (574 MB) is downloaded the first time you click \"Record\", and the status bar shows \"Starting\" with a percentage while it downloads. If the transcript is unavailable (for example, if the model download fails), the app shows an error and records as usual, without subtitle or transcript files for that recording. System audio is recorded from the default output device; if you switch output devices during a recording, it keeps recording from the original device. On Windows 10, a yellow border appears around the screen or window being recorded. Requires Windows 10 (2004) or later, 64-bit, with a graphics card that supports hardware video encoding. If the microphone or camera does not work, open Windows Settings &gt; Privacy &amp; security &gt; Microphone or Camera and allow desktop apps to access it. The installer is not digitally signed, so Windows shows a SmartScreen warning during installation."
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "A conducting tool for band improvisation. Cues and the bars left show up on every member's phone at once",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'Session Guide is a browser tool for conducting band improvisation. Whoever is giving cues builds a short instruction on their phone and sends it. It appears on every player\'s phone at the same moment, along with a count of the bars left.<br><br>One person creates a room and gets a four-character code. Everyone else enters the code to join; no account is needed. Phones connect to each other directly over WebRTC. When joining, each person chooses Conductor or Follow Only, and can switch during the set. Only the person who created the room can change the tempo and time signature or send tempo cues. Without a connection, Local Mode gives you every feature on a single device.<br><br>Set the tempo by hitting the Tap button four times or more; the app averages the last four intervals. Time signatures are 4/4, 3/4, 6/8, 7/8 and 5/4. The metronome shows each beat as a dot, with the first beat in the accent color, and the click sound can be turned on or off. Each device keeps the beat with its own clock and checks its time against the room creator\'s device at regular intervals.<br><br>A cue has four slots: how long, at once or gradually, what, and then what. Only "what" is required. Press Start to send it. With no time set, the cue appears full screen on every phone right away. With "after N bars", the screen counts down the remaining bars; the last bar turns red and blinks, and the cue appears when the count reaches zero. With "gradually over N bars", a progress bar runs across those bars, and a tempo cue moves the tempo gradually over that span. "Then what" can only follow a gradual cue and runs when the progress bar finishes.<br><br>The "what" slot has three groups. Action cells start with SOLO, Back to Head, Ending, Stop and Free, and you can rename, add or delete them. Intensity cells are the numbers 1 to 9 and 100. For tempo, choose Fast or Slow, then 10%, 20%, 30%, x2, x3 or x4.<br><br>There is also a section timeline measured in seconds. The room creator starts and stops it, everyone sees the same position, and it can be shown full screen. Sections, cells, tempo, time signature, sound and colors can be saved and exported to a file. The interface is available in Traditional Chinese, English and Japanese. Where the browser supports it, the screen stays on during the set. The whole app is a single HTML file, and its source can be downloaded from the home screen.',
          features: {
            sync: 'Join with a four-character room code, no account; phones connect directly over WebRTC',
            tap: 'Tap tempo; everyone\'s beat follows',
            meter: 'Five time signatures: 4/4, 3/4, 6/8, 7/8, 5/4',
            metronome: 'Dot metronome with the first beat highlighted; click sound on or off',
            cues: 'Four-slot cues: how long, at once or gradually, what, then what; send with Start',
            ramp: 'Gradual cues show a progress bar over the chosen bars; tempo cues change the tempo along the way',
            roles: 'Join as Conductor or Follow Only, and switch during the set',
            countdown: 'Full-screen countdown of the bars left; the last bar turns red',
            local: 'Local Mode: every feature on one device, no connection',
            timeline: 'Section timeline in seconds; everyone sees the same position',
            saves: 'Save your setup, and export or import it as a file',
            wakelock: 'Keeps the screen on during the set where the browser supports it',
            multilang: 'Interface in Traditional Chinese, English and Japanese'
          }
        },
        watchnext: {
          name: 'WatchNext',
          appstore: 'View on the App Store',
          desc: "Pick a streaming service and a region to see which movies and shows you can watch there",
          platform: 'macOS, iOS',
          intro: 'WatchNext is a movie and TV finder for macOS and iOS. Choose a streaming service and a region, and it lists the movies or shows that service offers there. It covers four services: Apple TV, Netflix, Prime Video and Disney+. There are 120 regions, and the menu only offers the ones where the chosen service is available. The default is Taiwan, and regions you have used recently appear at the top.<br><br>You can switch between movies and TV shows, filter by genre, and sort by title or release date. By default the newest releases come first. The detail page has a plot summary and three buttons. Search on (service name) runs a Google search for the title on that service\'s website. IMDb opens the title\'s IMDb page, and is hidden when no IMDb ID is found. Search Rotten Tomatoes runs a Google search for the original title, year and Rotten Tomatoes. The app itself shows no ratings.<br><br>Add titles to Favorites to keep track of them. Favorites are stored on this device only and do not sync to other devices. Choosing Favorites in the genre menu lists your favorites first, followed by recommendations based on them.<br><br>It works as soon as you open it. You do not need to get or enter any key. The app is in English.<br><br>Built with Swift and SwiftUI. Favorites are stored locally with SwiftData. Movie and TV data comes from TMDB.',
          features: {
            search: 'Four services: Apple TV, Netflix, Prime Video, Disney+',
            genre: 'Movies or TV shows, genre filter, sort by title or release date, newest first by default',
            region: '120 regions, recently used ones at the top',
            favorites: 'Favorites stored on the device, with recommendations based on them',
            multilang: 'The app is in English',
            setup: 'Works right away, no key to get or enter'
          },
          subtitle: "Movie and TV finder",
          supportLink: "Support and Contact",
          privacyLink: "Privacy Policy",
          support: {
            title: "Support",
            contactTitle: "Contact",
            contactBody: "If you have a problem or a suggestion, please contact us by email.",
            faqTitle: "How to Use and FAQ",
            q1: "What do I need to get started?",
            a1: "You do not need to get or enter any key. Open the app, connect to the internet, and choose a streaming service and a region at the top of the screen to list titles.",
            q2: "What is in Settings?",
            a2: "Press the gear icon at the top right of the main screen to open Settings. It shows the iCloud Sync status (Not available; favorites are not synced), the TMDB data provider notice, and an About section with the version number and two links, Support and Privacy, which open the support page and privacy policy on this website. Press Done to close Settings.",
            q4: "How do I find something to watch?",
            a4: "At the top of the screen, choose a streaming service (Apple TV, Netflix, Prime Video, Disney+) and a region, switch between Movies and TV Shows, then choose a genre and a sort order (Title (A-Z), Title (Z-A), Oldest First, Newest First). The default is Newest First, so the latest releases come first. The region menu only lists regions where the selected service is available, with recently used regions at the top. The reset button sets the genre back to All Genres and the sort order back to Newest First. Select a title to open its detail page with the plot summary.",
            q5: "What do the buttons on the detail page open?",
            a5: "<ul><li>Search on (service name): opens a Google search in your browser for the title, limited to that service's website. It does not open the streaming service's app directly.</li><li>IMDb: opens the title's IMDb page in your browser. The button is hidden when TMDB has no IMDb ID for the title.</li><li>Search Rotten Tomatoes: opens a Google search in your browser for the original title, year and rotten tomatoes.</li></ul><p>The app itself shows no ratings.</p>",
            q6: "How do Favorites work?",
            a6: "Press the heart button on a detail page to add or remove a favorite. Press the heart icon at the top right of the main screen to open your Favorites list, where you can switch between Movies and TV Shows. To remove an item, open its menu (right-click on Mac, long-press on iPhone and iPad) and choose Remove. Choosing Favorites in the genre menu lists your favorites first, followed by recommendations based on them. Favorites are stored on this device only and do not sync to other devices.",
            q7: "System requirements",
            a7: "<ul><li>macOS 14 or later</li><li>iOS 17 or later (iPhone), iPadOS 17 or later (iPad)</li><li>Internet connection</li></ul>"
          },
          privacy: {
            title: "Privacy Policy",
            updated: "Last updated: December 20, 2026",
            s1Title: "Overview",
            s1Body: "WatchNext is a movie and TV finder by MADZINE for macOS, iPhone and iPad. This policy explains how WatchNext handles your data. The developer does not operate any servers, and WatchNext does not send any data to the developer.",
            s2Title: "Data Stored on Your Device",
            s2Body: "<p>The following data is stored only on your device:</p><ul><li>Settings: your selected streaming service, region, and recently used regions.</li><li>Favorites: the movies and TV shows you add to Favorites (TMDB ID, title, poster path, year and date added). Favorites are not synced to iCloud or to other devices.</li></ul><p>WatchNext does not collect personal identification information, location data or usage analytics, and has no account system.</p>",
            s3Title: "Third-Party Services",
            s3Body: "<p>WatchNext does not use any third-party analytics, advertising or tracking SDKs. The app connects directly to the following services to get data. Data received by these services is handled under their own privacy policies.</p><h3>TMDB (The Movie Database)</h3><ul><li>Purpose: movie and TV information, genre lists, posters, streaming availability by region, and recommendations.</li><li>The app sends requests to TMDB using a TMDB API key provided by the developer and built into the app. You do not need to provide your own key.</li><li>Data sent: the developer's TMDB API key, selected region, streaming service, movies or TV shows, genre filter and sort order. When you choose Favorites in the genre menu, the TMDB IDs of your favorites are sent to get recommendations. When you open a detail page, the title's TMDB ID is sent to get its IMDb ID.</li><li>Privacy policy: <a href=\"https://www.themoviedb.org/privacy-policy\" target=\"_blank\" rel=\"noopener\">https://www.themoviedb.org/privacy-policy</a></li></ul><h3>Google</h3><ul><li>When you press Search on (service name) on a detail page, WatchNext opens a Google search in your default browser. The search contains the title and the website domain of the selected streaming service, so Google receives the title.</li><li>When you press Search Rotten Tomatoes, WatchNext also opens a Google search in your default browser. The search contains the original title, year and rotten tomatoes.</li><li>The search is performed by your browser and is subject to Google's privacy policy: <a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">https://policies.google.com/privacy</a></li></ul><h3>IMDb</h3><ul><li>When you press IMDb on a detail page, WatchNext opens the title's IMDb page (imdb.com) in your default browser. The app itself does not send any request to IMDb.</li><li>The page is loaded by your browser and is subject to IMDb's privacy policy.</li></ul>",
            s4Title: "Your Control",
            s4Body: "<ul><li>Favorites: press the heart button on a detail page to remove a favorite, or open the menu on an item in the Favorites list (right-click on Mac, long-press on iPhone and iPad) and choose Remove.</li><li>Deleting the app on iPhone or iPad removes all of the data above.</li><li>On Mac, the data above is kept in the app's container folder (~/Library/Containers/com.madzine.WatchNext). Deleting this folder removes it.</li><li>No account is required to use WatchNext.</li></ul>",
            s5Title: "Children's Privacy",
            s5Body: "WatchNext does not collect data from any user, including children. The movie and TV information shown in the app comes from TMDB and may include mature themes.",
            s6Title: "Changes to This Policy",
            s6Body: "If this policy is updated, the revised version will be posted on this page with its update date.",
            s7Title: "Contact",
            s7Body: "If you have any questions about this privacy policy, please email <a href=\"mailto:mmmmmmmadman@yahoo.com.tw\">mmmmmmmadman@yahoo.com.tw</a>."
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "Turns images or video into stop-motion animation, with AI upscaling and frame interpolation",
          platform: 'macOS, Windows',
          intro: 'AnyAni is a stop-motion animation tool. Line up still images to make a video, or import a video, pull frames from it at the FPS you set, and edit them as stop-motion frames.<br><br>Each frame has its own scale (10% to 500%), offset, rotation (0, 90, 180 or 270 degrees) and chroma key. For the chroma key, click a colour in the picture and adjust the tolerance. Between frames you can add a Cut, Fade or Dissolve transition and set its length in frames. FEEDBACK adds an afterimage. On the FEEDBACK lane you set the amount for each frame with nodes: double-click to add a node, drag to adjust it, right-click to delete it. The afterimage is applied on export.<br><br>Image formats: png, jpg, bmp, gif, webp, tiff, tga. Video formats: mp4, mov, avi, mkv, webm, flv, wmv, m4v. FPS goes from 1 to 60. Playback speed goes from -10x to 10x, and negative values play in reverse. The speed only changes the preview, not the exported video. Output size presets: 4K, 1920x1080 (YouTube, X), 1280x720, 1080x1920 (Reels, Shorts, TikTok), 1080x1350 (Instagram feed), 1080x1080 and 640x480, with a portrait / landscape switch.<br><br>AI upscaling uses Real-ESRGAN at 2x or 4x, with a Photo model and an Anime model. The macOS version uses CoreML when available; the Windows version uses ncnn-vulkan. AI frame interpolation uses RIFE (ncnn-vulkan) to multiply the frame count by 2, 4, 8 or 16, and it can be used together with transitions.<br><br>Videos are exported as H.264. On macOS the app uses VideoToolbox hardware encoding first. On Windows it tries NVENC, AMF, QSV and Media Foundation in that order. If none of them works, it uses OpenH264 software encoding. The app is built with Rust and egui, and frames are composited on the GPU with wgpu. The interface is available in English, Japanese and Traditional Chinese.',
          features: {
            videoimport: 'Import a video and pull frames at your FPS to make stop motion (mp4, mov, avi, mkv, webm and more)',
            upscale: 'AI upscaling (Real-ESRGAN, 2x / 4x, Photo / Anime models)',
            rife: 'AI frame interpolation (RIFE, 2x / 4x / 8x / 16x)',
            speed: 'Preview speed from -10x to 10x, including reverse (does not affect export)',
            resolution: 'Size presets (4K / YouTube / Reels / TikTok / Instagram) with a portrait / landscape switch',
            transition: 'Transitions (Cut / Fade / Dissolve, length in frames)',
            chromakey: 'Chroma key (click to pick a colour, adjust the tolerance)',
            transform: 'Per-frame scale, offset and rotation',
            feedback: 'FEEDBACK afterimage: set the amount for each frame with nodes',
            batch: 'Select several frames and edit them together',
            multilang: 'Interface in English / Japanese / Traditional Chinese'
          }
        },
        mado: {
          name: 'MADO',
          desc: "A borderless window that shows a live camera feed or plays a video playlist, with a choice of audio output device",
          platform: 'macOS, Windows',
          download: 'Download for macOS (DMG)',
          downloadWin: 'Download for Windows (installer)',
          manual: 'Manual (EN / JA / ZH)',
          intro: 'MADO is a borderless window for macOS. It has no title bar and shows only the picture: a live camera feed or a video.<br><br>You pick the camera from a list. To load videos, drag the files onto the window. They are added to the end of the playlist and do not replace anything already there. In the playlist you can reorder and remove clips, and flip each clip horizontally or vertically. There are three loop modes: stop at the end of the list, repeat the current clip, or repeat the whole list.<br><br>Drag the picture or the toolbar to move the window. Double-click the picture to toggle fullscreen, and drag the bottom-right corner to resize it. The window can also stay on top of other windows. The down arrow key blacks out the window while the camera or video keeps running, and the up arrow key brings the picture back. Space pauses and resumes playback, and the left arrow key jumps back to the start.<br><br>You can choose which output device plays the video sound, and set the volume. The accent color is set with a hue wheel that has four presets: Coral, Mint, Sky and Violet. Your choice is kept for the next launch.<br><br>The manual is available in English, Japanese and Traditional Chinese.',
          features: {
            borderless: 'Borderless window: drag to move, double-click for fullscreen, resize from the corner, stay on top',
            camera: 'Live camera feed with a choice of camera',
            dragdrop: 'Drag video files in to add them to the end of the playlist',
            playlist: 'Reorder and remove clips in the playlist',
            loop: 'Three loop modes: stop at the end, repeat one, repeat all',
            flip: 'Flip each clip horizontally or vertically',
            audio: 'Choose the audio output device and volume',
            hue: 'Hue wheel for the accent color, with four presets',
            keyboard: 'Keyboard keys for blackout, restore, pause and resume, and back to start',
            multilang: 'Manual in English, Japanese and Traditional Chinese'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "Place characters in your phone browser and a bouncing ball plays each one it hits. The higher a character sits, the higher its note",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'OSC Bounce is a music toy you play in a phone browser, held upright. A ball bounces around the field and makes a sound each time it hits a character. The higher a character sits, the higher its note; notes fall on a pentatonic scale from C3 to C6. Characters on the left or right sound from that side. Drag the four walls inward to make the field smaller, and the ball speeds up.<br><br>There are four characters, SINE, TRI, SAW and PULSE, one for each waveform. You can place up to 16. Pick a character and tap the field to place it. Its panel opens with three faders: LENGTH sets how long the sound lasts, SPACE adds reverb and ECHO adds delay. Drag a character to move it.<br><br>BALL switches between nine balls: steel, glass, marble, gum, tennis, sponge, cotton, watermelon and stone. A big ball can hit several characters at once, small balls are faster, and soft balls sound mellower. Some balls change as you play: cotton shrinks with every hit, stone breaks a character it hits three times in a row, and watermelon splits if it is hit too many times in a short time. The SLIP fader in the BALL panel sets the speed of every ball.<br><br>RANDOM creates a random set of characters, their settings, the ball and the walls. CLEAR removes all characters and moves the walls back to the full field. The palm button switches tilt mode on and off: the ball stops bouncing by itself and rolls as you tilt the phone, faster with a higher SLIP. The ? button at the top opens the instructions and lets you switch between a black or white background and between Chinese, Japanese and English. All sounds are synthesized in real time.<br><br>Character art, hand lettering and logo by OSC兄弟; programming by MADZINE. Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          copyright: 'Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          features: {
            bounce: 'Each hit plays a note: higher spot, higher note; left or right sets the stereo side',
            characters: 'Four characters, SINE / TRI / SAW / PULSE, one per waveform, up to 16 on the field',
            walls: 'Drag the four walls inward; a smaller field makes the ball faster',
            balls: 'Nine balls: steel, glass, marble, gum, tennis, sponge, cotton, watermelon, stone, each with its own size, hardness and sound',
            panel: 'Each character has LENGTH, SPACE and ECHO faders',
            slip: 'SLIP fader sets the speed of every ball',
            random: 'RANDOM: random characters, settings, ball and walls',
            clear: 'CLEAR: removes all characters and resets the walls',
            tilt: 'Palm button: roll the ball by tilting the phone; higher SLIP rolls faster',
            theme: 'Black or white background',
            multilang: 'Interface in Chinese, Japanese and English'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "Patch the random modules you are dealt to make sound. More complex patches hit harder. Fight the computer or players online",
          platform: 'Web',
          launch: 'Launch App',
          intro: 'Modular Fighters is a fighting game that runs in the browser, made mainly for phones held upright. The top of the screen shows the two fighters and their HP. The bottom is a 6U case that gets random modules every round. Drag cables from outputs to inputs. The sound plays as soon as it reaches OUT, so you hear it while you patch.<br><br>Attack power comes from patch complexity: more modules, more cables and more modulation mean more damage. AUTO wires a simple patch for you. Only SEND attacks, and it also gives you a new set of modules. The sound you sent loops as the music, and higher power makes your fighter move faster. The opponent\'s sound plays together with yours.<br><br>There are three ways to play. RANDOM MATCH: enter a player name, then fight the CPU while you wait in the queue. When an opponent is found, you are asked whether to leave the current match; the fight starts once both players accept. Random match results go to the leaderboard, which shows the top 50. CREATE ROOM: give the 4-character code to a friend, who enters it with JOIN ROOM. VS CPU: fight the computer at EASY, NORMAL or HARD.<br><br>Choose from six fighters. The background can be a photo or video from your device, or a photo you take on the spot; it stays on your device. The sound of the whole match is recorded. After KO you can download it as MP3, and download the last patch each player sent as an image. The top right of the home screen switches between Chinese, Japanese and English and has a hue ring for the main colour. The help page switches between a white and a black background.<br><br>Character art and logo by OSC兄弟; programming by MADZINE. Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          copyright: 'Copyright of the character art and logo belongs to OSC兄弟; copyright of the program belongs to MADZINE. Do not reproduce without permission.',
          features: {
            layout: 'Portrait layout: two fighters and their HP on top, random modules below every round',
            patch: 'Drag cables from outputs to inputs; the sound plays as soon as it reaches OUT',
            power: 'Attack power comes from patch complexity: more modules, cables and modulation mean more damage',
            send: 'SEND attacks and gives you new modules; AUTO wires a simple patch for you',
            modules: 'Modules: VCO/LFO, 4-channel mixer, low-pass filter, wavefolder, stereo delay, ADSR, AR, 5-step sequencer, draw modulator',
            net: 'CREATE ROOM: give the 4-character code to a friend, who joins with it',
            random: 'RANDOM MATCH: fight the CPU while in the queue; the match starts once both players accept',
            leaderboard: 'Leaderboard: wins and losses from random matches, top 50',
            cpu: 'VS CPU at three levels: EASY / NORMAL / HARD',
            characters: 'Six fighters to choose from; the background can be a photo or video from your device, or a new photo',
            record: 'The whole match is recorded; after KO, download it as MP3 along with both players\' patches',
            theme: 'White or black background; the hue ring sets the main colour, and your fighter, HP bar and cables follow it',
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
          intro: 'Visual Feedback Machine processes the sound from your microphone in real time in the browser. It was made in collaboration with Liora. There is nothing to install; open the page and use it.<br><br>The microphone goes into a delay with feedback, then into a granular engine and a bandpass filter centered at 750 Hz. "Gratch Mix" sets the balance between the two: at 0 you hear only the delay, at 1 (the default) only the granular and filtered sound.<br><br>There are three modulation sources to choose from. Lorenz uses x, y and z of the Lorenz system. Camera uses the X distance, Y distance and turning angle of outlines in the camera image. Movement compares consecutive camera frames and uses the horizontal position, vertical position and amount of movement.<br><br>These three values go to channels A, B and C. A controls the filter frequency (500 to 1000 Hz) and the grain read position. B controls the delay time. C controls grain size and trigger density. "Chaos Amount" sets the modulation depth. It starts at 0, so raise it to hear any modulation. "Chaos Speed" sets how fast the modulation changes and has no effect in Movement mode.<br><br>Microphone permission is required. Switching to Camera or Movement asks for camera permission and uses the front camera.<br><br>If the feedback gets too strong, lower "Feedback" first and the sound will die away. Its maximum is 0.95, so the loop itself cannot keep growing. If the speakers are feeding back into the microphone, lower "Volume", move the microphone away from the speakers, or use headphones. "Stop" clears the delay; press "Start" to begin again.',
          features: {
            chaos: 'Three modulation sources: Lorenz, camera outlines (Camera), camera movement (Movement)',
            threechannel: 'Three channels modulate filter frequency, delay time and grain settings',
            granular: 'Granular engine: up to 16 grains, each played forward or backward at random. When trigger density is above 0.5, grains may switch to 0.25, 0.5, 2 or 4 times the pitch',
            camera: 'Outline detection with Sobel edge detection and Moore-neighbor contour tracing',
            visual: 'Previews: Lorenz trace (shown after Start), outline scan, movement area and centroid',
            multilang: 'Interface languages: Traditional Chinese / EN / JP'
          },
          launch: 'Launch App'
        },
        vav: {
          name: 'VAV',
          desc: 'A real-time image and sound program for Eurorack that turns camera images into CV',
          intro: 'VAV (Vision-Audio-Visual System for Eurorack) is a real-time image and sound program for modular synths. It runs in Python on macOS, and the source code is on GitHub. It scans along the contours in the image and generates 2 CV signals (SEQ1, SEQ2) and 4 decay envelopes, sent back to Eurorack on outputs 3 to 8 of a DC-coupled audio interface. The image can come from a camera or a video file.<br><br>Sound: 4 audio inputs, each with its own level, are mixed and fed into a processor ported from the Alien4 module for VCV Rack. It has loop recording, slicing, polyphonic playback, a 3-band EQ, stereo delay, reverb and granular synthesis. Lorenz chaos can modulate the delay and the granular section.<br><br>Image: OpenGL draws the 4 audio inputs as waveforms and blends them with the camera image. The image is split into 4 regions by brightness. In V2 you pick a folder, and 4 images or videos from it are chosen at random to fill those regions. Stable Diffusion img2img redraws the image at an interval you set. The Glitch Shader has three effects, Region Tear, Block Shuffle and Scanline Jitter, and their strength follows ENV1 to ENV3.<br><br>Right-click a fader to MIDI Learn it to a MIDI CC. The REC button for loop recording can be mapped to a CC or a note.',
          features: {
            io: 'Camera or video input; CV out to Eurorack through a DC-coupled audio interface',
            audio: '4-input mixer, Alien4 loop recording and slicing, delay, reverb, granular synthesis, chaos modulation',
            visual: 'OpenGL audio waveforms, brightness-based regions, Glitch Shader',
            ai: 'Stable Diffusion img2img redraws the image at a set interval',
            cv: 'Contour scanning makes 2 CV signals and 4 decay envelopes',
            midi: 'Right-click MIDI Learn (CC / Note)'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "A live interpretation web app for talks. It translates the speaker into another language, and you can load notes beforehand so names and terms come out right",
          intro: 'Artist Talk Translator is a live interpretation web page for artist talks and lectures. ElevenLabs Scribe v2 handles speech recognition, and Anthropic\'s Claude handles translation. Each sentence is sent for translation when the speaker pauses for about 1.5 seconds, or after 12 seconds of continuous speech.<br><br>Before the talk, you can load files such as the artist\'s notes, artwork descriptions or a glossary. Several files can be loaded at once, in formats including txt, md, pdf, docx and srt. Translation refers to them for names, artwork titles and terms. Only the first 4000 characters of all files combined are used.<br><br>The language menu has 16 languages. After you set Language A (the main speaker) and Language B, the app works out which of the two each sentence is in and translates it into the other. The speaker and the audience can take turns in different languages. With a third language turned on, each sentence is translated into the other two. The interface is available in Chinese, English and Japanese.<br><br>There is nothing to install; open it in a browser. Supported browsers: Chrome, Safari 14.1 or later, Firefox and Edge on macOS; Chrome, Edge and Firefox on Windows; Chrome and Firefox on Linux; Safari on iOS and iPadOS 14.5 or later; Chrome on Android 8 or later. You need your own ElevenLabs and Anthropic API keys, and usage is billed to those accounts.',
          features: {
            realtime: 'ElevenLabs Scribe v2 speech recognition, Claude translation sentence by sentence',
            preloaded: 'Load several files in advance so names and terms are translated with them in mind (first 4000 characters in total)',
            languages: '16 languages to choose from; translates both ways between the two you pick, with an optional third language',
            ui: 'Interface in Chinese, English and Japanese',
            stability: 'Reconnects automatically up to 6 times, then offers a "Reconnect" button. Falls back to the system default microphone when a mic is plugged or unplugged. Warns when the ElevenLabs balance runs out. Debug log download',
            noinstall: 'Nothing to install; runs in the browser',
            cost: 'Requires your own ElevenLabs and Anthropic API keys; costs depend on usage of those accounts'
          },
          launch: 'Launch App',
          guideTitle: 'How to Use',
          guide: '<h3>Step 1: Get an ElevenLabs API Key</h3><ol><li>Create an account at <a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a></li><li>Go to <a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>Create an API key and copy it</li></ol><h3>Step 2: Get an Anthropic API Key</h3><ol><li>Create an account at <a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a></li><li>Go to <a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a></li><li>Click "Create Key" and copy the key</li></ol><h3>Step 3: Add Anthropic Credits</h3><ol><li>The API key needs prepaid credits, billed separately from a Claude Pro/Max subscription</li><li>Add credits in <a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a></li></ol><h3>Step 4: Setup</h3><ol><li>Paste both API keys into the page</li><li>Choose a model: Claude Haiku 4.5 (default, fastest and cheapest), Claude Sonnet 5 (balanced) or Claude Opus 5 (highest quality). Your choice is remembered</li><li>Choose Language A (main speaker) and Language B. The button between them swaps the two. Turn on a third language if needed</li><li>Optionally, load the artist\'s notes or other files</li></ol><h3>Step 5: Start Translating</h3><ol><li>Click "Start Session"</li><li>Allow microphone access</li><li>The app detects the language of each sentence and translates it into the other</li><li>Click "Stop" to end</li></ol><h3>Notes</h3><ul><li>Requires an internet connection</li><li>API keys are stored unencrypted in this browser. The Anthropic key is sent directly to Anthropic. The ElevenLabs key passes through a MADZINE Cloudflare Worker, which uses it to get a temporary connection token from ElevenLabs</li><li>Only the latest 500 sentences stay on screen, and there is no transcript export. "Download Log" saves a debug log</li></ul>'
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
          online: {
            title: 'Online Version',
            desc: 'Runs in the browser, no installation. Drag with a finger or mouse to push the text aside; on a phone, enable the gyroscope and tilt the screen to make the text drift. Sound can be turned on: glyphs that are pushed sound as sine tones in F Lydian. The camera can also be turned on: a mirrored cutout of the viewer appears, and text flying in front of the face bounces off it.',
            open: 'Open Online Version'
          },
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
          desc: 'Compact Universal Rhythm with one output set per role, isolator, drive and a 16-channel poly output for Portal.',
          feat0: '9 rhythm styles, selectable per role',
          feat1: '4 roles: Timeline, Foundation, Groove, Lead',
          feat2: '8 drum voices (2 per role), plus a third internal-synth GROOVE voice',
          feat3: 'Per-role STYLE, DENSITY, FREQ, DECAY with CV',
          feat4: 'EXT IN per role (voice 1)',
          feat5: 'Master 3-band isolator (LOW/MID/HIGH) and drive',
          feat6: 'Stereo MIX L/R output with SPREAD',
          feat7: '16-channel POLY output for Portal',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Overview</h3>\n<p style="margin-bottom: 1rem;">Compact version of Universal Rhythm with 9 styles and 8-voice drum synthesis. Each of the 4 roles has its own style, density and length and 2 voices, merged into one set of outputs per role. Playback follows the Universal Rhythm AU: a 4-bar phrase with DEVELOP, the playback changes VARIATION, REST, GHOST and ACCENT, and a fill in bar 4. The master section has a 3-band isolator, drive, stereo spread and a 16-channel poly output for Portal. Panel role order from left: FOUNDATION, TIMELINE, GROOVE, LEAD. GROOVE also has a third voice, as in the AU: it plays only on the internal synth, is added to the GROOVE audio output (and so to the mix), follows the GROOVE FREQ, DECAY and MIX, and does not fire the GROOVE gate.</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Roles (2 voices each)</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>TIMELINE</b> (voices 1-2): time-keeping layer. Does not change in DEVELOP or in fills.</li>\n<li><b>FOUNDATION</b> (voices 3-4): low drums.</li>\n<li><b>GROOVE</b> (voices 5-6): mid drums.</li>\n<li><b>LEAD</b> (voices 7-8): embellishments. The fill type follows the LEAD style.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Per-Role Controls</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>: 0-8 (West African, Afro-Cuban, Brazilian, Balkan, Indian, Gamelan, Electronic, Breakbeat, Techno). CV: 1V = 1 style. Changing it generates a new pattern for this role.</li>\n<li><b>DENSITY</b>: 0-90%. A new module starts at TIMELINE 45%, FOUNDATION 10%, GROOVE 40%, LEAD 25%; double-click or Initialize resets it to 0%. CV: 1V = 10%. A change of more than 4%, or setting it to 0, generates a new pattern for this role.</li>\n<li><b>LENGTH</b>: number of steps in one bar, 1-16 (default 16). Every role divides the same bar, so roles with different lengths line up by time. Changing it generates a new pattern for this role.</li>\n<li><b>FREQ</b>: pitch offset, -1 to +1 octave. CV: 1V = 0.2 octave.</li>\n<li><b>DECAY</b>: decay multiplier, 0.2x to 2.0x. CV: 1V = 0.18x.</li>\n<li><b>MIX</b>: internal synth (0%) to external audio (100%), default 0%.</li>\n</ul>\n\n<p style="margin-bottom: 1rem;">Patches saved before this version: Jazz (old style 6) loads as West African, old styles 7-9 load as 6-8, and LENGTH values above 16 load as 16.</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">4-Bar Phrase Playback</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Each role\'s pattern is one bar. Playback repeats a 4-bar phrase built from it, in this order: DEVELOP, then VARIATION, REST, GHOST and ACCENT, then the fill in bar 4.</li>\n<li><b>DEVELOP</b> (fixed amount, no knob): bar 1 plays the pattern as generated; bars 2 and 3 change a little and bar 4 changes most. Hits are added and removed following the rules of the role\'s style generator. TIMELINE does not change; FOUNDATION changes least, then GROOVE, LEAD most.</li>\n<li>VARIATION, REST, GHOST, ACCENT, SWING and FILL work on playback only. Turning them does not generate new patterns.</li>\n<li>The pattern display shows the bar that is playing.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Global Parameters</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>VARIATION</b> (default 0%): moves hits to a neighboring step and copies nearby hits into empty steps. The same settings give the same result.</li>\n<li><b>GHOST</b> (default 0%): adds quiet notes (velocity 35/127) on empty weak steps. The steps that get ghost notes are drawn again each time the phrase starts over.</li>\n<li><b>SWING</b> (default 50%): delays every second step by SWING x 40 ms, at most 0.95 step. It starts once the tempo is known (from the second clock pulse). Only the timing changes.</li>\n<li><b>REST</b> (default 0%): removes whole steps; steps 1, 5, 9 and 13 are removed less often. REST CV adds 10% per volt. The same settings give the same result.</li>\n<li><b>FILL</b> (default 50%): fill amount. The fill ends at the end of bar 4. Fill length: 0 / 25 / 50 / 75 / 100% = 0 / 1 / 2 / 4 / 8 beats, linear in between; fills longer than 4 beats start in bar 3. The value also selects which sourced pattern the style uses, so a higher value does not always give more hits. Role amounts are fixed: TIMELINE 0 (unchanged), FOUNDATION 30%, GROOVE 80%, LEAD 100%. Turning FILL does not draw a new fill; REGEN does.</li>\n<li><b>ACCENT</b> (default 0%): lowers the velocity of hits on weak steps (to half at 100%), so the strong steps stand out.</li>\n<li><b>SPREAD</b> (default 100%): stereo width of MIX L/R.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Fills by Style</h3>\n<p style="margin-bottom: 1rem;">The fill type follows the LEAD role\'s style. A role takes part only when its step count fits the style; otherwise it plays its pattern. Rules and sources: Universal Rhythm paper, chapter 6. The tempo measured from the clock selects the fast forms of some Afro-Cuban and Balkan fills.</p>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>West African</b>: 16 or 12 steps. Échauffement, then a one-bar break.</li>\n<li><b>Afro-Cuban</b>: LEAD only, 16 or 12 steps. Ponche, abanico, cierre and a two-bar tutti. When TIMELINE is not 16 steps or the clave direction cannot be read, only ponche, rim shot and cierre are used. At fast tempos a rim shot replaces the abanico.</li>\n<li><b>Brazilian</b>: 16 or 12 steps. Batucada cut figures; longer fills start earlier, up to a two-bar entry; chamada; paradinha at 12 steps.</li>\n<li><b>Balkan</b>: 7 or 14 steps only. Lead-in strokes before the bar line and a landing.</li>\n<li><b>Indian</b>: 5-12, 15 or 16 steps. Mukhra and tihai.</li>\n<li><b>Gamelan</b>: LEAD at 8 or 16 steps. Angsel figures (Kemong, Jauk).</li>\n<li><b>Electronic</b>: build-up. FOUNDATION drops out and GROOVE moves from half notes to 16th notes (GROOVE at 16 steps); larger fills end with a one-beat break.</li>\n<li><b>Breakbeat</b>: 16 steps. Amen break bars 3 and 4, or a snare roll on GROOVE.</li>\n<li><b>Techno</b>: multiples of 4 steps. Kick lowered or dropped, or GROOVE getting denser; no landing.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Pattern Generation</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>New patterns for all roles, with interlocking between roles: when the module is added, initialized or randomized.</li>\n<li><b>REGEN</b> button or trigger input: new patterns for all four roles and a new fill draw.</li>\n<li>A single role gets a new pattern (and its own new fill draw) when its STYLE or LENGTH changes, or when its DENSITY changes by more than 4% or reaches 0.</li>\n<li>Right-click menu <b>Random Exclusive</b>: roles checked here keep their settings and patterns when the module is randomized.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Clock and Reset</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLOCK</b>: advances the phrase. The first pulse after a reset is bar 1, beat 1. Tempo is measured from the interval between pulses and PPQN.</li>\n<li>Between pulses the position is interpolated with the previous interval and never passes the next pulse, so playback stops when the clock stops.</li>\n<li><b>PPQN</b>: 1 (quarter), 2 (8th) or 4 (16th note), default 4. Right-click menu.</li>\n<li><b>RESET</b> button or input: returns to the start of the phrase.</li>\n<li>Changing LENGTH while playing keeps the time position.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">External Audio</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN</b>: one input per role, used by voice 1 of that role.</li>\n<li><b>VCA</b>: each voice-1 hit opens the input with an envelope; decay = 200 ms x DECAY, shorter for softer hits; level = hit velocity, x1.5 on accented hits.</li>\n<li><b>MIX</b>: crossfades internal synth and external audio. Voice 2 has no external input on the panel, so at MIX 100% voice-2 hits are silent. The GROOVE third voice is internal synth only, so it is also silent at MIX 100%.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master Section</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low / Mid / High</b>: 3 bands split at 250Hz and 4kHz. -1 = band off, 0 = unchanged, +1 = about +12dB.</li>\n<li><b>Master Drive</b>: asymmetric tanh saturation (0-100%) with level compensation and DC blocker. Off below 1%.</li>\n<li>Order on MIX L/R: role pan (SPREAD) → isolator → drive → soft clip (tanh x 5V).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Outputs (merged per role)</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>: sum of the role\'s two voices, soft-limited to ±10V. GROOVE Audio also carries the third voice. A new hit on one voice does not cut the other voice\'s tail.</li>\n<li><b>Gate</b>: 1 ms, 10V trigger for each hit of either voice.</li>\n<li><b>Pitch CV</b>: 1V/Oct, C4 = 0V, from the voice triggered last.</li>\n<li><b>Velocity Envelope</b>: envelope that peaks at velocity x 8V; decay follows DECAY.</li>\n<li><b>MIX L/R</b>: stereo master with role pan, isolator, drive and soft clip.</li>\n<li><b>POLY</b>: 16 channels. TIMELINE 1-4, FOUNDATION 5-8, GROOVE 9-12, LEAD 13-16; each role sends Audio, Gate, Pitch, Velocity Envelope. For Portal.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Technical Specifications</h3>\n<ul style="padding-left: 1.5rem;">\n<li>Module width: 32HP</li>\n<li>Voices: 8 (2 per role)</li>\n<li>Pattern length: 1-16 steps per bar for each role</li>\n<li>Phrase: 4 bars, fill in bar 4</li>\n<li>Isolator crossovers: 250Hz / 4kHz (cascaded 2nd-order Butterworth)</li>\n<li>Poly output: 16 channels (4 roles x 4 signals)</li>\n<li>Processing: 32-bit floating point</li>\n</ul>'
        },
        portal: {
          desc: 'Crossfader for the POLY outputs of two UniRhythm modules, with 3-band isolator, drive, cue output and crossfaded per-role CV.',
          feat0: 'Two 16-channel poly inputs for UniRhythm POLY outputs (deck A and B)',
          feat1: 'Crossfader with 3 curves: Linear, Equal Power, Cut',
          feat2: '3-band isolator (LOW/MID/HIGH); each band can be removed completely',
          feat3: 'Asymmetric tanh drive with DC blocker',
          feat4: 'CUE L/R output, switchable between deck A and B',
          feat5: 'Per-role Gate, Pitch and Vel/Env outputs, crossfaded like the audio',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Overview</h3>\n<p style="margin-bottom: 1rem;">Crossfader for two UniRhythm modules. Patch the POLY output of one UniRhythm into Poly in A and the other into Poly in B. The crossfader blends the role audio of the two decks into Master L/R, and blends the Gate, Pitch and Vel/Env signals of each role in the same way. The master has a 3-band isolator and a drive. CUE L/R plays deck A or deck B without the crossfader, isolator or drive.</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Poly Channel Layout</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Portal reads the channel layout of the UniRhythm POLY output:</li>\n<li><b>Channels 1-4</b>: Timeline (Audio, Gate, Pitch, Vel/Env)</li>\n<li><b>Channels 5-8</b>: Foundation (Audio, Gate, Pitch, Vel/Env)</li>\n<li><b>Channels 9-12</b>: Groove (Audio, Gate, Pitch, Vel/Env)</li>\n<li><b>Channels 13-16</b>: Lead (Audio, Gate, Pitch, Vel/Env)</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Crossfader</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Crossfader</b> (horizontal slider between A and B): 0% = deck A only, 100% = deck B only, default 50%. The slider moves at half the mouse speed.</li>\n<li><b>Cross CV</b>: added to the slider position, 1V = 10%. The result stays within 0-100%.</li>\n<li><b>Crossfader Curve</b> (right-click menu, saved with the patch): Linear, Equal Power (default) or Cut.</li>\n<li><b>Linear</b>: A falls and B rises in a straight line. At the center both play at half level.</li>\n<li><b>Equal Power</b>: total power stays the same. At the center both play at about -3dB.</li>\n<li><b>Cut</b>: below 40%, A stays at full level and B rises from 0 to full. Between 40% and 60%, A fades out and B fades in. Above 60%, B stays at full level and A falls from full to 0. The levels jump at 40% and 60%.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Isolator</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>: band below 250Hz.</li>\n<li><b>MID</b>: band from 250Hz to 4kHz.</li>\n<li><b>HIGH</b>: band above 4kHz.</li>\n<li>Each knob: -1 to +1, default 0. -1 removes the band (shown as Kill), 0 leaves it unchanged, +1 boosts it by about 12dB. On the cut side the level drops slowly at first and faster near -1.</li>\n<li>Crossover filters: 4th-order Linkwitz-Riley (two 2nd-order Butterworth filters in series).</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Drive</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>: 0-100%, default 0%. Off below 1%.</li>\n<li>Asymmetric tanh saturation. The input is raised by up to 3x, and the positive half is shaped more softly than the negative half.</li>\n<li>The output level is lowered as DRIVE goes up, to 2/3 at 100%.</li>\n<li>A 1st-order high-pass at about 10Hz removes the DC offset after the saturation.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Master Output</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Signal flow: role audio of A and B → crossfader → fixed role pan → isolator → drive → soft clip (tanh) → <b>Master L/R</b>, at most ±5V.</li>\n<li>Fixed role pan: Timeline 20% right, Foundation center, Groove 30% left, Lead 40% left. There is no pan control.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Cue</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Cue Out button</b>: click to switch between A and B, default A. The button shows the selected deck.</li>\n<li><b>CUE L/R</b>: role audio of the selected deck with the same fixed role pan and soft clip (at most ±5V). The crossfader, isolator and drive are not applied.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV Outputs</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Gate</b>, <b>Pitch</b>, <b>Vel / Env</b> for each of Timeline, Foundation, Groove and Lead: 12 outputs.</li>\n<li>Each output is deck A and deck B mixed with the same crossfader levels as the audio. At either end of the crossfader you get one deck. In between, Pitch is a weighted sum of both decks, and Gate and Vel/Env from both decks are added at reduced level.</li>\n<li>Panel layout: upper rows Timeline and Groove, lower rows Foundation and Lead.</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">Technical Specifications</h3>\n<ul style="padding-left: 1.5rem;">\n<li>Module width: 8HP</li>\n<li>Inputs: 2 x 16-channel poly, 1 CV</li>\n<li>Outputs: 12 CV, Master L/R, CUE L/R</li>\n<li>Crossfader curves: Linear, Equal Power, Cut</li>\n<li>Isolator crossovers: 250Hz / 4kHz</li>\n<li>Saved with the patch: crossfader curve, panel theme</li>\n</ul>'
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
          count: '6カテゴリ、40モジュール'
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
          intro: 'Vision MOD はリアルタイム映像シンセサイザーです。モジュラーシンセの Complex Oscillator の考え方を映像に使っています。Modifier の素材が動きを与え、Carrier の素材がその動きを受ける映像になります。どちらもカメラ、動画、写真から選べます。背景除去は最初の station でオンにでき、以降の station でも切り抜いた状態が保たれます。<br><br>処理の順番はメインウィンドウ左側のシグナルフロー一覧で決めます。Fundamental Vision は最初の station に固定です。その後ろにモジュールを追加、並べ替え、bypass、削除できます：Stable Diffusion、Chromascope（8 層、各層が 1 つの音声入力に対応）、Minimalize、3D Object、3D Model（OBJ ファイルまたは内蔵の形状）、Particle、Flow Warp、Feedback、Slow Motion、WGSL プラグインを動かす Plugin モジュール（12 個内蔵）。Stable Diffusion 以外は同じモジュールを複数追加でき、それぞれ別の位置につなげます。モジュールごとにブラシマスクがあります。<br><br>映像の輪郭と色を解析し、8 系統の音声入力と 4 つの LFO と合わせてモジュレーション信号を作り、パラメーターを動かします。同じ信号は CV Output からオーディオインターフェース経由で、または MIDI CC として送り出し、外部機器を制御できます。MIDI 対応のフェーダーは MIDI Learn でハードウェアコントローラーに割り当てられます。プロジェクトファイルには全パラメーター、MIDI 割り当て、ブラシマスク、ウィンドウ位置が保存されます。<br><br>macOS 版は Stable Diffusion 1.5、ControlNet、Hyper-SD15 1-step LoRA を使います。Windows 版は CUDA 上の Stream Diffusion を使い、利用できる場合は TensorRT を使います。Mac App Store 版と Windows 版は同じソースコードから作られています。',
          features: {
            pipeline: 'モジュール式シグナルフロー。並べ替えと bypass が自由で、多くのモジュールは複数追加可能',
            modulation: '映像解析、8 系統の音声入力、4 つの LFO によるモジュレーション。MIDI Learn でハードウェアに割り当て',
            ai: 'macOS Stable Diffusion 1.5 / Windows Stream Diffusion',
            effects: 'Chromascope、Minimalize、3D Object、3D Model、Particle、Flow Warp、Feedback、Slow Motion',
            plugin: 'WGSL プラグインモジュール。12 個内蔵、自作プラグインも読み込み可能',
            cvmidi: 'オーディオインターフェースからの CV 出力と MIDI CC 出力で外部機器を制御',
            crossplatform: 'Mac App Store で配信。macOS 版と Windows 版は Rust + wgpu の同じソースコード'
          }
        },
        aubundle: {
          name: 'MADZINE AU Bundle',
          desc: "AUv3 プラグインを 6 つ収めたアプリ。AUv3 対応の音楽アプリで使います",
          platform: 'iOS, iPadOS, macOS',
          appstore: 'App Store で見る',
          intro: 'MADZINE AU Bundle は、6 つの AUv3 プラグインを収めた 1 つのアプリです。インストール後、AUv3 対応のホストアプリで読み込んで使います。ホストには 8 項目が表示されます：MOD HUB（MIDI 版、CV 版）、Universal Rhythm（MIDI 版、内蔵ドラム版）、ChaosTrio、Oscilloscope、theKICK、weiii Documenta Instrument。<br><br>MOD HUB はモジュレーション信号を作ります。シーケンサーは 6 系統です。それぞれに電圧の線を描くと、線はホストの拍に合わせて繰り返され、THRESHOLD まで上がるとエンベロープがトリガーされます。各シーケンサーは 2 つの信号を送ります。CV は描いた電圧、ENV はエンベロープです。ATTACK、DECAY、SHAPE はエンベロープの図形をドラッグして調整します。EUCLID は 1 周を 16 ステップに分け、FILL でトリガーする割合、SHIFT でパターンの回転を決めます。SPEED は /8 から x8 まで、S&amp;H は線を階段状にします。PRESET には SINE、TRIANGLE、SQUARE、SAWTOOTH UP、SAWTOOTH DOWN、S&amp;H の 6 つの形があり、自分で描いた形も保存できます。FOCUS は 1 系統をウィンドウの 60% に拡大します。MIDI 版は CV と ENV を MIDI CC として送ります。CV 版は 12 のオーディオ出力チャンネルから送り、MIDI CC も選べます。どちらの版も CV を MIDI ノートとして送ることができ、SCALE でクオンタイズできます。<br><br>Universal Rhythm はリズムを作ります。Timeline、Foundation、Groove、Lead の 4 つのロールに、合わせて 9 つのボイスがあります。9 種類のスタイルは全ロールにまとめても、ロールごとにも設定できます。STEP EDIT ではステップごとに velocity、probability、decay、ratchet を調整でき、セル単位でロックもできます。MIDI 版は MIDI チャンネル 10 でノートを送ります。内蔵ドラム版は各ボイスにサンプラーがあり、オーディオファイルを読み込んでスライスし、グラニュラー合成で再生できます。MULTI-OUTPUT で各ボイスをホストの別々の出力へ送れます。<br><br>ChaosTrio は 3 つのスロットを持つオーディオエフェクトです。各スロットで DELAY、KARPLUS、weiii Documenta、NONE のいずれかを選びます。DELAY は左右の時間を別々に設定できるステレオディレイで、リバーブを内蔵しています。KARPLUS は入力音で鳴る 24 本の共鳴弦です。weiii Documenta は入力音を録音してスライスに分け、最大 8 ボイスで再生します。5 種類のルーティングで 3 つのスロットのつなぎ方を決めます。スロットごとに DRY WET、PAN、LEVEL と、Lorenz アトラクターによるカオス変調があります。FULL 画面ではスロットをドラッグして入れ替えられます。SIMPLE は 1 つのスロットだけを使います。SLOT 1、2、3 から選べ、残りの 2 つは音を処理しません。<br><br>Oscilloscope は入力音を表示するだけで、音は変えません。パネルは 3 つあります。OSCILLOSCOPE は波形を表示し、トリガーがあります。SPECTRUM は左右チャンネルのスペクトラムを表示し、オーディオファイルを参照カーブとして重ねられます。FOURIER BOX は波形を周波数成分に分けて 3D で表示します。パネルはドラッグで移動できます。<br><br>theKICK はインストゥルメントトラック用のキックドラムシンセで、MIDI ノートで演奏します。PITCH は 20〜200 Hz で、ピッチエンベロープ（FREQ AMT、FREQ DECAY）があります。WAV ファイルをモジュレーションソースとして読み込めます。モードは PHASE MODULATION、RING MODULATION、EXPONENTIAL FM、HARD SYNC の 4 つです。DRIVE、FEEDBACK、4 ポールのローパスフィルター、DECAY、2X OVERSAMPLING スイッチもあります。<br><br>weiii Documenta Instrument はインストゥルメントトラック用のスライスサンプラーで、MIDI ノートで演奏します。WAV ファイルを読み込むと自動でスライスします。KEY MODE が SLICE のときは鍵盤ごとに 1 つのスライスを再生し、PITCH のときは SCAN で選んだスライスを鍵盤の音程で再生します。最大 8 ボイスです。SPEED は -8 倍（逆再生）から 8 倍まで。FEEDBACK、SHAPE、Lorenz カオス変調、MORPH、出力の 3 バンド EQ もあります。<br><br>6 つのプラグインすべてに英語・繁体字中国語・日本語のヘルプモードがあります。オンにすると、ポインターを合わせたコントロールやタップしたコントロールの説明が表示されます。画面は DARK / LIGHT を切り替えられ、色相、彩度、明るさも変えられます。パラメーターはホストでオートメーションできます。',
          features: {
            format: '1 つのアプリに 6 つの AUv3 プラグイン、ホストでは 8 項目として表示',
            modhub: 'MOD HUB：手描きのシーケンサー 6 系統、それぞれに CV と ENV の 2 出力、EUCLID、自分の形も保存できる PRESET（MIDI 版 / CV 版）',
            unirhythm: 'Universal Rhythm：4 ロール、9 ボイス、9 種類のスタイル、ステップごとの velocity / probability / decay / ratchet（MIDI 版 / 内蔵ドラム版）',
            sampler: '内蔵ドラム版サンプラー：オーディオファイル読み込み、スライス、グラニュラー合成再生、ボイスごとの MULTI-OUTPUT',
            chaostrio: 'ChaosTrio：3 スロット、DELAY / KARPLUS / weiii Documenta、5 種類のルーティング、Lorenz カオス変調',
            oscilloscope: 'Oscilloscope：トリガー付き波形表示、参照カーブ付きスペクトラム、FOURIER BOX 3D 表示、音は変えない',
            thekick: 'theKICK：キックドラムシンセ、PITCH 20〜200 Hz、WAV による 4 種類のモジュレーション、MIDI ノートで演奏',
            weiiiinst: 'weiii Documenta Instrument：WAV を自動スライス、SLICE / PITCH の 2 つの鍵盤モード、最大 8 ボイス、MIDI ノートで演奏',
            help: '英語 / 繁体字中国語 / 日本語のヘルプモード',
            theme: 'DARK / LIGHT 画面、色相・彩度・明るさを調整可能',
            automation: 'パラメーターはホストでオートメーション可能'
          },
          tech: {
            format: 'フォーマット',
            platformDetail: 'iOS / iPadOS、macOS（いずれも配信中）',
            requirementLabel: '動作要件',
          requirement: 'macOS 14 以降、または iOS / iPadOS 17 以降。AUv3 対応のホストアプリ'
          }
        },
        decapyramid: {
          name: 'DECA PYRAMID',
          desc: "3D 空間ミキサー。最大 64 トラックを空間に置き、最大 64 の出力に振り分けます",
          subtitle: '3D 空間ミキサー',
          collab: 'Collaborate with HATAKEN',
          platform: 'iPhone / iPad / macOS',
          appstore: 'App Store で見る',
          manual: 'ユーザーマニュアル',
          supportTitle: 'サポートとプライバシー',
          supportLink: 'サポート・お問い合わせ',
          privacyLink: 'プライバシーポリシー',
          requirements: 'システム要件',
          requirementsValue: 'macOS 14 以降 / iOS 17 以降 / iPadOS 17 以降',
          intro: 'DECA PYRAMID は iPhone、iPad、macOS 用の 3D 空間ミキサーで、HATAKEN と共同開発しました。各トラックの音源は空間内に X、Y、Z の位置を持ちます。音源と各出力ポイントの距離で音量が決まり、近いポイントほど大きく鳴ります。最初は 1 トラックで、ADD TRACK で最大 64 トラックまで追加できます。どのトラックも削除でき、最低 1 トラックは残ります。<br><br>出力ポイントは最大 64 個です。初期状態は立方体の 8 つの頂点に置かれた 8 ポイントです。3D 全体表示で EDIT を押すと OUTPUT EDITOR が開き、出力ポイントをドラッグで移動したり、追加・削除したりできます。各ポイントに OUTPUT LEVEL ノブがあります。RESET でポイント 1〜8 を立方体の位置に戻します。各トラックの OUTPUT リストでは、USE チェックボックスで送り先の出力ポイントを選びます。INVERT にチェックしたポイントでは、ALL で送る信号の位相が反転します。<br><br>各トラックには X、Y、Z、XYZ、SEND、ALL のノブと FILTER バーがあります。XYZ は 3 軸を同時に動かします。FILTER は左でローパス、右でハイパスです。ALL は USE でチェックした全出力ポイントへ同じ音量で送り、位置による音量に加算します。LEVEL フェーダーはダブルクリック（iPhone と iPad ではダブルタップ）で 0.7 に戻り、VU メーターは pre と post を表示します。GROUP にチェックしたトラックは、どれか 1 本の LEVEL をドラッグすると、ほかのトラックも比率を保って動きます。<br><br>SEND は各トラックの音を SEND FX（アプリ内の Audio Unit エフェクトチェーン）に送り、処理した音は RETURN から出力ポイントに戻ります。エフェクトにはデバイスにインストール済みの Audio Unit を使います。アプリ自体にエフェクトは付属しません。RETURN には LEVEL と FILTER があり、RETURN TO で戻り先の出力ポイントを選びます。PER OUTPUT にチェックすると、出力ごとに 1 つずつエフェクトが動き、処理した音は同じ出力に戻ります。ALL、GROUP、INDIVIDUAL で、1 つの出力を編集したときにどの出力が連動するかを選びます。<br><br>X、Y、Z の各軸で LFO モードを個別に選べます：MANUAL、SEQUENCER、RANDOM、ROTATE。PAN RECORD を押して 3D 表示で音源をドラッグすると移動パスを記録します。STOP を押すと 3 軸すべてが SEQUENCER に切り替わり、そのパスをループ再生します。<br><br>SAVE、SAVE AS、LOAD でプリセットを保存・読み込みし、RESET ALL でコントロールを初期値に戻します。現在の状態も自動保存されます。歯車横の色見本から ACCENT HUE カラーホイールを開いてインターフェースの色を変え、中央を上下にドラッグして彩度を調整します。<br><br>macOS 版では各出力ポイントと各トラック入力を任意のオーディオデバイスの任意のチャンネルに割り当てられ、複数のインターフェースを同時に使えます。iPhone 版と iPad 版は一度に 1 台のオーディオインターフェースを使います。各トラックの入力チャンネルと各出力ポイントの出力チャンネルは設定で選びます。アプリがバックグラウンドに移っても音は鳴り続けます。iPhone 版は縦向きと横向きに対応し、TRACK、MIXER、OUTPUTS の 3 ページで構成されています。<br><br>設定の LIMITER は、出力がフルスケールを超えたときに全出力を同じ量だけ下げます。iPhone 版と iPad 版には、チャンネルごとに処理する SOFT CLIP もあります。DSP コアは C++17、インターフェースは Swift / SwiftUI で書かれています。',
          captions: {
            macMain: 'macOS：トラックと 3D 全体表示',
            macOutputs: 'macOS：出力ポイント',
            macSettings: 'macOS：設定とオーディオルーティング',
            ipadMain: 'iPad：トラックと 3D 全体表示',
            ipadOutputs: 'iPad：出力ポイント',
            ipadSettings: 'iPad：設定',
            iphoneTrack: 'iPhone：TRACK ページ、1 トラックのコントロール',
            iphoneMixer: 'iPhone：MIXER ページ、各トラックの LEVEL と GROUP',
            iphoneOutputs: 'iPhone：OUTPUTS ページ、3D 全体表示・出力音量・RETURN',
            iphoneEditor: 'iPhone：OUTPUT EDITOR',
            iphoneSettings: 'iPhone：設定'
          },
          support: {
            title: 'サポート',
            contactTitle: 'お問い合わせ',
            contactBody: '問題やご提案がございましたら、メールでご連絡ください。通常 48 時間以内に返信します。',
            faqTitle: 'よくある質問',
            q1: 'オーディオインターフェースを接続するには？',
            a1: 'macOS：ヘッダーの歯車で設定を開き、各出力ポイント（Speaker）と各トラック入力（Track）を任意のデバイスとチャンネルに割り当てます。複数のデバイスを同時に使えます。新しく接続したデバイスは Refresh Devices で一覧に表示されます。<br><br>iPhone / iPad：一度に 1 台のオーディオインターフェースを使います。歯車で設定を開き、Audio Device でデバイス、Input Mapping で各トラックの入力チャンネル、Output Mapping で各出力ポイントの出力チャンネルを選びます。使わないものは None にします。初期状態では、トラック 1〜8 が入力 1〜8、出力ポイント 1〜8 が出力 1〜8 です。',
            q2: '音はどのように各出力ポイントへ振り分けられますか？',
            a2: '音源と各出力ポイントの距離で音量が決まり、近いポイントほど大きく鳴ります。音源が空間の端に近づくと、反対側のポイントは無音まで下がります。振り分けの対象は、そのトラックの USE でチェックした出力ポイントだけです。初期状態は立方体の頂点に置かれた 8 ポイントで、OUTPUT EDITOR で移動・追加・削除でき、最大 64 ポイントです。',
            q3: 'トラックを追加・削除するには？',
            a3: 'ADD TRACK でトラックを追加します（最大 64）。macOS と iPad ではヘッダーにあります。iPhone では TRACK ページのトラック番号の列の末尾にあり、MIXER ページにもあります。各トラックの DELETE は確認後にそのトラックを削除し、後ろのトラックが順に繰り上がります。最低 1 トラックは残ります。',
            q4: '出力ポイントを編集するには？',
            a4: '3D 全体表示で EDIT を押して OUTPUT EDITOR を開きます（iPhone の 3D 全体表示は OUTPUTS ページにあります）。ドラッグで出力ポイントを移動、ADD OUTPUT で追加、ポイントを選んで DELETE OUTPUT で削除します（最低 1 ポイントは残ります）。各ポイントに OUTPUT LEVEL ノブがあります。RESET でポイント 1〜8 を立方体の位置に戻します。各トラックの OUTPUT リストでは USE チェックボックスで送り先の出力ポイントを選びます。',
            q5: '軸ごとの LFO はどう動作しますか？',
            a5: 'トラックの LFO サマリー部分をタップすると LFO ウィンドウが開きます。X、Y、Z の各軸で MANUAL、SEQUENCER、RANDOM、ROTATE を選びます。ALL 行で 3 軸をまとめて設定できます。SPEED は RANDOM と ROTATE、SMOOTH は RANDOM、AMOUNT は MANUAL 以外のモードで使います。SEQUENCER SPEED と HOME は 3 軸共通です。',
            q6: '移動パスを記録するには？',
            a6: 'トラックの PAN RECORD を押すと記録が始まり、ボタンが STOP に変わります。3D 表示で音源をドラッグし、終わったら STOP を押します。3 軸すべてが SEQUENCER に切り替わってループ再生します。すでにパスがあるときに PAN RECORD を押すと、動かした軸だけを書き換えます。CLEAR で記録したパスを消去します。',
            q7: 'トラックの音量を調整するには？',
            a7: 'トラックの LEVEL フェーダーをドラッグします。macOS 版ではトラックの下部、iPad 版ではトラック下半分の右側、iPhone 版では TRACK ページの右側にあります。MIXER ページでは複数トラックのフェーダーを並べて表示します。ダブルクリック（iPhone と iPad ではダブルタップ）で初期値 0.7 に戻ります。',
            q8: '複数のトラックの音量をまとめて調整するには？',
            a8: 'まとめて動かすトラックの GROUP にチェックを入れ、そのうちどれか 1 本の LEVEL をドラッグします。チェックしたほかのトラックも比率を保って動きます。1 本が上端に達すると、グループ全体の上昇が止まります。グループは 1 つです。',
            q9: 'SEND エフェクトを使うには？',
            a9: 'SEND FX パネルを開き（macOS と iPad では SEND のそばのリストアイコンのボタン、iPhone では OUTPUTS ページの SEND FX）、ADD EFFECT でデバイスにインストール済みの Audio Unit エフェクトを選び、トラックの SEND ノブを上げます。アプリ自体にエフェクトは付属しません。エフェクトがないとき、RETURN は無音です。OPEN でエフェクトの操作画面を開きます。エフェクトは 100% wet に設定してください。そうしないと原音が重複します。SEND の PRE にチェックすると LEVEL の前、チェックを外すと LEVEL の後の信号を送ります。RETURN TO でエフェクト音の戻り先の出力ポイントを選びます。',
            q10: '出力ごとにリバーブをかけるには？',
            a10: '<ul><li>SEND FX パネルを開き、PER OUTPUT にチェックを入れます。</li><li>ADD EFFECT でリバーブの Audio Unit を選び、100% wet に設定します。出力ごとに 1 つずつ動き、処理した音は同じ出力に戻ります。</li><li>連動方法を選びます。ALL は 1 つの出力を編集すると全出力が変わります。GROUP は同じグループ（A〜D）の出力が変わります。INDIVIDUAL はその出力だけが変わります。</li><li>出力番号をタップして出力を選び、OPEN でそのエフェクトを編集します。フェーダーで各出力の RETURN 音量を調整します。</li><li>COPY は選んだ出力のエフェクト設定をすべて、全出力または 1 つのグループにコピーします。コピー時にリバーブの残響が短く途切れます。</li><li>RETURN TO でチェックしていない出力ポイントではエフェクトは動きません。</li></ul>',
            q11: '設定を保存・リセットするには？',
            a11: '<ul><li>macOS と iPad では SAVE、SAVE AS、LOAD、RESET ALL がヘッダーにあります。iPhone では MASTER の横の PRESET を押します。</li><li>SAVE は現在のプリセットを上書きします。まだプリセットがないときは名前の入力を求めます。SAVE AS は新しい名前で保存します。</li><li>LOAD は保存済みのプリセットを一覧表示します。タップで読み込み、各行の DELETE で確認後に削除します。iPhone では PRESET ページに一覧が表示されます。</li><li>RESET ALL は確認後、コントロールを初期値に戻し、記録したパスと SEND FX のエフェクトを取り除きます。トラック数、出力ポイントの位置、デバイスとチャンネルの設定、LIMITER と SOFT CLIP はそのまま残り、保存済みのプリセットには影響しません。</li><li>macOS 版のプリセットにはデバイスのルーティングが含まれます。iPhone 版と iPad 版には含まれません。</li></ul>',
            q12: 'LIMITER と SOFT CLIP の違いは？',
            a12: 'どちらも設定の Output Protection にあり、フルスケールを超えた出力を処理します。LIMITER は全出力を同じ量だけ下げるので、出力間のバランスは変わりません。オンのとき約 2 ms のレイテンシーが加わります。初期状態はオフです。SOFT CLIP は iPhone 版と iPad 版だけにあり、チャンネルごとに処理するので、音の大きい出力ほど大きく下がります。初期状態はオンです。同時にオンにできるのは片方だけで、両方オフにもできます。両方オフのとき、フルスケールを超えた信号は歪みます。',
            q13: 'ほかのアプリに切り替えると音は止まりますか？',
            a13: 'iPhone 版と iPad 版はバックグラウンドでも鳴り続け、ほかのアプリの音と同時に再生できます。',
            q14: 'インターフェースの色を変えるには？',
            a14: '歯車横の色見本をクリックすると ACCENT HUE カラーホイールが開きます。外側のリングをドラッグしてアクセントカラーを変えると、各トラックの色も変わります。中央の円を上下にドラッグして彩度を調整します。',
            q15: 'システム要件',
            a15: '<ul><li>macOS 14 以降</li><li>iOS 17 以降（iPhone）</li><li>iPadOS 17 以降（iPad）</li><li>複数の出力ポイントを使うにはマルチチャンネルのオーディオインターフェースが必要です</li><li>SEND FX を使うにはインストール済みの Audio Unit エフェクトが必要です</li></ul>'
          },
          privacy: {
            title: 'プライバシーポリシー',
            updated: '最終更新日：2026 年 12 月 25 日',
            s1Title: '概要',
            s1Body: 'DECA PYRAMID は、MADZINE が HATAKEN と共同開発した 3D 空間ミキサーです。本ポリシーでは、DECA PYRAMID がデータをどのように取り扱うかを説明します。',
            s2Title: 'データ収集',
            s2Body: '<p>DECA PYRAMID は、いかなる個人データも収集、送信、保存しません：</p><ul><li>オーディオ信号はすべてデバイス上で処理されます。録音、アップロード、サーバーへの送信は行いません。</li><li>マイクとオーディオ入力へのアクセスはライブ入力処理のみに使用し、録音は保存しません。</li><li>プリセットと設定はデバイス内に保存され、クラウド同期は使用しません。</li><li>オーディオルーティング設定はデバイス上に保持され、外部に共有されません。</li></ul>',
            s3Title: 'サードパーティサービス',
            s3Body: 'DECA PYRAMID は、サードパーティの分析、広告、トラッキング SDK を一切使用していません。SEND FX では、デバイスにインストール済みの Audio Unit エフェクトを読み込めます。ほかの開発者が提供するエフェクトのデータの取り扱いは、その開発者のプライバシーポリシーに従います。',
            s4Title: 'ユーザーによる管理',
            s4Body: '<ul><li>マイクへのアクセスはいつでもオフにできます。Mac では「システム設定 &gt; プライバシーとセキュリティ &gt; マイク」、iPhone と iPad では「設定 &gt; プライバシーとセキュリティ &gt; マイク」から変更できます。</li><li>プリセットはアプリの設定画面または LOAD の一覧で削除できます。iPhone の一覧は PRESET ページにあります。</li><li>iPhone と iPad では、アプリを削除するとプリセットと設定も削除されます。</li><li>Mac では、プリセットと設定はアプリのコンテナフォルダ（~/Library/Containers/com.madzine.DECAPyramid）に保存されます。このフォルダを削除すると消去されます。</li></ul>',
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
          desc: 'ジャズのコード進行を生成するアプリと AU MIDI プラグイン',
          platform: 'macOS, iOS',
          intro: 'JazzArchitect はジャズのコード進行を生成するソフトウェアです。生成ルールは Rohrmeier（2020）によるジャズ和声の再帰文法にもとづき、確率文脈自由文法（PCFG）でトニック、ドミナント、サブドミナントの機能を段階的に展開してコードにします。文法には ii-V 進行、セカンダリードミナント（V/V）、裏コード（トライトーン代理）、半音アプローチコード、経過減七和音が含まれます。生成後はスタイルに応じて、バックドア代理、コルトレーン・チェンジ、オルタード・ドミナント（b9、#9、#11、b13）を加えます。各コードの長さはリズム文法によって半小節、1 小節、2 小節のいずれかに決まります。<br><br>スタイルのプリセットは Bebop、Cool、Modal、Hard Bop、Post-Bop、Swing、Fusion、Contemporary、Blues の 9 種類です。各スタイルは、規則ごとの使われやすさを決める 15 個のパラメータの組です。8 本のスライダーでこれらを調整でき、動かすと進行が自動で再生成されます。Extension スライダーが中央より上のときは、隣り合うコードの 3 度と 7 度の移動量を計算し、ドミナントを裏コードに替えたほうが移動が小さくなる場合は自動で置き換えます。<br><br>生成後は、一部のコードをロックして残りだけを再生成したり、転回形を変えたり、五線譜上で個々の音をドラッグしたり、コードの順番や長さを変えたりできます。V–I の終止で進行をセクションに分け、リピート記号とコーダを自動で付けます。スタンドアロン版ではエレクトリックピアノ、オルガン、パッドの 3 種類の音色で試聴でき、MIDI ファイルと PDF のコード譜（コード名、ディグリー、五線譜）を書き出せます。<br><br>スタンドアロンアプリと Audio Unit v3 MIDI プラグイン（MIDI プロセッサー）で提供しています。Logic Pro など AU MIDI プラグインに対応したホストでは、ホストのテンポと再生位置に合わせてコードを MIDI ノートとして出力し、別の音源を鳴らします。macOS 14 以降、iOS 17 以降に対応しています。',
          features: {
            pcfg: '確率文法（PCFG）によるジャズのコード進行生成',
            styles: 'Bebop から Contemporary まで 9 種類のスタイルプリセット',
            voicing: '3 度と 7 度の移動量にもとづく裏コードへの自動置き換え',
            synth: 'スタンドアロン版に試聴用のエレピ、オルガン、パッドの 3 音色',
            vector: '代理、ii-V、モーダルインターチェンジなどの確率を 8 本のスライダーで調整',
            pdf: 'MIDI ファイルと PDF コード譜の書き出し'
          }
        },
        complexrhythmer: {
          name: 'ComplexRhythmer',
          desc: '最大 8 トラック、トラックごとに 1 拍のクリック数を設定できるポリリズム・メトロノーム',
          platform: 'macOS, iOS',
          intro: 'ComplexRhythmer は、HTML 版 TriRhythm から移植したポリリズム・メトロノームです。最大 8 トラックを使え、トラックごとに 1 拍で鳴らす回数を設定します（0.5〜16、0.5 刻み）。たとえば 3 トラックを 3、4、5 にすると、3:4:5 のポリリズムになります。各トラックの値の最小公倍数を共通のグリッドとし、各トラックはそのグリッド上で自分の間隔で鳴ります。すべてのトラックは同じ拍から始まります。トラックごとに音量、ミュート（M）、ソロ（S）があります。音は短いサイン波のクリックで、ピッチはトラックごとに固定され、それぞれ異なります。テンポは 30〜300 BPM です。<br><br>下部のタイムラインは独立したクリックトラックです。セクションを最大 32 個追加でき、それぞれに拍子（1 小節 1〜15 拍）と小節数（1〜32）を設定し、拍ごとにアクセントを付けられます。セクションは順番に再生され、ループもできます。Repeat で指定したセクションを複数回繰り返し、Coda で終わりのセクションを指定できます。再生中はタイムライン上のラインが現在位置を示し、各トラックの横の点が発音に合わせて点灯します。<br><br>各トラックとタイムラインは、オーディオインターフェースの別々の出力チャンネル（モノラルまたはステレオペア）に送れます。Mac 版では出力デバイスの選択と、プロジェクトの保存・読み込みができます。Ableton Link に対応し、同じネットワーク上の Link 機器とテンポ、再生・停止を同期できます。',
          features: {
            tracks: '最大 8 トラック、各トラック 1 拍 0.5〜16 回（例 3:4:5）',
            lcm: '各トラックの値の最小公倍数による共通グリッド',
            section: '最大 32 セクションのタイムライン（拍子、小節数、アクセント、Repeat、Coda）',
            playhead: 'タイムラインの再生ラインとトラックごとの発音インジケーター',
            au: 'トラックごとに出力チャンネルを指定',
            link: 'Ableton Link によるテンポと再生・停止の同期'
          }
        },
        edgy: {
          name: 'Edgy',
          appstore: 'App Store で見る',
          desc: "機材を撮影し、写真の上にフェーダーやボタンを置いて MIDI と OSC を送ります。手の動きでも操作できます",
          platform: 'macOS, iOS',
          intro: 'Edgy は macOS と iOS で使えます。シンセやミキサーなどの機材をカメラで撮影するか、手持ちの写真を読み込みます。Edgy が写真の輪郭を見つけ、輪郭に沿ってコントロールを配置します。配置する数や散らばり具合は調整でき、手で追加、移動、削除もできます。<br><br>コントロールは 3 種類です。フェーダーは連続した値を送ります。Trigger はタップするたびに 1 回送ります。Gate は押している間ノートが続き、離すと止まります。各コントロールは MIDI、OSC、CV のどれでも送れ、同時に送ることもできます。MIDI は CC、Note、Pitch Bend から選び、チャンネルと値の範囲を設定します。OSC はアドレスと値の範囲を設定します。CV には Expert Sleepers ES-8 などの DC カップリング対応オーディオインターフェースが必要で、最大 16 チャンネルまで使えます。タッチスクリーンでは複数の指で同時に操作できます。<br><br>ハンドトラッキングには Apple Vision を使い、両手を同時に追跡できます。親指の先をコントロールの上に移動します。フェーダーの値は親指と人差し指の間隔で決まります。指をつまむと Trigger が送られ、Gate はつまんでいる間オンになります。フェーダーは指の間隔が現在の値と一致してから動き始めるので、値が急に飛ぶことはありません。<br><br>Grid モードは最大 10 × 10 マスのグリッドです。各マスを XY Pad、Trigger、Gate のいずれかにできます。XY Pad は X 軸と Y 軸の出力を別々に設定します。<br><br>Theremin モードは両手で演奏します。右手をカメラに近づけると音が高くなります。左手の位置で音量が、指の開き具合で音色が変わります。内蔵シンセが音を鳴らし、同時に MIDI（ノート、ピッチベンド、CC）と CV も送れます。16 種類のスケールとルート音を選んで、音程をスケールに合わせることもできます。<br><br>コントロールの配置はプリセットとして保存でき、書き出しと読み込みもできます。カラーテーマは 10 種類です。',
          features: {
            capture: '写真を撮るか読み込むと、輪郭に沿ってコントロールを配置',
            canvas: 'フェーダー、Trigger、Gate の 3 種類。マルチタッチ対応',
            gesture: 'Apple Vision による両手のハンドトラッキング',
            grid: 'Grid モード：最大 10 × 10 マス。各マスは XY Pad、Trigger、Gate から選択',
            output: 'コントロールごとに MIDI、OSC、CV を出力',
            theremin: 'Theremin モード：両手で音程、音量、音色を操作',
            preset: 'プリセットの保存、書き出し、読み込み',
            themes: '10 種類のカラーテーマ'
          }
        },
        honki: {
          name: 'HONKI',
          desc: "音源とミキサーを内蔵した 8 トラックのシーケンサー。映像も作れます",
          subtitle: '8 トラックシーケンサー兼音源ワークステーション',
          platform: 'iPad / macOS',
          appstore: 'App Store で見る',
          manual: 'ユーザーマニュアル',
          intro: 'HONKI は iPad と macOS で動く 8 トラックのシーケンサーです。トラック 1〜4 はメロディ、5〜8 はドラム。各トラックに 8 つのセグメントがあり、1 セグメントは最長 64 小節です。1 つだけ再生する、指定した範囲を順番に再生する、選んだセグメントからランダムに選ぶ、のどれかを使えます。ノートは Turing machine で生成され、LOCK で繰り返すか変化させるかを決めます。ステップ単位のロックもできます。MAIN の KEYS 鍵盤ではリアルタイム演奏、セグメントへの録音、ステップ入力ができ、MIDI ファイルも読み込めます。画面は MAIN、VOICE、MIXER、UTILITY、PERFORM、VISUAL の 6 ページです。<br><br>メロディトラックには TRACK DELAY があり、トラック全体を 0〜500 ms 遅らせます。SYNC をオンにすると音符単位で、最長 1 BAR まで遅らせます。MIDI、CV、サンプル、AU も一緒に遅れます。VOICE ページで SAVE を押すと、今の音源設定をセグメントに保存でき、そのセグメントに切り替わると音色も切り替わります。AU プラグイン自体、OCT / TUNE、PHYSICAL のモデル選択は保存されません。<br><br>音源はトラックごとに 4 種類から選びます。SYNTH はトラック 1〜5 ではウェーブテーブルオシレーターで、POSITION を左端にするとサイン波になります。トラック 6〜8 では内蔵のドラムシンセです。SAMPLE はスライス（2〜36）、マルチサンプルのパッド（最大 36）、リアルタイム録音、グラニュラー合成に対応します。SYNC LOOP モードではループが BPM に合わせて再生され、各トラックの 8 スロットの MAGAZINE で演奏中にサンプルを入れ替えられます。MULTI の各パッドは TRIGGER、GATE、LOOP、REVERSE から発音方法を選べます。PHYSICAL は Mutable Instruments Rings のレゾネーターを移植したものです。AU は Audio Unit 音源を読み込み、8 つの MACRO ノブで操作します。ドラムトラックには Acoustic キットが内蔵され、ドラムエディターの各レーンは個別にミュートできます。<br><br>MIXER は 8 チャンネルストリップです。各トラックに 3 バンド EQ、サイドチェイン入力付きコンプレッサー、1 つのノブで操作する LPF / HPF、DELAY・REVERB・FX CHAIN の 3 系統のセンドがあります。FX CHAIN は 3 スロットで、それぞれ GRANULAR、KARPLUS、GLITCH から選びます。DELAY の TIME ノブを回すと、テープのようにピッチが滑らかに変わります。MASTER FX には Audio Unit エフェクトを直列につなげます。各トラックから A1、A2、A3 の 3 つの AUX バスへの送り量はそれぞれ独立していて、各バスはモノラルで、オーディオインターフェースの物理出力 1 つに対応します。<br><br>UTILITY には 8 ステージの SEQUENCER、6 つの LFO、4 つの OUTPUT があります。SEQUENCER のカーブと LFO の波形は手で描け、手描きの LFO には S&H か T&H をかけられます。OUTPUT からはオーディオインターフェース経由で CV を出せます。<br><br>PERFORM ではノブ、ボタン、フェーダー、XY パッド、4 方向パッドを自由に配置でき、どの操作子からも MIDI を送れます（チャンネルと CC または NOTE を設定）。下のバーの MOD ボタンで MOD モードに入り、モジュレーションできる操作子をタップすると MOD ROUTE が開き、6 つの LFO、SEQUENCER、8 トラックの DECAY エンベロープをそのパラメーターに加えられます。<br><br>PERFORM 右側の固定パネルには 6 つのタブがあります。GRID はトリガーグリッド、TRACK は 8 トラックの LOCK・DENSITY・DECAY フェーダー、VOICE は選んだトラックの音源をフェーダーで編集、SEND は 8 トラックのセンドと AUX バスのフェーダー、EFFECT はエフェクトと FX CHAIN のパラメーターです。LOOPER はマスター出力（または A1〜A3）を 1・2・4・8 小節録音し、3 バンド EQ と LIVE / LOOP のクロスフェーダーを使えます。SETUP ではパソコンのキーボードのキーを PERFORM の機能に割り当てられ、前のページ・次のページも含みます。キーごとに MOMENTARY か LATCH を選べます。<br><br>VISUAL はカメラ、写真、動画を CHROMASCOPE、PARTICLE、MESH、FEEDBACK の 4 ステーションで加工し、音で動かします。外部ディスプレイに出力でき、Mac 版には専用の出力ウインドウもあります。操作子は MIDI Learn に対応し、MIDI クロックの送受信ができます。外部オーディオを各トラックに入れられ、INPUT COMP で外部入力の遅れを合わせます。CV は CLOCK と RESET のパルスを出力でき、外部の CV クロックと RESET にも追従します。録音は 32-bit float の WAV で、8 トラック、マスター、各トラックの外部入力、A1〜A3 を書き出します。ファイルごとに SETUP でオフにできます。プロジェクトは .honki ファイルで保存し、A-00〜Z-09 のプロジェクトスロットがあります。',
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
          desc: "4 本の手描き CV、オーディオ入力またはサンプラーの最大 8 トラック、ルーパー・ディレイ・Audio Unit エフェクトを備えたマスターを 1 つの画面に",
          subtitle: "ミキサー、サンプラー、手描き CV",
          platform: 'iPad / macOS',
          appstore: "App Store で見る",
          manual: "ユーザーマニュアル",
          intro: "HONKI Experiment は、ミキサー、サンプラー、4 本の手描き CV を 1 つの画面にまとめたアプリです。線を描くと、コントロール電圧として出力され、サンプルを鳴らすエンベロープにもなります。iPad と Mac 用のスタンドアロンアプリです。<br><br>ミキサー：1〜8 トラック。各トラックは INPUT（オーディオインターフェースの 1 チャンネル）または SAMPLER を選べます。各トラックに 3 バンド EQ、サイドチェイン（ソースと深さ）、ゲイン、パン、ミュート、ソロ、レベル、オシロスコープ。オシロスコープを左右にドラッグするとトラックをスクロールできます。<br><br>サンプラー：自分のオーディオファイルを読み込み、波形上で START と END を設定します。PITCH、GAIN、PAN、ONE SHOT または LOOP、REVERSE。VCA で、4 本の手描きエンベロープのどれでサンプルを鳴らすかを選びます。PITCH、GAIN、PAN、START、END はそれぞれ CV 1〜4、ENV 1〜4、RANDOM で変調でき、深さは -100〜100 % です。サンプルは付属していません。<br><br>DRAW CV：4 本の線。指で線を描くと、再生ヘッドがそれを 0〜+10 V の CV として読み取ります。線が THRESHOLD を上向きに超えると、ATTACK と DECAY のエンベロープが始まります。線ごとに /8〜x8 の速度比と、最大 64 ステップのサンプル＆ホールド。EUCLID モードは 16 ステップで、FILL と SHIFT を設定できます。CV とエンベロープをアプリの外へ出力するには、DC カップリング対応のオーディオインターフェースが必要です。<br><br>マスター：MASTER FX：Audio Unit エフェクトのチェーン。クロスフェードと 2 バンド EQ 付きマスタールーパー、CHAOS と S&amp;H 付きディレイ、マスターフィルター、スペクトラムとステレオ相関の表示。<br><br>フレーズ：フレーズ 1〜8 に手描きの線と設定を保存して呼び出せます。再生中に呼び出したフレーズは次の小節から始まります。テンポは 20〜300 BPM。<br><br>録音：SETTING で選んだ各トラックとマスターを、それぞれ 1 つの WAV ファイルに録音します。アプリ画面と VISUAL 出力の動画も録画できます。<br><br>VISUAL：HONKI のリアルタイム映像ページ。カメラ、写真、動画を CHROMASCOPE、PARTICLE、MESH、FEEDBACK に通し、ミキサーの各トラックに反応させます。外部ディスプレイに出力できます。<br><br>コントロール：MIDI ラーン。プロジェクトはファイルとして保存・読み込みでき、自動保存もあります。HUE パネルで画面の色相、彩度、明るさを調整できます。<br><br>Mac 版：すべての操作をマウスまたはトラックパッドで行えます。RECORD を押すたびにフォルダ選択が開き、前回のフォルダから始まります。動画は VISUAL 出力のみを録画します。<br><br>iPadOS 17 以降（横向き）、または Apple シリコン搭載の Mac と macOS 14 以降が必要です。App 内課金なし、サブスクリプションなし。",
          captions: {
            main: "MAIN：4 本の DRAW CV、トラック、MASTER",
            sampler: "SAMPLER：波形とモジュレーションの設定",
            channel: "DRAW CV の EUCLID モードと CHANNEL パネル",
            masterfx: "MASTER FX：Audio Unit エフェクトのチェーン",
            midilearn: "MIDI ラーン：割り当てできる操作子を点線枠で表示",
            setaudio: "SETTING：AUDIO と CV OUTPUT",
            setmixer: "SETTING：MIXER",
            visual: "VISUAL：CHROMASCOPE、PARTICLE、MESH、FEEDBACK",
            mac: "Mac 版のメイン画面",
            macSampler: "Mac 版の SAMPLER",
            macChannel: "Mac 版の CHANNEL パネル"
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
          intro: "Trans3 は Mac のメニューバーで使う翻訳と為替換算のツールです。無料でダウンロードでき、インターフェイスは英語です。<br><br>Command と Option を同時に押して離し、0.4 秒以内にもう一度同じ操作をすると、翻訳ウインドウが開きます。同じ操作か Esc キーで閉じます。メニューバーの Trans3 アイコンから「Open Translator」を選んでも開けます。入力を 0.5 秒止めると翻訳が始まります。Return キーを押すとすぐに翻訳します。<br><br>翻訳する 3 つの言語は、Trans3 メニューの「Language 1」「Language 2」「Language 3」で設定します。選べる言語は 13 種類（繁体字中国語、簡体字中国語、英語、日本語、韓国語、フランス語、ドイツ語、スペイン語、イタリア語、ポルトガル語、タイ語、ベトナム語、インドネシア語）で、初期設定は繁体字中国語、英語、日本語です。ほかの枠で使っている言語を選ぶと、2 つの枠が入れ替わります。<br><br>入力した文章は、ほかの 2 つの言語に翻訳されます。3 つのどれにも当たらない言語で入力すると、3 つすべてに翻訳されます。言語ごとに最大 3 つの訳が表示され、違いがある場合は formal や casual のような短い英語の説明が付きます。訳はそれぞれ「Copy」でコピーできます。各言語の見出しの右にある「More」ボタンを押すたびに、重複しない訳が最大 3 つ追加されます。ほかの訳がなければ「No more」と表示されます。日本語訳では、漢字の後ろに全角括弧でひらがなの読みが付きます（例：冷蔵庫（れいぞうこ））。「Copy」でコピーされる訳文に読みは含まれません。原文が日本語の場合、読みは付きません。<br><br>翻訳には、パソコンに Claude Code がインストールされ、自分の Claude アカウントでログインしている必要があります。翻訳にはそのアカウントの利用枠が使われます。<br><br>金額と通貨だけを入力すると、為替換算になります。例：「15000 JPY」「¥15000」「1.5万円」「$20」。通貨はコード、記号、名前のどれでもよく、数字の前でも後でも構いません。¥ だけなら日本円、$ だけなら米ドル、「元」だけなら台湾ドルとして扱います。文章の中に金額があるときは、文章として翻訳されます。<br><br>換算する通貨は「Currencies」サブメニューでチェックします。最低 2 つ必要で、選べる通貨は 13 種類（JPY / TWD / USD / EUR / GBP / CNY / HKD / KRW / SGD / AUD / CAD / CHF / THB）、初期設定は JPY / TWD / USD / EUR です。日本円、韓国ウォン、台湾ドルは整数、ほかの通貨は小数点以下 2 桁で表示します。「Copy」でコピーされるのは数字だけです。為替レートはアプリを開いたときか金額を入力したときに、1 日 1 回まで取得します。インターネット接続が必要で、オフラインのときは前回保存したレートを使います。<br><br>動作環境は macOS 26 以降です。ショートカットにはアクセシビリティの権限が必要です。初めて開いたときにシステムから確認が出るので、システム設定の「プライバシーとセキュリティ」＞「アクセシビリティ」で Trans3 をオンにしてください。オンにした後、アプリを再起動する必要はありません。Trans3 はログイン時に自動で起動します。終了するにはメニューの「Quit Trans3」を選びます。Apple の公証（Developer ID）済みです。<br><br>ソースコードは GitHub（github.com/mmmmmmmadman/Trans3）で MIT ライセンスのもと公開しています。"
        },
        eztuber: {
          name: "EZ Tuber",
          desc: "MADZINE が自分用に作った Mac と Windows の画面録画アプリ。画面、マイク、パソコンの音を別々のファイルに保存し、録画しながら文字起こしを作ります",
          subtitle: "MADZINE が自分で使う Mac と Windows 用画面録画アプリ、無料ダウンロード",
          platform: "macOS, Windows",
          download: "macOS 版をダウンロード（DMG）",
          downloadWin: "Windows 版をダウンロード（インストーラー）",
          requirements: "動作環境",
          requirementsValue: "macOS 26 以降<br>Windows 10（2004）以降、64 ビット、ハードウェア動画エンコード対応のグラフィックカード",
          caption: "録画設定、カメラ、レベルメーターと文字起こし",
          intro: "EZ Tuber は MADZINE が自分で使うための画面録画アプリで、Mac 版と Windows 版があります。無料でダウンロードできます。<br><br>画面全体か、ひとつのウィンドウを録画できます。ディスプレイが複数あるときは、録画するディスプレイを選べます。映像はディスプレイ本来の解像度、最大毎秒 60 フレームで、マウスポインタも記録されます。マイクとパソコンの音声には、それぞれレベルメーターがあります。メーターは録画していないときも動きます。Mac 版では、パソコンの音声に EZ Tuber 自身の音は含まれません。<br><br>カメラは最大 3 台まで同時に録画でき、1 台ごとに別の動画ファイルとして保存されます。開始時点は画面の動画と同じです。カメラごとに左右または上下を反転できます。<br><br>「収録開始」をクリックすると録画が始まり、もう一度押すと止まります。ショートカットは Mac 版が ⌘⇧R、Windows 版が Ctrl+Shift+R（EZ Tuber のウィンドウが最前面にあるとき）です。録画のたびに、出力フォルダの中に日時を名前にしたフォルダが作られます。出力フォルダの初期設定はデスクトップで、「フォルダを選択」で変えられます。フォルダには、音声のない画面だけの動画、マイク音声（mic.wav）、パソコン音声（system.wav）、選んだカメラごとの動画、元の言語・英語・日本語の字幕ファイル（.srt）、文字起こし（.txt）が入ります。マイクを選んでいないときは mic.wav は作られません。動画と 2 つの WAV は同時に始まるので、編集ソフトや音楽制作ソフトで先頭を揃えるだけで合わせられます。<br><br>録画中はパソコンの中で文字起こしを作ります。Mac 版と Windows 版では使う音声認識が異なります（下記参照）。認識する言語は「話す言語」メニューで設定し、初期設定は繁体字中国語です。文字起こしの行をクリックすると修正できます。元の言語、英語、日本語のどの行も修正できます。録画後に修正すると、直近の録画フォルダの字幕ファイルと文字起こしが更新されます。<br><br>英語と日本語への翻訳は、パソコンの Claude Code を使います。Claude Code がインストールされ、自分の Claude アカウントでログインしている必要があり、そのアカウントの利用枠が使われます。録画中は一文が確定するたびに翻訳に送ります。停止後は、翻訳を最大 60 秒待ってから保存します。翻訳が間に合わなかった行は、英語と日本語の字幕に元の文がそのまま入ります。Claude Code がなくても、録画と元の言語の文字起こしは通常どおり使えます。<br><br>インターフェイスの言語は EN / JP / TW を切り替えられます。<br><br>Mac 版：文字起こしには macOS 内蔵の音声認識を使います。選べる言語は Mac によって異なり、初めて使う言語はダウンロードが必要な場合があります。画面とカメラの動画は .mov です。動作環境は macOS 26 以降です。アプリを開くと「画面とシステムオーディオ録音」とマイクの許可を求められます。画面収録をオンにした後は、アプリを開き直してください。Mac 版は Apple の公証（Developer ID）済みです。<br><br>Windows 版：画面とカメラの動画は .mp4 です（H.264。画面が 4096×2304 を超えるときは HEVC）。文字起こしには、パソコン上で動く Whisper を使います。初めて「収録開始」を押したときに音声モデル（574 MB）をダウンロードし、その間ステータス欄に「準備中」とパーセントが表示されます。文字起こしが使えないとき（モデルのダウンロードに失敗したときなど）は、エラーを表示したうえで通常どおり録画し、その回の字幕ファイルと文字起こしは作られません。パソコンの音声は既定の出力デバイスから録音します。録画中に出力デバイスを切り替えても、元のデバイスから録音を続けます。Windows 10 では、録画中の画面のまわりに黄色い枠が表示されます。動作環境は Windows 10（2004）以降、64 ビットで、ハードウェア動画エンコードに対応したグラフィックカードが必要です。マイクやカメラが使えないときは、Windows の「設定 &gt; プライバシーとセキュリティ」の「マイク」または「カメラ」で、デスクトップアプリのアクセスを許可してください。インストーラーにはデジタル署名がないため、インストール時に Windows の SmartScreen 警告が表示されます。"
        },
        sessionguide: {
          name: 'Session Guide',
          desc: "バンドの即興演奏で使う指揮ツール。合図と残りの小節数が全員のスマホに同時に表示されます",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'Session Guide はバンドの即興演奏を指揮するためのブラウザツールです。合図を出す人がスマホで指示を組み立てて送ると、全員のスマホに同じ指示が同時に表示され、残りの小節数もカウントされます。<br><br>1人がルームを作ると4文字のルームコードが出ます。ほかの人はそのコードを入力して参加します。アカウントは不要です。スマホ同士は WebRTC で直接つながります。参加するときに「キュー可」か「追従のみ」を選び、演奏中にも切り替えられます。テンポと拍子を変えられるのはルームを作った人だけで、テンポを変えるキューもその人だけが送れます。接続しない場合はローカルモードを使えば、1台ですべての機能を使えます。<br><br>テンポは Tap ボタンを4回以上たたいて設定し、直近4回の間隔の平均を使います。拍子は 4/4、3/4、6/8、7/8、5/4 です。メトロノームは1拍ごとに丸が光り、1拍目はアクセントカラーになります。クリック音はオンとオフを切り替えられます。各端末は自分の時計で拍を数え、ルームを作った人の端末と定期的に時刻を合わせます。<br><br>キューは「どれくらい後」「すぐに か 徐々に」「何をする」「その後に何をする」の4つの枠で組み立てます。必須は「何をする」だけで、「スタート」で送ります。時間を選ばなければ、全員の画面にすぐ全画面で表示されます。「N 小節後」を選ぶと残りの小節を全画面でカウントダウンし、最後の1小節は赤く点滅して、ゼロになるとキューが出ます。「N 小節かけて徐々に」を選ぶと進行バーが表示され、テンポのキューならその小節数をかけてテンポが少しずつ変わります。「その後に何をする」は「徐々に」の後にだけ置けて、進行バーが終わった時点で実行されます。<br><br>「何をする」は3つのグループに分かれています。アクションには SOLO、テーマへ、エンディング、停止、フリーが最初から入っていて、名前の変更、追加、削除ができます。強弱は 1 から 9 と 100 の数字です。テンポは「速く」か「遅く」を選んでから、10%、20%、30%、x2、x3、x4 のどれかを選びます。<br><br>ほかに、秒単位のセクションタイムラインがあります。ルームを作った人が開始と停止を操作し、全員が同じ位置を見られます。全画面でも表示できます。セクション、セル、テンポ、拍子、音、色は保存でき、ファイルに書き出すこともできます。表示言語は繁体字中国語、英語、日本語から選べます。ブラウザが対応していれば、演奏中は画面が消えません。アプリ全体が1つの HTML ファイルで、ホーム画面からソースをダウンロードできます。',
          features: {
            sync: '4文字のルームコードで参加、アカウント不要、スマホ同士を WebRTC で直接接続',
            tap: 'タップでテンポを設定、全員の拍が追従',
            meter: '5種類の拍子：4/4、3/4、6/8、7/8、5/4',
            metronome: '丸で拍を表示、1拍目はアクセントカラー、クリック音はオン／オフ可',
            cues: 'キューは4つの枠で組み立て：どれくらい後・すぐに か 徐々に・何をする・その後に何をする。「スタート」で送信',
            ramp: '「徐々に」は指定した小節数のあいだ進行バーを表示、テンポのキューはテンポが少しずつ変わる',
            roles: '参加時に「キュー可」か「追従のみ」を選び、演奏中も切り替え可',
            countdown: '残りの小節を全画面でカウントダウン、最後の1小節は赤',
            local: 'ローカルモード：接続なしで1台ですべての機能を使える',
            timeline: '秒単位のセクションタイムライン、全員が同じ位置を見られる',
            saves: '設定を保存、ファイルへの書き出しと読み込みも可',
            wakelock: 'ブラウザが対応していれば演奏中に画面が消えない',
            multilang: '表示言語は繁体字中国語・英語・日本語'
          }
        },
        watchnext: {
          name: 'WatchNext',
          appstore: 'App Store で見る',
          desc: "配信サービスと地域を選ぶと、そこで見られる映画やドラマが一覧で出ます",
          platform: 'macOS, iOS',
          intro: 'WatchNext は macOS と iOS で使える、映画とドラマを探すアプリです。配信サービスと地域を選ぶと、そのサービスがその地域で配信している映画またはドラマが一覧で表示されます。対応サービスは Apple TV、Netflix、Prime Video、Disney+ の4つです。地域は120あり、メニューには選んだサービスが提供されている地域だけが出ます。初期設定は台湾で、最近使った地域が上に並びます。<br><br>映画とドラマの切り替え、ジャンルでの絞り込み、タイトル・公開日での並べ替えができます。初期設定では公開日の新しい作品が先に並びます。詳細画面にはあらすじと3つのボタンがあります。「Search on（サービス名）」は、そのサービスのサイト内でこの作品を Google 検索します。「IMDb」はこの作品の IMDb ページを開きます（IMDb の ID が見つからない場合は表示されません）。「Search Rotten Tomatoes」は、原題・公開年・Rotten Tomatoes で Google 検索します。アプリ自体は評価を表示しません。<br><br>気になる作品はお気に入りに追加できます。お気に入りはこの端末だけに保存され、ほかの端末とは同期しません。ジャンルメニューで Favorites を選ぶと、お気に入りが先に並び、その後にお気に入りをもとにしたおすすめ作品が並びます。<br><br>開けばすぐに使えます。キーの取得や入力は不要です。画面は英語です。<br><br>Swift と SwiftUI で開発し、お気に入りは SwiftData で端末内に保存しています。映画・ドラマのデータは TMDB から取得しています。',
          features: {
            search: '対応サービス：Apple TV、Netflix、Prime Video、Disney+',
            genre: '映画／ドラマの切り替え、ジャンル絞り込み、タイトル・公開日で並べ替え（初期設定は新しい順）',
            region: '120 地域、最近使った地域が上に並ぶ',
            favorites: 'お気に入りは端末内に保存、お気に入りをもとにしたおすすめも表示',
            multilang: '画面は英語',
            setup: '開けばすぐに使える。キーの取得や入力は不要'
          },
          subtitle: "映画・ドラマ検索アプリ",
          supportLink: "サポート・お問い合わせ",
          privacyLink: "プライバシーポリシー",
          support: {
            title: "サポート",
            contactTitle: "お問い合わせ",
            contactBody: "使用中の問題やご提案は、メールでご連絡ください。",
            faqTitle: "使い方とよくある質問",
            q1: "使い始めるには何が必要ですか？",
            a1: "キーの取得や入力は不要です。アプリを開いてインターネットに接続し、画面上部で配信サービスと地域を選ぶと作品が一覧表示されます。",
            q2: "設定画面には何がありますか？",
            a2: "メイン画面右上の歯車アイコンを押すと設定が開きます。設定には iCloud Sync の状態（Not available と表示され、お気に入りは同期されません）、TMDB のデータ提供元の表記、About 欄のバージョン番号と Support・Privacy の2つのリンクがあり、それぞれこのサイトのサポートページとプライバシーポリシーを開きます。Done を押すと設定が閉じます。",
            q4: "作品の探し方は？",
            a4: "画面上部で配信サービス（Apple TV、Netflix、Prime Video、Disney+）と地域を選び、Movies と TV Shows を切り替え、ジャンルと並び順（Title (A-Z)、Title (Z-A)、Oldest First、Newest First）を選びます。初期設定は Newest First で、公開日の新しい作品が先に並びます。地域メニューには選んだサービスが提供されている地域だけが表示され、最近使った地域が上に並びます。リセットボタンを押すと、ジャンルは All Genres、並び順は Newest First に戻ります。作品を選ぶと詳細画面が開き、あらすじを見られます。",
            q5: "詳細画面のボタンを押すと何が開きますか？",
            a5: "<ul><li>「Search on（サービス名）」：ブラウザで Google 検索が開き、そのサービスのサイト内で作品タイトルを検索します。配信サービスのアプリが直接開くことはありません。</li><li>「IMDb」：ブラウザでこの作品の IMDb ページが開きます。TMDB にこの作品の IMDb の ID がない場合、このボタンは表示されません。</li><li>「Search Rotten Tomatoes」：ブラウザで Google 検索が開き、原題・公開年・rotten tomatoes で検索します。</li></ul><p>アプリ自体は評価を表示しません。</p>",
            q6: "お気に入りの使い方は？",
            a6: "詳細画面のハートボタンで、お気に入りへの追加と解除ができます。メイン画面右上のハートアイコンを押すとお気に入り一覧が開き、Movies と TV Shows を切り替えられます。作品のメニュー（Mac は右クリック、iPhone と iPad は長押し）で Remove を選ぶと削除できます。ジャンルメニューで Favorites を選ぶと、お気に入りが先に並び、その後にお気に入りをもとにしたおすすめ作品が並びます。お気に入りはこの端末だけに保存され、ほかの端末とは同期しません。",
            q7: "動作環境",
            a7: "<ul><li>macOS 14 以降</li><li>iOS 17 以降（iPhone）、iPadOS 17 以降（iPad）</li><li>インターネット接続</li></ul>"
          },
          privacy: {
            title: "プライバシーポリシー",
            updated: "最終更新：2026年12月20日",
            s1Title: "概要",
            s1Body: "WatchNext は MADZINE が開発した、macOS、iPhone、iPad で使える映画・ドラマ検索アプリです。本ポリシーでは、WatchNext がお客様のデータをどのように取り扱うかを説明します。開発者はサーバーを運営しておらず、WatchNext が開発者にデータを送信することはありません。",
            s2Title: "端末に保存されるデータ",
            s2Body: "<p>以下のデータはお客様の端末にのみ保存されます。</p><ul><li>設定：選択した配信サービス、地域、最近使った地域。</li><li>お気に入り：お気に入りに追加した映画とドラマ（TMDB の ID、タイトル、ポスターのパス、公開年、追加日時）。お気に入りは iCloud やほかの端末と同期しません。</li></ul><p>WatchNext は個人を識別する情報、位置情報、利用分析データを収集せず、アカウント機能もありません。</p>",
            s3Title: "サードパーティサービス",
            s3Body: "<p>WatchNext はサードパーティの分析、広告、トラッキング SDK を使用していません。アプリは以下のサービスに直接接続してデータを取得します。これらのサービスが受け取ったデータは、各サービスのプライバシーポリシーに従って取り扱われます。</p><h3>TMDB（The Movie Database）</h3><ul><li>目的：映画・ドラマの情報、ジャンル一覧、ポスター、地域ごとの配信状況、おすすめ作品。</li><li>アプリは、開発者が提供しアプリに組み込まれた TMDB API キーを使って TMDB にリクエストを送信します。お客様ご自身のキーは不要です。</li><li>送信されるデータ：開発者の TMDB API キー、選択した地域、配信サービス、映画またはドラマの別、ジャンルの絞り込みと並び順。ジャンルメニューで Favorites を選ぶと、おすすめ作品を取得するためにお気に入り作品の TMDB の ID が送信されます。詳細画面を開くと、IMDb の ID を取得するためにその作品の TMDB の ID が送信されます。</li><li>プライバシーポリシー：<a href=\"https://www.themoviedb.org/privacy-policy\" target=\"_blank\" rel=\"noopener\">https://www.themoviedb.org/privacy-policy</a></li></ul><h3>Google</h3><ul><li>詳細画面で「Search on（サービス名）」を押すと、WatchNext は既定のブラウザで Google 検索を開きます。検索内容は作品タイトルと選択した配信サービスのサイトのドメインのため、Google は作品タイトルを受け取ります。</li><li>「Search Rotten Tomatoes」を押した場合も、既定のブラウザで Google 検索を開きます。検索内容は原題・公開年・rotten tomatoes です。</li><li>この検索はブラウザが行い、Google のプライバシーポリシーが適用されます：<a href=\"https://policies.google.com/privacy\" target=\"_blank\" rel=\"noopener\">https://policies.google.com/privacy</a></li></ul><h3>IMDb</h3><ul><li>詳細画面で「IMDb」を押すと、WatchNext は既定のブラウザでこの作品の IMDb ページ（imdb.com）を開きます。アプリ自体が IMDb にリクエストを送ることはありません。</li><li>このページはブラウザが読み込み、IMDb のプライバシーポリシーが適用されます。</li></ul>",
            s4Title: "ユーザーによる管理",
            s4Body: "<ul><li>お気に入り：詳細画面のハートボタンで解除するか、お気に入り一覧で作品のメニュー（Mac は右クリック、iPhone と iPad は長押し）を開いて Remove を選びます。</li><li>iPhone または iPad でアプリを削除すると、上記のデータもすべて削除されます。</li><li>Mac では、上記のデータはアプリのコンテナフォルダ（~/Library/Containers/com.madzine.WatchNext）に保存されています。このフォルダを削除するとデータも削除されます。</li><li>WatchNext の利用にアカウント作成は不要です。</li></ul>",
            s5Title: "子どものプライバシー",
            s5Body: "WatchNext は、子どもを含むすべてのユーザーのデータを収集しません。アプリに表示される映画・ドラマの情報は TMDB から取得したもので、成人向けのテーマを含む場合があります。",
            s6Title: "ポリシーの変更",
            s6Body: "本ポリシーを更新した場合、改訂版を更新日とともにこのページに掲載します。",
            s7Title: "お問い合わせ",
            s7Body: "本プライバシーポリシーに関するご質問は、<a href=\"mailto:mmmmmmmadman@yahoo.com.tw\">mmmmmmmadman@yahoo.com.tw</a> までメールでお問い合わせください。"
          }
        },
        anyani: {
          name: 'AnyAni',
          desc: "画像や動画からストップモーション動画を作ります。AI による高解像度化とフレーム補間に対応",
          platform: 'macOS, Windows',
          intro: 'AnyAni はストップモーションアニメーションの制作ツールです。静止画を並べて動画にできるほか、動画を読み込み、設定した FPS でフレームを抜き出して、ストップモーションとして編集できます。<br><br>フレームごとにスケール（10%〜500%）、位置、回転（0・90・180・270 度）、クロマキーを設定できます。クロマキーは画面上で色をクリックして選び、許容範囲を調整します。フレームの間には Cut、Fade、Dissolve のトランジションを入れ、長さをフレーム数で指定できます。FEEDBACK は残像を加える機能です。FEEDBACK レーン上のノードでフレームごとの量を決めます。ダブルクリックで追加、ドラッグで調整、右クリックで削除します。残像は書き出し時に反映されます。<br><br>読み込める画像形式は png、jpg、bmp、gif、webp、tiff、tga、動画形式は mp4、mov、avi、mkv、webm、flv、wmv、m4v です。FPS は 1〜60。再生速度は -10〜10 倍で、マイナスは逆再生です。速度はプレビューだけに使われ、書き出す動画には影響しません。出力解像度のプリセットは 4K、1920x1080（YouTube、X）、1280x720、1080x1920（Reels、Shorts、TikTok）、1080x1350（Instagram フィード）、1080x1080、640x480 で、縦と横を切り替えられます。<br><br>AI 高解像度化は Real-ESRGAN を使い、2 倍か 4 倍、Photo と Anime の 2 つのモデルから選べます。macOS 版は CoreML を優先して使い、Windows 版は ncnn-vulkan を使います。AI フレーム補間は RIFE（ncnn-vulkan）でフレーム数を 2・4・8・16 倍にでき、トランジションと併用できます。<br><br>書き出しは H.264 の動画です。macOS では VideoToolbox のハードウェアエンコードを優先します。Windows では NVENC、AMF、QSV、Media Foundation の順に試します。どれも使えない場合は OpenH264 のソフトウェアエンコードを使います。Rust と egui で開発し、フレームの合成は wgpu で GPU 上で行います。インターフェースは英語、日本語、繁体字中国語に対応しています。',
          features: {
            videoimport: '動画を読み込み、FPS に合わせてフレームを抜き出してストップモーションに（mp4、mov、avi、mkv、webm など）',
            upscale: 'AI 高解像度化（Real-ESRGAN、2x / 4x、Photo / Anime モデル）',
            rife: 'AI フレーム補間（RIFE、2x / 4x / 8x / 16x）',
            speed: 'プレビューの再生速度 -10〜10 倍、逆再生も可（書き出しには影響しない）',
            resolution: '解像度プリセット（4K / YouTube / Reels / TikTok / Instagram）、縦横切り替え',
            transition: 'トランジション（Cut / Fade / Dissolve、フレーム数を指定）',
            chromakey: 'クロマキー（クリックで色を選択、許容範囲を調整）',
            transform: 'フレームごとのスケール、位置、回転',
            feedback: 'FEEDBACK 残像：ノードでフレームごとの量を設定',
            batch: '複数のフレームを選んでまとめて調整',
            multilang: 'インターフェース：英語 / 日本語 / 繁体字中国語'
          }
        },
        mado: {
          name: 'MADO',
          desc: "枠のないウィンドウでカメラ映像や動画のプレイリストを表示します。音声の出力先を選べます",
          platform: 'macOS, Windows',
          download: 'macOS 版をダウンロード（DMG）',
          downloadWin: 'Windows 版をダウンロード（インストーラー）',
          manual: '説明書（英・日・中）',
          intro: 'MADO は macOS 用の枠のないウィンドウです。タイトルバーはなく、映像だけが表示されます。カメラのライブ映像か、動画を映します。<br><br>カメラは一覧から選べます。動画はファイルをウィンドウにドラッグして読み込みます。読み込んだ動画はプレイリストの最後に追加され、すでにある項目は置き換えられません。プレイリストでは並び替えと削除ができ、動画ごとに左右反転と上下反転を設定できます。ループは「リストの最後で止まる」「今の動画を繰り返す」「リスト全体を繰り返す」の 3 種類です。<br><br>映像かツールバーをドラッグするとウィンドウが動きます。映像をダブルクリックするとフルスクリーンになり、右下の角をドラッグするとサイズが変わります。ウィンドウを常に最前面に表示することもできます。下矢印キーで画面が黒くなり（カメラや動画は動いたままです）、上矢印キーで元に戻ります。スペースキーで一時停止と再開、左矢印キーで先頭に戻ります。<br><br>動画の音声をどの出力デバイスから鳴らすかを選べ、音量も調整できます。アクセントカラーは色相環で設定でき、Coral、Mint、Sky、Violet の 4 つのプリセットがあります。選んだ色は次に起動したときも残ります。<br><br>説明書は英語、日本語、繁体字中国語の 3 言語です。',
          features: {
            borderless: '枠のないウィンドウ：ドラッグで移動、ダブルクリックでフルスクリーン、角でサイズ変更、常に最前面',
            camera: 'カメラのライブ映像。カメラは選択可能',
            dragdrop: '動画ファイルをドラッグすると、プレイリストの最後に追加',
            playlist: 'プレイリストで並び替えと削除',
            loop: 'ループは 3 種類：最後で停止、1 本リピート、全体リピート',
            flip: '動画ごとに左右反転、上下反転',
            audio: '音声の出力デバイスと音量を選択',
            hue: '色相環でアクセントカラーを設定。プリセットは 4 つ',
            keyboard: 'キーボードで暗転、復帰、一時停止と再開、先頭に戻る',
            multilang: '説明書は英語、日本語、繁体字中国語'
          }
        },
        oscbounce: {
          name: 'OSC Bounce',
          desc: "スマホのブラウザでキャラクターを置くと、跳ねるボールが当たるたびに音が鳴ります。高い位置に置くほど高い音になります",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'OSC Bounce はスマホのブラウザで遊ぶ音楽のおもちゃで、縦向きの画面で操作します。ボールがフィールドの中を跳ね回り、キャラクターに当たるたびに音が鳴ります。高い位置に置いたキャラクターほど高い音になり、音は C3 から C6 までのペンタトニックスケールにそろえられます。左右の位置によって、音も左や右から聞こえます。四方の枠を内側にドラッグしてフィールドを狭めると、ボールが速くなります。<br><br>キャラクターは SINE、TRI、SAW、PULSE の4種類で、それぞれ1つの波形に対応しています。最大16個まで置けます。キャラクターを選んでフィールドをタップすると配置され、調整パネルが開きます。パネルには「のびる」「ひびき」「やまびこ」の3本のフェーダーがあり、音の長さ、残響、エコーを調整します。置いたキャラクターはドラッグで動かせます。<br><br>BALL では9種類のボール（スチール、ガラス、ビーだま、ガム、テニス、スポンジ、わた、スイカ、いし）に替えられます。大きいボールは一度に何人ものキャラクターを鳴らし、小さいボールは速く、やわらかいボールはまろやかな音になります。遊んでいるうちに変化するボールもあります。わたは当たるたびに小さくなり、いしは同じキャラクターに3回続けて当たるとそのキャラクターを壊し、スイカは短い時間にたくさん当たると割れます。BALL パネルの「すべり」フェーダーで、すべてのボールの速さを変えられます。<br><br>RANDOM はキャラクター、その設定、ボール、枠をランダムに作り直します。CLEAR は置いたキャラクターをすべて消し、枠をフィールド全体に戻します。手のひらボタンで傾きモードを切り替えます。オンにするとボールは自分では跳ねず、スマホを傾けて転がします。すべりが大きいほど速く転がります。上部の ? ボタンで遊び方の説明を開き、背景の白黒と、中国語・日本語・英語を切り替えられます。音はすべてプログラムがその場で合成しています。<br><br>キャラクターのイラスト、手描き文字、ロゴは OSC兄弟、プログラムは MADZINE が制作。キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          copyright: 'キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          features: {
            bounce: 'ボールが当たると音が鳴り、高い位置ほど高い音。左右の位置で音の聞こえる側が変わる',
            characters: '4種類のキャラクター SINE / TRI / SAW / PULSE、それぞれ1つの波形、最大16個',
            walls: '四方の枠を内側にドラッグ、フィールドが狭いほどボールが速い',
            balls: '9種類のボール：スチール、ガラス、ビーだま、ガム、テニス、スポンジ、わた、スイカ、いし。大きさ、かたさ、音がそれぞれ違う',
            panel: '各キャラクターに「のびる」「ひびき」「やまびこ」のフェーダー',
            slip: '「すべり」フェーダーで、すべてのボールの速さを調整',
            random: 'RANDOM：キャラクター、設定、ボール、枠をランダムに作り直す',
            clear: 'CLEAR：キャラクターをすべて消し、枠をフィールド全体に戻す',
            tilt: '手のひらボタン：スマホを傾けてボールを転がす。すべりが大きいほど速い',
            theme: '黒背景／白背景の切り替え',
            multilang: '表示言語は中国語・日本語・英語'
          }
        },
        modularfighters: {
          name: 'Modular Fighters',
          desc: "配られたモジュールをつないで音を作ります。複雑につなぐほど攻撃が強くなり、CPU やオンラインの相手と対戦できます",
          platform: 'Web',
          launch: 'アプリを開く',
          intro: 'Modular Fighters はブラウザで遊ぶ対戦ゲームで、スマホの縦持ちでの操作を主にしています。画面の上半分は二人のキャラクターと HP、下半分は毎回ランダムなモジュールが入る 6U ケースです。出力ジャックから入力ジャックへケーブルをドラッグします。OUT につながるとすぐ音が鳴るので、つなぎながら聴けます。<br><br>攻撃力はパッチの複雑さで決まります。モジュール、ケーブル、モジュレーションが多いほどダメージが大きくなります。AUTO はかんたんなパッチをつないでくれます。攻撃は SEND を押したときだけで、同時に新しいモジュールに入れ替わります。送った音はループして音楽になり、攻撃力が高いほどキャラクターの動きが速くなります。相手の音はあなたの音と一緒に鳴ります。<br><br>遊び方は 3 つあります。ランダム対戦：プレイヤー名を入力し、順番待ちの間は CPU と対戦します。相手が見つかると今の試合を抜けるか確認され、両者が受けると対戦が始まります。ランダム対戦の勝敗はランキングに記録され、上位 50 人が表示されます。ルーム作成：4 文字のコードを友だちに伝え、友だちは参加からコードを入力します。CPU 対戦：難易度はかんたん、ふつう、むずかしいの 3 段階です。<br><br>キャラクターは 6 人から選べます。背景には端末内の写真や動画、その場で撮った写真を使えます。背景は端末の外に送信されません。試合の音は全部録音され、KO のあとに MP3 でダウンロードできます。両者が最後に送ったパッチも画像でダウンロードできます。ホーム画面の右上で中国語・日本語・英語を切り替え、色相リングでメインカラーを変えられます。遊び方の画面で黒背景／白背景を切り替えられます。<br><br>キャラクターのイラストとロゴは OSC兄弟、プログラムは MADZINE が制作。キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          copyright: 'キャラクター画像とロゴの著作権は OSC兄弟、プログラムの著作権は MADZINE に帰属します。無断転載を禁じます。',
          features: {
            layout: '縦画面：上に二人のキャラクターと HP、下に毎回ランダムなモジュール',
            patch: '出力ジャックから入力ジャックへケーブルをドラッグ、OUT につながるとすぐ音が鳴る',
            power: '攻撃力はパッチの複雑さで決まる：モジュール、ケーブル、モジュレーションが多いほどダメージが大きい',
            send: 'SEND で攻撃し、新しいモジュールに入れ替わる。AUTO はかんたんなパッチをつないでくれる',
            modules: 'モジュール：VCO/LFO、4ch ミキサー、ローパスフィルター、ウェーブフォルダー、ステレオディレイ、ADSR、AR、5 ステップシーケンサー、手描きモジュレーター',
            net: 'ルーム作成：4 文字のコードを友だちに伝え、コードで参加してもらう',
            random: 'ランダム対戦：順番待ちの間は CPU と対戦、相手が見つかり両者が受けると対戦開始',
            leaderboard: 'ランキング：ランダム対戦の勝敗を記録、上位 50 人を表示',
            cpu: 'CPU 対戦、難易度は 3 段階',
            characters: 'キャラクターは 6 人から選択。背景には端末内の写真や動画、その場で撮った写真を使える',
            record: '試合の音を全部録音、KO のあとに MP3 と両者のパッチ画像をダウンロード',
            theme: '黒背景／白背景の切り替え。色相リングでメインカラーを変えると、自分のキャラクター、HP バー、ケーブルの色も変わる',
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
          intro: 'Visual Feedback Machine は、マイクの音をブラウザでリアルタイムに加工するツールです。Liora とのコラボレーションです。インストールは不要で、ページを開けば使えます。<br><br>マイクの音はフィードバック付きのディレイを通り、グラニュラーとバンドパスフィルター（中心 750 Hz）に送られます。「Gratch ミックス」で両者のバランスを決めます。0 ではディレイの音だけ、1（初期値）ではグラニュラーとフィルターを通った音だけになります。<br><br>変調のソースは 3 種類から選べます。Lorenz はローレンツ方程式の x、y、z を使います。Camera はカメラ映像の輪郭の X 距離、Y 距離、曲がる角度を使います。Movement は前後のフレームの差から、動いた位置の左右、上下、動きの量を使います。<br><br>この 3 つの値は A、B、C の 3 チャンネルに送られます。A はフィルターの周波数（500〜1000 Hz）とグレインの読み出し位置、B はディレイタイム、C はグレインサイズとトリガー密度を動かします。「カオス量」は変調の深さです。初期値は 0 なので、上げないと変調はかかりません。「カオス速度」は変調の変化の速さで、Movement モードでは効きません。<br><br>マイクの許可が必要です。Camera か Movement に切り替えるとカメラの許可を求められ、前面カメラを使います。<br><br>フィードバックが強くなりすぎたら、まず「フィードバック」を下げてください。音は次第に小さくなります。最大値は 0.95 なので、ループ自体が増え続けることはありません。スピーカーの音がマイクに戻っている場合は、「音量」を下げる、マイクをスピーカーから離す、ヘッドフォンを使う、のどれかを試してください。「ストップ」でディレイが消え、「スタート」でやり直せます。',
          features: {
            chaos: '変調ソースは 3 種類：Lorenz、カメラの輪郭（Camera）、カメラの動き（Movement）',
            threechannel: '3 チャンネルでフィルター周波数、ディレイタイム、グレインの設定を変調',
            granular: 'グラニュラー：最大 16 グレイン、再生方向はランダムに順方向か逆方向。トリガー密度が 0.5 を超えると、ピッチがランダムに 0.25、0.5、2、4 倍に変わることがあります',
            camera: '輪郭検出は Sobel エッジ検出と Moore 近傍輪郭追跡',
            visual: 'プレビュー：Lorenz の軌跡（スタート後に表示）、輪郭スキャン、動いた領域と重心',
            multilang: 'インターフェイスの言語：繁中 / EN / JP'
          },
          launch: 'アプリを開く'
        },
        vav: {
          name: 'VAV',
          desc: 'Eurorack 向けのリアルタイム映像・音声プログラム。カメラ映像から CV を作ります',
          intro: 'VAV（Vision-Audio-Visual System for Eurorack）はモジュラーシンセ向けのリアルタイム映像・音声プログラムです。macOS 上の Python で動き、ソースコードは GitHub で公開しています。映像の輪郭に沿ってスキャンし、2 系統の CV（SEQ1、SEQ2）と 4 系統の Decay Envelope を作り、DC-coupled オーディオインターフェースの出力 3〜8 から Eurorack に返します。映像の入力はカメラか動画ファイルです。<br><br>音声：4 系統の音声入力をそれぞれの音量で混ぜ、VCV Rack の Alien4 モジュールから移植したプロセッサーに送ります。ループ録音、スライス、ポリフォニック再生、3 バンド EQ、ステレオディレイ、リバーブ、グラニュラー合成を備えます。Lorenz chaos でディレイとグラニュラー合成を変調できます。<br><br>映像：OpenGL で 4 系統の音声入力を波形として描き、カメラ映像と重ねます。映像は明るさで 4 つの領域に分かれます。V2 ではフォルダーを選ぶと、その中から 4 つの画像か動画がランダムに選ばれ、各領域を埋めます。Stable Diffusion img2img は設定した間隔で映像を描き直します。グリッチシェーダーには Region Tear、Block Shuffle、Scanline Jitter の 3 種類があり、強さは ENV1〜ENV3 に連動します。<br><br>フェーダーは右クリックで MIDI Learn し、MIDI CC に割り当てられます。ループ録音の REC ボタンは CC かノートに割り当てられます。',
          features: {
            io: 'カメラまたは動画を入力、DC-coupled オーディオインターフェースで Eurorack へ CV 出力',
            audio: '4 系統入力のミキサー、Alien4 のループ録音とスライス、ディレイ、リバーブ、グラニュラー合成、Chaos 変調',
            visual: 'OpenGL による音声波形、明るさによる領域分け、グリッチシェーダー',
            ai: 'Stable Diffusion img2img で設定した間隔ごとに映像を描き直し',
            cv: '輪郭スキャンで 2 系統の CV と 4 系統の Decay Envelope を生成',
            midi: '右クリックで MIDI Learn（CC / Note）'
          }
        },
        artisttalktranslator: {
          name: 'Artist Talk Translator',
          desc: "トークイベント用の同時通訳ウェブアプリ。話し手の言葉を別の言語に訳します。原稿を先に読み込めば、固有名詞も正しく訳せます",
          intro: 'Artist Talk Translator は、アーティストトークや講演のための同時通訳ウェブページです。音声認識に ElevenLabs Scribe v2、翻訳に Anthropic の Claude を使います。話し手が約 1.5 秒止まるか、12 秒続けて話すと、その一文を翻訳に送ります。<br><br>始める前に、原稿、作品説明、用語集などのファイルを読み込めます。複数のファイルを一度に読み込め、txt、md、pdf、docx、srt などの形式に対応しています。翻訳では、その内容を参考に人名、作品名、用語を訳します。使われるのは全ファイル合わせて最初の 4000 文字までです。<br><br>言語メニューには 16 言語があります。言語 A（メインの話し手）と言語 B を設定すると、一文ごとにどちらの言語かを判定し、もう一方に訳します。話し手と質問者が交互に別の言語で話しても使えます。3 つ目の言語をオンにすると、ほかの 2 言語に同時に訳します。インターフェイスは中国語、英語、日本語に切り替えられます。<br><br>インストールは不要で、ブラウザで開いて使います。対応ブラウザ：macOS の Chrome、Safari 14.1 以降、Firefox、Edge／Windows の Chrome、Edge、Firefox／Linux の Chrome、Firefox／iOS・iPadOS 14.5 以降の Safari／Android 8 以降の Chrome。自分の ElevenLabs と Anthropic の API キーが必要で、料金はそれぞれのアカウントにかかります。',
          features: {
            realtime: 'ElevenLabs Scribe v2 で音声認識、Claude で一文ずつ翻訳',
            preloaded: '複数のファイルを事前に読み込み、固有名詞の翻訳に反映（合計で最初の 4000 文字まで）',
            languages: '16 言語から選択。選んだ 2 言語の間で自動判定して双方向に翻訳。3 つ目の言語も追加可能',
            ui: 'インターフェイスは中国語、英語、日本語',
            stability: '切断時は最大 6 回まで自動再接続し、その後は「再接続」ボタンで再接続。マイクの抜き差し時はシステムの既定のマイクに切り替え。ElevenLabs の残高不足を通知。デバッグ用ログのダウンロード',
            noinstall: 'インストール不要、ブラウザで動作',
            cost: '自分の ElevenLabs と Anthropic の API キーが必要。料金は各アカウントの利用量による'
          },
          launch: 'アプリを起動',
          guideTitle: '使用方法',
          guide: '<h3>ステップ1：ElevenLabs APIキーの取得</h3><ol><li><a href="https://elevenlabs.io" target="_blank" style="color:var(--color-primary)">elevenlabs.io</a> でアカウントを作成</li><li><a href="https://elevenlabs.io/app/settings/api-keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a> を開く</li><li>API キーを作成してコピー</li></ol><h3>ステップ2：Anthropic APIキーの取得</h3><ol><li><a href="https://console.anthropic.com" target="_blank" style="color:var(--color-primary)">console.anthropic.com</a> でアカウントを作成</li><li><a href="https://console.anthropic.com/settings/keys" target="_blank" style="color:var(--color-primary)">Settings &gt; API Keys</a> を開く</li><li>「Create Key」をクリックし、キーをコピー</li></ol><h3>ステップ3：Anthropicクレジットの追加</h3><ol><li>API キーにはプリペイドのクレジットが必要です。Claude Pro/Max のサブスクリプションとは別に課金されます</li><li><a href="https://console.anthropic.com/settings/billing" target="_blank" style="color:var(--color-primary)">Settings &gt; Billing</a> でクレジットを追加</li></ol><h3>ステップ4：設定</h3><ol><li>ページに 2 つの API キーを貼り付け</li><li>モデルを選択：Claude Haiku 4.5（初期設定、最速で最も安い）、Claude Sonnet 5（バランス）、Claude Opus 5（最高品質）。選んだモデルは記憶されます</li><li>言語 A（メインの話し手）と言語 B を選択。間のボタンで入れ替えられます。必要なら 3 つ目の言語をオン</li><li>必要に応じて原稿などのファイルを読み込み</li></ol><h3>ステップ5：翻訳開始</h3><ol><li>「セッション開始」をクリック</li><li>マイクへのアクセスを許可</li><li>一文ごとに言語を判定し、もう一方の言語に翻訳</li><li>「停止」をクリックして終了</li></ol><h3>注意事項</h3><ul><li>インターネット接続が必要</li><li>API キーは暗号化されずにこのブラウザに保存されます。Anthropic のキーは Anthropic に直接送られます。ElevenLabs のキーは MADZINE の Cloudflare Worker を経由し、ElevenLabs から接続用の一時トークンを取得するために使われます</li><li>画面に残るのは直近の 500 文までで、文字起こしの書き出し機能はありません。「Logダウンロード」で保存されるのはデバッグ用の記録です</li></ul>'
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
          online: {
            title: 'オンライン版',
            desc: 'ブラウザで動作し、インストール不要。指またはマウスでドラッグすると文字が押しのけられます。スマートフォンではジャイロを有効にし、画面を傾けると文字が流れます。サウンドをオンにすると、押された文字が F リディアンの正弦波で鳴ります。カメラをオンにすると鏡のように人物が映り、顔の前を飛ぶ文字は顔に当たると跳ね返ります。',
            open: 'オンライン版を開く'
          },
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
          desc: 'Universal Rhythm のコンパクト版。ロールごとに 1 組の出力、アイソレーター、ドライブ、Portal 用 16 チャンネルポリ出力を備えます。',
          feat0: '9 種のリズムスタイル、ロールごとに選択',
          feat1: '4 ロール：Timeline、Foundation、Groove、Lead',
          feat2: '8 ボイスドラム合成（ロールあたり 2 ボイス）、GROOVE には内部シンセの 3 番目のボイス',
          feat3: 'ロール別 STYLE・DENSITY・FREQ・DECAY、CV 対応',
          feat4: 'ロール別 EXT IN（ボイス 1）',
          feat5: 'マスター 3 バンドアイソレーター（LOW/MID/HIGH）とドライブ',
          feat6: 'ステレオ MIX L/R 出力、SPREAD 付き',
          feat7: 'Portal 用 16 チャンネル POLY 出力',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概要</h3>\n<p style="margin-bottom: 1rem;">Universal Rhythm のコンパクト版で、9 スタイルと 8 ボイスドラム合成を備えます。4 つのロールはそれぞれスタイル、密度、ステップ数と 2 ボイスを持ち、ロールごとに 1 組の出力にまとめられます。再生は Universal Rhythm AU と同じで、DEVELOP、再生時の変化 VARIATION・REST・GHOST・ACCENT、4 小節目のフィルを含む 4 小節フレーズです。マスター部には 3 バンドアイソレーター、ドライブ、ステレオ幅、Portal 用 16 チャンネルポリ出力があります。パネルのロール順は左から FOUNDATION、TIMELINE、GROOVE、LEAD。GROOVE には AU と同じく 3 番目のボイスがあり、内部シンセだけで GROOVE のオーディオ出力に加算され（ミックスにも入ります）、GROOVE の FREQ・DECAY・MIX に従います。GROOVE ゲートは出しません。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ロール（各 2 ボイス）</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>TIMELINE</b>（ボイス 1〜2）：拍を刻むレイヤー。DEVELOP とフィルでは変化しません。</li>\n<li><b>FOUNDATION</b>（ボイス 3〜4）：低音のドラム。</li>\n<li><b>GROOVE</b>（ボイス 5〜6）：中音域のドラム。</li>\n<li><b>LEAD</b>（ボイス 7〜8）：装飾。フィルの種類は LEAD のスタイルに従います。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ロール別コントロール</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>STYLE</b>：0〜8（West African、Afro-Cuban、Brazilian、Balkan、Indian、Gamelan、Electronic、Breakbeat、Techno）。CV：1V = 1 スタイル。変更するとそのロールに新しいパターンが生成されます。</li>\n<li><b>DENSITY</b>：0〜90%。新しく置いたモジュールは TIMELINE 45%、FOUNDATION 10%、GROOVE 40%、LEAD 25%。ダブルクリックまたは Initialize で 0% に戻ります。CV：1V = 10%。4% を超えて変化したとき、または 0 にしたとき、そのロールに新しいパターンが生成されます。</li>\n<li><b>LENGTH</b>：1 小節のステップ数、1〜16（初期値 16）。すべてのロールが同じ小節を分割するため、長さの異なるロールは時間でそろいます。変更するとそのロールに新しいパターンが生成されます。</li>\n<li><b>FREQ</b>：音程オフセット、-1〜+1 オクターブ。CV：1V = 0.2 オクターブ。</li>\n<li><b>DECAY</b>：ディケイ倍率、0.2x〜2.0x。CV：1V = 0.18x。</li>\n<li><b>MIX</b>：内部シンセ（0%）から外部オーディオ（100%）、初期値 0%。</li>\n</ul>\n\n<p style="margin-bottom: 1rem;">このバージョン以前に保存したパッチ：ジャズ（旧スタイル 6）は West African として、旧スタイル 7〜9 は 6〜8 として読み込まれ、16 を超える LENGTH は 16 になります。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">4 小節フレーズ再生</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>各ロールのパターンは 1 小節です。再生ではそこから作った 4 小節のフレーズを繰り返します。順序は DEVELOP、次に VARIATION・REST・GHOST・ACCENT、最後に 4 小節目のフィルです。</li>\n<li><b>DEVELOP</b>（固定量、ノブなし）：1 小節目は生成したパターンのまま、2・3 小節目は少し、4 小節目は最も大きく変化します。ロールのスタイルのパターン生成の規則に従って打点を追加・削除します。TIMELINE は変化せず、FOUNDATION が最も少なく、GROOVE、LEAD の順に大きくなります。</li>\n<li>VARIATION、REST、GHOST、ACCENT、SWING、FILL は再生時だけに働き、回しても新しいパターンは生成されません。</li>\n<li>パターン表示には再生中の小節が表示されます。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">グローバルパラメーター</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>VARIATION</b>（初期値 0%）：打点を隣のステップへ移し、近くの打点を空いたステップにコピーします。同じ設定なら同じ結果になります。</li>\n<li><b>GHOST</b>（初期値 0%）：空いた弱拍のステップに小さな音（ゴーストノート、ベロシティ 35/127）を加えます。ゴーストノートが入るステップは、フレーズが先頭に戻るたびに選び直されます。</li>\n<li><b>SWING</b>（初期値 50%）：2 ステップごとの 2 番目を SWING x 40 ms 遅らせます（最大 0.95 ステップ）。テンポが分かってから（2 つ目のクロックパルスから）働きます。タイミングだけが変わります。</li>\n<li><b>REST</b>（初期値 0%）：ステップ全体を取り除きます。1・5・9・13 ステップ目は取り除かれにくくなります。REST CV は 1V あたり 10% を加えます。同じ設定なら同じ結果になります。</li>\n<li><b>FILL</b>（初期値 50%）：フィルの量。フィルは 4 小節目の終わりで終わります。フィルの長さ：0 / 25 / 50 / 75 / 100% = 0 / 1 / 2 / 4 / 8 拍、間は線形。4 拍を超えるフィルは 3 小節目から始まります。値はそのスタイルが使う出典のある型も決めるため、値を上げても打数が増えるとは限りません。ロールごとの量は固定です：TIMELINE 0（変化なし）、FOUNDATION 30%、GROOVE 80%、LEAD 100%。FILL を回してもフィルは選び直されません。REGEN で選び直されます。</li>\n<li><b>ACCENT</b>（初期値 0%）：弱拍ステップの打点のベロシティを下げ（100% で半分）、強拍を際立たせます。</li>\n<li><b>SPREAD</b>（初期値 100%）：MIX L/R のステレオ幅。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">スタイル別フィル</h3>\n<p style="margin-bottom: 1rem;">フィルの種類は LEAD ロールのスタイルに従います。ロールのステップ数がそのスタイルの条件に合うときだけ参加し、合わないときはパターンのまま演奏します。規則と出典は Universal Rhythm 論文第 6 章を参照。クロックから測ったテンポによって、一部の Afro-Cuban と Balkan のフィルが高速用の型になります。</p>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>West African</b>：16 または 12 ステップ。échauffement の後に 1 小節のブレイク。</li>\n<li><b>Afro-Cuban</b>：LEAD のみ、16 または 12 ステップ。ponche、abanico、cierre、2 小節の tutti。TIMELINE が 16 ステップでないかクラーベの向きを判定できないときは ponche、rim shot、cierre のみ。速いテンポでは abanico の代わりに rim shot。</li>\n<li><b>Brazilian</b>：16 または 12 ステップ。batucada のカット音型。長いフィルほど早く始まり、最長で 2 小節の入り。chamada。12 ステップでは paradinha。</li>\n<li><b>Balkan</b>：7 または 14 ステップのみ。小節線の前の導入打と着地。</li>\n<li><b>Indian</b>：5〜12、15、16 ステップ。mukhra と tihai。</li>\n<li><b>Gamelan</b>：LEAD が 8 または 16 ステップ。angsel の型（Kemong、Jauk）。</li>\n<li><b>Electronic</b>：ビルドアップ。FOUNDATION が抜け、GROOVE が 2 分音符から 16 分音符へ細かくなります（GROOVE が 16 ステップ）。大きいフィルは最後に 1 拍のブレイク。</li>\n<li><b>Breakbeat</b>：16 ステップ。Amen ブレイクの 3・4 小節目、または GROOVE のスネアロール。</li>\n<li><b>Techno</b>：4 の倍数のステップ。キックのベロシティを下げるか抜く、または GROOVE の密度上昇。着地なし。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">パターン生成</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>モジュールの追加、初期化、ランダム化のとき、4 ロールのパターンをインターロックして生成します。</li>\n<li><b>REGEN</b> ボタンまたはトリガー入力：4 ロールすべてに新しいパターンを生成し、フィルを選び直します。</li>\n<li>STYLE または LENGTH が変わったとき、DENSITY が 4% を超えて変化したか 0 になったとき、そのロールだけに新しいパターンを生成し、そのロールのフィルだけを選び直します。</li>\n<li>右クリックメニュー <b>Random Exclusive</b>：チェックしたロールはモジュールのランダム化で設定とパターンを保ちます。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">クロックとリセット</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>CLOCK</b>：フレーズを進めます。リセット後最初のパルス = 1 小節目 1 拍目。テンポはパルス間隔と PPQN から求めます。</li>\n<li>パルスの間は前回の間隔で位置を補間し、次のパルスを越えません。クロックが止まると再生も止まります。</li>\n<li><b>PPQN</b>：1（4 分音符）、2（8 分音符）、4（16 分音符）、初期値 4。右クリックメニューで設定。</li>\n<li><b>RESET</b> ボタンまたは入力：フレーズの先頭に戻ります。</li>\n<li>再生中に LENGTH を変えても時間位置は保たれます。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">外部オーディオ</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>EXT IN</b>：ロールごとに 1 入力、そのロールのボイス 1 が使います。</li>\n<li><b>VCA</b>：ボイス 1 の打点ごとにエンベロープで入力を開きます。ディケイ = 200 ms x DECAY（ベロシティが小さいほど短い）、レベル = 打点のベロシティ、アクセント時 x1.5。</li>\n<li><b>MIX</b>：内部シンセと外部オーディオをクロスフェードします。ボイス 2 にはパネル上の外部入力がないため、MIX 100% ではボイス 2 の打点は無音です。GROOVE の 3 番目のボイスは内部シンセのみのため、MIX 100% では同じく無音です。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">マスターセクション</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Isolator Low / Mid / High</b>：250Hz と 4kHz で 3 バンドに分割。-1 = バンドを消す、0 = 変化なし、+1 = 約 +12dB。</li>\n<li><b>Master Drive</b>：非対称 tanh サチュレーション（0〜100%）、レベル補正と DC ブロッカー付き。1% 未満では働きません。</li>\n<li>MIX L/R の順序：ロール別パン（SPREAD）→ アイソレーター → ドライブ → ソフトクリップ（tanh x 5V）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">出力（ロールごとに統合）</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Audio</b>：そのロールの 2 ボイスを合計したオーディオ。±10V 以内にソフトリミットされます。GROOVE の Audio には 3 番目のボイスも含まれます。一方のボイスの新しいトリガーはもう一方の余韻を止めません。</li>\n<li><b>Gate</b>：どちらかのボイスの打点ごとに 1 ms、10V のトリガー。</li>\n<li><b>Pitch CV</b>：1V/Oct、C4 = 0V、最後にトリガーされたボイスから。</li>\n<li><b>Velocity Envelope</b>：ピークがベロシティ x 8V のエンベロープ。ディケイは DECAY に従います。</li>\n<li><b>MIX L/R</b>：ロール別パン、アイソレーター、ドライブ、ソフトクリップ後のステレオマスター。</li>\n<li><b>POLY</b>：16 チャンネル。TIMELINE 1〜4、FOUNDATION 5〜8、GROOVE 9〜12、LEAD 13〜16。各ロールは Audio、Gate、Pitch、Velocity Envelope の順。Portal 用。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術仕様</h3>\n<ul style="padding-left: 1.5rem;">\n<li>モジュール幅：32HP</li>\n<li>ボイス数：8（ロールあたり 2）</li>\n<li>パターン長：各ロール 1 小節 1〜16 ステップ</li>\n<li>フレーズ：4 小節、4 小節目にフィル</li>\n<li>アイソレーターのクロスオーバー：250Hz / 4kHz（2 次バターワースの縦続）</li>\n<li>ポリ出力：16 チャンネル（4 ロール x 4 信号）</li>\n<li>処理：32 ビット浮動小数点</li>\n</ul>'
        },
        portal: {
          desc: '2 台の UniRhythm の POLY 出力用クロスフェーダー。3 バンドアイソレーター、ドライブ、キュー出力、ロール別 CV を備えます。',
          feat0: 'UniRhythm の POLY 出力用 16 チャンネルポリ入力 2 系統（デッキ A・B）',
          feat1: '3 種のカーブを持つクロスフェーダー：Linear、Equal Power、Cut',
          feat2: '3 バンドアイソレーター（LOW/MID/HIGH）、各バンドを完全に消せます',
          feat3: 'DC ブロッカー付き非対称 tanh ドライブ',
          feat4: 'デッキ A・B を切り替えられる CUE L/R 出力',
          feat5: 'ロール別 Gate・Pitch・Vel/Env 出力、オーディオと同じくクロスフェード',
          manual: '<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">概要</h3>\n<p style="margin-bottom: 1rem;">2 台の UniRhythm 用のクロスフェーダーです。1 台目の UniRhythm の POLY 出力を Poly in A に、2 台目を Poly in B につなぎます。クロスフェーダーは 2 つのデッキのロール別オーディオを混ぜて Master L/R に送り、各ロールの Gate・Pitch・Vel/Env も同じように混ぜます。マスターには 3 バンドアイソレーターとドライブがあります。CUE L/R はデッキ A または B を、クロスフェーダー・アイソレーター・ドライブを通さずに出力します。</p>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ポリチャンネル配置</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Portal は UniRhythm の POLY 出力のチャンネル配置で読み取ります：</li>\n<li><b>Channels 1-4</b>：Timeline（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 5-8</b>：Foundation（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 9-12</b>：Groove（Audio、Gate、Pitch、Vel/Env）</li>\n<li><b>Channels 13-16</b>：Lead（Audio、Gate、Pitch、Vel/Env）</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">クロスフェーダー</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Crossfader</b>（A と B の間の横スライダー）：0% = デッキ A のみ、100% = デッキ B のみ、初期値 50%。スライダーはマウスの半分の速さで動きます。</li>\n<li><b>Cross CV</b>：スライダー位置に加算されます。1V = 10%。結果は 0〜100% に制限されます。</li>\n<li><b>Crossfader Curve</b>（右クリックメニュー、パッチに保存）：Linear、Equal Power（初期値）、Cut。</li>\n<li><b>Linear</b>：A は直線的に下がり、B は直線的に上がります。中央では両方とも半分の音量です。</li>\n<li><b>Equal Power</b>：合計パワーが一定に保たれます。中央では両方とも約 -3dB です。</li>\n<li><b>Cut</b>：40% 未満では A はフルレベルのまま、B は 0 からフルまで上がります。40%〜60% では A がフェードアウトし、B がフェードインします。60% を超えると B はフルレベルのまま、A はフルから 0 まで下がります。40% と 60% で音量が急に変わります。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">アイソレーター</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>LOW</b>：250Hz 以下の帯域。</li>\n<li><b>MID</b>：250Hz〜4kHz の帯域。</li>\n<li><b>HIGH</b>：4kHz 以上の帯域。</li>\n<li>各ノブ：-1〜+1、初期値 0。-1 = 帯域を消す（Kill と表示）、0 = 変化なし、+1 = 約 12dB ブースト。カット側では、最初はゆっくり、-1 に近づくほど速く音量が下がります。</li>\n<li>クロスオーバーフィルター：4 次リンクウィッツ・ライリー（2 次バターワースを 2 段直列）。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">ドライブ</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>DRIVE</b>：0〜100%、初期値 0%。1% 未満では働きません。</li>\n<li>非対称の tanh サチュレーションです。入力は最大 3 倍に上げられ、正側は負側よりもゆるやかに歪みます。</li>\n<li>DRIVE を上げるほど出力レベルが下げられ、100% で 2/3 になります。</li>\n<li>サチュレーションの後、約 10Hz の 1 次ハイパスで DC オフセットを取り除きます。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">マスター出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>信号の流れ：A と B のロール別オーディオ → クロスフェーダー → 固定のロール別パン → アイソレーター → ドライブ → ソフトクリップ（tanh）→ <b>Master L/R</b>、最大 ±5V。</li>\n<li>固定のロール別パン：Timeline は右へ 20%、Foundation は中央、Groove は左へ 30%、Lead は左へ 40%。パンのノブはありません。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">キュー</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li><b>Cue Out ボタン</b>：クリックで A と B を切り替えます。初期値 A。ボタンに選択中のデッキが表示されます。</li>\n<li><b>CUE L/R</b>：選択したデッキのロール別オーディオを、同じ固定パンとソフトクリップ（最大 ±5V）で出力します。クロスフェーダー、アイソレーター、ドライブは通りません。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">CV 出力</h3>\n<ul style="padding-left: 1.5rem; margin-bottom: 1rem;">\n<li>Timeline、Foundation、Groove、Lead それぞれに <b>Gate</b>、<b>Pitch</b>、<b>Vel / Env</b>、計 12 出力。</li>\n<li>各出力は、デッキ A と B をオーディオと同じクロスフェーダーの音量で混ぜたものです。クロスフェーダーが端にあるときは片方のデッキだけになります。途中の位置では Pitch は両デッキの加重和になり、Gate と Vel/Env は両デッキを下げたレベルで足したものになります。</li>\n<li>パネル配置：上段が Timeline と Groove、下段が Foundation と Lead。</li>\n</ul>\n\n<h3 style="color: oklch(0.65 0.06 295); margin-bottom: 0.8rem; border-bottom: 2px solid oklch(0.30 0.008 265); padding-bottom: 0.5rem;">技術仕様</h3>\n<ul style="padding-left: 1.5rem;">\n<li>モジュール幅：8HP</li>\n<li>入力：16 チャンネルポリ 2 系統、CV 1 系統</li>\n<li>出力：CV 12 系統、Master L/R、CUE L/R</li>\n<li>クロスフェーダーカーブ：Linear、Equal Power、Cut</li>\n<li>アイソレーターのクロスオーバー：250Hz / 4kHz</li>\n<li>パッチに保存される設定：クロスフェーダーカーブ、パネルテーマ</li>\n</ul>'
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
      var v = this.t(key);
      if (v !== key) els[i].textContent = v;
    }

    // data-i18n-html → innerHTML
    els = document.querySelectorAll('[data-i18n-html]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-html');
      var v = this.t(key);
      if (v !== key) els[i].innerHTML = v;
    }

    // data-i18n-placeholder → placeholder
    els = document.querySelectorAll('[data-i18n-placeholder]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-placeholder');
      var v = this.t(key);
      if (v !== key) els[i].placeholder = v;
    }

    // data-i18n-alt → alt
    els = document.querySelectorAll('[data-i18n-alt]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n-alt');
      var v = this.t(key);
      if (v !== key) els[i].alt = v;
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
