import {interpolate} from 'remotion';

/** Music level: dips under each spoken line, then comes back. `lines` is a topic's voice.json. */
export const duckUnder = (lines: {at: number; frames: number}[]) => (f: number) =>
  Math.min(...lines.map((l) => interpolate(f, [l.at - 6, l.at, l.at + l.frames, l.at + l.frames + 10], [1, 0.36, 0.36, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));
