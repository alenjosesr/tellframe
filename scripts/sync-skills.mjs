// npm run skills: copies .agents/skills to .claude/skills.
// Codex, Cursor and Antigravity read the first folder, Claude Code reads the second. Edit only the first.
import {cpSync, readdirSync, rmSync} from 'node:fs';
import {join} from 'node:path';
import './lib.mjs';

for (const name of readdirSync('.agents/skills')) {
  // Only our own folders are replaced, so other skills you installed stay.
  rmSync(join('.claude/skills', name), {recursive: true, force: true});
  cpSync(join('.agents/skills', name), join('.claude/skills', name), {recursive: true});
}
console.log('Skills copied to .claude/skills.');
