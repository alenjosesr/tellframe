import React from 'react';
import {useCurrentFrame} from 'remotion';
import {EndCard, ramp} from '../../../shared';
import {blue, light, sun} from '../light';

/** 16-20 s. The answer in three words. */
export const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <EndCard lines={[{text: 'Blue sky?'}, {text: 'Bouncing'}, {text: 'sunlight.', color: blue}]} note="now you can tell a five-year-old">
      <svg width="1080" height="800" viewBox="0 0 1080 800" style={{position: 'absolute', left: 0, top: 0}}>
        <g transform={`translate(540 555) scale(${ramp(f, 0, 16)})`}>
          {light.map((c, i) => <circle key={c} r={225 - i * 17 + 5 * Math.sin(f / 6 + i)} fill="none" stroke={c} strokeWidth="13" />)}
          <circle r="104" fill={sun} />
        </g>
      </svg>
    </EndCard>
  );
};
