# The Starling Line

A fox waits by a snowy viaduct. Every 36 seconds, a night train brings a new constellation to the valley.

[Visit the valley](https://sayhiben.github.io/the-starling-line/) · [Watch the 2 minute, 24 second film](https://sayhiben.github.io/the-starling-line/The%20Starling%20Line.mp4)

[![A red fox watches a train cross a moonlit lake under a constellation shaped like a bird.](The%20Starling%20Line.png)](https://sayhiben.github.io/the-starling-line/)

Tap a few places in the sky to draw your own constellation. Each spark starts at the fox’s nose. The stars fade after a few seconds.

## Controls

Move the pointer or tap the screen to reveal the controls. The music starts muted. If your device requests reduced motion, press play to start the train.

| Key | Action |
| --- | --- |
| M | Toggle the music |
| Space | Pause or resume |
| F | Toggle full screen where supported |

## Run locally

Open `index.html` in a browser. The scene uses the Canvas 2D API and plain JavaScript. GitHub Pages serves the root of `main` directly.

To make a single file for offline viewing, run `node build.cjs`. It embeds the scripts and the original instrumental score in `The Starling Line.html`. No packages are required.

## Inside the scene

The valley, viaduct, steam engine and northern lights are drawn in code. The fox has a hand-drawn pixel grid in [fox.js](fox.js). The four constellations and their transformation into starlings live in [src/air.js](src/air.js). The piano, woodwind and cello score was created with OpenAI Sound.
