# PocketJP မှာ မူရင်း animation template သုံးနည်း

[doorlessai/explainer-video ရဲ့ မူရင်းစာရင်း](https://github.com/doorlessai/explainer-video/blob/e01d8419b920ccc7f8f8406b6bb21a48ff40942d/styles/INDEX.md) ထဲက ၈ အုပ်စု၊ ၁၃၃ မျိုးကို ရွေးလို့ရတယ်။ [MIT လိုင်စင်](vendor/explainer-video/LICENSE) နဲ့အတူ မူရင်း runtime နဲ့ အောက်က template ၄ ခုကို ထည့်ထားတယ်။

| Template ID | ဘာအတွက်သုံးလဲ |
| --- | --- |
| `satire-punch-explainer` | ကာတွန်းအရုပ်နဲ့ ဟာသတို၊ အဆုံးသတ်ဟာသကွက် |
| `metro-line-growth` | မြေပုံပေါ်မှာ ရထားလမ်းနဲ့ ဘူတာတွေ တစ်ခုပြီးတစ်ခု ပေါ်လာပုံ |
| `glb-3d-showcase` | အသင့်ရှိတဲ့ 3D model ဖိုင်ကို ကင်မရာလှည့်ပြီး ပြဖို့ |
| `llm-transformer-3d` | AI model အလုပ်လုပ်ပုံကို 3D နဲ့ ရှင်းပြဖို့ |

## နမူနာကို အရင်ကြည့်မယ်

PowerShell မှာ `package.json` ရှိတဲ့ folder ကနေ သုံးပါ။ စက်အသစ်ဆိုရင် `npm ci` ကို အရင်လုပ်ပါ။ အသံမပါတဲ့ နမူနာ ၃ ခုထဲက ကြည့်ချင်တဲ့တစ်ကြောင်းကို ရွေးပါ။

```powershell
npm run preview -- template-comedy
npm run preview -- template-metro
npm run preview -- template-3d
```

ဥပမာ ဟာသနမူနာကို `out/template-comedy-preview.mp4` မှာ ကြည့်ပါ။ ဒါက မူရင်း stick figure ဟာသပါ။ ရထားလမ်းမြေပုံက စိတ်ကူးယဉ်မြို့ပါ။ 3D နမူနာမှာ Orbital Relay model ကို သုံးထားတယ်။ ဓာတ်ပုံထဲကလူကို 3D ဇာတ်ကောင်အဖြစ် အလိုအလျောက် မပြောင်းပေးပါဘူး။

## ဇာတ်လမ်းအသစ်အတွက် ရွေးမယ်

```powershell
npm run templates
npm run templates -- 3d
npm run template -- konbini-01 satire-punch-explainer
```

စာရင်းမှာ `+` ပါရင် template ဖိုင်တွေ စက်ထဲမှာ ရှိပြီးသားပါ။ ကျန်တဲ့ ၁၂၉ ခုထဲက တစ်ခုကို ပထမဆုံးသုံးတဲ့အခါ Git နဲ့ အင်တာနက်လိုတယ်။ မူရင်းဗားရှင်းကို `.pocketjp-cache` ထဲ တစ်ခါတည်း ဆွဲသိမ်းမယ်။ ကြိုဆွဲချင်ရင် `npm run templates:install` သုံးပါ။ သီးသန့် asset လိုတဲ့ template တွေမှာ သက်ဆိုင်ရာ `STYLE.md` ကိုပါ ဖတ်ပါ။

အပေါ်က command နဲ့ `episodes/konbini-01/` ထဲမှာ 9:16 မိတ္တူရမယ်။ 16:9 အတွက် command နောက်ဆုံးမှာ `landscape` ထည့်ပါ။ နာမည်တူရှိရင် ထပ်မရေးပါဘူး။ GitHub ကနေ အပိုင်းအသစ် ရပြီးသားဆိုရင် ပြန်ဖန်တီးစရာ မလိုပါဘူး။

1. `STYLE.md` ကိုဖတ်ပြီး `scene/index.html` မှာ မူရင်းနမူနာရဲ့ စာ၊ ဇာတ်ကောင်၊ နောက်ခံ၊ ကင်မရာနဲ့ အချိန်တွေကို ဇာတ်လမ်းအလိုက် ပြင်ပါ။ တစ်ပိုင်းမှာ HTML timeline တစ်ခုသုံးပြီး အခန်းပြောင်းတာတွေကို အဲဒီထဲမှာ ထည့်ပါ။ မူရင်း `vendor` ဖိုင်တွေကို ဒီအတိုင်းထားပါ။
2. `episode.json` မှာ `source` ကို `local` ထားပါ။ `frames` က ဇာတ်လမ်းကြာချိန် စက္ကန့် × fps နဲ့ `outroFrames` ပေါင်းလဒ်ပါ။ ဥပမာ ၂၄ စက္ကန့် × ၃၀ fps + အပိတ် ၉၀ frames ဆိုရင် ၈၁၀ ပါ။ စာတန်းတွေကို `captions` မှာ `[[0,60,"ဟေ့ ဇော်ကြီး"]]` လို အစနဲ့အဆုံး frame တွေ သတ်မှတ်ပါ။
3. အသံထည့်ရင် စက်ထဲမှာ `public/audio/local-konbini-01.wav` ထားပြီး `voice` ကို `"audio/local-konbini-01.wav"` လို့ရေးပါ။ အသံနဲ့ အချိန်ကိုက် ပြင်ပါ။ အသံမပါရင် `null` ထားပါ။ မူရင်း demo ရဲ့ music နဲ့ SFX ကို အလိုအလျောက် မထည့်ပါဘူး။
4. `STATUS.md` မှာ မူရင်းလင့်ခ်၊ လိုင်စင်နဲ့ ပြင်ထားတာတွေ မှတ်ပါ။ နမူနာထဲက အချက်အလက်တွေကို အတည်ပြုပြီး ကိုယ့်ဇာတ်လမ်းနဲ့ အစားထိုးပါ။

```powershell
npm run check -- konbini-01
npm run preview -- konbini-01
```

`out/konbini-01-preview.mp4` ကိုကြည့်ပြီး အသံ၊ စာတန်း၊ အခန်းအပြောင်းနဲ့ အပိတ်ကို စစ်ပါ။ ပြင်ပြီးတိုင်း preview ပြန်ထုတ်ပါ။ စိတ်ကြိုက်ဖြစ်မှ final ထုတ်ပါ။

```powershell
npm run final -- konbini-01 --approved
```

ပြီးရင် `out/konbini-01-final.mp4` မှာ ရပါမယ်။ Template တွေအတွက် လိုအပ်တဲ့ဖိုင်တွေကို preview နဲ့ final command တွေက ယာယီပြင်ဆင်ပေးတာမို့ အဲဒီ command တွေနဲ့ပဲ သုံးပါ။
