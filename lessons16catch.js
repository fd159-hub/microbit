const LESSONS = [
  {
    "id": "lesson16catch",
    "code": "input.onButtonPressed(Button.A, function () {\n    if (亮點.get(LedSpriteProperty.X) == 2) {\n        game.addScore(1)\n        縮短時間 += 10\n    } else {\n        game.gameOver()\n    }\n})\nlet 亮點: game.LedSprite = null\n亮點 = game.createSprite(2, 2)\nlet 縮短時間 = 0\nbasic.forever(function () {\n    亮點.move(1)\n    亮點.ifOnEdgeBounce()\n    basic.pause(500 - 縮短時間)\n})\n"
  }
];
const fullProgram = LESSONS[0].code;
