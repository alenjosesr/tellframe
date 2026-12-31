import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {color, easeOut, font} from '../theme';

/** A cursor with a name tag. `path` is [frame, x, y] stops. */
export const Cursor: React.FC<{
  path: [number, number, number][]; label: string; tint?: string; clickAt?: number;
}> = ({path, label, tint = color.third, clickAt}) => {
  const f = useCurrentFrame();
  if (f < path[0][0]) return null;
  const at = (i: 1 | 2) =>
    path.length === 1 ? path[0][i] : interpolate(f, path.map((p) => p[0]), path.map((p) => p[i]), {
      extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: easeOut,
    });
  const press = clickAt === undefined ? 0 : interpolate(f, [clickAt - 3, clickAt, clickAt + 6], [0, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: at(1), top: at(2), transform: `scale(${1 - 0.2 * press})`, transformOrigin: '0 0'}}>
      <svg width="60" height="60" viewBox="0 0 24 24" style={{display: 'block', filter: 'drop-shadow(0 6px 10px rgba(0,0,0,.6))'}}>
        <path d="M2 2 L21 9.5 L12.5 12.5 L9.5 21 Z" fill={tint} stroke={color.bg} strokeWidth="1.2" />
      </svg>
      <div style={{marginLeft: 44, marginTop: -8, background: tint, color: color.onAccent, fontFamily: font.mono, fontWeight: 700, fontSize: 32, padding: '8px 18px', whiteSpace: 'nowrap'}}>
        {label}
      </div>
    </div>
  );
};
