// Writes a video's music from a few choices. For something different, build your own with synth.mjs.
import {mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {SR, Track, clap, hat, kick, midi, pad, pluck, sub, sweep} from './synth.mjs';

const BEAT = 0.5; // 120 beats a minute: one beat is 15 frames
// Four chords each: the bass note first, then the notes above it.
const moods = {
  bright: [[43, 59, 62, 67, 71], [50, 57, 62, 66, 69], [52, 59, 64, 67, 71], [48, 60, 64, 67, 72]],
  calm: [[48, 60, 64, 67, 71], [45, 60, 64, 67, 69], [41, 57, 60, 64, 69], [43, 59, 62, 65, 69]],
  tense: [[45, 57, 60, 64, 69], [41, 57, 60, 65, 69], [38, 57, 62, 65, 69], [40, 56, 59, 64, 68]],
};

/**
 * @param {string} here   import.meta.url of the video's score.mjs
 * @param {object} o
 * @param {number} o.seconds  length of the video
 * @param {'bright'|'calm'|'tense'} [o.mood]
 * @param {number} [o.drop]   when the beat starts, usually where the hook ends
 */
export const writeScore = (here, {seconds, mood = 'bright', drop = 3}) => {
  const chords = moods[mood];
  if (!chords) throw new Error(`Unknown mood "${mood}". Choose one of: ${Object.keys(moods).join(', ')}.`);
  const end = seconds - 2; // the last note rings for two seconds
  const drums = new Track(seconds), synths = new Track(seconds), plucks = new Track(seconds);
  const chordAt = (t) => chords[Math.floor((t - drop) / 2) % 4];

  // Before the drop: a small rising melody and a growing whoosh.
  synths.add(0, drop, 0.3, pad(midi(chords[0][0] + 12), 0.05));
  for (let t = 0, i = 0; t < drop - 0.5; t += BEAT / 2, i++) plucks.add(t, 0.7, 0.3, pluck(midi(chords[0][1 + (i % 4)] + (i % 8 > 3 ? 12 : 0)), 6), i % 2 ? 0.35 : -0.35);
  drums.add(Math.max(0, drop - 1.05), 1.05, 0.42, sweep((p) => 0.02 + 0.5 * p * p, (p) => p * p));

  const riff = [1, null, 3, null, 4, 3, null, 2];
  for (let t = drop, k = 0; t < end; t += BEAT, k++) {
    const c = chordAt(t);
    if (mood !== 'calm' || k % 2 === 0) drums.add(t, 0.5, 0.9, kick());
    if (k % 2) drums.add(t, 0.25, 0.4, clap());
    drums.add(t + BEAT / 2, 0.1, 0.28, hat(34), 0.25);
    for (const o of [0.25, 0.75]) drums.add(t + BEAT * o, 0.04, 0.12, hat(90), -0.3);
    synths.add(t + BEAT * 0.5, 0.22, 0.5, sub(midi(c[0] - 12)));
    for (let e = 0; e < 2; e++) {
      const s = riff[(k * 2 + e) % 8];
      if (s !== null) plucks.add(t + (e * BEAT) / 2, 0.6, 0.3, pluck(midi(c[s] + (k % 8 > 3 ? 12 : 0)), 7), e ? 0.4 : -0.4);
    }
  }
  for (let t = drop; t < end; t += 2) for (const n of chordAt(t).slice(1)) synths.add(t, Math.min(2.1, end - t + 0.1), 0.25, pad(midi(n), 0.1), n % 2 ? 0.35 : -0.35);
  drums.add(end, 0.6, 0.9, kick());
  chords[0].forEach((n, i) => plucks.add(end + i * 0.05, 1.9, 0.34, pluck(midi(n + (i ? 0 : 12)), 2.4), i * 0.16 - 0.4));

  plucks.echo(BEAT * 0.75, 0.28);
  const out = new Track(seconds);
  const pump = (t) => (t >= drop && t < end ? 0.4 + 0.6 * Math.min(1, (((t - drop) % BEAT) / BEAT) * 1.8) : 1);
  out.mix(synths, 0.9, pump);
  out.mix(plucks, 0.8, pump);
  out.mix(drums, 0.72);
  for (const ch of [out.l, out.r]) for (let i = 0, n = ch.length, f = SR * 0.6; i < f; i++) ch[n - 1 - i] *= i / f;
  const dir = join(dirname(fileURLToPath(here)), 'assets/audio');
  mkdirSync(dir, {recursive: true});
  out.save(join(dir, 'score.wav'), 0.8);
};
