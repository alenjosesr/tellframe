import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, font, ramp, safe} from '../../../shared';
import {cloud, shade, water} from '../parts';

/** All the water in the box has met in one drop. */
export const DRIP = 66;
const S = 470, D = 150; // front side and depth of the box
const X = 230, Y = 880;
const mist = Array.from({length: 90}, (_, i) => {
  const deep = random(`z${i}`) * D; // how far back in the box
  return {x: 14 + random(`x${i}`) * (S - 28) + deep, y: 14 + random(`y${i}`) * (S - 28) - deep, late: random(`l${i}`)};
});

/** 9.5-13 s. Into the cloud, to one cubic metre of it. */
export const Zoom: React.FC = () => {
  const f = useCurrentFrame();
  const dive = ramp(f, 0, 24, (t) => t * t);
  const box = ramp(f, 14, 16);
  const drop = ramp(f, DRIP - 4, 12);
  return (
    <Scene enter={false}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <g opacity={box} fill="none" stroke={color.second} strokeWidth="6" strokeLinejoin="round">
          <path d={`M${X + D} ${Y - D}V${Y + S - D}H${X + D + S}M${X + D} ${Y + S - D}L${X} ${Y + S}`} opacity=".4" strokeDasharray="12 12" />
          <rect x={X} y={Y} width={S} height={S} fill={alpha(color.second, 0.08)} />
          <path d={`M${X} ${Y}L${X + D} ${Y - D}H${X + D + S}L${X + S} ${Y}M${X + D + S} ${Y - D}V${Y + S - D}L${X + S} ${Y + S}`} />
        </g>
        {mist.map((m, i) => {
          const p = ramp(f, 34 + m.late * 14, 22, (t) => t * t);
          const [tx, ty] = [X + S / 2 + D / 2, Y + S - 130];
          const [x, y] = [X + m.x + 3 * Math.sin(f / 9 + i), Y + m.y + 3 * Math.cos(f / 11 + i)];
          return <circle key={i} cx={x + (tx - x) * p} cy={y + (ty - y) * p} r={5} fill={water} opacity={box * (1 - ramp(f, 54 + m.late * 10, 5))} />;
        })}
        <g transform={`translate(${X + S / 2 + D / 2} ${Y + S - 118}) scale(${drop * (1 + 0.12 * Math.sin(f / 5) * (1 - ramp(f, DRIP, 30)))})`}>
          <path d="M0 -58 C26 -20 38 -4 38 16 A38 38 0 0 1 -38 16 C-38 -4 -26 -20 0 -58Z" fill={water} />
          <ellipse cx="-13" cy="14" rx="7" ry="13" fill={cloud} opacity=".7" />
        </g>
        {dive < 1 && <g opacity={1 - ramp(f, 11, 12)}>{[...Array(28)].map((_, i) => {
          const turn = i * 2.4;
          const far = (120 + 34 * i) * (1 + 1.6 * dive);
          return <circle key={i} cx={540 + Math.cos(turn) * far} cy={960 + Math.sin(turn) * far * 1.2} r={(i % 3 ? 330 : 270) * (1 + 0.5 * dive)} fill={i % 3 ? cloud : shade} />;
        })}</g>}
      </svg>
      <div style={{position: 'absolute', left: X, width: S, top: Y + S + 24, textAlign: 'center', fontFamily: font.mono, fontSize: 40, color: color.second, opacity: box}}>1 m on each side</div>
      <div style={{position: 'absolute', left: X - 80, width: S + 160, top: Y + S + 84, textAlign: 'center', fontFamily: font.mono, fontSize: 34, color: color.muted, opacity: ramp(f, DRIP + 8, 10)}}>drop drawn 16 times too big</div>
      <Tag from={16} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>one box of cloud</Tag>
      <Headline from={18} step={3} size={112} lines={[{text: 'Only half a'}, {text: 'gram of water.', color: water}]} style={{position: 'absolute', left: safe.x, top: 392}} />
    </Scene>
  );
};
