import React from 'react';
import {alpha, color} from '../../shared';

/** The cloud and its water look the same in every theme. */
export const cloud = '#f3f7ff'; // colour is part of the story
export const shade = '#c4d4f2'; // colour is part of the story
export const face = '#1d2440'; // colour is part of the story
export const water = '#3da5ff'; // colour is part of the story

/** Eyes, cheeks and a mouth. `look` moves the eyes, `worry` turns the smile over. */
export const Face: React.FC<{f: number; look?: [number, number]; worry?: number}> = ({f, look = [0, 0], worry = 0}) => {
  const blink = f % 75 > 70 ? 0.12 : 1;
  return (
    <g>
      {[-52, 52].map((x) => (
        <g key={x}>
          <ellipse cx={x + look[0]} cy={look[1]} rx="13" ry={18 * blink} fill={face} />
          <circle cx={x + look[0] + 4} cy={look[1] - 6} r={blink === 1 ? 5 : 0} fill={cloud} />
          <ellipse cx={x * 1.75} cy="30" rx="20" ry="11" fill={color.warn} opacity=".45" />
        </g>
      ))}
      <path d={`M-24 ${30 + 12 * worry} Q0 ${58 - 52 * worry} 24 ${30 + 12 * worry}`} fill="none" stroke={face} strokeWidth="8" strokeLinecap="round" />
    </g>
  );
};

/** About 500 wide and 300 tall. 0,0 is the middle of its flat bottom. */
export const Cloud: React.FC<{squash?: number; children?: React.ReactNode}> = ({squash = 0, children}) => (
  <g transform={`scale(${1 + squash} ${1 - squash})`}>
    <g fill={shade}>
      <circle cx="-150" cy="-76" r="82" /><circle cx="158" cy="-72" r="78" /><circle cx="-54" cy="-160" r="108" /><circle cx="76" cy="-144" r="92" />
      <rect x="-226" y="-116" width="456" height="116" rx="58" />
    </g>
    <g fill={cloud}>
      <circle cx="-148" cy="-92" r="74" /><circle cx="156" cy="-88" r="70" /><circle cx="-54" cy="-168" r="98" /><circle cx="76" cy="-152" r="84" />
      <rect x="-218" y="-124" width="440" height="100" rx="50" />
    </g>
    {children}
  </g>
);

/** 150 wide and 172 tall. 0,0 is the middle of its floor. */
export const House: React.FC<{tint: string}> = ({tint}) => (
  <g>
    <rect x="30" y="-168" width="22" height="50" fill={color.muted} />
    <rect x="-62" y="-104" width="124" height="104" fill={color.ink} />
    <path d="M-80 -98 L0 -172 L80 -98 Z" fill={tint} stroke={tint} strokeWidth="8" strokeLinejoin="round" />
    <rect x="-44" y="-62" width="34" height="62" rx="4" fill={tint} />
    <rect x="10" y="-72" width="36" height="34" rx="4" fill={alpha(color.second, 0.9)} />
    <path d="M28 -72V-38M10 -55H46" stroke={color.ink} strokeWidth="4" />
  </g>
);

export const roofs = [color.accent, color.third, color.warn];

/** The cloud on the left, three houses on the right. 0,0 is the tip the plank rests on. */
export const Seesaw: React.FC<{f: number; angle: number; cloudUp?: number; housesUp?: number; squash?: number; look?: [number, number]}> = ({
  f, angle, cloudUp = 0, housesUp = 0, squash = 0, look,
}) => (
  <g>
    <path d="M0 0 L74 152 H-74 Z" fill={color.muted} />
    <g transform={`rotate(${angle})`}>
      <rect x="-470" y="-26" width="940" height="26" rx="13" fill={color.accent} />
      {roofs.map((tint, i) => (
        <g key={tint} transform={`translate(${112 + i * 142} ${-26 - housesUp * (1 + i * 0.35)}) rotate(${housesUp * (i - 1) * 0.12}) scale(.86)`}><House tint={tint} /></g>
      ))}
    </g>
    <g transform={`rotate(${angle}) translate(-262 ${-22 - cloudUp}) rotate(${-angle * 0.6}) scale(.94)`}>
      <Cloud squash={squash}><g transform="translate(4 -112)"><Face f={f} look={look} /></g></Cloud>
    </g>
  </g>
);
