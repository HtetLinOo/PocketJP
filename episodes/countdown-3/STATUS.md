# Countdown 03 · narration aligned for local review

Adapted [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains the measured Three.js spline, easing, pulse stops and deterministic stage. Adapts PocketJP Countdown 02's projected sparks and typography to three new illustrated destinations. The original demo metadata in style.json is for attribution.

[narration brief](narration.txt) · [timed captions](storyboard.md) · [sources](research.md) · [platform copy](social.md)

The 62.400 s take is private. Import the original from Downloads with `node episodes/countdown-3/voice.mjs` or pass the M4A path as an argument. The helper verifies the file and never overwrites an existing recording. Target: `public/audio/local-countdown-3.m4a`.

At 30 fps the first 24 frames of leading silence are skipped and playback gain is +4 dB. Speech ends near 60.79 s. The banner runs from 61.50 to 64.50 s. The three 16-frame dissolves keep captions independent of the background. The standalone fireworks teaser points to episode 04 without suggesting fireworks at the food hall.

Run `npm run preview -- countdown-3`. Review the speech, transitions and banner before `npm run final -- countdown-3 --approved`. No render or approval has been made.
