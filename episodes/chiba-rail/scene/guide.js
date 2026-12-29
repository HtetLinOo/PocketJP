// Film time is measured from the edit point at 1.600 s in the private take.
// Every visual cue is on a frame boundary. Train times stay in JST.
const at=frame=>frame/30;
export const duration=at(2136);
export const chapters=[
  [0,0,'CHIBA','TOKYO  /  CHIBA'],
  [at(412),0,'Chūō–Sōbu Local','MITAKA    ↔    CHIBA'],
  [at(795),0,'10 – 125 min','MITAKA    ↔    CHIBA'],
  [at(951),2,'Keisei Main Line','KEISEI     /     LOCAL'],
  [at(1222),1,'Chiba → Narita','JR EAST     /     JAN 01'],
  [at(1437),2,'အပြန်ခရီး သတိထားပါ','CHECK YOUR LINE'],
  [at(1865),1,'43 min','CHIBA     /     TRANSFER'],
  [at(2003),1,'အပြန်ရထားချိန်','JAN 01     /     JST']
];
export const notes=[
  [0,'တိုကျိုနဲ့ ယိုကိုဟားမားပြီးတော့','ဒီတစ်ခါ ချီဘဘက်အတွက်ပါ'],
  [at(250),'ဒီဇင်ဘာ ၃၁ ည Countdown ပြီးရင်','ချီဘကို ဘယ်လိုပြန်မလဲ?'],
  [at(412),'မီတာကာကနေ ချီဘအထိ','အဝါရောင် ဘူတာတိုင်းရပ်ရထား'],
  [at(604),'လမ်းတစ်လျှောက် ထွက်ချိန်၊','ချီဘမှာ ရောက်ချိန်ပါ'],
  [at(795),'တချို့အချိန်မှာ နှစ်နာရီကျော်','ခြားနိုင်ပါတယ်'],
  [at(951),'ကေးဆေး အုအဲနိုကနေ','ကေးဆေး နာရီတာအထိ'],
  [at(1110),'မိနစ် ၂၀ မှ ၅၀ ခန့်ခြားမယ်','လေဆိပ်အထိ မရောက်ပါ'],
  [at(1222),'ချီဘကနေ နာရီတာအထိ','အထူးရထား နှစ်စီး ရှိပါတယ်'],
  [at(1325),'ချီဘက မနက် ၁ နာရီ ၂၀ နဲ့','၃ နာရီ ၁၀ မိနစ်ခန့်မှာ ထွက်မယ်'],
  [at(1437),'ဒီဘူတာတွေဘက် ပြန်မယ်ဆိုရင်','နောက်ဆုံးရထားချိန် ကြိုစစ်ပါ'],
  [at(1680),'ဒီလိုင်းတွေက ညလုံးပေါက်','အထူးပြေးဆွဲမယ့်စာရင်းမှာ မပါပါ'],
  [at(1865),'ရှင်ဂျုကုက 01:12 နဲ့ လာရင်','ချီဘမှာ ၄၃ မိနစ် စောင့်ရမယ်'],
  [at(2003),'ချီဘဘက်က သူငယ်ချင်းတွေကို','ဒီဗီဒီယိုလေး ပို့ထားနော်']
];
// Absolute film times for the moving station marker and warning list.
export const jrHits=[435,618,640,678,704,756].map(at);
export const lineHits=[1684,1706,1731,1760].map(at);
// Selected stops in travel order. 9448B uses departures except at Chiba.
export const jr=[
 ['Shinjuku','01:12'],['Ichikawa','01:55'],['Nishi-Funabashi','02:03'],
 ['Funabashi','02:06'],['Tsudanuma','02:12'],['Chiba','02:27']
];
export const keisei=[
 ['Keisei Ueno'],['Nippori'],['Keisei Funabashi'],
 ['Keisei Tsudanuma'],['Keisei Sakura'],['Keisei Narita']
];
export const check=[
 ['JR Jōban','Matsudo  /  Kashiwa'],
 ['JR Keiyō','Maihama  /  Shin-Urayasu'],
 ['JR Musashino','Shin-Matsudo  /  Nishi-Funabashi'],
 ['Keisei Matsudo','Matsudo  /  Shin-Tsudanuma']
];
