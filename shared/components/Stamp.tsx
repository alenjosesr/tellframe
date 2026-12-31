import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {color, font, ramp} from '../theme';

/** A tilted label that lands like a rubber stamp. */
export const Stamp: React.FC<{at: number; tint: string; children: string; style?: React.CSSProperties}> = ({at, tint, children, style}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', background: color.bg, border: `7px solid ${tint}`, color: tint, fontFamily: font.mono, fontWeight: 700, fontSize: 54, padding: '14px 34px', whiteSpace: 'nowrap', opacity: ramp(f, at, 4), transform: `rotate(-5deg) scale(${interpolate(f, [at, at + 5, at + 10], [2, 0.95, 1], {extrapolateRight: 'clamp'})})`, boxShadow: `0 0 70px ${tint}55`, ...style}}>
      {children}
    </div>
  );
};
