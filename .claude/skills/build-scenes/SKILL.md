---
name: build-scenes
description: Builds the scenes of a planned video in this project, one at a time, with the shared components, music and sound effects. Use after the storyboard is agreed, or when the user wants a scene added, changed, moved or timed differently.
---

# Build the scenes

Read `videos/why-the-sky-is-blue/` first: `index.tsx` for timing and sound, `scenes/` for drawing.

## One scene at a time

1. Write `scenes/<Name>.tsx`. Inside a scene, frame 0 is the start of that scene.
2. Add it to `index.tsx`: its start in `T`, and a `<Sequence>`. Start scenes on multiples of 15.
3. Look at it before the next one: `npm run stills -- <name> <a frame just after the start> <the middle> <near the end>`, and open the sheet.

## Moving things

`ramp(frame, from, length)` goes from 0 to 1 and slows down nicely. Most movement is that number times a distance:

```tsx
const p = ramp(f, 20, 14);
<div style={{opacity: p, transform: `translateY(${(1 - p) * 60}px)`}} />
```

- Something new should happen every 1 to 2 seconds, then hold still long enough to read.
- Use `random('seed')` from remotion for scattered things, never `Math.random()`.
- Draw with SVG when the idea has a shape. Icons come from `lucide-react`.
- For the hook, use `<Scene enter={false}>` and negative `from` values, so frame 0 is already complete.

## Colour

`color.accent` marks the one thing that matters in a scene. `color.second` and `color.third` are for everything else that needs a colour. `color.warn` is only for mistakes and danger. Put `color.onAccent` on top of a coloured box.

## Sound

- `score.mjs`: set `seconds` to the video's length, `drop` to the second the hook ends, and a `mood` (`bright`, `calm`, `tense`). Then run `npm run sound`.
- `cues` in `index.tsx`: a `whoosh` 6 frames before a new scene, a `pop` when something appears, one `impact` on the biggest moment. Export the frames from the scene, so picture and sound can't drift apart.

Then run `npm run check` and go on to the check-video skill.
