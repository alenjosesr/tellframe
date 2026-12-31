import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, font, ramp, safe} from '../../../shared';
import {blue, red} from '../light';

/** When a blue spark bounces off the air. index.tsx plays a pop on these frames. */
export const BOUNCES = [44, 56, 68, 80, 92, 104];
const TOP = 730, BOTTOM = 1330;
const air = Array.from({length: 46}, (_, i) => ({x: 90 + random(`x${i}`) * 900, y: TOP + 30 + random(`y${i}`) * (BOTTOM - TOP - 60), r: 7 + random(`r${i}`) * 8}));

const wave = (y: number, long: number, high: number, to: number, shift: number) => {
  let d = '';
  for (let x = 0; x <= to; x += 6) d += `${x ? 'L' : 'M'}${x} ${(y + high * Math.sin((x - shift) / long)).toFixed(1)}`;
  return d;
};

/** 7-12 s. Long red waves pass; short blue waves bounce off the air. */
export const Scatter: React.FC = () => {
  const f = useCurrentFrame();
  const go = ramp(f, 16, 40, (t) => t);
  return (
    <Scene>
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>then light meets air</Tag>
      <Headline from={0} step={2} size={126} lines={[{text: 'Blue bounces'}, {text: 'the most.', color: blue}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <rect x="0" y={TOP} width="1080" height={BOTTOM - TOP} fill={alpha(color.surface, 0.7)} />
        {air.map((a, i) => <circle key={i} cx={a.x + 5 * Math.sin(f / 14 + i)} cy={a.y + 5 * Math.cos(f / 16 + i)} r={a.r} fill={color.muted} opacity={0.55 * ramp(f, i * 0.4, 10)} />)}
        <path d={wave(860, 46, 46, 1080 * go, f * 7)} fill="none" stroke={red} strokeWidth="16" strokeLinecap="round" />
        <path d={wave(1130, 13, 34, 520 * go, f * 7)} fill="none" stroke={blue} strokeWidth="16" strokeLinecap="round" />
        {BOUNCES.flatMap((at, b) => Array.from({length: 7}, (_, i) => {
          const p = ramp(f, at, 34);
          if (p === 0 || p === 1) return null;
          const turn = (i / 7) * Math.PI * 2 + b * 0.7;
          const far = 60 + 400 * p;
          const [x, y] = [540 + Math.cos(turn) * far, 1130 + Math.sin(turn) * far * 0.45];
          return <line key={`${b}-${i}`} x1={x} y1={y} x2={x + Math.cos(turn) * 46} y2={y + Math.sin(turn) * 21} stroke={blue} strokeWidth="14" strokeLinecap="round" opacity={1 - p * 0.8} />;
        }))}
        <circle cx="540" cy="1130" r={30 + 10 * Math.max(0, Math.sin(f / 2)) * ramp(f, 40, 8)} fill={color.ink} opacity={ramp(f, 30, 8)} />
      </svg>
      {[{tint: red, name: 'red', what: 'long waves', at: 24}, {tint: blue, name: 'blue', what: 'short waves', at: 40}].map((r, i) => {
        const p = ramp(f, r.at, 12);
        return (
          <div key={r.name} style={{position: 'absolute', left: i ? 550 : safe.x, width: 450, top: 1370, background: color.surface, borderLeft: `10px solid ${r.tint}`, padding: '20px 28px', opacity: p, transform: `translateY(${(1 - p) * 50}px)`, fontFamily: font.mono, fontSize: 38}}>
            <span style={{color: r.tint, fontWeight: 700}}>{r.name}</span><span style={{color: color.text}}> {r.what}</span>
          </div>
        );
      })}
    </Scene>
  );
};
