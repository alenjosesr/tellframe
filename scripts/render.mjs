// npm run render -- <video> [cover frame] [--no-voice] [--theme=paper] [--force]
// Stops if the checks find something to fix; --force renders anyway.
// Writes the MP4 and the cover image to videos/<video>/out.
import {report} from './check.mjs';
import {fail, prepare, readArgs, remotion} from './lib.mjs';

const {name, rest: [cover = '0'], flags} = readArgs('npm run render -- <video> [cover frame] [--no-voice]');
await prepare();
if (report([name]) && !flags.force) fail('\nFix these first, or add --force to render anyway.');
const props = {...(flags['no-voice'] ? {voiceover: false} : {}), ...(flags.theme ? {theme: flags.theme} : {})};
const out = `videos/${name}/out/${name}${flags.theme ? `-${flags.theme}` : ''}${flags['no-voice'] ? '-no-voice' : ''}`;
remotion('render', name, `${out}.mp4`, `--props=${JSON.stringify(props)}`, '--codec=h264', '--crf=16', '--audio-bitrate=320k', '--color-space=bt709');
remotion('still', name, `${out}-cover.jpg`, `--props=${JSON.stringify(props)}`, `--frame=${cover}`, '--image-format=jpeg', '--jpeg-quality=90');
