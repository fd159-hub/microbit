const LESSONS = [
  {
    "id": "lesson11rps",
    "code": "let 手勢 = 0\ninput.onGesture(Gesture.Shake, function () {\n    手勢 = randint(1, 3)\n    if (手勢 == 1) {\n        basic.showLeds(`\n            # # # # #\n            # . . . #\n            # . . . #\n            # . . . #\n            # # # # #\n        `)\n        music.playTone(392, 120)\n    } else if (手勢 == 2) {\n        basic.showLeds(`\n            # # . . #\n            # # . # .\n            . . # . .\n            # # . # .\n            # # . . #\n        `)\n        music.playTone(523, 120)\n    } else {\n        basic.showLeds(`\n            . . . . .\n            . # # # .\n            . # # # .\n            . # # # .\n            . . . . .\n        `)\n        music.playTone(262, 120)\n    }\n})\n\ninput.onButtonPressed(Button.A, function () {\n    手勢 = 0\n    basic.clearScreen()\n    music.stopAllSounds()\n})\n"
  }
];
