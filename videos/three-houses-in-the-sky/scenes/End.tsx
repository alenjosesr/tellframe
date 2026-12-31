import React from 'react';
import {useCurrentFrame} from 'remotion';
import {EndCard, color, ramp} from '../../../shared';
import {Seesaw} from '../parts';

/** The houses touch down. */
export const BUMP = 28;

/** 16.5-20 s. The cloud floats off, so the houses come down. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  const tip = ramp(f, 8, BUMP - 8, (t) => t * t);
  const hit = f >= BUMP ? Math.exp(-(f - BUMP) / 6) : 0;
  return (
    <EndCard lines={[{text: 'Heavy. Just'}, {text: 'spread really'}, {text: 'thin.', color: color.accent}]} note="look up, and wave">
      <svg width="1080" height="800" viewBox="0 0 1080 800" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform="translate(540 640) scale(.6)">
          <Seesaw f={f} angle={-13 + 26 * tip - 3 * hit * Math.cos(f)} cloudUp={150 * ramp(f, 4, 50) + 12 * Math.sin(f / 10)} housesUp={hit * 26} look={[10, 6]} />
        </g>
      </svg>
    </EndCard>
  );
};
