// A tiny synthesizer. Everything we hear is made here, so no music licence is needed.
import {writeFileSync} from 'node:fs';

export const SR = 44100;
export const midi = (n) => 440 * 2 ** ((n - 69) / 12);

let seed = 7;
const noise = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

export class Track {
  constructor(seconds) {
    this.l = new Float64Array(Math.ceil(seconds * SR));
    this.r = new Float64Array(this.l.length);
  }
  /** Add fn(t, i) for `len` seconds at time `at`. pan: -1 left, 1 right. */
  add(at, len, gain, fn, pan = 0) {
    const s = Math.round(at * SR);
    const n = Math.round(len * SR);
    const gl = gain * Math.min(1, 1 - pan), gr = gain * Math.min(1, 1 + pan);
    for (let i = 0; i < n && s + i < this.l.length; i++) {
      const v = fn(i / SR, i / n);
      this.l[s + i] += v * gl;
      this.r[s + i] += v * gr;
    }
  }
  echo(delay, feedback) {
    const d = Math.round(delay * SR);
    for (let i = d; i < this.l.length; i++) {
      this.l[i] += this.r[i - d] * feedback;
      this.r[i] += this.l[i - d] * feedback;
    }
  }
  mix(other, gain = 1, shape = () => 1) {
    for (let i = 0; i < this.l.length; i++) {
      const g = gain * shape(i / SR);
      this.l[i] += (other.l[i] ?? 0) * g;
      this.r[i] += (other.r[i] ?? 0) * g;
    }
  }
  save(path, peak = 0.85) {
    let max = 0;
    for (let i = 0; i < this.l.length; i++) {
      this.l[i] = Math.tanh(this.l[i]); this.r[i] = Math.tanh(this.r[i]);
      max = Math.max(max, Math.abs(this.l[i]), Math.abs(this.r[i]));
    }
    const k = (peak / (max || 1)) * 32767, n = this.l.length;
    const b = Buffer.alloc(44 + n * 4);
    b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8);
    b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22);
    b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34);
    b.write('data', 36); b.writeUInt32LE(n * 4, 40);
    for (let i = 0; i < n; i++) {
      b.writeInt16LE(Math.round(this.l[i] * k), 44 + i * 4);
      b.writeInt16LE(Math.round(this.r[i] * k), 46 + i * 4);
    }
    writeFileSync(path, b);
  }
}

const TAU = Math.PI * 2;
export const kick = () => (t) => Math.sin(TAU * (48 * t + 9 * (1 - Math.exp(-t * 32)))) * Math.exp(-t * 8);
export const hat = (decay = 60) => { let p = 0; return (t) => { const n = noise(); const v = n - p; p = n; return v * 0.5 * Math.exp(-t * decay); }; };
export const clap = () => { let lp = 0; return (t) => { const n = noise(); lp += (n - lp) * 0.35; const e = Math.exp(-t * 20) + 0.6 * Math.exp(-Math.abs(t - 0.02) * 180); return (n - lp) * e * 0.7; }; };
export const sub = (f) => (t, p) => Math.tanh(1.8 * Math.sin(TAU * f * t)) * Math.min(1, t * 200) * (1 - p) ** 0.6;
export const pluck = (f, decay = 9) => (t) => (Math.sin(TAU * f * t) + 0.4 * Math.sin(TAU * f * 2 * t) * Math.exp(-t * 14) + 0.18 * Math.sin(TAU * f * 3 * t) * Math.exp(-t * 22)) * Math.exp(-t * decay) * Math.min(1, t * 700);
/** Soft detuned saws through a low-pass filter. */
export const pad = (f, cut = 0.05) => { let a = 0, b = 0; return (t, p) => { let s = 0; for (const d of [0.994, 1, 1.007]) s += ((f * d * t) % 1) * 2 - 1; a += (s / 3 - a) * cut; b += (a - b) * cut; return b * Math.min(1, p * 8, (1 - p) * 8); }; };
/** Filtered noise whose brightness follows shape(p). */
export const sweep = (bright, loud) => { let a = 0, b = 0; return (t, p) => { const c = bright(p); a += (noise() - a) * c; b += (a - b) * c; return b * loud(p) * 2; }; };
export const glitch = () => (t) => Math.sign(Math.sin(TAU * (90 + 700 * Math.abs(Math.sin(Math.floor(t * 34) * 12.9))) * t)) * Math.exp(-t * 7) * 0.6;
