// Relative seconds, pending the narrator's take. Only the expressively
// timed cues below change when syncing. Railway times are data, not cues.
export const duration=72;
export const chapters=[
  [0,0,'CHIBA','TOKYO  /  CHIBA'],
  [13,0,'Chūō–Sōbu Local','MITAKA    ↔    CHIBA'],
  [26,0,'10 – 125 min','MITAKA    ↔    CHIBA'],
  [32,2,'Keisei Main Line','KEISEI     /     LOCAL'],
  [42,1,'Chiba → Narita','JR EAST     /     JAN 01'],
  [48,1,'43 min','CHIBA     /     TRANSFER'],
  [52,2,'အပြန်ခရီး သတိထားပါ','CHECK YOUR LINE'],
  [64,1,'အပြန်ရထားချိန်','JAN 01     /     JST']
];
export const notes=[
  [0,'တိုကျိုနဲ့ ယိုကိုဟားမားပြီးတော့','ဒီတစ်ခါ ချီဘဘက်အတွက်ပါ'],
  [7,'Countdown ပြီးရင်','ချီဘကို ဘယ်လိုပြန်မလဲ?'],
  [13,'မီတာကာကနေ ချီဘအထိ','အဝါရောင် ဘူတာတိုင်းရပ်ရထား'],
  [20,'အလယ်ဘူတာတွေမှာ ထွက်ချိန်၊','ချီဘမှာ ရောက်ချိန်ပါ'],
  [26,'တချို့အချိန်မှာ နှစ်နာရီကျော်','ခြားနိုင်ပါတယ်'],
  [32,'ကေးဆေး အုအဲနိုကနေ','ကေးဆေး နာရီတာအထိ'],
  [37,'မိနစ် ၂၀ မှ ၅၀ ခန့်ခြားမယ်','လေဆိပ်အထိ မရောက်ပါ'],
  [42,'ဟိဂါရှီချီဘ ဘူတာမှာ','ဒီအထူးရထားတွေ မရပ်ပါ'],
  [48,'ရှင်ဂျုကုက 01:12 နဲ့ လာရင်','ချီဘမှာ ၄၃ မိနစ် စောင့်ရမယ်'],
  [52,'ဒီဘူတာတွေဘက် ပြန်မယ်ဆိုရင်','နောက်ဆုံးရထားချိန် ကြိုစစ်ပါ'],
  [58,'ဒီလိုင်းတွေက ညလုံးပေါက်','အထူးပြေးဆွဲမယ့်စာရင်းမှာ မပါပါ'],
  [64,'Countdown မသွားခင်','အပြန်ရထားချိန် ကြိုစစ်ပါ'],
  [68,'ချီဘဘက်က သူငယ်ချင်းတွေကို','ဒီဗီဒီယိုလေး ပို့ထားနော်']
];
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
 ['JR Keiyō','Maihama  /  Shin-Urayasu'],
 ['JR Jōban','Matsudo  /  Kashiwa'],
 ['JR Musashino','Shin-Matsudo  /  Nishi-Funabashi'],
 ['Keisei Matsudo','Matsudo  /  Shin-Tsudanuma']
];
