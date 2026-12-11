const GUIDE_STEPS = [
  {
    "title": "先認識亮點捕手",
    "action": "亮點會左右來回跑。它到正中央時，立刻按 A。",
    "hint": "抓準得 1 分，抓錯遊戲結束。",
    "check": "我知道要等亮點到正中央才按 A",
    "paths": [],
    "code": "",
    "visual": "<div class=\"prep-flow\"><div><b>↔</b><p>亮點來回</p></div><div><b>A</b><p>到中央才按</p></div><div><b>＋1</b><p>抓準得分</p></div></div>"
  },
  {
    "title": "在中央建立亮點",
    "action": "在「當啟動時」建立 LED 精靈，把它存到變數「亮點」。設定 x＝2、y＝2。",
    "hint": "LED 的欄、列都從 0 數到 4，(2, 2) 在正中央。",
    "check": "開機時中央亮一格",
    "paths": [
      [
        "game",
        "遊戲（進階）"
      ],
      [
        "variable",
        "變數"
      ]
    ],
    "code": "let 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\n",
    "image": "assets/16catch/step-1.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "讓亮點左右來回",
    "action": "在「重複無限次」依序放入讓亮點移動 1 格、碰到邊緣就反彈、暫停 100 毫秒。",
    "hint": "反彈改變移動方向。暫停讓眼睛跟得上每次移動。",
    "check": "亮點會沿著中央一列來回",
    "paths": [
      [
        "game",
        "遊戲（進階）"
      ],
      [
        "basic",
        "基本"
      ]
    ],
    "code": "let 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(100)\n})\n",
    "image": "assets/16catch/step-2.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "抓到中央才得分",
    "action": "在 A 按鈕事件判斷「亮點的 x＝2」。成立就加 1 分，否則結束遊戲。",
    "hint": "亮點始終在 y＝2 的同一列，所以判斷位置只要讀 x。",
    "check": "x＝2 時加分，其他欄會結束遊戲",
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
        "game",
        "遊戲（進階）"
      ]
    ],
    "code": "input.onButtonPressed(Button.A, function () {\n    if (亮點.get(LedSpriteProperty.X) == 2) {\n        game.addScore(1)\n    } else {\n        game.gameOver()\n    }\n})\nlet 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(100)\n})\n",
    "image": "assets/16catch/step-3.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "每得一分，累加 10 毫秒",
    "action": "建立「縮短時間」，啟動時設為 0。在加分積木下方接「縮短時間改變 10」。",
    "hint": "抓對兩次，「縮短時間」就累加到 20。下一步會用它算等待時間。",
    "check": "改變 10 的積木接在加分下方，仍在「如果」裡",
    "paths": [
      [
        "variable",
        "變數"
      ]
    ],
    "code": "input.onButtonPressed(Button.A, function () {\n    if (亮點.get(LedSpriteProperty.X) == 2) {\n        game.addScore(1)\n        縮短時間 += 10\n    } else {\n        game.gameOver()\n    }\n})\nlet 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nlet 縮短時間 = 0\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(100)\n})\n",
    "image": "assets/16catch/step-4.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "把等待時間改成 500 減縮短時間",
    "action": "把暫停的 100 換成「500 − 縮短時間」。分數越高，亮點等得越短。",
    "hint": "開局等 500 毫秒；抓對一次等 490，再抓對一次等 480。",
    "check": "我能說出為什麼「縮短時間」變大時，亮點反而加快",
    "paths": [
      [
        "math",
        "數學"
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
    "code": "input.onButtonPressed(Button.A, function () {\n    if (亮點.get(LedSpriteProperty.X) == 2) {\n        game.addScore(1)\n        縮短時間 += 10\n    } else {\n        game.gameOver()\n    }\n})\nlet 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nlet 縮短時間 = 0\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(500 - 縮短時間)\n})\n",
    "image": "assets/16catch/step-5.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  },
  {
    "title": "挑戰連續抓準",
    "action": "試著連續得分，再故意按錯一次。遊戲結束後，用模擬器重新啟動或按實體板的重設鍵。",
    "hint": "進階版從 500 毫秒起跑，先留給玩家瞄準的時間。",
    "check": "我能抓準中央得分，也能重開一局",
    "paths": [],
    "code": "input.onButtonPressed(Button.A, function () {\n    if (亮點.get(LedSpriteProperty.X) == 2) {\n        game.addScore(1)\n        縮短時間 += 10\n    } else {\n        game.gameOver()\n    }\n})\nlet 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nlet 縮短時間 = 0\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(500 - 縮短時間)\n})\n",
    "image": "assets/16catch/step-6.png",
    "visual": "<p class=\"hint\">積木圖暫時無法載入，請在 MakeCode 對照操作指令。</p>"
  }
];
