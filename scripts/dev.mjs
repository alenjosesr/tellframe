// npm run dev: opens the preview in your browser.
import {prepare, remotion} from './lib.mjs';

await prepare();
remotion('studio', ...process.argv.slice(2));
