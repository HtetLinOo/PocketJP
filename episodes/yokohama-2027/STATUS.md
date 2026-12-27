# Yokohama • Part 2 • awaiting narration

Source [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth). See [MIT license](../../vendor/explainer-video/LICENSE).

The metro-line-growth demo supplies the measured Three.js paths, controlled approach to each station, platform highlights and route pulses. The fictional historical network and counters were replaced by three real corridor diagrams, a day change, the one-train timetable, a service warning and an illustrated harbour.

- The current silent preview has 1,890 provisional content frames plus 90 branded frames. No preview or final has been exported here.
- Keep the original recording private. Suggested location for M4A is public/audio/local-yokohama-2027.m4a, or the same basename with .wav or .mp3 for that actual format.
- Saving the file alone does not enable audio. After receiving the take, set voice in episode.json to audio/local-yokohama-2027 with the correct extension, sync the cue frames and captions to the revised speech, and match shot frames to cue.end + 90. Leave a short hold after speech. Keep cue.end in frames at 30 fps.
- For local review run `npm run check -- yokohama-2027` followed by `npm run preview -- yokohama-2027`. Open out/yokohama-2027-preview.mp4. After syncing, preview again and check the reading, departure directions and final hold. Only after approval run `npm run final -- yokohama-2027 --approved`.
