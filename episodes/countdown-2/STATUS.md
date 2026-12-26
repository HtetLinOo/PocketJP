# Countdown 02

Adapted [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains spline measurements, moving line tips, stop pulses and deterministic stage. Replaces the fictional rail history with an illustrative venue overview, original night scenes, Burmese text and coded effects.

The opening uses the original Tokyo train animation. The isolated iframe uses local copies of city.js, train.js and graphics.js from src/newyear at 1635ca1. Only this episode opts into the new audio trim and gain settings.

The supplied 61.547 s take is the timing reference. Playback skips 27 frames of initial silence and adds 7 dB of gain without changing speech speed. The last word ends at about 59.49 s in the video. The PocketJP banner runs from 60 to 63 s. The source audio stays private.

Keep the original take in `public/audio/local-countdown-2.m4a`. Alternatively run `node episodes/countdown-2/voice.mjs` to import Recording (3).m4a from Downloads. The helper accepts an explicit path and never overwrites the destination. The timeline is already set. No automatic pause estimation is needed.

Use `npm run preview -- countdown-2` to review the voice, text, train, venue changes and final greeting in out/countdown-2-preview.mp4. After approval use `npm run final -- countdown-2 --approved`. Local review and export are pending. See [platform copy](social.md).
