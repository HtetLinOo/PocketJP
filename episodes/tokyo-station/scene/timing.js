// [original scene second, output frame] at 30 fps, after skipping 30 silent
// input frames. Allow the crossfade to start just before the spoken phrase.
const marks = [
  [0, 0], [1.5, 42], [4.15, 121],                 // hoof, horse tram, title
  [7.5, 189], [10.1, 255], [13, 300],             // 1872, embankment, Shimbashi
  [17, 427], [18.9, 472], [21.7, 522],            // 1883, terminal, north
  [25, 608], [30.7, 835], [34, 909], [37.4, 957], // gap, transfer, street, rider
  [41, 1009], [45.2, 1107], [48.4, 1161],         // site, Marunouchi, proposal
  [51, 1241], [53.65, 1300], [56.05, 1327], [58.8, 1411], // construction and opening
  [62, 1510], [64.95, 1584], [66.8, 1718], [70.5, 1776],  // viaduct, loop, Yamanote
  [72, 1821], [74.5, 1926], [76.6, 1982], [80, 2070]
];
export const beats = [0, 7.5, 17, 25, 41, 51, 62, 72, 80];
const recorded = beats.map(beat => marks.find(([at]) => at === beat)[1] / 30);
export const cues = recorded;
// The alternate-take helper can supply its own eight paragraph boundaries.
const clock = cues === recorded
  ? marks.map(([at, frame]) => [frame / 30, at])
  : cues.map((time, i) => [time, beats[i]]);
export function storyTime(t) {
  for (let i = 1; i < clock.length; i++) {
    const [end, to] = clock[i];
    if (t > end) continue;
    const [start, from] = clock[i - 1];
    return from + (to - from) * ((t - start) / (end - start));
  }
  return clock.at(-1)[1];
}
