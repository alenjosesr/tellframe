import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {existsSync, readFileSync} from 'node:fs';
import {test} from 'node:test';

const files = existsSync('.git') ? execFileSync('git', ['ls-files'], {encoding: 'utf8'}).split('\n').filter((f) => f && existsSync(f)) : [];

test('no secrets, home folders or email addresses are in Git', {skip: !files.length}, () => {
  for (const f of files) {
    if (/\.(wav|woff2|webp|png|jpg)$|^package-lock\.json$|^tests\/|LICENSE|OFL/.test(f)) continue;
    const found = readFileSync(f, 'utf8').match(/\/Users\/\w+|\/home\/\w+|C:\\Users\\\w+|\b(?:sk|ghp|npm)_[A-Za-z0-9]{20,}|[\w.+-]+@[\w-]+\.(?:com|org|io|net)\b/);
    assert.equal(found?.[0], undefined, f);
  }
  assert.ok(!files.some((f) => /(^|\/)\.env$/.test(f)), '.env must never be in Git');
});

test('every picture and file the README links to exists', () => {
  const links = [...readFileSync('README.md', 'utf8').matchAll(/(?:src|srcset|href)="([^"#]+)"|\]\(([^)#]+)\)/g)].map((m) => m[1] ?? m[2]).filter((l) => !/^https?:/.test(l));
  assert.ok(links.length > 10);
  for (const l of links) assert.ok(existsSync(l), l);
});
