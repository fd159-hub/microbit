const LESSONS = [
  {
    "id": "lesson17bomb",
    "code": "radio.onReceivedNumber(function (收到的數字) {\n    剩餘次數 = 收到的數字\n})\ninput.onGesture(Gesture.Shake, function () {\n    if (剩餘次數 > 0) {\n        radio.sendNumber(剩餘次數)\n        剩餘次數 = -1\n    }\n})\ninput.onButtonPressed(Button.AB, function () {\n    剩餘次數 = randint(10, 20)\n})\nlet 剩餘次數 = 0\nradio.setGroup(1)\n剩餘次數 = -1\nbasic.forever(function () {\n    if (剩餘次數 > 0) {\n        basic.showIcon(IconNames.Chessboard)\n        剩餘次數 += -1\n    }\n    if (剩餘次數 == 0) {\n        basic.showIcon(IconNames.Skull)\n    }\n    if (剩餘次數 < 0) {\n        basic.clearScreen()\n    }\n})\n"
  }
];
const fullProgram = LESSONS[0].code;
