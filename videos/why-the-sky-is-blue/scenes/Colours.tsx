import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, font, ramp, safe} from '../../../shared';
import {light, white} from '../light';

/** When each colour leaves the prism. index.tsx plays a pop on these frames. */
export const RAYS = [44, 48, 52, 56, 60, 64];

/** 3-7 s. White light is every colour. */
export const Colours: React.FC = () => {
  const f = useCurrentFrame();
  const beam = ramp(f, 14, 24);
  const prism = ramp(f, 4, 16);
  return (
    <Scene>
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>sunlight looks white</Tag>
      <Headline from={0} step={2} size={126} lines={[{text: 'It’s every'}, {text: 'colour at once.', color: color.accent}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        {/* The wider line behind keeps white light visible in the pale theme. */}
        {[[40, color.rule], [26, white]].map(([w, c]) => <line key={c} x1="0" y1="1240" x2={430 * beam} y2={1240 - 110 * beam} stroke={String(c)} strokeWidth={w} strokeLinecap="round" />)}
        {light.map((c, i) => {
          const p = ramp(f, RAYS[i], 16);
          const end = 850 + i * 118 + 6 * Math.sin(f / 9 + i);
          return <line key={c} x1="600" y1={1090 + i * 13} x2={600 + 520 * p} y2={1090 + i * 13 + (end - 1090 - i * 13) * p} stroke={c} strokeWidth="38" strokeLinecap="round" opacity={p > 0 ? 1 : 0} />;
        })}
        <g transform={`translate(515 1120) scale(${prism})`}>
          <path d="M0 -250 L225 170 H-225 Z" fill={alpha(color.surface, 0.9)} stroke={color.ink} strokeWidth="10" strokeLinejoin="round" />
          <path d="M0 -170 L70 -40" stroke={alpha(color.ink, 0.45)} strokeWidth="12" strokeLinecap="round" />
        </g>
      </svg>
      <div style={{position: 'absolute', left: safe.x, top: 1290, fontFamily: font.mono, fontSize: 36, color: color.text, opacity: ramp(f, 24, 10)}}>sunlight</div>
      <div style={{position: 'absolute', left: 415, top: 1320, width: 200, textAlign: 'center', fontFamily: font.mono, fontSize: 36, color: color.muted, opacity: prism}}>prism</div>
    </Scene>
  );
};
