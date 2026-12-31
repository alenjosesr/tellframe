// Writes out/<video>.srt from the narration: npm run subtitles -- <video>
// Run it after `npm run voice`, which records when each line starts and how long it lasts.
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {fail, readArgs} from './lib.mjs';

const {name} = readArgs('npm run subtitles -- <video>');
if (!existsSync(`videos/${name}/assets/audio/voice.json`)) fail(`This video has no voice yet. Run: npm run voice -- ${name}`);
mkdirSync(`videos/${name}/out`, {recursive: true});
const read = (p) => JSON.parse(readFileSync(`videos/${name}/${p}`, 'utf8'));
const spoken = read('assets/audio/voice.json');
const {lines} = read('voiceover.json');
const stamp = (f) => {
  const ms = Math.round((f / 30) * 1000), p = (n, l = 2) => String(n).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
/** Two rows when a line is long: split between sentences if both rows fit, otherwise near the middle. */
const wrap = (s) => {
  if (s.length <= 32) return s;
  const all = [...s.matchAll(/ /g)].map((m) => m.index);
  const stops = all.filter((i) => /[.?!,]/.test(s[i - 1]) && Math.max(i, s.length - i) <= 36);
  const gaps = stops.length ? stops : all;
  const cut = gaps.reduce((a, b) => (Math.abs(b - s.length / 2) < Math.abs(a - s.length / 2) ? b : a));
  return `${s.slice(0, cut)}\n${s.slice(cut + 1)}`;
};
if (spoken.length !== lines.length) fail('The voice is out of date. Run npm run voice again.');
const out = spoken.map((v, i) => {
  // Stay up a moment after the voice stops, but never into the next line.
  const end = Math.min(v.at + v.frames + 9, spoken[i + 1]?.at - 1 || Infinity);
  return `${i + 1}\n${stamp(v.at)} --> ${stamp(end)}\n${wrap(lines[i].text)}\n`;
});
writeFileSync(`videos/${name}/out/${name}.srt`, out.join('\n'));
console.log(`${out.length} subtitles in videos/${name}/out/${name}.srt`);
