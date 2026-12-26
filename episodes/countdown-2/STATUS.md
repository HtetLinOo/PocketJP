# Countdown 02

Adapted [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains spline measurements, moving line tips, stop pulses and deterministic stage. Replaces the fictional rail history with an illustrative venue overview, original night scenes, Burmese text and coded effects.

The first six seconds revisit the train and skyline from tokyo-newyear-2027. The local iframe stages only the scene directory, so scene/rail contains unmodified copies of city.js, train.js and graphics.js from src/newyear at 1635ca1. This keeps the original episode and the shared renderer unchanged. The map introduces three Countdown precautions at 6 seconds.

The creator supplied the complete 13-paragraph script. The episode includes the share reminder and the New Year wish before the logo outro. The 57-second caption cut has no audio. No voice file was supplied. Local review and export are pending.

For optional voice, save one take as `public/audio/local-countdown-2.m4a` (or .wav or .mp3) and run `node episodes/countdown-2/voice.mjs` from the project root. This updates episode.json and scene/clock.js locally, using the duration and estimated paragraph pauses. Keep those voice edits local. Check city changes, the share reminder and the final greeting by ear before export. Run `npm run check -- countdown-2`, then `npm run preview -- countdown-2`. Verify Myanmar text, voice, effects, branding and outro in out/countdown-2-preview.mp4. After approval use `npm run final -- countdown-2 --approved`. See [platform copy](social.md).
