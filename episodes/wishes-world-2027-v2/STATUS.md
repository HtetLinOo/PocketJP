# PocketJP · Homeward Light | ၂၀၂၇ · v2

The first 42 seconds of [the worldwide greeting](../wishes-world-2027) lead into the approved [18-second family ending](../wishes-ending-2027) on a single timeline. The music plays from the beginning, with no trim or restart. Portrait 9:16, 30 fps, 1,800 frames. The original 39-second Japan and Myanmar greeting stays available as wishes-2027.

Adapted from [doorlessai/explainer-video · 3d-globe-network](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/3d-globe-network) under the [MIT license](../../vendor/explainer-video/LICENSE). STYLE.md and style.json document the upstream template. The local scene uses its Three.js globe, public-domain Natural Earth coastline, atmospheric shader, hubs and spherical paths. PocketJP adds a modeled aircraft, ten eastbound flights, nine converging lights, Burmese typography and fireworks. Positions depend on the requested time. The globe has fixed tilt and no roll. Longitude increases through the date line. A small corner globe stays steady over dissolving city art and expands once on the return from Dubai. The existing shared banner accepts an optional duration. This edition uses 58 seconds of animation and 2 seconds of branding. Other episodes retain their default.

Nine AI-generated city illustrations and the portrait [cover](thumbnail.jpg) were created for this cut. The Bagan opening uses the existing wishes-2027 painting. The return shows the illuminated Myanmar map, countdown, fireworks and a family meal. Font and [OFL](scene/OFL.txt) are bundled. The projected routes are artistic connections between cities, independent of local midnight times.

## Music record

[Homeward Light](../../public/audio/wishes-world-2027.mp3) is a 60-second AI-generated instrumental made for this episode from a text description. No reference recording, song sample or narration was supplied. The audio slot named voice contains the complete score. The original WAV and generation state stay outside the public repository. The MP3 includes a 3.75 dB gain adjustment, a short fade in and a 1.6-second fade out. These fingerprints identify the files and do not establish exclusivity or platform clearance.

- Source WAV SHA-256 `f9e72c7e807df1503f8f5559d5b5fed602efcef19b491cebf5f2b119ef2d537f`
- Published MP3 SHA-256 `d293d430373ebd4d414610f544f8a1e5e243538bcb5e17e1f12a7d13bde5a4a2`

## Local review

V2 uses one Remotion tab and a 120-second timeout. The stage defers heavy drawing until after frame selection and reports seek failures before the outer deadline. The preview uses a smaller canvas and terrain texture. The globe uses a smaller buffer for the corner view and switches to full detail on the return. Final output remains 1080 × 1920 at 30 fps. Generate a fresh preview after pulling this change.

Episode check passed. No render, approval or platform rights check has been performed. No extra audio file is needed.

1. Run `npm run preview -- wishes-world-2027-v2` from the project root.
2. Watch `out/wishes-world-2027-v2-preview.mp4`. Check the Bagan opening, the Pacific crossing, the phone conversation at 24–34s, Dubai at 38s, the homecoming, the 47s countdown, the two wishes and the 58s banner.
3. After approval run `npm run final -- wishes-world-2027-v2 --approved`. Review `out/wishes-world-2027-v2-final.mp4` and the platform's copyright checks before scheduling.

[Storyboard](storyboard.md) · [Posting copy](social.md)
