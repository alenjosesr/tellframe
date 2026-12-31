/** Three ready-made looks. Set "theme" in brand.json to one of these names, or add your own here. */
export type Palette = {
  bg: string; surface: string; rule: string;
  ink: string; text: string; muted: string;
  /** The answer, the call to action. Use it for one thing per scene. */
  accent: string;
  /** Words placed on top of accent, second, third or warn. */
  onAccent: string;
  second: string; third: string;
  /** Mistakes and danger only. */
  warn: string;
  /** Strength of the coloured glow behind everything, 0 to 1. */
  glow: number;
};

export const themes = {
  night: {
    bg: '#0f0d1f', surface: '#1a1733', rule: '#373162',
    ink: '#fdf8ee', text: '#d9d4ea', muted: '#9f98c0',
    accent: '#ffd23f', onAccent: '#14102b', second: '#3ddbd9', third: '#a78bfa', warn: '#ff6b7a', glow: 0.34,
  },
  signal: {
    bg: '#0a0c0b', surface: '#121813', rule: '#26302a',
    ink: '#f2f5ec', text: '#d7dccf', muted: '#8f9b90',
    accent: '#b6ff4a', onAccent: '#0a0c0b', second: '#5fe0d2', third: '#ffb547', warn: '#ff6b57', glow: 0.28,
  },
  paper: {
    bg: '#fbf6ec', surface: '#ffffff', rule: '#dccfb8',
    ink: '#1d1a26', text: '#3d3849', muted: '#6b6478',
    accent: '#c2321f', onAccent: '#ffffff', second: '#1b5fc4', third: '#6b3fc0', warn: '#a3123f', glow: 0.16,
  },
} satisfies Record<string, Palette>;
