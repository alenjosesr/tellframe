import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, ramp, safe} from '../../../shared';
import {Cloud, Face, House, roofs} from '../parts';

/** The umbrella opens on this frame. */
export const OPEN = 48;
const GROUND = 1470;

/** 6.5-9.5 s. Everything goes quiet, with 500 tonnes over a small town. */
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  const open = ramp(f, OPEN, 9);
  const drop = ramp(f, 0, 26);
  const bob = 8 * Math.sin(f / 13);
  return (
    <Scene>
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>meanwhile, below</Tag>
      <Headline from={2} step={3} size={120} lines={[{text: 'So why doesn’t'}, {text: 'it fall?', color: color.accent}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <rect y={GROUND} width="1080" height="450" fill={color.surface} />
        <path d={`M0 ${GROUND}H1080`} stroke={alpha(color.ink, 0.3)} strokeWidth="4" />
        <ellipse cx="540" cy={GROUND + 30} rx={420 * drop} ry="22" fill={color.bg} opacity=".8" />
        {[90, 214, 338, 742, 866, 990].map((x, i) => (
          <g key={x} transform={`translate(${x} ${GROUND}) scale(${i % 2 ? 0.62 : 0.72})`}><House tint={roofs[i % 3]} /></g>
        ))}
        <g transform={`translate(540 ${GROUND})`} stroke={color.ink} strokeWidth="11" strokeLinecap="round" fill="none">
          <path d="M0 -44 L-17 0 M0 -44 L17 0 M0 -44 V-92 M0 -80 L30 -104 M0 -80 L-22 -56" />
          <circle cx="0" cy="-116" r="19" fill={color.ink} stroke="none" />
          <path d={`M30 -104 V${-128 - 70 * open}`} strokeWidth="7" />
          <path d="M-74 0 Q0 -100 74 0 Q49 -20 25 0 Q0 -20 -25 0 Q-49 -20 -74 0Z" transform={`translate(30 -186) scale(${0.1 + 0.9 * open} ${1.15 - 0.15 * open})`} fill={color.accent} stroke="none" opacity={open > 0 ? 1 : 0} />
        </g>
        <g transform={`translate(536 ${700 + 420 * drop + bob}) scale(1.62)`}>
          <Cloud><g transform="translate(4 -104)"><Face f={f + 20} look={[0, 12]} worry={0.55 * ramp(f, OPEN - 8, 12)} /></g></Cloud>
        </g>
      </svg>
    </Scene>
  );
};
