// npm run new -- <name>: copies the template and adds the new video to the list.
import {cpSync, existsSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fail, prepare} from './lib.mjs';

const name = process.argv[2];
if (!/^[a-z][a-z0-9]*(-[a-z0-9]+)*$/.test(name ?? '')) fail('Usage: npm run new -- my-video   (small letters, numbers and dashes)');
const dir = join('videos', name);
if (existsSync(dir)) fail(`${dir} already exists.`);
cpSync('videos/_template', dir, {recursive: true});
for (const f of readdirSync(dir).filter((f) => /\.(md|tsx|mjs)$/.test(f))) {
  const p = join(dir, f);
  writeFileSync(p, readFileSync(p, 'utf8').replaceAll('VIDEO_NAME', name));
}
await prepare();
console.log(`Created ${dir}. Next: fill in ${dir}/context.md and ${dir}/storyboard.md.`);
