// Output frame at 30 fps -> original animation time in seconds.
// The 27-frame head trim is already accounted for. Each cue leads speech slightly.
const anchors = [
  [0,0],       // Tokyo
  [66,2.5],    // Previous rail video
  [162,6],     // Countdown map
  [306,11],    // Shibuya
  [450,15.25], // Hachiko
  [516,18],    // Dec 31 – Jan 1
  [689,22],    // Odaiba
  [837,26],    // Free, advance ticket needed
  [936,29],    // Applications closed
  [1003,31.4], // YouTube Live
  [1140,35],   // Yokohama
  [1282,38],   // Midnight warning
  [1360,40.8], // 19:00–19:05
  [1461,44.5], // Check the organizer's website
  [1605,48],   // Share with friends
  [1719,51.5], // New Year wish
  [1800,54]    // Hold under the brand outro
];
export const clock=anchors.map(([frame,cue])=>[frame/30,cue]);
