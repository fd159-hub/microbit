# micro:bit 互動教室

繁體中文的國小高年級 MakeCode 圖解教學網站。由課程封面選擇教材，左邊看積木圖，右邊跟著做。

網站：https://fd159-hub.github.io/microbit/

## 課程

- **08 拍手燈**：大聲事件、開關變數、如果／否則。一次事件亮燈，再一次事件熄燈。
- **09 吹走**：音量、隨機座標、LED 點陣。亮點向上移動。
- **10 校園紀錄**：官方 datalogger 擴展、按鈕與 Logo 事件，依 Boy／Girl／Teacher 欄名逐筆記錄；A+B 清除資料。

各課均有八個圖解步驟。檢查並打勾後才能前進；無法從上方進度列跳過檢查。可返回查看，取消先前勾選會重新鎖定後續步驟。

## 學生操作

1. 選課，等待右側 MakeCode 載入。
2. 看左側指令與積木圖，在右側工具箱組合。
3. 檢查這一步、打勾，按「下一步」。
4. 換人前按「清除使用痕跡」，清除本站各課進度、小實驗與內嵌 MakeCode 練習專案。

右側若被瀏覽器或校園網路限制，可另開 MakeCode 並排操作；另開視窗的專案是獨立的，不會自動同步或被本站清除。

## 儲存與使用限制

- 不用登入，不收集姓名、座號或成績；檢查勾選代表學生自我確認，不是自動評分。
- 進度與各課的練習作品分別保存在目前瀏覽器 localStorage，沒有跨裝置同步。
- 一鍵清除只處理本站資料，不會清除瀏覽器歷史、已下載檔案或官方 MakeCode 網站內的其他專案。同站的新版分頁會同步重設。
- 實體操作需 micro:bit V2，第 08、09 課使用內建麥克風，程式判斷聲音大小；第 10 課使用資料記錄器與 Logo 觸控。
- 小實驗是概念練習，不會執行右側學生程式，也不代表實機速度或事件觸發次數。
- MakeCode 需要網路；官方積木圖已隨網站保存。

## 維護與預覽

- 封面：index.html、cover.css。
- 課程頁：lesson08.html、lesson09.html、lesson10.html。
- 教學步驟：guide-steps08.js、guide-steps.js、guide-steps10.js。
- 操作邏輯：guided.js；小實驗：sim08.js、sim09.js、sim10.js。
- 上課原始程式資料：lessons08.js、lessons.js、lessons10.js。
- 積木圖片：assets/08/ 與 assets/。修改片段時需同步重製積木圖。
- 使用 Node.js 執行 node preview.cjs，開啟 http://127.0.0.1:4173/ 。不需安裝套件。
- main 分支更新後，由 .github/workflows/pages.yml 部署到 GitHub Pages。

## 來源

教材依上課提供的 HEX 內嵌程式製作；原始程式資料保持不變。積木圖片由 Microsoft MakeCode 官方 renderblocks 引擎將教材片段轉成繁體中文圖像。網站未內含 MakeCode 編輯器程式本體，使用官方網頁嵌入。

