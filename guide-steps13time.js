const fullProgram = LESSONS[0].code;
const GUIDE_STEPS = [
  {
    "title": "先認識 7 秒挑戰",
    "action": "先按 A，心裡數到 7 秒，再按 B 看分數。",
    "hint": "7 秒 = 7000 毫秒。分數是和 7 秒相差幾毫秒，越小越準。",
    "check": "我知道分數越小越準",
    "paths": [
      [
        "input",
        "輸入"
      ]
    ],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>A</b><p>開始</p></div><div><b>7 秒</b><p>心裡默數</p></div><div><b>B</b><p>看分數</p></div></div>"
  },
  {
    "title": "按 A，記下開始時間",
    "action": "建立「開始」「結束」「分數」三個變數。在 A 事件把「運行時間（ms）」存進「開始」，再顯示棋盤。",
    "hint": "執行時間從 micro:bit 開機起算。按 A 是記住起點，棋盤只是開始提示。",
    "check": "按 A 會記下「開始」並顯示棋盤",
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
        "basic",
        "基本"
      ]
    ],
    "code": "let 開始 = 0\nlet 結束 = 0\nlet 分數 = 0\ninput.onButtonPressed(Button.A, function () {\n    開始 = input.runningTime()\n    basic.showIcon(IconNames.Chessboard)\n})",
    "image": "assets/13time/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "按 B，算出經過多久",
    "action": "在 B 事件裡，用「現在的執行時間 − 開始」算出經過時間，存進「結束」。",
    "hint": "例如 A 時的執行時間是 10000，B 時是 17100，兩者相減得到 7100 毫秒。",
    "check": "我用現在的執行時間減去「開始」",
    "paths": [
      [
        "input",
        "輸入"
      ],
      [
        "math",
        "數學"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "let 開始 = 0\nlet 結束 = 0\nlet 分數 = 0\ninput.onButtonPressed(Button.A, function () {\n    開始 = input.runningTime()\n    basic.showIcon(IconNames.Chessboard)\n})\ninput.onButtonPressed(Button.B, function () {\n    結束 = input.runningTime() - 開始\n})",
    "image": "assets/13time/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "用絕對值算出差幾毫秒",
    "action": "在 B 事件接著算「結束 − 7000」，取絕對值後存進「分數」。",
    "hint": "6900 − 7000 = −100，7100 − 7000 = 100。兩次都差 100 毫秒，取絕對值後都是 100 分。",
    "check": "早按或晚按 100 毫秒都會得 100 分",
    "paths": [
      [
        "math",
        "數學"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "let 開始 = 0\nlet 結束 = 0\nlet 分數 = 0\ninput.onButtonPressed(Button.A, function () {\n    開始 = input.runningTime()\n    basic.showIcon(IconNames.Chessboard)\n})\ninput.onButtonPressed(Button.B, function () {\n    結束 = input.runningTime() - 開始\n    分數 = Math.abs(結束 - 7000)\n})",
    "image": "assets/13time/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "顯示分數並試玩",
    "action": "把「顯示數字：分數」接在最後。連續挑戰三次，每次都先按 A。",
    "hint": "剛好 7000 毫秒顯示 0。這份程式請先按 A 再按 B。",
    "check": "我能用 A 開始、B 結束並讀出分數",
    "paths": [
      [
        "basic",
        "基本"
      ]
    ],
    "code": "let 開始 = 0\nlet 結束 = 0\nlet 分數 = 0\ninput.onButtonPressed(Button.A, function () {\n    開始 = input.runningTime()\n    basic.showIcon(IconNames.Chessboard)\n})\ninput.onButtonPressed(Button.B, function () {\n    結束 = input.runningTime() - 開始\n    分數 = Math.abs(結束 - 7000)\n    basic.showNumber(分數)\n})\n",
    "image": "assets/13time/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
