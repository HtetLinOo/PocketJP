# Countdown 04 · narration aligned for local review

Adapted [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains the measured Three.js spline, easing, pulse stops and deterministic stage. Adapts PocketJP Countdown 02's projected sparks and typography to three new illustrated destinations. The original demo metadata in style.json is for attribution.

[narration brief](narration.txt) · [timed captions](storyboard.md) · [sources](research.md) · [platform copy](social.md)

Use the original private 58.24 s recording. Run `node episodes/countdown-4/voice.mjs` to import it from Downloads or pass the M4A path as an argument. The helper verifies the take and never overwrites an existing file. Local target `public/audio/local-countdown-4.m4a`.

The edit skips 24 frames of leading silence at 30 fps and uses +4 dB gain at normal speed. The closing question ends near 55.83 s. The full take fits before the PocketJP banner at 57.50–60.50 s. Three 16-frame dissolves blend only the illustrations. Captions remain continuous. The final choice shows the port, fox parade and tower together.

Review `npm run preview -- countdown-4` before running `npm run final -- countdown-4 --approved`. Local render and approval are pending.