- [MakeCode 積木繪圖](https://makecode.microbit.org/blocks-embed)
- [大聲事件與 V2](https://makecode.microbit.org/reference/input/on-sound)
- [音量門檻](https://makecode.microbit.org/reference/input/set-sound-threshold)
- [LED 座標](https://makecode.microbit.org/reference/led/plot)

本站非 micro:bit 官方網站。

第 10 課每次 log 新增一筆資料，未提供的欄位留空；不是將同一格累加。A+B 使用 deleteLog() 預設 Fast 模式，正式紀錄應先保存。原始 HEX 與實機資料不加入公開來源。

## L11 電子羅盤 → L12 抓寶

- L11（8 步）擷取原專案的羅盤部分：A 切換模式 1，讀取方位，以「且／或」判斷東南西北。
- L12（10 步）保留完整上課原碼：在 L11 基礎加上 B 切換模式 2、隨機寶物、絕對值比較與 Logo Touched 計分。
- L12 第一步可「載入 L11 基礎積木」，另建參考專案；也可匯入自己的 L11 HEX。兩課各自保存。
- 羅盤方位回傳 0～359；寶物隨機仍保留原檔 0～360。抓寶條件是線性 abs(方向 − 寶物) < 20，未修正跨北方角度。
- 原檔 B 不清分數，Logo 只檢查出現旗標，未另外檢查模式；教材保留這些行為，進階可討論除錯。
- 新課程資料：lessons11.js、lessons12.js、guide-steps11.js、guide-steps12.js、sim-compass.js、assets/11/、assets/12/。
- 來源 HEX、還原的完整專案與私人驗證紀錄留在本機，不加入公開儲存庫。L11 是教學子集，L12 fullProgram 與 HEX 內嵌原碼逐字一致。
- 已驗證角度邊界、19/20 度、359/0 度、寶物 360、累積分數、逐步解鎖與跨課清除；未驗收實體感測器、校正與事件排程。

## 新增 L01～L07 與拍手燈進階

| 課程 | 名稱 | 步驟 |
| --- | --- | --- |
| 01 | 愛心 | 5 |
| 02 | 心情按鈕 | 7 |
| 03 | 骰子 | 5 |
| 04 | 引腳 | 4 |
| 05 | 悄悄話 | 7 |
| 06 | 寵物 | 8 |
| 07 | 倒數 | 7 |
| 08 進階 | 拍手燈進階 | 8 |

目前封面共13個入口：L01～L12及L08進階；保留原L08。進階課使用獨立08advanced儲存鍵，一鍵清除涵蓋其進度及內嵌專案。

新增43張官方MakeCode積木圖、逐步檢查與單次動作小實驗。小實驗只示範動作順序，不執行學生程式、不模擬實體事件排程、聲音、觸碰或無線環境。各課完整程式與上課HEX內嵌main.ts逐字一致；原HEX與私人來源紀錄留本機。

L04實體需GND與P0觸碰；L05群組108，送出與接收分開，實體需兩台；L06保留Logo Pressed與播完才繼續；L07倒數5到1，不是每秒倒數；L08進階保留門檻160、次數除3取餘數及1000毫秒暫停。

## 教師教學進度
首頁及各課提供教師入口，限 @fdes.tyc.edu.tw Google 帳號直接登入，不需獨立密碼。每位教師依帳號分別保存115學年度起、601～605班的課程步驟與備註，並可接續上課。教師紀錄保存在Apps Script雲端，學生清除功能不會刪除。MakeCode作品仍為本機保存。詳細部署與維護見 backend/README.md。

教師進度恢復顯示該學期所有課程卡片；學年度／學期可選115上、115下及後續學期。目前所有課程歸115上，舊進度沿用為上學期。

## L11 關鍵邏輯教具
第5、6、7步提供「先看懂，再接積木」入口。可拖動角度、點選邊界，對照兩個比較條件的真假與且／或的結果；第6步可切換東、南、西。羅盤弧線顯示教材方向範圍，數線顯示目前連接方式會接受哪些角度。教具不更動 MakeCode 或勾選進度。執行 node backend/verify-concepts.cjs 驗證全部360個整數角度。

## L7～L12 學習盲點補強
新增 learning-aids.js／learning-aids.css，包含 L8 進階，共11種互動補給，保留 L11 既有且／或教具。各步驟以按鈕展開，不寫入作品、教師進度或學生作答。逐課分析與課堂使用方式見 [learning-review.md](learning-review.md)。

## 聚焦逐幕演示
L7起的補強教具改為「看一幕、動一下」：每幕一個主要操作、一句提示；長篇原理只在最後一幕收合的教師說明中出現。使用 focus-scenes.js 定義情境、focus-player.js 顯示圖像；learning-aids.js 保留模型、步驟配置及教師補充。L11 且／或也共用逐幕播放器。新增 node backend/verify-focus.cjs 檢查13種演示。
