const LESSONS = [
  {
    "id": "lesson14potato",
    "code": "let 次數 = 0\ninput.onButtonPressed(Button.A, function () {\n    次數 = randint(5, 15)\n    basic.showIcon(IconNames.Chessboard)\n    while (次數 > 0) {\n        次數 += -1\n        basic.pause(1000)\n    }\n    basic.showIcon(IconNames.Skull)\n})\n"
  }
];
