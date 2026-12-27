# Yokohama Part 2 • private narration synced for local review

Source [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth). See [MIT license](../../vendor/explainer-video/LICENSE).

The metro-line-growth scene uses the original measured curves, stops, pulses and platform highlights. The route board now follows the named stations. The text and warning are above the caption area.

The supplied take lasts 56.277 s. Playback skips 18 frames of lead silence and applies +7 dB to the voice. The source is unchanged. At 30 fps, the last spoken phrase ends around frame 1635. The closing banner starts at 1650. The video ends at 1740 (58 s).

Keep the original M4A private. From the repository root, with the original Recording (5).m4a in Downloads, use the commands below. The import checks the recording, leaves the original alone and will never overwrite an existing take. You can also pass its full path as an argument or put the original at public/audio/local-yokohama-2027.m4a.

```powershell
node episodes/yokohama-2027/voice.mjs
npm run preview -- yokohama-2027
```

Review out/yokohama-2027-preview.mp4. Check the first word, station names, volume, subtitles and end hold. Repeat the preview after edits. After approval only, use `npm run final -- yokohama-2027 --approved`. The final path is out/yokohama-2027-final.mp4. No video or approval files are included.
