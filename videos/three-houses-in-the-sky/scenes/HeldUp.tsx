import React from 'react';
import {interpolate, random, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, color, ramp, safe} from '../../../shared';
import {Face, cloud, water} from '../parts';

/** The rising air arrives. */
export const LIFT = 42;
const TOP = 700, BOTTOM = 1920;
const columns = Array.from({length: 14}, (_, i) => ({x: 90 + (i % 7) * 150, late: random(`a${i}`) * 200 + (i < 7 ? 0 : 640)}));
const drops = Array.from({length: 26}, (_, i) => ({x: 90 + random(`x${i}`) * 900, y: 60 + random(`y${i}`) * 560, r: 10 + random(`r${i}`) * 10})).filter((d) => Math.hypot(d.x - 540, d.y - 300) > 210);

/** 13-16.5 s. Drops sink slowly, and rising air carries them back up. */
export const HeldUp: React.FC = () => {
  const f = useCurrentFrame();
  const y = interpolate(f, [0, LIFT, 78, 105], [-70, 70, -50, -62], {extrapolateRight: 'clamp', easing: (t) => t * t * (3 - 2 * t)});
  const wind = ramp(f, LIFT - 6, 16);
  return (
    <Scene>
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>the drops do sink, slowly</Tag>
      <Headline from={0} step={3} size={122} lines={[{text: 'Rising air'}, {text: 'holds them up.', color: color.accent}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <defs><linearGradient id="fade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="white" stopOpacity="0" /><stop offset=".16" stopColor="white" /><stop offset=".62" stopColor="white" /><stop offset=".9" stopColor="white" stopOpacity="0" /></linearGradient><mask id="air"><rect y={TOP} width="1080" height={BOTTOM - TOP} fill="url(#fade)" /></mask></defs>

        <g mask="url(#air)">
          {columns.map(({x, late}, i) => {
            const run = ((f * 11 + late) % 1280) - 60;
            const at = BOTTOM - run;
            return (
              <g key={i} transform={`translate(${x + 8 * Math.sin(f / 8 + i)} ${at})`} opacity={wind * 0.85} stroke={color.accent} strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" fill="none">
                <path d="M0 130 C-22 95 22 55 0 8" /><path d="M-30 38 L0 4 L30 38" />
              </g>
            );
          })}
          {drops.map((d, i) => <circle key={i} cx={d.x} cy={TOP + 90 + d.y + y * (0.6 + d.r / 40) + 4 * Math.sin(f / 9 + i)} r={d.r} fill={water} />)}
          <g transform={`translate(540 ${TOP + 410 + y})`}>
            <path d="M0 -190 C70 -90 124 -42 124 34 A124 124 0 0 1 -124 34 C-124 -42 -70 -90 0 -190Z" fill={water} />
            <ellipse cx="-74" cy="0" rx="13" ry="32" fill={cloud} opacity=".6" transform="rotate(18 -74 0)" />
            <g transform="translate(0 34) scale(.86)"><Face f={f + 8} look={[0, f < LIFT ? 8 : -8]} worry={0.75 * (1 - ramp(f, LIFT, 12))} /></g>
          </g>
        </g>
      </svg>
    </Scene>
  );
};
