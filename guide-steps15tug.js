const GUIDE_STEPS = [
  {
    "title": "先認識拔河",
    "action": "兩人各按一顆按鈕。A 往左拉，B 往右拉，把繩索拉過邊界就贏。",
    "hint": "亮點是繩索的位置，開局在正中央。",
    "check": "我知道 A 往左、B 往右",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>← A</b><p>向左拉</p></div><div><b>●</b><p>繩索</p></div><div><b>B →</b><p>向右拉</p></div></div>"
  },
  {
    "title": "讓亮點從中央出發",
    "action": "建立「繩索」並在啟動時設為 2。重複清空畫面，再點亮 x＝繩索、y＝2。",
    "hint": "LED 座標從 0 開始。x、y 都是 2 時，亮點在正中央。",
    "check": "我看到正中央只亮一格",
    "paths": [
      [
        "variable",
        "變數"
      ],
      [
        "basic",
        "基本"
      ],
      [
        "led",
        "LED"
      ]
    ],
    "code": "let 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(繩索, 2)\n})\n",
    "image": "assets/15tug/plot-unrounded.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "按 A 往左，按 B 往右",
    "action": "在 A 事件把「繩索」改變 −0.1，在 B 事件改變 0.1。",
    "hint": "從 2 開始，按 A 一次變成 1.9，按 B 一次變成 2.1。繩索現在會記錄小數。",
    "check": "A 改變 −0.1，B 改變 0.1",
    "paths": [
      [
        "input",
        "輸入"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "input.onButtonPressed(Button.A, function () {\n    繩索 += -0.1\n})\ninput.onButtonPressed(Button.B, function () {\n    繩索 += 0.1\n})\nlet 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(繩索, 2)\n})\n",
    "image": "assets/15tug/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "用四捨五入選出亮點",
    "action": "到「數學」找「四捨五入」，把原本放在 x 的「繩索」移進去，y 保持 2。",
    "hint": "繩索可以是小數，LED 的欄位只有 0、1、2、3、4。2.1 會選 x＝2，2.6 會選 x＝3。",
    "check": "我只把四捨五入放在 x，繩索變數仍保留小數",
    "paths": [
      [
        "math",
        "數學"
      ],
      [
        "led",
        "LED"
      ]
    ],
    "code": "input.onButtonPressed(Button.A, function () {\n    繩索 += -0.1\n})\ninput.onButtonPressed(Button.B, function () {\n    繩索 += 0.1\n})\nlet 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(Math.round(繩索), 2)\n})\n",
    "image": "assets/15tug/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "超過邊界才判定輸贏",
    "action": "在重複無限次裡加入判斷。繩索 < 0 時顯示 A WIN，否則如果繩索 > 4，就顯示 B WIN。兩種結果都先清空畫面。",
    "hint": "位置剛好等於 0 或 4 時，還在 LED 的邊緣。勝負用「繩索」原本的小數判斷。",
    "check": "我用原本的繩索數值判斷輸贏",
    "paths": [
      [
        "logic",
        "邏輯"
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
    "code": "input.onButtonPressed(Button.A, function () {\n    繩索 += -0.1\n})\ninput.onButtonPressed(Button.B, function () {\n    繩索 += 0.1\n})\nlet 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(Math.round(繩索), 2)\n    if (繩索 < 0) {\n        basic.clearScreen()\n        basic.showString(\"A WIN\")\n    } else if (繩索 > 4) {\n        basic.clearScreen()\n        basic.showString(\"B WIN\")\n    }\n})\n",
    "image": "assets/15tug/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "和同學試玩",
    "action": "一人按 A，一人按 B。試出 A WIN 和 B WIN。每試完一局，按模擬器的重新啟動，或按實體板的重設鍵。",
    "hint": "看到勝利訊息時這一局就結束。",
    "check": "我能試出兩種勝利結果，並重設回中央",
    "paths": [],
    "code": "input.onButtonPressed(Button.A, function () {\n    繩索 += -0.1\n})\ninput.onButtonPressed(Button.B, function () {\n    繩索 += 0.1\n})\nlet 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(Math.round(繩索), 2)\n    if (繩索 < 0) {\n        basic.clearScreen()\n        basic.showString(\"A WIN\")\n    } else if (繩索 > 4) {\n        basic.clearScreen()\n        basic.showString(\"B WIN\")\n    }\n})\n",
    "image": "assets/15tug/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
