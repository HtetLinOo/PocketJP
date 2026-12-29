// Relative seconds, pending the narrator's take. Only the expressively
// timed cues below change when syncing. Railway times are data, not cues.
export const duration=72;
export const chapters=[
  [0,0,'CHIBA','TOKYO  /  CHIBA'],
  [7,0,'Chūō–Sōbu Local','JR EAST     /     9448B'],
  [22,0,'10 – 125 min','MITAKA    ↔    CHIBA'],
  [31,1,'Chiba → Narita','JR EAST     /     JAN 01'],
  [38,1,'43 min','CHIBA     /     TRANSFER'],
  [44,2,'Keisei Main Line','KEISEI     /     LOCAL'],
  [55,2,'အပြန်ခရီး သတိထားပါ','CHECK YOUR LINE'],
  [65,1,'အပြန်ရထားချိန်','JAN 01     /     JST']
];
export const notes=[
  [0,'Countdown ပြီးရင်','ချီဘာကို ဘယ်လိုပြန်မလဲ?'],
  [7,'ရှင်ဂျုကုကနေ ချီဘာအထိ','အဝါရောင် ဘူတာတိုင်းရပ်ရထား'],
  [15,'အလယ်ဘူတာတွေမှာ ထွက်ချိန်၊','ချီဘာမှာ ရောက်ချိန်ပါ'],
  [22,'တချို့အချိန်မှာ နှစ်နာရီကျော်','ခြားနိုင်ပါတယ်'],
  [26.7,'လိုင်းတစ်ခုလုံးအတွက် ခန့်မှန်းချိန်ပါ','ကိုယ်စီးမယ့်ဘူတာမှာ ပြန်စစ်ပါ'],
  [31,'ဟိဂါရှီချီဘာ ဘူတာမှာ','ဒီအထူးရထားတွေ မရပ်ပါ'],
  [38,'ရှင်ဂျုကုက 01:12 နဲ့ လာရင်','ချီဘာမှာ ၄၃ မိနစ် စောင့်ရမယ်'],
  [44,'ကေးဆေး အုအဲနိုကနေ','ကေးဆေး နာရီတာအထိ'],
  [50,'မိနစ် ၂၀ မှ ၅၀ ခန့်ခြားမယ်','လေဆိပ်အထိ မရောက်ပါ'],
  [55,'ဒီလိုင်းတွေက ညလုံးပေါက်','အထူးပြေးဆွဲမယ့်စာရင်းမှာ မပါပါ'],
  [61,'လိုင်းပြောင်းစီးမယ်ဆိုရင်','နောက်ဆုံးရထားချိန် ကြိုစစ်ပါ'],
  [65,'အိမ်နားက ဘူတာအထိ စစ်ပြီး','သူငယ်ချင်းတွေဆီ ပို့ထားနော်']
];
// Selected stops in travel order. 9448B uses departures except at Chiba.
export const jr=[
 ['Shinjuku','01:12'],['Akihabara','01:35'],['Ichikawa','01:55'],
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
