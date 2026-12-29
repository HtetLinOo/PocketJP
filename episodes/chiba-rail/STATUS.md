# Chiba rail · Recording draft

[Script](narration.txt) · [Shot plan and pronunciation](storyboard.md) · [Timetables](research.md) · [Posting copy](social.md)

Source [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth). See [MIT license](../../vendor/explainer-video/LICENSE). The station spline, easing and pulses now trace selected real stations. Local artwork, clocks and a timetable replace the demo city. Bundled Noto Sans Myanmar Bold uses the [SIL OFL](scene/OFL.txt).

The supplied 48 kHz stereo take is cued to a 30 fps, 2,226-frame edit. The first 48 source frames are skipped in Remotion and playback gain is 1.82×. Keep the original untrimmed `Recording (8).m4a` in Downloads. Run `node episodes/chiba-rail/voice.mjs` once or pass the full recording path as an argument. The helper verifies the take and copies it to the ignored local path `public/audio/local-chiba-rail.m4a`. It leaves the original untouched and never overwrites an existing file. If the correct copy is already present, no import is needed.

The station names, overnight service warning and recap follow the recorded order. The 43-minute transfer is a visual example during the closing reminder. Review locally with `npm run preview -- chiba-rail` before export. No video rendered here.
