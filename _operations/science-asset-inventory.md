# 自然小探險隊 — 素材集中索引（2026-12-28）

最新狀態：彩虹、密度、蝴蝶、日食、月食、冰水杯、影子、浮沉、紙橋、砂糖、玩具車及冰塊篇均已正式發布驗收。冰塊篇於 2026-12-28 09:10:43 台灣時間通過正式部署驗收。

用途：ChatGPT 與 Codex 協作時先看本表，再核對官網及素材實體。**找到 ChatGPT 檔案庫附件，不等於圖片已上傳 GitHub，也不等於官網已發布。**

| 預定日期（台灣09:00） | 題名 | ChatGPT 檔案庫找到的圖檔 | 素材狀態 | 發布狀態／待辦 |
|---|---|---|---|---|
| 2026-10-12 | 彩虹為什麼會出現？ | `彩虹分光魔術：自然科學探險隊.png`（Library ID `libfile_ac4e5eb793e08191a4e67173c7bf3422`，2026-10-05） | 已同步GitHub真正PNG與逐格PNG/WebP | 已補發並正式驗證：https://shezi.org.tw/science/rainbow/；PR #27 |
| 2026-10-19 | 密度是什麼？一樣大，不一定一樣重！ | `七格漫畫探索密度奧秘.png`（Library ID `libfile_baac5d7b56348191a61135cbc6838863`，2026-10-05） | 已同步GitHub真正PNG與逐格PNG/WebP | 已發布並正式驗證：https://shezi.org.tw/science/density/；PR #27 |
| 2026-10-26 | 蝴蝶生命循環 | `自然小探險隊：蝴蝶生命循環.png`（Library ID `libfile_d2c2e1bb76048191b646cce8e3484989`，2026-10-05） | 已同步GitHub真正PNG與逐格PNG/WebP | 已更新既有頁並正式驗證：https://shezi.org.tw/science/butterfly-life-cycle/；PR #31 |
| 2026-11-02 | 日食是什麼？ | 2026-10-14 使用者已在當前對話重新上傳日食七格定稿圖（會話 file ID `file_00000000e2b48206bc45698fe4a16829`） | 已同步GitHub真正PNG與逐格PNG/WebP | 已發布並正式驗證：https://shezi.org.tw/science/solar-eclipse/；PR #39 |
| 2026-11-09 | 月食是什麼？ | 2026-10-14 使用者已在當前對話重新上傳月食七格定稿圖（會話 file ID `file_000000000c488206bbbea001c25440fa`） | 已同步GitHub真正PNG與逐格PNG/WebP | 已發布並正式驗證：https://shezi.org.tw/science/lunar-eclipse/；PR #51 |
| 2026-11-16（已核定） | 冰水杯為什麼會流汗？ | 2026-10-14 本次對話生成七格漫畫；會話圖檔 ID `file_00000000b03c82098568c28aa0d80b82` | 已同步GitHub真正PNG與逐格PNG/WebP | 已補發並正式驗證：https://shezi.org.tw/science/why-cold-cups-sweat/；PR #66 |

已發布不重發：`https://shezi.org.tw/science/sound-transmission/`（聲音是怎麼傳播的？；共用排程表記錄2026-10-05）。

## 素材交接標準

1. ChatGPT 檔案庫 Library ID 只用來**尋找素材**，不是能由 Codex 或一般瀏覽器直接下載的公開連結。
2. 圖片實體應進入 GitHub 儲存庫（或可部署資產庫），並記錄確切 repository path、Git commit SHA、最後校正版本與素材審核狀態。
3. 每篇記錄：標題、日期、分類 `science/`、主圖路徑、文章頁面路徑、GitHub PR、審核狀態、官網實際連結。
4. 如無實體圖檔或未經審核，不得僅憑本表發布；不能用臨時生成圖取代已核准圖。
5. 發布前核對 `science/index.html`、既有頁面及正式站，避免重複；部署驗證成功後才標「已發布」。
6. 以 `_operations/publishing-schedule.md` main 分支為日期主表。本索引為素材線索，不會自行觸發任何排程。

## 2026-10-14 使用者確認事項

- 日食、月食的更正定稿存在於先前對話，且 2026-10-14 使用者已在當前對話重新提供兩張實體定稿圖片；不需要重做，下一步僅需同步 GitHub 並核對官網。
- 冰水杯流汗的漫畫由使用者在 2026-10-14 明確確認「已經定稿」；採用該版本，不自行重繪。前述內容審核為編輯建議，不取代使用者的定稿決定。

