// npm run voice -- <video> [voice] [--eleven] [--dry-run]
// Reads videos/<video>/voiceover.json and speaks each line. Two engines:
//   kokoro  free, on this computer (the first run downloads about 330 MB)
//   eleven  ElevenLabs, online; uses credits and needs ELEVENLABS_API_KEY in .env
// The file's "engine" and "voice" make the final voice.wav; anything else you ask for is a sample in out/.
import {createHash} from 'node:crypto';
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs';
import {join} from 'node:path';
import {fail, readArgs} from './lib.mjs';

/** Voice packages are large, so they aren't installed until you want a voice. */
const load = (pkg, version) => import(pkg).catch((e) => {
  if (e.code !== 'ERR_MODULE_NOT_FOUND') throw e;
  fail(`The voice is an add-on. Install it once, then run this again:\nnpm install ${pkg}@${version}`);
});

const {name, rest: [voiceArg], flags} = readArgs('npm run voice -- <video> [voice] [--eleven] [--dry-run]');
const dir = join('videos', name);
if (!existsSync(join(dir, 'voiceover.json'))) fail(`Write ${join(dir, 'voiceover.json')} first. The add-voice skill shows how.`);
const script = JSON.parse(readFileSync(join(dir, 'voiceover.json'), 'utf8'));
const mainEngine = script.engine ?? 'kokoro';
const engine = flags.eleven ? 'eleven' : mainEngine;
const eleven = {voice: 'JBFqnCBsd6RMkjVDRZzb', model: 'eleven_v4', ...script.eleven};
const mainVoice = engine === 'eleven' ? eleven.voice : script.voice;
const voice = voiceArg ?? mainVoice;
const FPS = 30;

async function kokoro() {
  const {KokoroTTS} = await load('kokoro-js', '1.2.1');
  const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', {dtype: 'fp32', device: 'cpu'});
  return async (i) => {
    const {audio, sampling_rate} = await tts.generate(script.lines[i].text, {voice, speed: script.speed});
    return {audio, sampling_rate};
  };
}

async function elevenlabs() {
  // Lines already paid for are kept in .voice-cache, so only new or edited ones use credits.
  const file = (text) => join('.voice-cache', `${createHash('sha256').update(JSON.stringify([eleven.model, voice, text])).digest('hex').slice(0, 24)}.pcm`);
  const fresh = script.lines.filter((l) => !existsSync(file(l.text)));
  const characters = fresh.reduce((n, l) => n + l.text.length, 0);
  console.log(`ElevenLabs ${eleven.model}, voice ${voice}: ${fresh.length} new lines, ${characters} characters.`);
  if (flags['dry-run']) process.exit(0);
  // The SDK reads the key from the environment, so load .env before importing it.
  if (existsSync('.env')) process.loadEnvFile('.env');
  if (!process.env.ELEVENLABS_API_KEY) {
    fail('No ELEVENLABS_API_KEY. Add it to a file called .env, which Git ignores. Never paste it into a chat.');
  }
  const {ElevenLabsClient} = await load('@elevenlabs/elevenlabs-js', '2');
  const client = new ElevenLabsClient({baseUrl: process.env.ELEVENLABS_BASE_URL});
  mkdirSync('.voice-cache', {recursive: true});
  return async (i) => {
    const {text} = script.lines[i];
    if (!existsSync(file(text))) {
      const stream = await client.textToSpeech.convert(voice, {
        text, modelId: eleven.model, outputFormat: 'pcm_24000',
        previousText: script.lines[i - 1]?.text, nextText: script.lines[i + 1]?.text, // keeps the tone steady
      });
      writeFileSync(file(text), Buffer.concat(await Array.fromAsync(stream)));
    }
    const b = readFileSync(file(text));
    return {audio: Float32Array.from({length: b.length >> 1}, (_, k) => b.readInt16LE(k * 2) / 32768), sampling_rate: 24000};
  };
}

if (flags['dry-run'] && engine !== 'eleven') { console.log(`Kokoro, voice ${voice}: free.`); process.exit(0); }
const speak = await (engine === 'eleven' ? elevenlabs() : kokoro());
const lines = [];
const clips = [];
let rate = 24000;
for (const [i, line] of script.lines.entries()) {
  const {audio, sampling_rate} = await speak(i);
  rate = sampling_rate;
  // Trim silence, so a line starts exactly on its frame.
  const loud = (v) => Math.abs(v) > 0.008;
  const start = Math.max(0, audio.findIndex(loud) - rate * 0.02 | 0);
  const end = Math.min(audio.length, audio.findLastIndex(loud) + rate * 0.08 | 0);
  const clip = audio.slice(start, end);
  const frames = Math.ceil((clip.length / rate) * FPS);
  const room = line.until - line.at;
  console.log(`${frames <= room ? 'ok      ' : 'TOO LONG'} ${String(frames).padStart(3)} of ${room} frames  ${line.text}`);
  if (frames > room) process.exitCode = 1;
  clips.push([line.at, clip]);
  lines.push({at: line.at, frames, text: line.text});
}
// One file with every line in its place.
const total = Math.ceil(Math.max(...clips.map(([at, c]) => (at / FPS) * rate + c.length)));
const mix = new Float32Array(total);
for (const [at, c] of clips) { const s = Math.round((at / FPS) * rate); for (let i = 0; i < c.length; i++) mix[s + i] += c[i]; }
const peak = mix.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
const b = Buffer.alloc(44 + total * 2);
b.write('RIFF', 0); b.writeUInt32LE(36 + total * 2, 4); b.write('WAVEfmt ', 8);
b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(rate, 24);
b.writeUInt32LE(rate * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(total * 2, 40);
mix.forEach((v, i) => b.writeInt16LE(Math.round((v / peak) * 0.9 * 32767), 44 + i * 2));
const out = join(dir, 'assets/audio');
mkdirSync(out, {recursive: true});
mkdirSync(join(dir, 'out'), {recursive: true});
const sample = engine !== mainEngine || voice !== mainVoice;
writeFileSync(sample ? join(dir, 'out', `voice-sample-${engine === 'eleven' ? 'eleven-' : ''}${voice}.wav`) : join(out, 'voice.wav'), b);
if (!sample) writeFileSync(join(out, 'voice.json'), `${JSON.stringify(lines, null, 2)}\n`);
