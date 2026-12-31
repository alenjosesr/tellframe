import React from 'react';
import {useCurrentFrame} from 'remotion';
import {color, font, ramp} from '../theme';

export type Line = {text: string; color?: string};

/** Big headline. Each word slides up out of a mask, one after another. */
export const Headline: React.FC<{
  lines: Line[]; from?: number; out?: number; size?: number; step?: number; style?: React.CSSProperties;
}> = ({lines, from = 0, out, size = 116, step = 3, style}) => {
  const f = useCurrentFrame();
  const gone = out === undefined ? 0 : ramp(f, out, 7);
  let i = 0;
  if (gone === 1) return null;
  return (
    <div
      style={{
        fontFamily: font.display, fontWeight: 800, fontSize: size, lineHeight: 1.04,
        letterSpacing: '-0.035em', color: color.ink, opacity: 1 - gone,
        transform: `translateY(${-40 * gone}px)`, ...style,
      }}
    >
      {lines.map((line, l) => (
        <div key={l} style={{whiteSpace: 'nowrap'}}>
          {line.text.split(' ').map((word, w) => {
            const p = ramp(f, from + i++ * step, 13);
            return (
              <span key={w} style={{display: 'inline-block', verticalAlign: 'top', overflow: 'hidden', padding: '0 .05em .26em 0', marginBottom: '-.26em', marginRight: '.18em'}}>
                <span style={{display: 'inline-block', color: line.color, transform: `translateY(${(1 - p) * 130}%)`}}>{word}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

/** Small label above a headline, typed out like a code comment. */
export const Tag: React.FC<{children: string; from?: number; tint?: string; style?: React.CSSProperties}> = ({
  children, from = 0, tint = color.accent, style,
}) => {
  const f = useCurrentFrame();
  const shown = Math.max(0, Math.floor((f - from) * 2.2));
  return (
    <div style={{fontFamily: font.mono, fontSize: 36, color: tint, height: 50, whiteSpace: 'pre', ...style}}>
      {`// ${children}`.slice(0, shown)}
    </div>
  );
};
