# PocketJP · နှစ်သစ်ဆုတောင်း ၂၀၂၇

Source [doorlessai/explainer-video · metro-line-growth](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/metro-line-growth). See [MIT license](../../vendor/explainer-video/LICENSE).

This is a 39-second illustrated vertical greeting at 30 fps. The local adaptation keeps the pinned stage, arc-length sampling, endpoint rings and moving tip. The line now links two bridges. Six independent paintings, a clock, fireworks and Burmese typography replace the demo atlas and its labels. STYLE.md and style.json describe the upstream template only.

The 36-second scene is followed by the 3-second PocketJP banner. The existing audio slot plays the 39-second ambience and effects mix. No narration file or music is needed. The illustrations live in public/images/wishes-2027. Preview and final review are local.

From the project root, pull main and run `npm run preview -- wishes-2027`. Review the two bridges, each separate landmark, clock ticks at 18–21 seconds, Burmese line breaks, effects level and brand close in `out/wishes-2027-preview.mp4`. After approval, run `npm run final -- wishes-2027 --approved` to export `out/wishes-2027-final.mp4`.
