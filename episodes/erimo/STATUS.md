# အဲရိမိုအငူ • အသံနဲ့ ညှိပြီး

အသံ၊ နောက်ခံတေးနဲ့ အသံအကျိုးသက်ရောက်မှုတွေ ပေါင်းထားတဲ့ **local-erimo.wav** ကို `public/audio/local-erimo.wav` မှာ ထားပါ။ အရင် အသံသီးသန့်ဖိုင်နဲ့ အချိန်မတူပါ။ အသံဖိုင်ကို GitHub မှာ မတင်ထားပါ။

```powershell
npm run check -- erimo
npm run preview -- erimo
```

`out/erimo-preview.mp4` မှာ အဖွင့်၊ ၀:၄၄ မှာ အပင်ပေါက်တာ၊ ၀:၄၆ မှာ လွင့်သွားတာ၊ ၁:၁၆ မှာ ငါးပြန်လာတာနဲ့ အပိတ်ကို အရင်စစ်ပါ။ စိတ်ကြိုက်ဖြစ်မှ အောက်က command သုံးပါ။

```powershell
npm run final -- erimo --approved
```

## Production

- Adapted [Satire Punch Explainer](https://github.com/doorlessai/explainer-video/tree/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/satire-punch-explainer) under the [MIT license](../../vendor/explainer-video/LICENSE). The copied STYLE.md and style.json describe the upstream demo only.
- Retained its deterministic stage, drawing helpers, spring reactions and opening/closing visual callback. Replaced the classroom demo with original Three.js fishing characters, a coastal model, a school of fish and a cutaway. In-scene captions use yellow with a dark outline.
- The local master contains the supplied narration at its original speed with a four-frame lead, original instrumental music and timed pops, gusts and bubbles. The last three seconds carry the music across the banner. WAV, 48 kHz stereo, 4,056,000 samples per channel. No public audio files.
- 30 fps, 2,445 story frames + 90 outro frames = 84.5 seconds. The 48 caption cues in scene/story.js also anchor the action. Run `node episodes/erimo/prepare.mjs` from the project root after any cue edits. The subtitle file is for external reuse. Captions are already drawn in the video.
- [Storyboard](storyboard.md) · [Sources](research.md) · [Platform copy](social.md) · [Subtitles](erimo.srt)
