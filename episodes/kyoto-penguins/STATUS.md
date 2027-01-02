# ပင်ဂွင်းတွေရဲ့ အချစ်ရေးကို လိုက်မှတ်ရင်း…

## အသံသွင်းဖို့

[narration.txt](narration.txt) ကိုပဲ ကူးသုံးပါ။ အသံတစ်ယောက်တည်းနဲ့ သူငယ်ချင်းတစ်ယောက်ကို ခပ်တည်တည် စနောက်ပြောသလို ဖတ်ပါ။ “ပင်ဂွင်းတွေပါဗျာ” နဲ့ “အရင်မိန်းမဗျ” မပြောခင် တစ်ချက်စီ နားပါ။ နောက်ဆုံး စာကြောင်းကို အစပိုင်းထက် နည်းနည်း နှေးပြီး ပြုံးပြုံးလေး ပြောပါ။

> One warm, young male voice in conversational native Burmese. Start in a very serious detective voice. Let the penguin reveal break the tension. Use a dry sense of humor. Pause briefly at each ellipsis, with a quick change of pitch for each surprise. Keep names distinct and finish with a knowing smile. Read only the Burmese narration. No sound effects.

| ဂျပန်အမည် | ဖတ်ရန် | ပုံထဲမှာ |
| --- | --- | --- |
| ちえ | ချိအဲ | ပန်းရောင်ဖဲပြား |
| しじょう | ရှိဂျိုး | လည်စည်းအနီ |
| あね | အာနဲ | ခရမ်းရောင်ပဝါ |
| うしわか | အုရှိဝါကာ | ဦးထုပ်အပြာ |
| じゅうじょう | ဂျူးဂျိုး | လည်စည်းအစိမ်း |
| くじょう | ကုဂျိုး | လိမ္မော်ရောင်ပဝါ |

## Phase 1

- Eight procedural Three.js puppets, a portrait aquarium background and 18 silent staging cues. Draft pacing is 84 seconds plus the three-second PocketJP banner. The performance, cuts, captions and sound mix await the actual recording. No preview or final approval is recorded.
- [Satire Punch Explainer](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/satire-punch-explainer) under the [MIT license](../../vendor/explainer-video/LICENSE). Retains the deterministic stage, timed reaction cuts, spring and ink helpers. The cast, backdrop, costumes and story replace the demo. STYLE.md and style.json document the original template.
- Local optional silent review from the project root with `npm run preview -- kyoto-penguins`. Review out/kyoto-penguins-preview.mp4. The shared banner and watermark use the existing PocketJP assets.
- After receiving the recording, use a local-only mix at public/audio/local-kyoto-penguins.wav and set voice in episode.json to audio/local-kyoto-penguins.wav. Keep the original narration private. Match the actual phrases in scene/story.js and run `node episodes/kyoto-penguins/prepare.mjs` to refresh the frame count and recording text. Check and review a new preview before final export.
- [Shot plan](storyboard.md) · [Sources](research.md) · [Posting draft](social.md)
