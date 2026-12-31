// Shared by the other scripts.
import {spawnSync} from 'node:child_process';
import {existsSync, readFileSync, readdirSync, statSync, writeFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';

export const root = join(dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(root); // so every script works from any folder

export const fail = (message) => { console.error(message); process.exit(1); };

/** Every folder in videos/ that holds a video. The template starts with "_". */
export const videoNames = () => readdirSync('videos', {withFileTypes: true})
  .filter((d) => d.isDirectory() && !d.name.startsWith('_') && existsSync(join('videos', d.name, 'index.tsx')))
  .map((d) => d.name).sort();

/** Lists every video in videos/index.ts, so adding or deleting a folder is enough. */
export const syncVideos = () => {
  // "v_" keeps names such as "new" or "class" from clashing with JavaScript's own words.
  const id = (n) => `v_${n.replaceAll('-', '_')}`;
  const names = videoNames();
  const text = `// Written by the scripts. Every folder here except _template is a video.
import type {Video} from '../shared';
${names.map((n) => `import {video as ${id(n)}} from './${n}';\n`).join('')}
export const videos: Video[] = [${names.map(id).join(', ')}];
`;
  const file = 'videos/index.ts';
  if (!existsSync(file) || readFileSync(file, 'utf8') !== text) writeFileSync(file, text);
};

/** Stops with a clear message if brand.json has a typing mistake. */
export const checkBrand = () => {
  let brand;
  try { brand = JSON.parse(readFileSync('brand.json', 'utf8')); } catch (e) { fail(`brand.json has a typing mistake, often a missing quote or an extra comma.\n${e.message}`); }
  for (const key of ['name', 'handle', 'website', 'theme']) if (typeof brand[key] !== 'string') fail(`brand.json needs "${key}", written as text in quotes.`);
};

/** Splits what you typed into the video's name, other words, and --flags. */
export const readArgs = (usage) => {
  const all = process.argv.slice(2);
  const flags = Object.fromEntries(all.filter((a) => a.startsWith('--')).map((a) => { const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true]; }));
  const [name, ...rest] = all.filter((a) => !a.startsWith('--'));
  if (!name) fail(`Usage: ${usage}\nYour videos: ${videoNames().join(', ') || 'none yet'}`);
  if (!videoNames().includes(name)) fail(`There is no video called "${name}". Your videos: ${videoNames().join(', ') || 'none yet'}`);
  return {name, rest, flags};
};

/** Runs the Remotion command line with this Node, so it works the same on Windows. */
export const remotion = (...args) => {
  const cli = join(dirname(createRequire(import.meta.url).resolve('@remotion/cli/package.json')), 'remotion-cli.js');
  const {status, error} = spawnSync(process.execPath, [cli, ...args], {stdio: 'inherit'});
  if (error) fail(error.message);
  if (status !== 0) process.exit(status ?? 1);
};

/** Run before anything is drawn: checks brand.json, lists the videos, and makes sound that is missing or out of date. */
export const prepare = async () => {
  checkBrand();
  syncVideos();
  const old = (name) => {
    const [made, wav] = ['score.mjs', 'assets/audio/score.wav'].map((f) => join('videos', name, f));
    return existsSync(made) && (!existsSync(wav) || statSync(wav).mtimeMs < statSync(made).mtimeMs);
  };
  if (!existsSync('shared/assets/audio/whoosh.wav') || videoNames().some(old)) await import('./make-sound.mjs');
};
