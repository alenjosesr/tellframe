import assert from 'node:assert/strict';
import {cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {checkVideo} from '../scripts/check.mjs';

const example = 'videos/why-the-sky-is-blue';
/** A copy of the example with one file changed. */
const broken = (file, change) => {
  const dir = mkdtempSync(join(tmpdir(), 'tellframe-'));
  cpSync(example, dir, {recursive: true, filter: (f) => !/[\\/]out$/.test(f)});
  writeFileSync(join(dir, file), change(readFileSync(join(dir, file), 'utf8')));
  const found = checkVideo(dir);
  rmSync(dir, {recursive: true});
  return found;
};

test('the example has nothing to fix', () => assert.deepEqual(checkVideo(example), []));

test('a new video still has to be filled in', () => {
  const found = checkVideo('videos/_template').join('\n');
  assert.match(found, /context\.md/);
  assert.match(found, /storyboard\.md/);
  assert.match(found, /template's words/);
});

for (const [name, line, says] of [
  ['CSS transitions', "const s = {transition: 'all 1s'};", /moves with CSS/],
  ['timers', 'setTimeout(() => {}, 10);', /uses a timer/],
  ['randomness', 'const x = Math.random();', /different result/],
  ['fixed colours', "const c = '#ff0000';", /fixed colour/],
  ['files from the internet', '<Img src="https://example.com/a.png" />', /from the internet/],
]) test(`finds ${name}`, () => assert.match(broken('scenes/Hook.tsx', (s) => `${s}\n${line}\n`).join('\n'), says));

test('a colour that is part of the story is fine', () =>
  assert.deepEqual(broken('scenes/Hook.tsx', (s) => `${s}\nconst c = '#ff0000'; // colour is part of the story\n`), []));

test('finds a fact without a source', () =>
  assert.match(broken('context.md', (s) => `${s}| The sky is 5 km tall | |\n`).join('\n'), /isn't finished/));

test('finds words changed after the voice was made', () =>
  assert.match(broken('voiceover.json', (s) => s.replace('Why is the sky blue?', 'Why is it blue?')).join('\n'), /Run npm run voice again/));

test('finds spoken lines that overlap', () =>
  assert.match(broken('voiceover.json', (s) => s.replace('"until": 88', '"until": 120')).join('\n'), /runs into line 2/));

test('finds music that is shorter than the video', () =>
  assert.match(broken('score.mjs', (s) => s.replace('seconds: 20', 'seconds: 12')).join('\n'), /lasts 12 seconds but the video lasts 20/));

test('.claude/skills is a copy of .agents/skills', () => {
  for (const name of readdirSync('.agents/skills')) {
    const read = (from) => readFileSync(join(from, name, 'SKILL.md'), 'utf8');
    assert.equal(read('.claude/skills'), read('.agents/skills'), `${name} differs: run npm run skills`);
    assert.match(read('.agents/skills'), new RegExp(`^---\\r?\\nname: ${name}\\r?\\ndescription: .{40,}`));
  }
});
