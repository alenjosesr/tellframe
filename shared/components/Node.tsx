import type {LucideIcon} from 'lucide-react';
import React from 'react';
import {useCurrentFrame} from 'remotion';
import {color, font, ramp} from '../theme';

/** A box with an icon and a name, for diagrams. `x` and `y` are its centre. */
export const Node: React.FC<{
  x: number; y: number; name: string; Icon: LucideIcon; at: number; tint: string; w?: number; badge?: React.ReactNode;
}> = ({x, y, name, Icon, at, tint, w = 230, badge}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - 85, width: w, height: 170, transform: `scale(${ramp(f, at, 12)})`, background: color.surface, border: `3px solid ${tint}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14}}>
      <Icon size={60} color={tint} strokeWidth={1.8} />
      <span style={{fontFamily: font.mono, fontSize: 30, color: color.ink}}>{name}</span>
      {badge ? (
        <span style={{position: 'absolute', top: -30, right: -14, display: 'flex', alignItems: 'center', gap: 8, background: tint, color: color.onAccent, fontFamily: font.mono, fontWeight: 700, fontSize: 30, padding: '6px 14px'}}>
          {badge}
        </span>
      ) : null}
    </div>
  );
};
