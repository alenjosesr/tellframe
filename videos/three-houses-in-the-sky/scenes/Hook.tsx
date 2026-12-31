import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, ramp, safe} from '../../../shared';
import {Seesaw} from '../parts';

/** The cloud hops, and lands on this frame. index.tsx plays a thud on it. */
export const LAND = 54;

/** 0-3 s. A seesaw: one cloud against three houses, and the cloud wins. */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const air = Math.min(1, Math.max(0, (f - (LAND - 20)) / 20));
  const hop = 4 * air * (1 - air); // up and down again
  const toss = Math.min(1, Math.max(0, (f - LAND) / 22));
  const after = ramp(f, LAND, 18);
  return (
    <Scene enter={false}>
      <AbsoluteFill>
        <svg width="1080" height="1920" viewBox="0 0 1080 1920">
          <defs><linearGradient id="hook-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color.second} stopOpacity="0" /><stop offset="1" stopColor={color.second} stopOpacity=".34" /></linearGradient></defs>
          <rect y="700" width="1080" height="780" fill="url(#hook-sky)" />
          <path d="M0 1480 Q270 1440 540 1474 T1080 1462 V1920 H0Z" fill={color.surface} />
          <path d="M0 1480 Q270 1440 540 1474 T1080 1462" fill="none" stroke={alpha(color.ink, 0.3)} strokeWidth="4" />
          <g transform="translate(540 1326)">
            <Seesaw
              f={f}
              angle={-13 + 7 * hop + 0.7 * Math.sin(f / 7) - 1.5 * Math.sin(after * Math.PI)}
              cloudUp={hop * 150}
              housesUp={4 * toss * (1 - toss) * 95}
              squash={0.012 * Math.sin(f / 6) + (f >= LAND ? 0.13 * (1 - after) : 0)}
              look={[8, -2]}
            />
          </g>
        </svg>
      </AbsoluteFill>
      <Tag from={-40} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>go on, weigh it</Tag>
      <Headline from={-40} step={2} size={122} lines={[{text: 'This cloud'}, {text: 'weighs more'}, {text: 'than 3 houses.', color: color.accent}]} style={{position: 'absolute', left: safe.x, top: 392}} />
    </Scene>
  );
};