## 2026-10-14 歷史阻礙（2026-10-19 已解決）

當時 GitHub 連接器在該操作環境可寫入 UTF-8 文字檔，但無法直接將 Library PNG 二進位附件轉存進 GitHub；本次先提供精確 ID 和檔名供素材交接。圖片尚未成功同步到儲存庫時，不得將素材狀態標成「已同步」。

## 2026-10-19 原圖同步與逐格交接

已從登入的ChatGPT Library下載「自然小探險隊-六篇定稿素材.zip」，ZIP完整性檢查通過；採包內已定稿原圖，沒有重繪或改字。六篇原圖、逐格PNG及無損WebP隨本次修復PR存入儲存庫。原圖SHA256與文章範本校驗值另見 `science-release-manifest.json`；逐格座標、原圖hash在 `_data/comic_panel_specs.json`，輸出圖片與hash在 `_data/comic_panels.json`。

素材包SHA256：`0719a5d50f5ece277f183e62df59cb4802fcaca10833a5bfb4689723ba46015e`。Library來源ID仍作索引線索；發布直接讀GitHub素材，不再等待附件轉移或例行人工審核。

| 原定日期 | 題名 | 真正原圖repository path | 原圖SHA256 | 文章路徑 | 逐格ID |
|---|---|---|---|---|---|
| 2026-10-12 | 彩虹為什麼會出現？ | `assets/images/science-approved/rainbow.png` | `6960a6e931e268780a6846be2e32d71a223f576a80dcfd428d8a27875ed2ce14` | `science/rainbow.html` | `rainbow` |
| 2026-10-19 | 密度是什麼？一樣大，不一定一樣重！ | `assets/images/science-approved/density.png` | `a83c77907795e42cc0075bcf065d5bd61352f3cb8f8d6c1317c512c3e5e2b18a` | `science/density.html` | `density` |
| 2026-10-26 | 蝴蝶生命循環 | `assets/images/science-approved/butterfly-2026.png` | `e197e44d5906fe4e77ee11310ba653ddb469baf2ee032e9ee2793119194a8c48` | `science/butterfly-life-cycle.html` | `butterfly-2026` |
| 2026-11-02 | 日食是什麼？ | `assets/images/science-approved/solar-eclipse.png` | `b687825ab5e8304f52f2248bd927877a121f89b28bef70c7b4374e4578f3fb1f` | `science/solar-eclipse.html` | `solar-eclipse` |
| 2026-11-09 | 月食是什麼？ | `assets/images/science-approved/lunar-eclipse.png` | `29ff03c5ecfafa2da8ef32438a101ad9e1d637da470be936381dfe289d485594` | `science/lunar-eclipse.html` | `lunar-eclipse` |
| 2026-11-16 | 冰水杯為什麼會流汗？ | `assets/images/science-approved/condensation.png` | `62c2f8e23ce9d95a8c3fdeff9c65b2a2a70394b553d171f30ec4b1927b634eec` | `science/why-cold-cups-sweat.html` | `condensation` |

未到期文章僅存於 `_operations/science-pages/`，蝴蝶10/26只更新舊頁；彩虹、密度已由PR #27補發並正式驗證；主日期表已依驗證結果更新。每次發布依 `science-publishing-runbook.md`，既有主排程不另新增。

素材同步與文章部署commit：`9b57d1b1066803b61c5839630e5f3dd9dc72dd62`；PR：https://github.com/funsteam99/funsteam99.github.io/pull/27 。正式驗收證據：`science-verification-20261019.json`。後續四篇的素材核定已完成，僅待原排時間到期執行，不需重新要求人工審核。

## 2026-10-26 蝴蝶篇正式驗收

蝴蝶新版沿用既有網址，發布PR #31與Pages部署均成功；2026-10-26 09:08台灣時間已驗證正式文章、科學目錄、完整原圖、7格閱讀圖、頁尾及目錄刊頭。PNG／WebP均HTTP 200且可解碼，尺寸與PNG SHA256符合資料檔，WebP與PNG像素一致。部署commit：`097b913b9a6ea2c37bf924b6b381207832787bac`；證據：`science-verification-20261026.json`。

## 2026-10-28 影子篇素材審查

