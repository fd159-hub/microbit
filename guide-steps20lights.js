const GUIDE_STEPS = [
  {
    "title": "先認識 123木頭人",
    "action": "發令端切換「狀態」，玩家端收到後照著做。「可走」就前進，「停止」就原地停住。",
    "hint": "發令端和玩家端各用一台 micro:bit，分別製作程式。",
    "check": "我知道哪一台負責發令、哪一台負責接收",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>可走</b><p>可以前進</p></div><div><b>↝</b><p>廣播狀態</p></div><div><b>停止</b><p>原地停住</p></div></div>"
  },
  {
    "title": "發令端｜設定狀態和群組",
    "action": "建立「狀態」「可走」「停止」三個變數，啟動時分別設為 0、1、2，再把廣播群組設為 1。",
    "hint": "「狀態」記住這一刻的指令。0 是尚未發令，1 是「可走」，2 是「停止」。",
    "check": "我已設定狀態 0、可走 1、停止 2，以及廣播群組 1",
    "paths": [
      [
        "variable",
        "變數"
      ],
      [
        "radio",
        "廣播"
      ]
    ],
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\n",
    "image": "assets/20lights/step-1.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "發令端｜按 A 放行，按 B 停止",
    "action": "按 A 把「狀態」設為「可走」，再顯示 ✓。按 B 把「狀態」設為「停止」，再顯示 ✕。",
    "hint": "✓ 和 ✕ 是板子上的提示。下一步要廣播的是「狀態」裡的數字。",
    "check": "按 A 時「狀態」為「可走」，按 B 時為「停止」",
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
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    狀態 = 可走\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    狀態 = 停止\n    basic.showIcon(IconNames.No)\n})\n",
    "image": "assets/20lights/step-2.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "發令端｜持續廣播狀態",
    "action": "在「重複無限次」中加入廣播發送數字，送出「狀態」。將專案命名為「123木頭人－發令端」。",
    "hint": "發令端會持續送出目前的狀態，玩家端晚一點開機也能收到。",
    "check": "發送的數字是「狀態」，發令端專案已命名",
    "paths": [
      [
        "basic",
        "基本"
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
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    狀態 = 可走\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    狀態 = 停止\n    basic.showIcon(IconNames.No)\n})\nbasic.forever(function () {\n    radio.sendNumber(狀態)\n})\n",
    "image": "assets/20lights/step-3.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜另開一個新專案",
    "action": "在 MakeCode 首頁新增「123木頭人－玩家端」。啟動設定與發令端相同：「狀態」0、「可走」1、「停止」2，廣播群組 1。",
    "hint": "保留剛完成的發令端專案。兩台使用相同群組，才能收到彼此的廣播。",
    "check": "玩家端是新專案，群組也設為 1",
    "paths": [
      [
        "variable",
        "變數"
      ],
      [
        "radio",
        "廣播"
      ]
    ],
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\n",
    "image": "assets/20lights/step-1.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜收到什麼就記下來",
    "action": "加入「當收到廣播數字時」，把「狀態」設成「收到的數字」。",
    "hint": "收到 1 就把「狀態」記成 1，收到 2 就把「狀態」記成 2。",
    "check": "我把接收的數字存到「狀態」",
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
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\n",
    "image": "assets/20lights/step-4.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜依狀態顯示圖示",
    "action": "在「重複無限次」中判斷：「狀態」等於「可走」就顯示 ✓，等於「停止」就顯示 ✕。",
    "hint": "兩個條件用同一組「如果／否則如果」。「狀態」是 0 時，兩個條件都不成立。",
    "check": "玩家端收到「可走」的代碼 1 顯示 ✓，收到「停止」的代碼 2 顯示 ✕",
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
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\nbasic.forever(function () {\n    if (狀態 == 可走) {\n        basic.showIcon(IconNames.Yes)\n    } else if (狀態 == 停止) {\n        basic.showIcon(IconNames.No)\n    }\n})\n",
    "image": "assets/20lights/step-5.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜停止時才計算變動幅度",
    "action": "新增「變動幅度」變數，再放另一個「重複無限次」。當「狀態」等於「停止」，就算「加速度強度 − 1000」的絕對值。",
    "hint": "靜止時的強度約是 1000 mg。用絕對值看讀數偏離 1000 有多遠。",
    "check": "加速度的計算放在「狀態＝停止」裡",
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
        "logic",
        "邏輯"
      ],
      [
        "input",
        "輸入"
      ],
      [
        "math",
        "數學"
      ]
    ],
    "code": "let 變動幅度 = 0\nlet 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\nbasic.forever(function () {\n    if (狀態 == 可走) {\n        basic.showIcon(IconNames.Yes)\n    } else if (狀態 == 停止) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (狀態 == 停止) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n    }\n})\n",
    "image": "assets/20lights/step-6.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜變動超過 100 才出局",
    "action": "在「狀態＝停止」的判斷裡，接著檢查「變動幅度 > 100」。大於 100 就執行「遊戲結束」。",
    "hint": "剛好 100 不會出局。「可走」時不檢查玩家有沒有移動。",
    "check": "「遊戲結束」放在「狀態＝停止」和「變動幅度 > 100」的判斷裡",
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
        "game",
        "遊戲（進階）"
      ]
    ],
    "code": "let 變動幅度 = 0\nlet 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\nbasic.forever(function () {\n    if (狀態 == 可走) {\n        basic.showIcon(IconNames.Yes)\n    } else if (狀態 == 停止) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (狀態 == 停止) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n",
    "image": "assets/20lights/step-7.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "多人一起玩 123木頭人",
    "action": "一台 micro:bit 裝發令端程式，其餘每台裝同一份玩家端程式。一人按 A 發出「可走」，按 B 發出「停止」，大家一起玩。",
    "hint": "同組的發令端和玩家端用相同的廣播群組。多組同時玩時，每組用不同的群組號碼。出局後可按重設鍵再玩。",
    "check": "同組每台玩家端都會跟著切換狀態，在「停止」時晃動的玩家會出局",
    "paths": [],
    "code": "let 變動幅度 = 0\nlet 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\nbasic.forever(function () {\n    if (狀態 == 可走) {\n        basic.showIcon(IconNames.Yes)\n    } else if (狀態 == 停止) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (狀態 == 停止) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n",
    "image": "assets/20lights/step-8.png?v=statue-state-1",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
