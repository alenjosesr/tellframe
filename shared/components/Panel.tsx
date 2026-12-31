import React from 'react';
import {useCurrentFrame} from 'remotion';
import {alpha, color, font, ramp} from '../theme';

/** A window with a mono title bar, for terminals, chats and lists. */
export const Panel: React.FC<{
  title: string; right?: string; from?: number; border?: string; style?: React.CSSProperties; children: React.ReactNode;
}> = ({title, right, from = 0, border = color.rule, style, children}) => {
  const f = useCurrentFrame();
  const p = ramp(f, from, 16);
  return (
    <div
      style={{
        position: 'absolute', background: alpha(color.surface, 0.95), border: `3px solid ${border}`,
        boxShadow: '0 40px 90px rgba(0,0,0,.55)', opacity: Math.min(1, p * 2),
        transform: `translateY(${(1 - p) * 140}px)`, ...style,
      }}
    >
      <div style={{display: 'flex', justifyContent: 'space-between', padding: '22px 34px', borderBottom: `3px solid ${color.rule}`, fontFamily: font.mono, fontSize: 30, color: color.muted}}>
        <span>{title}</span><span>{right}</span>
      </div>
      <div style={{padding: '30px 34px'}}>{children}</div>
    </div>
  );
};

export type Step = {at: number; time: string; kind: string; text: string; tint?: string};

/** Rows of a log, appearing one at a time. */
export const Trace: React.FC<{steps: Step[]}> = ({steps}) => {
  const f = useCurrentFrame();
  return (
    <>
      {steps.map((s) => (
        <div key={s.at} style={{display: 'flex', fontFamily: font.mono, fontSize: 32, lineHeight: '58px', whiteSpace: 'nowrap', color: s.tint ?? color.text, opacity: ramp(f, s.at, 5)}}>
          <span style={{width: 200, color: color.muted}}>{s.time}</span>
          <span style={{width: 120}}>{s.kind}</span>
          <span>{s.text}</span>
        </div>
      ))}
    </>
  );
};
