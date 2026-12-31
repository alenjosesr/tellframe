import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {brand, color, font, ramp, safe} from '../theme';

/** Wraps a scene: a small punch-in at the start, a quick lift-off at the end. */
export const Scene: React.FC<{children: React.ReactNode; enter?: boolean; exit?: boolean}> = ({
  children, enter = true, exit = true,
}) => {
  const f = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const i = enter ? ramp(f, 0, 12) : 1;
  const o = exit ? ramp(f, durationInFrames - 7, 7, (t) => t * t) : 0;
  return (
    <AbsoluteFill
      style={{
        opacity: 1 - o,
        transform: `scale(${1.07 - 0.07 * i + 0.08 * o})`,
        filter: o > 0 ? `blur(${o * 14}px)` : undefined,
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

/** Your handle, on screen for the whole video. `label` says what the video is about. */
export const TopBar: React.FC<{label: string}> = ({label}) => {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        position: 'absolute', top: safe.top, left: safe.x, right: safe.x, display: 'flex', justifyContent: 'space-between',
        fontFamily: font.mono, fontSize: 30, color: color.text, borderBottom: `2px solid ${color.rule}`, paddingBottom: 22,
      }}
    >
      <span>{brand.handle}</span>
      <span style={{color: color.muted, display: 'flex', alignItems: 'center', gap: 14}}>
        {label}
        <span style={{width: 15, height: 15, borderRadius: 9, background: color.accent, boxShadow: `0 0 ${22 * (0.6 + 0.4 * Math.sin(f / 5))}px ${color.accent}`}} />
      </span>
    </div>
  );
};

/** A ring and flash that marks a hit in the music. */
export const Shockwave: React.FC<{at: number; x: number; y: number; tint?: string}> = ({at, x, y, tint = color.accent}) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 26) return null;
  const p = ramp(f, at, 26);
  return (
    <>
      {[1, 0.62].map((k) => (
        <div
          key={k}
          style={{
            position: 'absolute', left: x - 900 * p * k, top: y - 900 * p * k, width: 1800 * p * k, height: 1800 * p * k,
            borderRadius: '50%', border: `${10 * (1 - p) + 1}px solid ${tint}`, opacity: 1 - p,
          }}
        />
      ))}
      <AbsoluteFill style={{background: tint, opacity: 0.35 * (1 - ramp(f, at, 9))}} />
    </>
  );
};
