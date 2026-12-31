import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, safe} from '../../../shared';
import {blue, sun, white} from '../light';

const Cloud: React.FC<{x: number; y: number; size: number}> = ({x, y, size}) => (
  <g transform={`translate(${x} ${y}) scale(${size})`} fill={white} opacity={0.94}>
    <circle cx="0" cy="0" r="44" /><circle cx="56" cy="-24" r="58" /><circle cx="120" cy="0" r="46" /><rect x="-2" y="-4" width="124" height="50" rx="24" />
  </g>
);

/** 0-3 s. The question, over a sky that drifts. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Scene enter={false}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={blue} stopOpacity="0" /><stop offset="1" stopColor={blue} stopOpacity=".75" /></linearGradient>
          </defs>
          <rect y="700" width="1080" height="1220" fill="url(#sky)" />
          <g transform={`translate(790 ${1080 - f * 0.5}) rotate(${f * 0.5})`}>
            {Array.from({length: 12}, (_, i) => <rect key={i} x="-7" y={-218 - 8 * Math.sin(f / 6 + i)} width="14" height="60" rx="7" fill={sun} transform={`rotate(${i * 30})`} />)}
            <circle r="130" fill={sun} />
          </g>
          <Cloud x={120 + f * 1.1} y={1050} size={1.25} />
          <Cloud x={640 - f * 0.7} y={1290} size={1.7} />
          <path d="M0 1560 Q260 1380 560 1520 T1080 1470 V1920 H0Z" fill={color.third} opacity=".75" />
          <path d="M0 1670 Q330 1530 640 1640 T1080 1610 V1920 H0Z" fill={color.surface} />
          <path d="M0 1670 Q330 1530 640 1640 T1080 1610" fill="none" stroke={alpha(color.ink, 0.25)} strokeWidth="4" />
        </svg>
      </AbsoluteFill>
      <Tag from={-40} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>a question you had at five</Tag>
      <Headline from={-40} step={2} size={158} lines={[{text: 'Why is'}, {text: 'the sky'}, {text: 'blue?', color: blue}]} style={{position: 'absolute', left: safe.x, top: 392}} />
    </Scene>
  );
};
