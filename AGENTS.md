# Tellframe: rules for AI agents

This project makes vertical videos (1080 × 1920, 30 fps) for YouTube Shorts, Instagram Reels and TikTok. Videos are React components, rendered to MP4 by [Remotion](https://www.remotion.dev). The user describes a video; you plan it, build it, look at the frames, and render it.

## The order of work

Never build a whole video from one request. Do these in order and stop where it says stop. Each has a skill in `.agents/skills/`: read it before you start that step.

1. **plan-video:** facts with sources, then a storyboard. **Stop and show the storyboard.**
2. **build-scenes:** one scene at a time.
3. **add-voice:** only if the user wants a voice. A free one runs on this computer.
4. **check-video:** look at the frames yourself and fix what you see. **Stop and show the frame sheets.**
5. **publish-video:** render, subtitles, title and caption. The user posts it.

## Rules

1. Start with `npm run new -- <name>`. Every video lives in `videos/<name>/`. `videos/why-the-sky-is-blue/` is a finished example: read it before your first video.
2. Every fact on screen or spoken needs a source in the video's `context.md`. Never invent a number, a quote or a result. No source means it doesn't go in.
3. Everything moves with `useCurrentFrame()` and `ramp()`. CSS transitions, CSS animations and timers break in the render.
4. Take colours, fonts and sizes from `shared/`. The user's name and theme are in `brand.json`. Write a colour yourself only when it's part of what the video explains, and mark that line `// colour is part of the story`.
5. Keep words between y = 200 and y = 1520, and 80 px from the sides. The apps cover the rest.
6. Import images and sounds from the video's own `assets/`. Never load anything from the internet during a render.
7. Music and effects are made by code in `scripts/`, so they need no licence. If the user adds music, note its licence in `context.md`.
8. Run `npm run check` and `npm run stills` before every render, and open the frame sheets. The checks can't see ugly.
9. `--eleven` uses the user's paid ElevenLabs credits. Run it with `--dry-run` first, tell them the number of characters, and wait for a yes.
10. Never open or print `.env`. Never ask for a key in the chat.
11. Never post, upload or publish anything unless the user clearly asks for it.

## Commands

| Command | What it does |
|---|---|
| `npm run new -- <name>` | Starts a video from the template |
| `npm run dev` | Opens the live preview |
| `npm run check` | Finds mistakes in the code, sources and timing |
| `npm run stills -- <name> [frames]` | Saves frame sheets and checks that no words are cut off or covered |
| `npm run voice -- <name>` | Speaks `voiceover.json` with the free voice |
| `npm run render -- <name> [cover frame]` | Runs the checks, then writes the MP4 and cover to `videos/<name>/out/` |
| `npm run subtitles -- <name>` | Writes an SRT file from the voice |
| `npm run skills` | Copies `.agents/skills` to `.claude/skills` after you edit a skill |

## Where things are

- `shared/theme.ts`, `shared/themes.ts`: sizes, timing, safe area, colours
- `shared/components/`: `Backdrop`, `TopBar`, `Scene`, `Headline`, `Tag`, `Panel`, `Trace`, `Node`, `Stamp`, `Cursor`, `Shockwave`, `EndCard`, `Sound`
- `scripts/score.mjs`: ready-made music. `scripts/synth.mjs`: the instruments behind it
