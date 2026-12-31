import React, {useEffect, useRef} from 'react';
import {AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame} from 'remotion';
import {format, safe} from '../shared/theme';

const on = Boolean((getInputProps() as {audit?: boolean}).audit);

const isSolid = (e: HTMLElement) => {
  const {backgroundColor, opacity} = getComputedStyle(e);
  const see = backgroundColor.match(/[\d.]+/g)?.map(Number) ?? [];
  return Number(opacity) > 0.6 && see.length >= 3 && (see[3] ?? 1) > 0.6;
};

/** Words a viewer can see that are cut off, or sit where the apps draw their buttons. */
const findProblems = (root: HTMLElement) => {
  const box = root.getBoundingClientRect();
  const k = format.width / box.width; // stills are drawn smaller
  const found: string[] = [];
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const text = walk.currentNode.textContent?.trim();
    const parent = walk.currentNode.parentElement;
    if (!text || !parent || parent.closest('[data-audit="skip"]')) continue;
    let seen = 1;
    for (let e: HTMLElement | null = parent; e && e !== root; e = e.parentElement) seen *= Number(getComputedStyle(e).opacity);
    if (seen < 0.6) continue;
    const range = document.createRange();
    range.selectNodeContents(walk.currentNode);
    const r = range.getBoundingClientRect();
    const [l, t, right, b] = [r.left - box.left, r.top - box.top, r.right - box.left, r.bottom - box.top].map((n) => Math.round(n * k));
    const short = `"${text.slice(0, 40)}"`;
    if (l < 0 || right > format.width) found.push(`${short} is cut off at the ${l < 0 ? 'left' : 'right'} edge`);
    else if (l < safe.x - 45 || right > format.width - safe.x + 45) found.push(`${short} is too close to the side`);
    if (t < safe.top - 20) found.push(`${short} is too high, under the app's top bar`);
    // Something solid drawn on top of the words? Look at a few points just above, in and just below them.
    const hidden = [0.1, 0.5, 0.9].some((x) => [r.top - 6 / k, r.top + r.height / 2, r.bottom + 6 / k].some((y) => {
      const top = document.elementFromPoint(r.left + r.width * x, y);
      return top instanceof HTMLElement && root.contains(top) && !top.contains(parent) && !parent.contains(top) && isSolid(top);
    }));
    if (hidden) found.push(`${short} is touched or covered by something`);
    if (b > safe.bottom + 20) found.push(`${short} is too low, under the app's caption`);
  }
  return found;
};

/** Used by `npm run stills`: measures the words on each frame. Does nothing in a normal render. */
export const Audited: React.FC<{children: React.ReactNode}> = ({children}) => {
  const ref = useRef<HTMLDivElement>(null);
  const frame = useCurrentFrame();
  useEffect(() => {
    if (!on) return;
    const wait = delayRender('Measuring words');
    document.fonts.ready.then(() => {
      if (ref.current) for (const p of findProblems(ref.current)) console.log(`[audit] ${frame} ${p}`);
      continueRender(wait);
    });
  }, [frame]);
  return <AbsoluteFill ref={ref}>{children}</AbsoluteFill>;
};
