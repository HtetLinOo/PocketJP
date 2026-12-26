# ငထက်နဲ့ ဇော်ကြီး • ရပ်ပါတယ်ဆိုကွာ

Episode 01 • 9:16 • 30 fps • 45 s

Save the supplied private mix as `public/audio/local-ogikubo-comedy.wav` under the Studio root. It already contains both takes, the train sequence, the vibrating phone and the quiet tail. Replacing it with either short take will break the timing. Git ignores this file.

```sh
npm run check -- ogikubo-comedy
npm run preview -- ogikubo-comedy
```

Review `out/ogikubo-comedy-preview.mp4`. Check the two animated actors, subtitle shaping, the train window, sunglasses and final line. The models are stylized 3D interpretations of the approved artwork. Mouth opening is driven by speech energy, without phoneme recognition. The approved artwork appears on the recap card.

Once satisfied, run `npm run final -- ogikubo-comedy --approved`. Output is `out/ogikubo-comedy-final.mp4`. No preview or final was rendered during preparation.
