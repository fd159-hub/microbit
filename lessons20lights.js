const LESSONS = [
  {
    "id": "lesson20lights-controller",
    "code": "let 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\ninput.onButtonPressed(Button.A, function () {\n    狀態 = 可走\n    basic.showIcon(IconNames.Yes)\n})\ninput.onButtonPressed(Button.B, function () {\n    狀態 = 停止\n    basic.showIcon(IconNames.No)\n})\nbasic.forever(function () {\n    radio.sendNumber(狀態)\n})\n"
  },
  {
    "id": "lesson20lights",
    "code": "let 變動幅度 = 0\nlet 狀態 = 0\nlet 可走 = 1\nlet 停止 = 2\nradio.setGroup(1)\nradio.onReceivedNumber(function (收到的數字) {\n    狀態 = 收到的數字\n})\nbasic.forever(function () {\n    if (狀態 == 可走) {\n        basic.showIcon(IconNames.Yes)\n    } else if (狀態 == 停止) {\n        basic.showIcon(IconNames.No)\n    }\n})\nbasic.forever(function () {\n    if (狀態 == 停止) {\n        變動幅度 = Math.abs(input.acceleration(Dimension.Strength) - 1000)\n        if (變動幅度 > 100) {\n            game.gameOver()\n        }\n    }\n})\n"
  }
];
const controllerProgram = LESSONS[0].code;
const fullProgram = LESSONS[1].code;
