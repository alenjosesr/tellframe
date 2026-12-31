import {Easing, getInputProps, interpolate} from 'remotion';
import settings from '../brand.json';
import {type Palette, themes} from './themes';

/** Your name, handle and website, from brand.json. */
export const brand = settings;

// `--theme=paper` on stills and render tries another look without editing brand.json.
const wanted = String((getInputProps() as {theme?: string}).theme ?? settings.theme);
if (!(wanted in themes)) throw new Error(`Unknown theme "${wanted}". Choose one of: ${Object.keys(themes).join(', ')}.`);
export const color: Palette = themes[wanted as keyof typeof themes];

export const font = {display: 'Archivo', mono: 'JetBrains Mono', body: 'Inter'} as const;

/** Vertical video: 1080 x 1920, 30 frames a second. */
export const format = {width: 1080, height: 1920, fps: 30} as const;
/** Music is 120 beats a minute, so a beat is 15 frames and a bar is 60. Start scenes on a beat. */
export const BEAT = 15;
export const BAR = BEAT * 4;

/** Keep words inside this box: Instagram, TikTok and YouTube draw buttons and captions outside it. */
export const safe = {top: 200, bottom: 1520, x: 80} as const;

export const easeOut = Easing.bezier(0.22, 1, 0.36, 1);

/** 0 to 1, starting at frame `from`, over `length` frames. */
export const ramp = (frame: number, from: number, length = 14, easing = easeOut) =>
  interpolate(frame, [from, from + length], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing});

/** A colour from the theme, made see-through. alpha(color.accent, 0.4) */
export const alpha = (hex: string, a: number) => hex + Math.round(a * 255).toString(16).padStart(2, '0');
