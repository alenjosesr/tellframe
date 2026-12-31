---
name: plan-video
description: Plans a new short vertical video in this project, with sourced facts and a storyboard. Use when the user wants to make a video, Short, Reel or TikTok, names a topic for one, or asks for video ideas, a hook or a storyboard.
---

# Plan a video

The plan is where a video gets good. Changing a line in a table takes seconds; changing a built scene takes much longer.

## 1. Find the one thing

Finish this sentence: "After watching, they will know ___." If it needs an "and", it's two videos. Pick the better one and tell the user why.

If the user gave a topic but not who it's for, assume curious people who don't know the subject, and say so. Ask only if a wrong guess would waste the work.

## 2. Create it

```bash
npm run new -- <short-name>
```

## 3. Collect the facts

Fill in `context.md`. Look up each fact and put the page you read next to it. Prefer the first source: the product's own docs, the study, the agency. Your memory is not a source. If the video is about the user, their own words are the source; never add to them.

## 4. Write the storyboard

Fill in `storyboard.md`. 30 frames is one second and 15 frames is one beat.

- **Length:** 15 to 30 seconds. Shorter is better.
- **Hook, first 2 to 3 seconds:** a question, a surprise or a result. It must be readable on frame 0, because that's the frame people see while scrolling. Never open with a logo or a greeting.
- **Middle:** one idea per scene, 3 to 5 seconds each. Show the idea happening. If a scene is only words, find the picture.
- **End, 3 to 4 seconds:** the answer in a few words, then the handle.
- Headlines: three lines at most, about 13 letters a line.
- Most people watch without sound, so the words on screen must carry the story alone.

## 5. Stop

Show the user the storyboard and the one thing to remember. Point out the weakest scene yourself and suggest a fix. Build only after they agree.