- 題名：影子為什麼會變大？；分類：科學天地／自然小探險隊；依主表2026-11-23 09:00台灣時間發布。
- 來源：使用者提供 Nature_Explorers_Shadow_ZH_8pages_Page8_Updated-2.docx，八張內嵌漫畫逐頁檢查；第八頁將「改變任何一個條件影子就會變大」修正為「每次只改變一個條件，影子可能變大，也可能變小」。其餘七頁保留。
- 頁圖：`assets/images/science-approved/shadow-size/page-01.png` 至 `page-08.png`；閱讀圖：`assets/images/panels/shadow-size/`；合集：`assets/images/science-approved/shadow-size.png`；SHA256：`c663ffb084ef161cc26d9cadfb86ea970ca8679cc4099b2a76d85753ea5c3dfd`。
- 文章範本：`_operations/science-pages/shadow-size.html`；已發布並正式驗證：https://shezi.org.tw/science/shadow-size/；PR #66。已補充控制變因、發散光適用條件與實驗安全提醒。第八頁文字以影像編輯工具局部修正並重新目視核對。


## 2026-11-02 日食篇正式驗收

日食篇依原週次新增文章與目錄卡片，發布PR #39及Pages部署均成功；2026-11-02 09:04台灣時間已驗證正式文章、科學目錄、完整原圖與7格閱讀圖。PNG／WebP均HTTP 200且可解碼，尺寸與PNG SHA256符合資料檔，WebP與PNG像素一致。部署commit：`10afbfceba1f87823899029d7328c637183e5bc8`；證據：`science-verification-20261102.json`。


## 2026-11-05 浮沉篇雙語清晰重製素材

- 獨立新集《浮起來，還是沉下去？》，維持2026-11-30 09:00台灣原週次；不替換既有密度篇，不新增排程。
- 已從Library分享ID `libfile_8632a681465c819186da1885ad146f38` 實際下載34,863,002 bytes的單數字頁碼ZIP。原ZIP與16張裁切稿保留本機，SHA256已核對未改動。初稿頁碼重疊及低解析問題已記錄在PR #45。
- 使用者本次明確授權「必要時重新生成」。逐頁參照原作重製繁中及日文各8頁，保留角色、故事、對白及實驗結果；人工逐頁對照，日文第2頁一度多加的結果列已移除。此版是AI重製閱讀版，不是原生高解析原稿，也不宣稱從低解析圖無損恢復細節。
- AI原生輸出尺寸與統一1440×2560輸出、各頁hash、原包hash及檢查範圍見 `float-sink-preparation-20261105.json`。重製合集：`assets/images/science-approved/float-sink.png`；逐頁PNG／無損WebP：`assets/images/panels/float-sink/zh-TW-page-01`～`08`及`ja-JP-page-01`～`08`（各有.png、.webp）；兩份8頁PDF：`assets/downloads/science/float-or-sink-zh-TW-regenerated.pdf` 與 `float-or-sink-ja-JP-regenerated.pdf`。
- 範本：`_operations/science-pages/float-or-sink.html`；manifest ID `float-sink`；已發布並正式驗證：https://shezi.org.tw/science/float-or-sink/；PR #73。頁碼各自1～8、語言跳轉、每頁可展開原文與親子實驗補充均可用。
- 本機16張PNG與WebP像素一致；兩份PDF共16頁已重新渲染檢視；獨立預覽320／390／768／1440寬度無橫向溢出。未到期閘門與到期準備、重跑測試通過。正式資產須合併部署後另行驗證，不以本機檢查冒充已發布。


### 浮沉篇正式素材驗收

2026-11-05T16:53:20.385202+08:00 已完成正式素材驗證：16頁PNG／無損WebP、刊頭PNG／WebP、重製合集與兩份8頁PDF共37項網址HTTP成功，hash一致，PNG／WebP尺寸及像素一致。素材PR #46已通過Verify Jekyll articles並合併，Pages部署commit `afaa0360409f049002fd56023f01117da1e81fd3` 成功；驗收證據：`float-sink-assets-verified-20261105.json`。該段為2026-11-05素材準備驗收紀錄；正式文章已於2026-11-30依原週次發布，最新發布結果見下方正式驗收。


## 2026-11-09 月食篇正式驗收

月食篇依原週次新增文章與目錄卡片，發布PR #51及Pages部署均成功；2026-11-09 09:09台灣時間已驗證正式文章、科學目錄、完整原圖、7格閱讀圖及目錄刊頭。PNG／WebP均HTTP 200且可解碼，尺寸與PNG SHA256符合資料檔，WebP與PNG像素一致。部署commit：`f151728b4063a30974704ec9981dc0406b9eb94a`；證據：`science-verification-20261109.json`。

