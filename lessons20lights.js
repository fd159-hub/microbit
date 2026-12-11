const LESSONS = [
  {
    "id": "lesson20lights-controller",
    "code": "let 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    燈號 = 綠燈\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    燈號 = 紅燈\n    basic.showIcon(IconNames.No)\n})\nbasic.forever(function () {\n    radio.sendNumber(燈號)\n})\n"
  },
  {
    "id": "lesson20lights",
    "code": "let 變動幅度 = 0\nlet 燈號 = 0\nlet 綠燈 = 1\nlet 紅燈 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    燈號 = 收到的數字\n})\nbasic.forever(function () {\n    if (燈號 == 綠燈) {\n        basic.showIcon(IconNames.Yes)\n    } else if (燈號 == 紅燈) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (燈號 == 紅燈) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n"
  }
];
const controllerProgram = LESSONS[0].code;
const fullProgram = LESSONS[1].code;
