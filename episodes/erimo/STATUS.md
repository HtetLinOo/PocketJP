# အဲရိမိုအငူ • အသံမပါသေးတဲ့ မူကြမ်း

ဇာတ်လမ်း ၈၈ စက္ကန့်နဲ့ PocketJP အပိတ် ၃ စက္ကန့်။ အသံအရှည်အတိုင်း ညှိရသေးတယ်။ အသံဟောင်းကို မသုံးထားပါ။

## Google AI Studio မှာ ဖတ်ဖို့

[narration.txt](narration.txt) ကို တစ်ယောက်တည်း ပြောမယ့် စာသားအဖြစ် သုံးပါ။ အဖွင့်မှာ ပျော်ပျော်ရွှင်ရွှင် မေးပြီး ပေါက်တူးအကြောင်း ပြောခါနီး တစ်ချက်နားပါ။ “ဟော၊ တစ်ပင်ပေါက်လာပြီ” ကို ဝမ်းသာသလို ပြောပြီး “အဲ…” မှာ လေသံပြောင်းပါ။

> Use one young male Burmese narrator throughout. Tell this in natural conversational Burmese to a friend. Sound curious and a little mischievous at the start. Pause briefly before the hoe reveal. Give the lost seedling a quick surprised reaction. Keep the explanation clear and unhurried, then end on a warm, knowing question. Read only the supplied Burmese text.

北海道 = ဟော့ကိုင်းဒိုး · 襟裳岬 = えりもみさき = အဲရိမိုအငူ။ “ဆယ်ကီလိုမီတာ” က ကမ်းကနေ ပင်လယ်ဘက် မြေနီမှုန့်တွေ လွင့်သွားတဲ့ အကွာအဝေးပါ။

## Production

- Adapted [Satire Punch Explainer](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/satire-punch-explainer) under the [MIT license](../../vendor/explainer-video/LICENSE). The copied STYLE.md and style.json describe the upstream demo only.
- Retained its deterministic stage, drawing helpers, spring reactions and opening/closing visual callback. Replaced the classroom demo with original Three.js fishing characters, a coastal model, a school of fish and a cutaway. In-scene captions use yellow with a dark outline. No music, narration or sound effects are attached.
- [Storyboard](storyboard.md) · [Sources](research.md) · [Platform copy](social.md) · [Provisional captions](erimo-draft.srt)
- Once a recording is provided, set the matching local path, for example public/audio/local-erimo.wav on disk and audio/local-erimo.wav in episode.json. Use its real extension. Keep the recording off GitHub. Adjust the durations and caption offsets in scene/story.js from the actual speech, including a short end hold. Run node episodes/erimo/prepare.mjs from the project root to regenerate the text, SRT and frame count. Keep the 90-frame outro separate. Check that the voice fits before it.
- The local preview command is `npm run preview -- erimo`. A silent draft does not establish voice timing or final approval.
