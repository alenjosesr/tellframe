import React from 'react';
import {useCurrentFrame} from 'remotion';
import {brand, color, font, ramp, safe} from '../theme';
import {Scene, Shockwave} from './Frame';
import {Headline, type Line} from './Text';

/** Two or three lines. The last scene: what to remember or do next, with your handle and website from brand.json. */
export const EndCard: React.FC<{lines: Line[]; note: string; children?: React.ReactNode}> = ({lines, note, children}) => {
  const f = useCurrentFrame();
  const p = ramp(f, 24, 12);
  return (
    <Scene exit={false}>
      <Shockwave at={0} x={540} y={560} />
      {children}
      <Headline from={2} size={128} lines={lines} style={{position: 'absolute', left: 0, right: 0, textAlign: 'center', top: 780}} />
      <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 812 + lines.length * 134, textAlign: 'center', fontFamily: font.mono, fontSize: 38, color: color.text, opacity: ramp(f, 16, 10)}}>{note}</div>
      <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 1310, opacity: p, transform: `translateY(${(1 - p) * 40}px)`, background: color.accent, color: color.onAccent, fontFamily: font.mono, fontWeight: 700, fontSize: 46, padding: '34px 0', textAlign: 'center'}}>
        {brand.handle}
      </div>
      <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 1456, textAlign: 'center', fontFamily: font.mono, fontSize: 36, color: color.muted, opacity: p}}>{brand.website}</div>
    </Scene>
  );
};
