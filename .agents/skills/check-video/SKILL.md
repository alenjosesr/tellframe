---
name: check-video
description: Checks a video in this project frame by frame and fixes what looks wrong. Use after building or changing scenes, before every render, or when the user says something looks off, is cut off, overlaps or is hard to read.
---

# Check a video

You can't see a video by reading its code. Look at it.

## 1. Run the checks

```bash
npm run check -- <name>
npm run stills -- <name> <frames>
```

Pick the frames yourself: frame 0, then for each scene one just after it starts, one in the middle and one about 10 frames before it ends. Leave out the frames and you get eight, evenly spread, which misses things.

`stills` also measures the words, and lists any that are cut off, covered, or hidden by the apps' buttons. Fix everything it lists. If it's a word caught halfway through a movement, look at a later frame to be sure.

## 2. Open every sheet and look

For each frame, ask:

- Can I read it in one second, at phone size?
- What do I look at first? Is that the thing that matters?
- Does anything touch, overlap, or stick out where it shouldn't? Look at the edges of shapes, not only at words.
- Is there a big empty area, or too much at once?
- Is it still true? Compare the picture with `context.md`.
- Frame 0: would I stop scrolling?

Write down at least one thing to improve per sheet. If you found nothing, look again: first versions nearly always have something.

## 3. Fix, then look again

Fix one thing at a time and save the same frames again. A fix often moves something else.

## 4. Stop

Show the user the sheets, with what you fixed and what you're unsure about. Render only after they agree.
