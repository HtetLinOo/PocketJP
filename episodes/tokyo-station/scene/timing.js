// One entry per paragraph plus the end. All units are seconds.
export const beats = [0, 7.5, 17, 25, 41, 51, 62, 72, 80];
export const cues = [...beats];
export function storyTime(t) {
  for (let i = 1; i < cues.length; i++) {
    if (t <= cues[i]) {
      const u = (t - cues[i - 1]) / (cues[i] - cues[i - 1]);
      return beats[i - 1] + u * (beats[i] - beats[i - 1]);
    }
  }
  return beats.at(-1);
}
