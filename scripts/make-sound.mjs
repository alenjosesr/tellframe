// npm run sound: writes the effects, then the music of every video (its score.mjs).
import {existsSync, mkdirSync} from 'node:fs';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';
import {root, videoNames} from './lib.mjs';
import {Track, glitch, hat, kick, midi, pluck, sub, sweep} from './synth.mjs';

mkdirSync(join(root, 'shared/assets/audio'), {recursive: true});
const sfx = (name, seconds, build) => {
  const t = new Track(seconds);
  build(t);
  t.save(join(root, 'shared/assets/audio', `${name}.wav`));
};

sfx('whoosh', 0.55, (t) => t.add(0, 0.55, 1, sweep((p) => 0.03 + 0.4 * Math.sin(Math.PI * p), (p) => Math.sin(Math.PI * p) ** 2)));
sfx('pop', 0.2, (t) => t.add(0, 0.2, 1, (s) => Math.sin(2 * Math.PI * (380 * s + 1400 * s * s)) * Math.exp(-s * 28)));
sfx('click', 0.12, (t) => { t.add(0, 0.05, 1, hat(160)); t.add(0, 0.12, 0.8, pluck(1900, 60)); });
sfx('tick', 0.05, (t) => t.add(0, 0.05, 1, hat(140)));
sfx('glitch', 0.5, (t) => t.add(0, 0.5, 1, glitch()));
sfx('impact', 1.6, (t) => { t.add(0, 1, 1, kick()); t.add(0, 1.6, 0.6, sub(41)); t.add(0, 1.2, 0.5, sweep((p) => 0.5 * (1 - p) ** 3 + 0.01, (p) => (1 - p) ** 3)); });
sfx('success', 0.9, (t) => { [76, 81, 88].forEach((n, i) => t.add(i * 0.07, 0.7, 0.6, pluck(midi(n), 7))); t.echo(0.11, 0.3); });

for (const name of videoNames()) {
  const score = join(root, 'videos', name, 'score.mjs');
  if (existsSync(score)) await import(pathToFileURL(score));
}
console.log('Sound written.');
