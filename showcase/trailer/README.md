# Sparrow Echo: trailer

An 82-second, music-only trailer (English on screen), recorded live from the game frame by frame. 1920x1080, 30 fps. No scene is longer than 6.8 seconds.

| File | What it is |
|---|---|
| `thumbnail.jpg` / `thumbnail.png` | the YouTube thumbnail (1280x720 / 1920x1080), also the first scene |
| `storyboard.md` | what the viewer sees, scene by scene |
| `shots.mjs` | the timeline: order, length in bars of music, captions |
| `acts.mjs` | what happens in each scene, and the camera |
| `plan.mjs`, `flights.json` | an autopilot that plays the levels by the real rules, and the turns it recorded |
| `game.mjs` | opens the game with a virtual clock and a free camera. `index.html` itself is never changed |
| `capture.mjs`, `sheet.sh` | records the scenes; puts all previews on one picture |
| `cards.mjs` | captions, title and thumbnail text |
| `music.py` | the original tune, "Twenty Seconds to Supper" (needs only numpy) |
| `render.mjs` | the final join |
| `itch.mjs` | cover (630x500) and five screenshots for itch.io, into `../itch/` |
| `fonts/` | Nunito and Lilita One, SIL Open Font License 1.1 |

## Make it again

```bash
node capture.mjs --preview && ./sheet.sh sheet.jpg   # three frames per scene, all on one picture
node capture.mjs                                     # records everything into clips/ (slow)
ffmpeg -y -ss 1.6 -i clips/T00.mp4 -frames:v 1 -q:v 1 cards/T00.jpg
node cards.mjs
python3 music.py
node render.mjs
```

Record again or replace single scenes with `--only A05,S16`. The finished video, `clips/`, `cards/`, `preview/` and `music.wav` are not kept in git; these commands rebuild them.
