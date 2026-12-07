const fullProgram = LESSONS[0].code;
const GUIDE_STEPS = [
  {
    "title": "先認識硬幣的兩面",
    "action": "人頭用骷髏圖示，背面用方形圖示。",
    "check": "我知道骷髏是人頭，方形是背面",
    "paths": [
      [
        "basic",
        "基本"
      ]
    ],
    "hint": "先看兩塊「顯示圖示」各代表哪一面。",
    "code": "input.onButtonPressed(Button.A, function () {\n    basic.showIcon(IconNames.Skull)\n    basic.showIcon(IconNames.Square)\n})\n",
    "image": "assets/12coin/step-0.png",
    "visual": "<p class=\"hint\">請在 MakeCode 對照上方指令。</p>"
  },
  {
    "title": "按 A，讓硬幣轉起來",
    "action": "在「當按鈕 A 被按下」內，依序放菱形、小菱形、菱形、小菱形。",
    "check": "四塊圖示依序接在 A 按鈕事件裡",
    "paths": [
      [
        "input",
        "輸入"
      ],
      [
        "basic",
        "基本"
      ]
    ],
    "hint": "",
    "code": "input.onButtonPressed(Button.A, function () {\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n})\n",
    "image": "assets/12coin/step-1.png",
    "visual": "<p class=\"hint\">請在 MakeCode 對照上方指令。</p>"
  },
  {
    "title": "用隨機布林值決定哪一面",
    "action": "在動畫下面放「如果／否則」，將判斷條件換成「隨機布林值」。",
    "check": "我知道每次只會抽到真或假",
    "paths": [
      [
        "logic",
        "邏輯"
      ],
      [
        "math",
        "數學"
      ]
    ],
    "hint": "需要在兩種結果中隨機選一個，且機會各半，就用這塊積木。點上方「看圖操作」，看看真與假怎麼決定走哪一條路。",
    "code": "input.onButtonPressed(Button.A, function () {\n    if (Math.randomBoolean()) {\n    } else {\n    }\n})\n",
    "image": "assets/12coin/step-2.png",
    "visual": "<p class=\"hint\">隨機布林值只有「真」和「假」兩種結果。</p>"
  },
  {
    "title": "顯示人頭或背面",
    "action": "「如果」內顯示骷髏，「否則」內顯示方形。",
    "check": "真顯示人頭，假顯示背面",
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
    "hint": "抽到真就走上方分支，抽到假就走下方分支。兩個分支只執行一個。",
    "code": "input.onButtonPressed(Button.A, function () {\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n    if (Math.randomBoolean()) {\n        basic.showIcon(IconNames.Skull)\n    } else {\n        basic.showIcon(IconNames.Square)\n    }\n})\n",
    "image": "assets/12coin/step-3.png",
    "visual": "<p class=\"hint\">請在 MakeCode 對照上方指令。</p>"
  },
  {
    "title": "多擲幾次看看",
    "action": "按 A 擲一次。等動畫結束，再按 A 擲下一次。",
    "check": "我能辨認兩種結果，也知道可能連續擲到同一面",
    "paths": [],
    "hint": "每一擲都重新抽，上一擲的結果不會決定下一擲。",
    "code": "input.onButtonPressed(Button.A, function () {\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n    basic.showIcon(IconNames.Diamond)\n    basic.showIcon(IconNames.SmallDiamond)\n    if (Math.randomBoolean()) {\n        basic.showIcon(IconNames.Skull)\n    } else {\n        basic.showIcon(IconNames.Square)\n    }\n})\n",
    "image": "assets/12coin/step-4.png",
    "visual": "<p class=\"hint\">請在 MakeCode 對照上方指令。</p>"
  }
];
