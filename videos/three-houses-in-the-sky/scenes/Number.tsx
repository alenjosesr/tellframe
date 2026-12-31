import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, color, font, ramp, safe} from '../../../shared';
import {Cloud, Face, House, face, roofs} from '../parts';

/** The counter ticks on these frames, and the cloud hits the edges of the screen at BUMP. */
export const TICKS = [10, 16, 22, 28, 34, 40];
export const BUMP = 46;

/** 3-6.5 s. The cloud grows until it pushes the edges, and the counter runs up. */
export const Number: React.FC = () => {
  const f = useCurrentFrame();
  const grow = ramp(f, 4, BUMP - 4, (t) => t * t * (3 - 2 * t));
  const hit = f >= BUMP ? Math.exp(-(f - BUMP) / 7) : 0;
  const kg = Math.round((500000 * grow) / 1000) * 1000;
  const row = ramp(f, 62, 14);
  const size = 0.9 + 1.42 * grow; // the number is sized with the cloud, so it never runs off it
  return (
    <Scene>
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>1 km wide, tall and deep</Tag>
      <Headline from={0} step={2} size={122} lines={[{text: 'The water'}, {text: 'in it weighs', color: color.accent}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <AbsoluteFill style={{transform: `translate(${hit * 16 * Math.sin(f * 2.4)}px, ${hit * 12 * Math.cos(f * 3)}px)`}}>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <g transform={`translate(536 1330) scale(${size})`}>
            <Cloud squash={-0.09 * hit}><g transform="translate(4 -62) scale(.55)"><Face f={f} look={[0, -8]} worry={0.5 * ramp(f, BUMP, 10)} /></g></Cloud>
          </g>
        </svg>
        <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 1330 - 166 * size, textAlign: 'center', fontFamily: font.display, fontWeight: 800, fontSize: 55 * size, lineHeight: 1, letterSpacing: '-0.03em', color: face, opacity: ramp(f, 14, 10), fontVariantNumeric: 'tabular-nums'}}>
          {kg.toLocaleString('en-US')} kg
        </div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 1376, display: 'flex', alignItems: 'center', gap: 30, opacity: row, transform: `translateY(${(1 - row) * 50}px)`, background: color.surface, borderLeft: `10px solid ${color.accent}`, padding: '22px 30px'}}>
        <svg width="290" height="92" viewBox="0 0 290 92">{roofs.map((tint, i) => <g key={tint} transform={`translate(${48 + i * 96} 90) scale(.5)`}><House tint={tint} /></g>)}</svg>
        <div style={{fontFamily: font.mono, fontSize: 38, lineHeight: 1.3, color: color.text}}>3 small houses<br /><span style={{color: color.ink, fontWeight: 700}}>about 470,000 kg</span></div>
      </div>
    </Scene>
  );
};