## 紙橋大挑戰素材與發布

- 2026-12-07 09:00 Asia/Taipei；七格繁中已核准，素材位於 `assets/images/science-approved/paper-bridge/panel-01.png` 至 `panel-07.png`。第5、6格為摺紙方向修正版，第5格文字已修正。
- 範本 `_operations/science-pages/paper-bridge.html`；發布資料見 `_operations/science-release-manifest.json` 的 `paper-bridge`。已發布並正式驗證：https://shezi.org.tw/science/paper-bridge/；PR #79。


## 2026-11-23 冰水杯篇與影子篇正式驗收

冰水杯篇依原定2026-11-16週次補發，影子篇依2026-11-23原週次發布；發布PR #66及Pages部署均成功。2026-11-23 09:10台灣時間已驗證兩篇正式文章、科學目錄、兩張完整原圖、冰水杯7格與影子8頁閱讀圖及兩張目錄刊頭。PNG／WebP均HTTP 200且可解碼，尺寸與PNG SHA256符合資料檔，WebP與PNG像素一致。部署commit：`cbf3e4cfa4de7188d7a67d25491b73188a93ddf2`；證據：`science-verification-20261123.json`。


## 2026-11-26 新教材預排（待製作）

| 預定日期（台灣09:00） | 題名 | 素材狀態 |
|---|---|---|
| 2026-12-14 | 砂糖去哪裡了？ | 雙語文字分鏡初稿；正式漫畫PNG 0/16（本對話回報），GitHub圖檔及發布範本待補，未核准 |
| 2026-12-21 | 玩具車的滑行大挑戰 | 雙語文字分鏡初稿；正式漫畫PNG 0/16（本對話回報），GitHub圖檔及發布範本待補，未核准 |

使用者已同意安排兩集週次，不代表未完成圖稿已核准。製作端先完成圖片、科學與安全查核及發布素材交接；到期仍缺件則依主排程停止並通知，不提前發布後續篇、不生成臨時替代素材。保留11/30浮沉、12/7紙橋原排程。


## 2026-11-26 繁中重製預覽交接（未完成發布準備）

砂糖篇與玩具車篇各有8頁繁中AI重製預覽保存在基金會工作區 `Shezi_Comic_Character_Edit/regenerated/`；砂糖第1頁獲使用者定案，其餘頁面已生成，未記為逐頁驗收通過。使用者要求依既有週次安排發布。這些圖檔尚未同步GitHub；日文圖片、發布範本、manifest及正式素材驗收仍待補。不得將預覽稿或本紀錄視為部署完成。玩具車篇第5、6頁毛巾覆蓋斜坡的原稿實驗控制條件須查核。主表週次不變，仍由既有ChatGPT主排程處理；到期缺件則停止並通知。


## 2026-11-30 浮沉篇正式驗收

浮沉篇依2026-11-30原週次發布，發布PR #73及Pages部署均成功。2026-11-30 09:07台灣時間已驗證正式文章、科學目錄、完整重製合集、繁中8頁與日文8頁閱讀圖、目錄刊頭及兩份8頁PDF。全部網址HTTP 200且可解碼，尺寸與SHA256符合資料檔，PNG／WebP像素一致，PDF頁數及文章下載連結正確。部署commit：`4e2f4d4646c9910462045112ad4c3e4c13603eec`；證據：`science-verification-20261130.json`。


## 2026-11-30 冰塊保暖篇交接

- 使用者允收現有繁中8頁並要求排入2026-12-28 09:00 Asia/Taipei；不製作日文。圖檔為 `assets/images/panels/ice-insulation/zh-TW-page-01.png` 至 `zh-TW-page-08.png`，來源為AI生成草稿。
- 已知第1頁冰塊數量與實驗設定不一致；第2–5頁沿用砂糖標題，第3、5頁有砂糖道具，第4頁缺包杯毛巾。第6–8頁尚需完整逐頁檢查；冰塊實驗結果尚未預試。使用者允收不代表這些事實已更正，也不代表科學與逐頁審查已通過。
- 發布範本、manifest及預試待完成，需處理圖文問題並驗證；到期缺件則依主排程停止並通知，不得假稱發布完成。紙橋、砂糖、玩具車日期維持原定。


### 冰塊篇圖文修正

