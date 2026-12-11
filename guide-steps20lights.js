const GUIDE_STEPS = [
  {
    "title": "先分好發令端和玩家端",
    "action": "一台發令，其他台當玩家。看到 ✓ 就前進，看到 ✕ 就停住。",
    "hint": "發令端和玩家端要做成兩個不同的 MakeCode 專案。",
    "check": "我知道哪一台負責發令、哪一台負責接收",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>A · ✓</b><p>綠燈前進</p></div><div><b>↝</b><p>廣播燈號</p></div><div><b>B · ✕</b><p>紅燈停住</p></div></div>"
  },
  {
    "title": "發令端｜設定燈號和群組",
    "action": "建立「燈號」「綠燈」「紅燈」。在啟動時分別設成 0、1、2，再把廣播群組設為 1。",
    "hint": "綠燈 1、紅燈 2 是兩台約好的代碼。燈號 0 表示還未發令。",
    "check": "我已設定燈號 0、綠燈 1、紅燈 2，以及廣播群組 1",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\n",
    "image": "assets/20lights/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "發令端｜按 A 放行，按 B 停止",
    "action": "A 事件把「燈號」設為「綠燈」，顯示 ✓。B 事件把「燈號」設為「紅燈」，顯示 ✕。",
    "hint": "按鈕改的是「燈號」這個變數，因此下一步的廣播會跟著換數字。",
    "check": "按 A 顯示 ✓，按 B 顯示 ✕",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    燈號 = 綠燈\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    燈號 = 紅燈\n    basic.showIcon(IconNames.No)\n})\n",
    "image": "assets/20lights/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "發令端｜持續廣播燈號",
    "action": "在「重複無限次」中加入廣播發送數字，送出「燈號」。將專案命名為「紅綠燈－發令端」。",
    "hint": "發令端會持續送出目前的燈號，玩家端晚一點開機也能收到。",
    "check": "發送的數字是「燈號」，發令端專案已命名",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    燈號 = 綠燈\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    燈號 = 紅燈\n    basic.showIcon(IconNames.No)\n})\nbasic.forever(function () {\n    radio.sendNumber(燈號)\n})\n",
    "image": "assets/20lights/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜另開一個新專案",
    "action": "在 MakeCode 首頁新增「紅綠燈－玩家端」。啟動時也設定燈號 0、綠燈 1、紅燈 2，群組設為 1。",
    "hint": "保留剛完成的發令端專案。兩台使用相同群組，才能接收燈號。",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\n",
    "image": "assets/20lights/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜收到什麼就記下來",
    "action": "加入「當收到廣播數字時」，把「燈號」設成「收到的數字」。",
    "hint": "收到 1 就把燈號記成 1，收到 2 就把燈號記成 2。",
    "check": "我把接收的數字存到「燈號」",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\n",
    "image": "assets/20lights/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜把燈號變成圖示",
    "action": "在「重複無限次」判斷燈號。如果等於綠燈就顯示 ✓，否則如果等於紅燈就顯示 ✕。",
    "hint": "兩個條件用同一組「如果／否則如果」。燈號還是 0 時，兩個條件都不成立。",
    "check": "玩家端收 1 顯示 ✓，收 2 顯示 ✕",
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
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\nbasic.forever(function () {\n    if (燈號 == 綠燈) {\n        basic.showIcon(IconNames.Yes)\n    } else if (燈號 == 紅燈) {\n        basic.showIcon(IconNames.No)\n    }\n})\n",
    "image": "assets/20lights/step-5.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜紅燈才計算變動幅度",
    "action": "新增「變動幅度」變數，再放另一個「重複無限次」。如果是紅燈，就算「加速度強度 − 1000」的絕對值。",
    "hint": "靜止時的強度約是 1000 mg。用絕對值看讀數偏離 1000 有多遠。",
    "check": "加速度的計算放在「燈號＝紅燈」裡",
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
    "code": "let 變動幅度 = 0\nlet 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\nbasic.forever(function () {\n    if (燈號 == 綠燈) {\n        basic.showIcon(IconNames.Yes)\n    } else if (燈號 == 紅燈) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (燈號 == 紅燈) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n    }\n})\n",
    "image": "assets/20lights/step-6.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "玩家端｜變動超過 100 才出局",
    "action": "在紅燈的判斷裡，接在計算後面。如果「變動幅度 > 100」，就執行「遊戲結束」。",
    "hint": "剛好 100 不會出局。綠燈時不執行這段移動判斷。",
    "check": "遊戲結束的條件在紅燈判斷裡",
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
    "code": "let 變動幅度 = 0\nlet 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\nbasic.forever(function () {\n    if (燈號 == 綠燈) {\n        basic.showIcon(IconNames.Yes)\n    } else if (燈號 == 紅燈) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (燈號 == 紅燈) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n",
    "image": "assets/20lights/step-7.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "兩台一起測試紅綠燈",
    "action": "把發令端和玩家端分別下載到兩台板子。發令端輪流按 A、B，玩家比較紅燈靜止、紅燈晃動和綠燈晃動的結果。",
    "hint": "玩家出局後，按重設鍵重新開始。",
    "check": "玩家端能跟著換燈，紅燈明顯晃動時會出局",
    "paths": [],
    "code": "let 變動幅度 = 0\nlet 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\nbasic.forever(function () {\n    if (燈號 == 綠燈) {\n        basic.showIcon(IconNames.Yes)\n    } else if (燈號 == 紅燈) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (燈號 == 紅燈) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n",
    "image": "assets/20lights/step-8.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
