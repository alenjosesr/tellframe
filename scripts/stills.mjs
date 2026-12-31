// npm run stills -- <video> [frame...] [--theme=paper]
// Saves frames to videos/<video>/out/stills, with sheets of four to look at, and checks the words on them.
// Without frame numbers it takes eight, spread over the video.
import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import {mkdirSync} from 'node:fs';
import {join} from 'node:path';
import sharp from 'sharp';
import {prepare, fail, readArgs, root} from './lib.mjs';

const {name, rest, flags} = readArgs('npm run stills -- <video> [frame...]');
await prepare();
const inputProps = {audit: true, ...(flags.theme ? {theme: flags.theme} : {})};
const serveUrl = await bundle({entryPoint: join(root, 'src/index.ts')});
const browser = await openBrowser('chrome');
const composition = await selectComposition({serveUrl, id: name, inputProps, puppeteerInstance: browser});
const last = composition.durationInFrames - 1;
const frames = rest.length ? rest.map(Number) : Array.from({length: 8}, (_, i) => Math.round(((i + 0.7) / 8) * last));
const bad = frames.find((f) => !Number.isInteger(f) || f < 0 || f > last);
if (bad !== undefined) { await browser.close({silent: true}); fail(`"${bad}" is not a frame of this video. Choose 0 to ${last}.`); }

const dir = join(root, 'videos', name, 'out/stills');
mkdirSync(dir, {recursive: true});
const file = (f) => join(dir, `${String(f).padStart(4, '0')}.png`);
const problems = new Set();
const onBrowserLog = ({text}) => { if (text.startsWith('[audit] ')) problems.add(text.slice(8)); };
const todo = [...frames];
await Promise.all(Array.from({length: 4}, async () => {
  for (let f = todo.shift(); f !== undefined; f = todo.shift()) await renderStill({serveUrl, composition, inputProps, frame: f, scale: 0.5, puppeteerInstance: browser, onBrowserLog, output: file(f)});
}));
await browser.close({silent: true});

const label = (f) => Buffer.from(`<svg width="540" height="44"><text x="8" y="31" font-family="monospace" font-size="26" fill="#fff">frame ${f} · ${(f / composition.fps).toFixed(1)} s</text></svg>`);
const sheets = [];
for (let i = 0; i < frames.length; i += 4) {
  const four = frames.slice(i, i + 4);
  const sheet = join(dir, `sheet-${i / 4 + 1}.png`);
  await sharp({create: {width: 550 * four.length, height: 1004, channels: 3, background: '#444'}})
    .composite(four.flatMap((f, n) => [{input: file(f), left: n * 550, top: 44}, {input: label(f), left: n * 550, top: 0}]))
    .png().toFile(sheet);
  sheets.push(sheet);
}
console.log(`Look at:\n${sheets.join('\n')}`);
if (problems.size) {
  console.log(`\nWords to fix (frame first):\n- ${[...problems].sort((a, b) => parseInt(a) - parseInt(b)).join('\n- ')}`);
  process.exitCode = 1;
} else console.log('\nAll words are inside the safe area.');