八頁已修正標題、砂糖道具、冰塊數量與毛巾位置；第8頁改回比較剩餘冰塊。逐頁核對對白、角色、編號及熱傳方向。圖片為941×1672，接近但並非精確9:16；尚需規格化。第6頁為預期結果，尚未經實體實驗預試，不能記為已驗證。發布資料與預試仍待完成，缺件不發布。


### 使用者定案與科學參考（2026-11-30）

使用者允收941×1672尺寸，並在查閱科學參考後確認修正版定案。TheDadLab 比較包布及未包覆冰塊，約兩小時後觀察到布料保冰效果好：https://www.youtube.com/watch?v=-vw7DIc7-fk 。美國化學學會的活動說明隔熱材料減慢外界熱量傳遞：https://www.acs.org/education/celebrating-chemistry-editions/2021-ccew/insulation-activity.html 。參考條件與本漫畫不完全相同，不代表本套條件已實體預試。發布範本與manifest仍待完成；未完成不得發布。


## 2026-12-07 紙橋篇正式驗收

紙橋篇依2026-12-07原週次發布，發布PR #79及Pages部署均成功。2026-12-07 09:11台灣時間已驗證正式文章、科學目錄及七格閱讀圖；PNG／WebP均HTTP 200且可解碼，尺寸與PNG SHA256符合資料檔，WebP與PNG像素一致，閱讀器CSS與第一格原圖入口正常。部署commit：`4db94b48e3cb1a3cb73a26b9c6e698469df420d3`；證據：`science-verification-20261207.json`。


## 2026-12-07 五篇狀態更新

使用者確認砂糖、玩具車、冰塊、小鼓及水滴篇內容與圖片已驗收；實驗預試不列為發布前置。以下為最新狀態，前文有關驗收或砂糖、玩具車圖片未上傳的記載保留作歷史紀錄，不代表現況。砂糖與玩具車繁中各8頁已由PR #72同步，路徑分別為 `assets/images/science-approved/sugar-2026/page-01.png` 至 `page-08.png`、`assets/images/science-approved/toycar-2026/page-01.png` 至 `page-08.png`。冰塊繁中8頁路徑為 `assets/images/panels/ice-insulation/zh-TW-page-01.png` 至 `zh-TW-page-08.png`。五篇發布範本及 manifest 尚待補齊，到期缺件不得發布，不更動既有週次。

小鼓與水滴篇各8頁繁中 PNG 同步至下列路徑，尺寸皆為 941×1672；下列為檔案 SHA-256。水滴第4頁為手部修正版、第7頁為修正版。這是圖片同步及使用者驗收確認，不代表文章已發布。

- `assets/images/science-approved/sound-vibration/page-01.png`：`4f04910d36f5c8a6988b4a3ff7a1417a1c19986280266cca0a625354956d481f`
- `assets/images/science-approved/sound-vibration/page-02.png`：`eaf2fdb76655db36c33e468fc0f4e4d6f4f4b45dd32a91d93e073efff77b3dc0`
- `assets/images/science-approved/sound-vibration/page-03.png`：`14cfdea027764b235ef4f02b56516dfb87235c55fb1475401e7deafcb965dffb`
- `assets/images/science-approved/sound-vibration/page-04.png`：`961194599e69c9ea6d141bce258a72afe373cbe3dfcf9a79e84ce0f9d85a9fd2`
- `assets/images/science-approved/sound-vibration/page-05.png`：`4fc5dfb32ec285f00471288330e1f5f18b397d96cd5e6f02bc52621dfb3e49b8`
- `assets/images/science-approved/sound-vibration/page-06.png`：`3a7ef9e025007def798dc06f587e3e0aba124ad6f4482a12e66cf33701c2957e`
- `assets/images/science-approved/sound-vibration/page-07.png`：`88c850453f5371aa3a2dc5d720f1fb7ed6facf91fa1901a77bc4ed37fbb4150f`
- `assets/images/science-approved/sound-vibration/page-08.png`：`d09ab1ed0c5134c345d39c39c11d07de9acd0c93816f998e6a5d52af8d43ca5e`
- `assets/images/science-approved/water-drop-lens/page-01.png`：`aa3386e9a7b78e464f16e47d2343037ebe1165abb5804c7161e6b6e6b6554e1d`
- `assets/images/science-approved/water-drop-lens/page-02.png`：`2baf9b70aaddc0b600bd099a4a338e4500193085f0b377136776f632163066ca`
- `assets/images/science-approved/water-drop-lens/page-03.png`：`52621feae35b370f90c0b512cd6b78097f828232163f64c45ff4bde2b5290fd1`
- `assets/images/science-approved/water-drop-lens/page-04.png`：`e656bb007849efee91492bf3674b0f19ef6a585db31a825d0d0191653e74604a`
- `assets/images/science-approved/water-drop-lens/page-05.png`：`d08d521c6125c1558576434da86d3090638dc61d3dd95a34260667df33a31447`
- `assets/images/science-approved/water-drop-lens/page-06.png`：`e395e80e14dce7239caba3dc840f33d52869b31efb96e53ae02a2c99af42d65c`
- `assets/images/science-approved/water-drop-lens/page-07.png`：`f37be7b9d9ed4aef5de97cfcffb4c56d071a54d983fb53e3c3ddd11f33d53bdc`
- `assets/images/science-approved/water-drop-lens/page-08.png`：`b3a192f49441cd81773550fe799be52eaeff4ae9693bf4f8350780d7f066f641`


