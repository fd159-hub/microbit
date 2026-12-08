const LESSONS = [
  {
    "id": "lesson13time",
    "code": "let 開始 = 0\nlet 結束 = 0\nlet 分數 = 0\ninput.onButtonPressed(Button.A, function () {\n    開始 = input.runningTime()\n    basic.showIcon(IconNames.Chessboard)\n})\ninput.onButtonPressed(Button.B, function () {\n    結束 = input.runningTime() - 開始\n    分數 = Math.abs(結束 - 7000)\n    basic.showNumber(分數)\n})\n"
  }
];
