import assert from 'node:assert/strict';
import {mkdtempSync, readFileSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {pathToFileURL} from 'node:url';
import {writeScore} from '../scripts/score.mjs';

for (const mood of ['bright', 'calm', 'tense']) test(`${mood} music has the right length and is never silent or too loud`, () => {
  const dir = mkdtempSync(join(tmpdir(), 'tellframe-'));
  writeScore(pathToFileURL(join(dir, 'score.mjs')).href, {seconds: 8, drop: 2, mood});
  const b = readFileSync(join(dir, 'assets/audio/score.wav'));
  rmSync(dir, {recursive: true});
  const rate = b.readUInt32LE(24), samples = (b.length - 44) / 4;
  assert.equal(samples / rate, 8);
  for (let second = 0; second < 7; second++) {
    let peak = 0;
    for (let i = second * rate; i < (second + 1) * rate; i++) peak = Math.max(peak, Math.abs(b.readInt16LE(44 + i * 4)));
    assert.ok(peak > 1500 && peak < 32767, `second ${second} peaks at ${peak}`);
  }
});

test('an unknown mood says which ones exist', () =>
  assert.throws(() => writeScore(import.meta.url, {seconds: 8, mood: 'sad'}), /bright, calm, tense/));