## 五篇發布資料備妥（2026-12-07）

砂糖、玩具車、冰塊、小鼓及水滴篇各有繁中8頁PNG與無損WebP，逐張解碼像素一致；圖片資訊和SHA-256見 `_data/comic_panels.json`。發布範本和manifest已建立，前文缺件描述為歷史狀態。五篇尚未到期發布，維持原定週次，由既有主排程依流程發布並驗證。


## 橡皮筋音高篇素材交接（2026-12-10）

使用者允收繁中8頁；PNG與無損WebP：`assets/images/science-approved/rubber-band-pitch/page-01` 至 `page-08`。每頁尺寸與SHA-256見 `_data/comic_panels.json`，範本 `_operations/science-pages/rubber-band-pitch.html`，預排2027-01-18 09:00 Asia/Taipei。實物預試未進行，支座與軟墊效果及音高差未實測；波形為原理示意。已發表的聲音傳播篇涉及橡皮筋吉他與頻率音高，本集聚焦有效振動長度比較，保留重疊記錄。未發布。


## 2026-12-14 砂糖篇正式發布驗收

- 正式頁面：https://shezi.org.tw/science/where-does-sugar-go/；發布 PR #86；部署 `bc44ab40aac3ad0832acbb446f6657bfa3f38957`。
- 2026-12-14 09:09（台灣）驗證文章及科學目錄HTTP 200，目錄卡片連結正確。
- 繁中8頁PNG及8頁無損WebP共16檔逐一通過HTTP、manifest SHA-256、尺寸及PNG/WebP像素一致性檢查；第1頁原圖SHA-256為 `3ff5cb2c1901c69b289b1aa231fefaeb260fd6e9f15acf8eb09da383d01f4e25`。
- 詳細驗證報告：`_operations/science-verification-20261214.json`。


## 2026-12-21 玩具車篇正式發布驗收

- 正式頁面：https://shezi.org.tw/science/toy-car-sliding-challenge/；發布 PR #89；部署 `ce03bb9723511de3d824abb73215a0529fb6a199`。
- 2026-12-21 09:06（台灣）驗證文章及科學目錄HTTP 200，目錄卡片連結正確。
- 繁中8頁PNG及8頁無損WebP共16檔逐一通過HTTP、manifest SHA-256、尺寸及PNG/WebP像素一致性檢查；第1頁原圖SHA-256為 `3a3fc139c84cedb44ed41237e35c9bb31c4cc28e5ca942ccc115c7d0fe3ed8e0`。
- 詳細驗證報告：`_operations/science-verification-20261221.json`。

## 2026-12-28 冰塊篇正式發布驗收

- 正式文章 https://shezi.org.tw/science/ice-insulation/，發布 PR #104，部署 commit `05186d19b736ba660f6e7adce95f04d0a6a70be1`。
- 繁中 8 頁位於 `assets/images/panels/ice-insulation/zh-TW-page-01.png` 至 `zh-TW-page-08.png`，各頁有同名無損 WebP。16 檔逐一驗證通過。
- 第 1 頁原圖 `/assets/images/panels/ice-insulation/zh-TW-page-01.png`，SHA-256 `5f1b9188a4b48b237e69a221aa6f419f353de70c2f69298628b28852e15546ff`。逐檔紀錄見 `_operations/science-verification-20261228.json`。

## 水會往上跑嗎？（2026-12-28 核定）

核定繁中 v3 八頁，沿用原稿，排除隔離測試版。圖檔 assets/images/science-approved/water-capillary/，每頁雜湊見 _data/comic_panels.json。2027-01-25 09:00 台灣時間待發布，實物未預試。
