const GUIDE_STEPS = [
  {
    "title": "先認識定時炸彈",
    "action": "兩台 micro:bit 各拿一台。一人按 A＋B 開始倒數，搖晃時把剩下的次數傳給另一台。",
    "hint": "哪一台倒數到 0，哪一台就顯示骷髏。",
    "check": "我知道只要一台按 A＋B 開局",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>A＋B</b><p>開始倒數</p></div><div><b>↝</b><p>搖晃傳送</p></div><div><b>☠</b><p>到 0 停止</p></div></div>"
  },
  {
    "title": "加入同一個廣播群組",
    "action": "在「當啟動時」把廣播群組設為 1，再把「剩餘次數」設為 −1。",
    "hint": "兩台要用同一個群組。−1 表示這台沒有在倒數。",
    "check": "兩台都是群組 1，開機時「剩餘次數」是 −1",
    "paths": [
      [
        "radio",
        "廣播"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "let 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\n",
    "image": "assets/17bomb/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "按 A＋B 開始倒數",
    "action": "用「當按鈕 A＋B 被按下」把「剩餘次數」設為隨機取數 10 到 20。",
    "hint": "只有負責開局的那台按 A＋B。另一台先等接收。",
    "check": "開局時會抽出 10 到 20 的整數",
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
      ]
    ],
    "code": "input.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\n",
    "image": "assets/17bomb/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "讓三種數值各做一件事",
    "action": "在「重複無限次」加入三個「如果」。大於 0 就亮棋盤並減 1，等於 0 就亮骷髏，小於 0 就清空。",
    "hint": "三個「如果」會依序判斷。從 1 減到 0 的同一輪，就會亮出骷髏。",
    "check": "我能對照正數、0、負數三種結果",
    "paths": [
      [
        "basic",
        "基本"
      ],
      [
        "logic",
        "邏輯"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "input.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\nbasic.forever(function () {\n    if (剩餘次數 > 0) {\n        basic.showIcon(IconNames.Chessboard)\n        剩餘次數 += -1\n    }\n    if (剩餘次數 == 0) {\n        basic.showIcon(IconNames.Skull)\n    }\n    if (剩餘次數 < 0) {\n        basic.clearScreen()\n    }\n})\n",
    "image": "assets/17bomb/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "搖晃時，把次數傳出去",
    "action": "在「當手勢晃動發生」裡判斷「剩餘次數 > 0」。先廣播剩餘次數，再把自己設回 −1。",
    "hint": "例如還剩 7 次，就先送出 7。接著自己回到待機。",
    "check": "我先傳數字，再把「剩餘次數」設為 −1",
    "paths": [
      [
        "input",
        "輸入"
      ],
      [
        "logic",
        "邏輯"
      ],
      [
        "radio",
        "廣播"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "input.onGesture(Gesture.Shake, function () {\n    if (剩餘次數 > 0) {\n        radio.sendNumber(剩餘次數)\n        剩餘次數 = -1\n    }\n})\ninput.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\nbasic.forever(function () {\n    if (剩餘次數 > 0) {\n        basic.showIcon(IconNames.Chessboard)\n        剩餘次數 += -1\n    }\n    if (剩餘次數 == 0) {\n        basic.showIcon(IconNames.Skull)\n    }\n    if (剩餘次數 < 0) {\n        basic.clearScreen()\n    }\n})\n",
    "image": "assets/17bomb/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "收到幾次，就從幾次接著倒數",
    "action": "加入「當收到廣播數字時」。把收到的數字存進本機的「剩餘次數」。",
    "hint": "收到 7 就從 7 接著倒數，接收端不必再按 A＋B。",
    "check": "接收端用收到的數字更新「剩餘次數」",
    "paths": [
      [
        "radio",
        "廣播"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "radio.onReceivedNumber(function (收到的數字) {\n    剩餘次數 = 收到的數字\n})\ninput.onGesture(Gesture.Shake, function () {\n    if (剩餘次數 > 0) {\n        radio.sendNumber(剩餘次數)\n        剩餘次數 = -1\n    }\n})\ninput.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\nbasic.forever(function () {\n    if (剩餘次數 > 0) {\n        basic.showIcon(IconNames.Chessboard)\n        剩餘次數 += -1\n    }\n    if (剩餘次數 == 0) {\n        basic.showIcon(IconNames.Skull)\n    }\n    if (剩餘次數 < 0) {\n        basic.clearScreen()\n    }\n})\n",
    "image": "assets/17bomb/step-5.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "兩台板子輪流接力",
    "action": "兩台都下載同一份程式。只在一台按 A＋B，搖晃傳給另一台，再由另一台搖回來。",
    "hint": "同群組有三台以上時，其他合乎群組的板子也可能同時收到。先用兩台練習。",
    "check": "我能讓兩台交接倒數，並看到其中一台歸零亮骷髏",
    "paths": [],
    "code": "radio.onReceivedNumber(function (收到的數字) {\n    剩餘次數 = 收到的數字\n})\ninput.onGesture(Gesture.Shake, function () {\n    if (剩餘次數 > 0) {\n        radio.sendNumber(剩餘次數)\n        剩餘次數 = -1\n    }\n})\ninput.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\nbasic.forever(function () {\n    if (剩餘次數 > 0) {\n        basic.showIcon(IconNames.Chessboard)\n        剩餘次數 += -1\n    }\n    if (剩餘次數 == 0) {\n        basic.showIcon(IconNames.Skull)\n    }\n    if (剩餘次數 < 0) {\n        basic.clearScreen()\n    }\n})\n",
    "image": "assets/17bomb/step-6.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
