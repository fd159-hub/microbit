const fullProgram = LESSONS[0].code;
const GUIDE_STEPS = [
  {
    "title": "先認識燙手山芋",
    "action": "按 A 開始，看到棋盤就傳遞 micro:bit。看到骷髏時停止。",
    "hint": "每局重新抽取，大家事先不知道哪一秒會結束。",
    "check": "我知道棋盤是開始、骷髏是停止",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>A</b><p>開始傳遞</p></div><div><b>5～15</b><p>隨機倒數</p></div><div><b>☠</b><p>停止</p></div></div>"
  },
  {
    "title": "按 A，抽出倒數次數",
    "action": "建立「次數」變數。在 A 事件把「次數」設為隨機取數 5 到 15，接著顯示棋盤。",
    "hint": "5 和 15 都可能抽到。棋盤是開始提示。",
    "check": "每一局會抽一個 5 到 15 的整數",
    "paths": [
      [
        "input",
        "輸入"
      ],
      [
        "variable",
        "變數"
      ],
      [
        "math",
        "數學"
      ],
      [
        "basic",
        "基本"
      ]
    ],
    "code": "let 次數 = 0\ninput.onButtonPressed(Button.A, function () {\n    次數 = randint(5, 15)\n    basic.showIcon(IconNames.Chessboard)\n})\n",
    "image": "assets/14potato/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "次數大於 0 就繼續",
    "action": "在棋盤下方接「重複判斷 次數 > 0」。迴圈裡放「次數改變 −1」，再暫停 1000 毫秒。",
    "hint": "如果抽到 5，次數會從 5 減到 0，共暫停 5 次。忘了減 1，條件會一直成立。",
    "check": "減 1 和暫停都在迴圈裡",
    "paths": [
      [
        "loop",
        "迴圈"
      ],
      [
        "variable",
        "變數"
      ],
      [
        "basic",
        "基本"
      ]
    ],
    "code": "let 次數 = 0\ninput.onButtonPressed(Button.A, function () {\n    次數 = randint(5, 15)\n    basic.showIcon(IconNames.Chessboard)\n    while (次數 > 0) {\n        次數 += -1\n        basic.pause(1000)\n    }\n})\n",
    "image": "assets/14potato/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "歸零後才顯示骷髏",
    "action": "把「顯示圖示：骷髏」接在迴圈下方，仍放在 A 事件裡。",
    "hint": "每輪開始前先檢查「次數 > 0」。次數變成 0 後，等當輪的暫停做完，才離開迴圈。",
    "check": "骷髏在迴圈下方，整局只顯示一次",
    "paths": [
      [
        "basic",
        "基本"
      ]
    ],
    "code": "let 次數 = 0\ninput.onButtonPressed(Button.A, function () {\n    次數 = randint(5, 15)\n    basic.showIcon(IconNames.Chessboard)\n    while (次數 > 0) {\n        次數 += -1\n        basic.pause(1000)\n    }\n    basic.showIcon(IconNames.Skull)\n})\n",
    "image": "assets/14potato/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "和同學試玩",
    "action": "按一次 A 開一局。看到骷髏才停止傳遞，再按 A 開下一局。",
    "hint": "1000 毫秒 = 1 秒。倒數暫停的合計時間是 5～15 秒，另有顯示圖示等操作時間。",
    "check": "我能按 A 開始並在看到骷髏時停止",
    "paths": [],
    "code": "let 次數 = 0\ninput.onButtonPressed(Button.A, function () {\n    次數 = randint(5, 15)\n    basic.showIcon(IconNames.Chessboard)\n    while (次數 > 0) {\n        次數 += -1\n        basic.pause(1000)\n    }\n    basic.showIcon(IconNames.Skull)\n})\n",
    "image": "assets/14potato/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
