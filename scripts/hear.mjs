// npm run hear -- <file.wav>: writes down what a speech recognizer hears, to check a voiceover.
import {readFileSync} from 'node:fs';

if (!process.argv[2]) { console.error('Usage: npm run hear -- <file.wav>'); process.exit(1); }

const {pipeline} = await import('@huggingface/transformers').catch(() => { console.error('This needs the voice add-on: npm install kokoro-js@1.2.1'); process.exit(1); });
const b = readFileSync(process.argv[2]);
const rate = b.readUInt32LE(24), n = (b.length - 44) / 2;
const at = (i) => b.readInt16LE(44 + Math.min(n - 1, i) * 2) / 32768;
const audio = Float32Array.from({length: Math.floor((n * 16000) / rate)}, (_, i) => {
  const x = (i * rate) / 16000, k = Math.floor(x);
  return at(k) + (at(k + 1) - at(k)) * (x - k);
});
const asr = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-base.en', {dtype: 'fp32'});
console.log((await asr(audio, {chunk_length_s: 30})).text.trim());
