// npm run check [-- <video>]: finds the mistakes that are easy to make and hard to see.
import {existsSync, readFileSync, readdirSync, realpathSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {spawnSync} from 'node:child_process';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {fail, prepare, videoNames} from './lib.mjs';

const codeRules = [
  [/\btransition\s*:|\banimation\s*:|@keyframes/, 'moves with CSS, which breaks in the render. Use useCurrentFrame() and ramp()'],
  [/\bsetTimeout\b|\bsetInterval\b|\brequestAnimationFrame\b/, 'uses a timer, which breaks in the render. Use useCurrentFrame()'],
  [/\bMath\.random\b|\bDate\.now\b|\bnew Date\b/, 'gives a different result on every frame. Use random() from remotion with a fixed seed'],
  [/['"`]#[0-9a-fA-F]{3,8}\b|\brgba?\(/, 'has a fixed colour, so themes stop working. Use color from shared (or add "// colour is part of the story" to the line)'],
  [/src\s*[=:]\s*\{?\s*['"]https?:/, 'loads a file from the internet. Save it in assets/ and import it'],
];
const rows = (md) => md.split('\n').filter((l) => /^\|/.test(l) && !/^\|[\s|:-]+\|?$/.test(l)).slice(1);
const filled = (row, need) => row.split('|').slice(1, -1).map((c) => c.trim()).filter(Boolean).length >= need;

/** @returns {string[]} problems, each starting with the file */
export const checkVideo = (dir) => {
  const found = [];
  const read = (f) => (existsSync(join(dir, f)) ? readFileSync(join(dir, f), 'utf8') : '');
  for (const f of ['context.md', 'storyboard.md']) {
    const lines = rows(read(f));
    if (!lines.length) found.push(`${f}: is empty. Fill it in before building scenes`);
    else for (const l of lines) if (!filled(l, 2)) found.push(`${f}: this row isn't finished: ${l.trim()}`);
  }
  const scenes = existsSync(join(dir, 'scenes')) ? readdirSync(join(dir, 'scenes')).filter((f) => /\.tsx?$/.test(f)).map((f) => `scenes/${f}`) : [];
  for (const f of ['index.tsx', ...scenes]) {
    read(f).split('\n').forEach((line, i) => {
      for (const [bad, why] of codeRules) if (bad.test(line) && !/^\s*(\/\/|\*|\/\*)/.test(line) && !line.includes('colour is part of the story')) found.push(`${f}:${i + 1}: ${why}`);
      if (/Your hook|in one line\.|label="topic"|>topic</.test(line)) found.push(`${f}:${i + 1}: still has the template's words`);
    });
  }
  // The music and the video should end together.
  const total = Number(read('index.tsx').match(/\btotal:\s*(\d+)/)?.[1]), seconds = Number(read('score.mjs').match(/\bseconds:\s*([\d.]+)/)?.[1]);
  if (total && seconds && total / 30 !== seconds) found.push(`score.mjs: the music lasts ${seconds} seconds but the video lasts ${total / 30}. Change "seconds"`);
  if (existsSync(join(dir, 'voiceover.json'))) {
    const {lines = []} = JSON.parse(read('voiceover.json'));
    lines.forEach((l, i) => {
      if (l.until <= l.at) found.push(`voiceover.json: line ${i + 1} ends before it starts`);
      if (lines[i + 1] && l.until > lines[i + 1].at) found.push(`voiceover.json: line ${i + 1} runs into line ${i + 2}`);
    });
    const spoken = read('assets/audio/voice.json');
    if (spoken && JSON.parse(spoken).some((s, i) => s.at !== lines[i]?.at || (s.text !== undefined && s.text !== lines[i]?.text))) found.push('voiceover.json: changed since the voice was made. Run npm run voice again');
  }
  return found;
};

/** Checks these videos and prints what to fix. Returns how many problems there are. */
export const report = (names) => names.reduce((sum, name) => {
  const found = checkVideo(join('videos', name));
  console.log(found.length ? `${name}: ${found.length} to fix\n- ${found.join('\n- ')}` : `${name}: ok`);
  return sum + found.length;
}, 0);

if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))) {
  const only = process.argv[2];
  if (only && !videoNames().includes(only)) fail(`There is no video called "${only}". Your videos: ${videoNames().join(', ') || 'none yet'}`);
  await prepare();
  const typescript = createRequire(import.meta.url).resolve('typescript/package.json');
  const {bin} = JSON.parse(readFileSync(typescript, 'utf8'));
  const tsc = join(dirname(typescript), bin.tsc);
  const types = spawnSync(process.execPath, [tsc, '--noEmit'], {stdio: 'inherit'}).status;
  if (report(only ? [only] : videoNames()) || types) process.exitCode = 1;
}
