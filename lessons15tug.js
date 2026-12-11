const LESSONS = [
  {
    "id": "lesson15tug",
    "code": "input.onButtonPressed(Button.A, function () {\n    繩索 += -0.1\n})\ninput.onButtonPressed(Button.B, function () {\n    繩索 += 0.1\n})\nlet 繩索 = 2\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(Math.round(繩索), 2)\n    if (繩索 < 0) {\n        basic.clearScreen()\n        basic.showString(\"A WIN\")\n    } else if (繩索 > 4) {\n        basic.clearScreen()\n        basic.showString(\"B WIN\")\n    }\n})\n"
  }
];
const fullProgram = LESSONS[0].code;
