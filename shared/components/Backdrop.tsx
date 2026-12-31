import React from 'react';
import {AbsoluteFill, interpolateColors, useCurrentFrame} from 'remotion';
import {alpha, color} from '../theme';

type Mood = {at: number; a: string; b: string};

/** A faint moving grid, with two coloured glows that change with the story. */
export const Backdrop: React.FC<{moods: Mood[]}> = ({moods}) => {
  const f = useCurrentFrame();
  const times = moods.map((m) => m.at);
  const pick = (k: 'a' | 'b') =>
    moods.length > 1 ? interpolateColors(f, times, moods.map((m) => m[k])) : moods[0][k];
  const glow = (c: string, x: number, y: number, size: number, opacity: number) => (
    <div
      style={{
        position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, height: size,
        background: `radial-gradient(circle, ${c} 0%, transparent 68%)`, opacity,
      }}
    />
  );
  return (
    <AbsoluteFill style={{background: color.bg}}>
      {glow(pick('a'), 160 + Math.sin(f / 50) * 120, 380 + Math.cos(f / 60) * 90, 1300, color.glow)}
      {glow(pick('b'), 960 + Math.cos(f / 55) * 120, 1500 + Math.sin(f / 45) * 110, 1400, color.glow * 0.87)}
      <AbsoluteFill
        style={{
          backgroundImage:
            `linear-gradient(${alpha(color.ink, 0.05)} 2px, transparent 2px), linear-gradient(90deg, ${alpha(color.ink, 0.05)} 2px, transparent 2px)`,
          backgroundSize: '72px 72px',
          backgroundPosition: `0 ${f * 0.6}px`,
        }}
      />
      <AbsoluteFill style={{background: `radial-gradient(ellipse at center, transparent 45%, ${alpha(color.bg, 0.7)} 100%)`}} />
    </AbsoluteFill>
  );
};
