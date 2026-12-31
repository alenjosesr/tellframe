import {Eye} from 'lucide-react';
import React from 'react';
import {interpolateColors, useCurrentFrame} from 'remotion';
import {Headline, Scene, Tag, alpha, color, font, ramp, safe} from '../../../shared';
import {blue, light, orange, red, sun as noon} from '../light';

const EYE = {x: 540, y: 1235};

/** 12-16 s. The sun sinks, its light crosses more air, and only the reds arrive. */
export const Sunset: React.FC = () => {
  const f = useCurrentFrame();
  const sink = ramp(f, 14, 56, (t) => t * t * (3 - 2 * t));
  // The sun moves along a circle, from overhead to the horizon.
  const turn = -Math.PI / 2 - sink * 1.28;
  const sun = {x: EYE.x + Math.cos(turn) * 440, y: EYE.y + Math.sin(turn) * 440};
  const sunColour = interpolateColors(sink, [0, 1], [noon, red]);
  const n = 14;
  return (
    <Scene>
      <div style={{position: 'absolute', inset: 0, background: `linear-gradient(transparent 35%, ${orange} 72%, transparent 73%)`, opacity: 0.5 * sink}} />
      <Tag from={0} tint={color.second} style={{position: 'absolute', left: safe.x, top: 330}}>and at sunset?</Tag>
      <Headline from={0} step={2} size={126} lines={[{text: 'More air.'}, {text: 'Reds win.', color: red}]} style={{position: 'absolute', left: safe.x, top: 392}} />
      <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0}}>
        <ellipse cx="540" cy="1290" rx="900" ry="290" fill={alpha(blue, 0.16)} stroke={alpha(blue, 0.7)} strokeWidth="4" strokeDasharray="14 14" />
        <path d="M0 1290 Q540 1250 1080 1290 V1920 H0Z" fill={color.surface} />
        <path d="M0 1290 Q540 1250 1080 1290" fill="none" stroke={alpha(color.ink, 0.3)} strokeWidth="5" />
        {Array.from({length: n}, (_, i) => {
          // Near the sun the light has every colour. After more air, only the reds are left.
          const a = (i + 0.3 + ((f / 12) % 1) * 0.5) / n;
          const tint = sink > 0.5 && a > 0.45 ? light[i % 2] : light[i % 6];
          return <circle key={i} cx={sun.x + (EYE.x - sun.x) * a} cy={sun.y + (EYE.y - 40 - sun.y) * a} r="15" fill={tint} />;
        })}
        {sink > 0.4 ? Array.from({length: 6}, (_, i) => {
          const p = ((f + i * 6) % 36) / 36;
          return <circle key={i} cx={320 + i * 22 + (i % 2 ? 60 : -60) * p} cy={1130 - 260 * p} r="13" fill={blue} opacity={(1 - p) * ramp(sink, 0.4, 0.3)} />;
        }) : null}
        <circle cx={sun.x} cy={sun.y} r="86" fill={sunColour} />
      </svg>
      <div style={{position: 'absolute', left: EYE.x - 60, top: EYE.y - 50, width: 120, height: 120, borderRadius: 60, background: color.ink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Eye size={76} color={color.bg} strokeWidth={2.2} />
      </div>
      <div style={{position: 'absolute', left: safe.x, right: safe.x, top: 1400, textAlign: 'center', fontFamily: font.mono, fontSize: 38, color: color.text}}>{sink < 0.5 ? 'midday: a short trip' : 'sunset: a long trip'}</div>
    </Scene>
  );
};
