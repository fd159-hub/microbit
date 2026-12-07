const fullProgram = LESSONS[0].code;
const GUIDE_STEPS = [
  {
    "title": "先看三種出拳圖案",
    "action": "對照這三塊「顯示 指示燈」積木，看清楚布、剪刀和石頭各亮哪幾格。",
    "paths": [],
    "check": "我能分辨三個 LED 圖案",
    "hint": "",
    "visual": "<div class=\"rps-hand-cards\"><figure><figcaption>布</figcaption><a href=\"assets/11rps/paper-clean.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"看大圖：布\"><img src=\"assets/11rps/paper-clean.png\" alt=\"布的顯示指示燈積木\"></a></figure><figure><figcaption>剪刀</figcaption><a href=\"assets/11rps/scissors-clean.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"看大圖：剪刀\"><img src=\"assets/11rps/scissors-clean.png\" alt=\"剪刀的顯示指示燈積木\"></a></figure><figure><figcaption>石頭</figcaption><a href=\"assets/11rps/rock-clean.png\" target=\"_blank\" rel=\"noopener\" aria-label=\"看大圖：石頭\"><img src=\"assets/11rps/rock-clean.png\" alt=\"石頭的顯示指示燈積木\"></a></figure></div>",
    "code": "",
    "imageCaption": "官方積木截圖 · 點圖放大"
  },
  {
    "title": "搖晃時抽出 1～3",
    "action": "到「輸入」找「當姿勢 晃動 發生」，裡面放「變數 手勢 設為 隨機取數 1 到 3」。",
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
    "check": "每次搖晃都在事件裡重新抽數",
    "hint": "",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請依上方操作指令在 MakeCode 對照。</p>",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n})",
    "image": "assets/11rps/shake-clean.png"
  },
  {
    "title": "用條件判斷出哪一拳",
    "action": "在隨機取數下方接上「如果／否則如果／否則」，並將三塊「顯示 指示燈」放入對應分支。",
    "paths": [
      [
        "logic",
        "邏輯"
      ],
      [
        "basic",
        "基本"
      ]
    ],
    "check": "1 是布、2 是剪刀、3 是石頭",
    "hint": "手勢 = 1 顯示布，手勢 = 2 顯示剪刀，否則顯示石頭。",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請依上方操作指令在 MakeCode 對照。</p>",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n    if (手勢 == 1) {\n        basic.showLeds(`\n            # # # # #\n            # . . . #\n            # . . . #\n            # . . . #\n            # # # # #\n        `)\n    } else if (手勢 == 2) {\n        basic.showLeds(`\n            # # . . #\n            # # . # .\n            . . # . .\n            # # . # .\n            # # . . #\n        `)\n    } else {\n        basic.showLeds(`\n            . . . . .\n            . # # # .\n            . # # # .\n            . # # # .\n            . . . . .\n        `)\n    }\n})"
  },
  {
    "title": "出拳後播放音效",
    "action": "在每個分支的「顯示 指示燈」下方，各接一個「演奏 音階」，持續時間都設為 120 毫秒。",
    "paths": [
      [
        "music-category",
        "音效"
      ]
    ],
    "check": "三種手勢各有一個音階，放在各自分支內",
    "hint": "布是中音 G（392 Hz）、剪刀是高音 C（523 Hz）、石頭是中音 C（262 Hz）。",
    "visual": "<div class=\"rps-hand-cards rps-tone-cards\"><figure><figcaption>布</figcaption><a href=\"assets/11rps/tone-paper.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/11rps/tone-paper.png\" alt=\"布的演奏音階積木\"></a></figure><figure><figcaption>剪刀</figcaption><a href=\"assets/11rps/tone-scissors.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/11rps/tone-scissors.png\" alt=\"剪刀的演奏音階積木\"></a></figure><figure><figcaption>石頭</figcaption><a href=\"assets/11rps/tone-rock.png\" target=\"_blank\" rel=\"noopener\"><img src=\"assets/11rps/tone-rock.png\" alt=\"石頭的演奏音階積木\"></a></figure></div>",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n    if (手勢 == 1) {\n        basic.showLeds(`\n            # # # # #\n            # . . . #\n            # . . . #\n            # . . . #\n            # # # # #\n        `)\n        music.playTone(392, 120)\n    } else if (手勢 == 2) {\n        basic.showLeds(`\n            # # . . #\n            # # . # .\n            . . # . .\n            # # . # .\n            # # . . #\n        `)\n        music.playTone(523, 120)\n    } else {\n        basic.showLeds(`\n            . . . . .\n            . # # # .\n            . # # # .\n            . # # # .\n            . . . . .\n        `)\n        music.playTone(262, 120)\n    }\n})",
    "image": false,
    "imageCaption": "官方積木截圖 · 點圖放大"
  },
  {
    "title": "按 A 清空，開始新一局",
    "action": "另放一個「當按鈕 A 被按下」，依序將手勢設為 0、清空畫面、停止播放所有音效。",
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
      ],
      [
        "music-category",
        "音效"
      ]
    ],
    "check": "按 A 會清空畫面並停止聲音",
    "hint": "手勢 = 0 表示等待下一局。",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請依上方操作指令在 MakeCode 對照。</p>",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n    if (手勢 == 1) {\n        basic.showLeds(`\n            # # # # #\n            # . . . #\n            # . . . #\n            # . . . #\n            # # # # #\n        `)\n        music.playTone(392, 120)\n    } else if (手勢 == 2) {\n        basic.showLeds(`\n            # # . . #\n            # # . # .\n            . . # . .\n            # # . # .\n            # # . . #\n        `)\n        music.playTone(523, 120)\n    } else {\n        basic.showLeds(`\n            . . . . .\n            . # # # .\n            . # # # .\n            . # # # .\n            . . . . .\n        `)\n        music.playTone(262, 120)\n    }\n})\n\ninput.onButtonPressed(Button.A, function () {\n    手勢 = 0\n    basic.clearScreen()\n    music.stopAllSounds()\n})\n",
    "image": "assets/11rps/reset-official.png"
  },
  {
    "title": "和同學試玩",
    "action": "在右側模擬器按「搖晃」，對照每種手勢的聲音。按 A 清空，再搖晃一局。",
    "paths": [],
    "check": "我能用 A 清空並再出拳，也能分辨三種出拳音效",
    "hint": "下方是完整積木。如果播放不出聲，先確認模擬器是否靜音。",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請依上方操作指令在 MakeCode 對照。</p>",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n    if (手勢 == 1) {\n        basic.showLeds(`\n            # # # # #\n            # . . . #\n            # . . . #\n            # . . . #\n            # # # # #\n        `)\n        music.playTone(392, 120)\n    } else if (手勢 == 2) {\n        basic.showLeds(`\n            # # . . #\n            # # . # .\n            . . # . .\n            # # . # .\n            # # . . #\n        `)\n        music.playTone(523, 120)\n    } else {\n        basic.showLeds(`\n            . . . . .\n            . # # # .\n            . # # # .\n            . # # # .\n            . . . . .\n        `)\n        music.playTone(262, 120)\n    }\n})\n\ninput.onButtonPressed(Button.A, function () {\n    手勢 = 0\n    basic.clearScreen()\n    music.stopAllSounds()\n})\n",
    "image": "assets/11rps/full-tones.png"
  }
];
