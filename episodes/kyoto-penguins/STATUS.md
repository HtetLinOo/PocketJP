# ပင်ဂွင်းတွေရဲ့ အချစ်ရေးကို လိုက်မှတ်ရင်း…

## Local preview

Place the private 48 kHz stereo mix at `public/audio/local-kyoto-penguins.wav` in the project root. The mix includes the lead, Burmese narration at its original speed, original instrumental music, effects and the outro tail. Keep it local. Using the dry recording here would shift the dialogue.

Run `npm run preview -- kyoto-penguins` and review `out/kyoto-penguins-preview.mp4`. Check the opening binoculars, Chie’s reaction at 48.23 s, the keeper reveal at 69.57 s, and the chart at 86.70 s. Check Burmese glyphs, the logo and the last line before the three-second banner. Visual review is pending.

## Cast

| ဂျပန်အမည် | ဖတ်ရန် | ပုံထဲမှာ |
| --- | --- | --- |
| ちえ | ချိအဲ | ပန်းရောင်ဖဲပြား |
| しじょう | ရှိဂျိုး | လည်စည်းအနီ |
| あね | အာနဲ | ခရမ်းရောင်ပဝါ |
| うしわか | အုရှိဝါကာ | ဦးထုပ်အပြာ |
| じゅうじょう | ဂျူးဂျိုး | လည်စည်းအစိမ်း |
| くじょう | ကုဂျိုး | လိမ္မော်ရောင်ပဝါ |

## Production

- Eight articulated Three.js puppets in 18 cuts. The camera, prop movements, reactions, diagram and 48 Burmese captions use the same phrase boundaries. The 2,664-frame story and 90-frame outro total 91.8 seconds at 30 fps.
- Edit dry-take cue times in `scene/cues.js`. The six-frame lead is applied once by `scene/story.js`. Run `node episodes/kyoto-penguins/prepare.mjs` from the project root to refresh the episode duration and optional SRT. Captions are drawn in the scene. Avoid adding the SRT a second time.
- [Satire Punch Explainer](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/satire-punch-explainer) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains the deterministic stage, timed reaction cuts, spring and ink helpers. The cast, backdrop, costumes and story replace the demo. STYLE.md and style.json document the original template.
- [Shot plan](storyboard.md) · [Sources](research.md) · [Posting draft](social.md)
