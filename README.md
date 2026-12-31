<p align="center">
  <img src="docs/images/logo.svg" width="112" alt="Tellframe's logo: a talking video with coloured frames fanning out behind it">
</p>

<h1 align="center">Tellframe</h1>

<p align="center">
  <b>Tell your AI agent a topic. Get a finished Short or Reel.</b><br>
  A studio template that plans the story, checks its facts, looks at its own frames and renders the video.
</p>

<p align="center">
  <a href="https://github.com/alenjosesr/tellframe/actions/workflows/ci.yml"><img src="https://github.com/alenjosesr/tellframe/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-b6ff4a" alt="License: Apache-2.0"></a>
  <img src="https://img.shields.io/badge/video-1080%20×%201920-5fe0d2" alt="Vertical video, 1080 by 1920">
  <img src="https://img.shields.io/badge/node-22%2B-5fe0d2?logo=nodedotjs&logoColor=0a0c0b" alt="Node 22 or newer">
  <img src="https://img.shields.io/badge/made%20with-Remotion-ffb547" alt="Made with Remotion">
</p>

<p align="center">
  <a href="https://alenjosesr.github.io/tellframe/"><b>Docs</b></a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#ai-tools">AI tools</a> ·
  <a href="#commands">Commands</a> ·
  <a href="#licence">Licence</a>
</p>

<p align="center">
  <img src="docs/images/demo.webp" width="760" alt="The example video, Why is the sky blue, playing in three themes side by side: signal, night and paper">
</p>
<p align="center"><sub>One video, three themes. The theme is one word in <code>brand.json</code>.</sub></p>

<a id="quick-start"></a>

## <img src="docs/images/icons/rocket.svg" width="30" align="top" alt=""> Quick start

You need [Node 22 or newer](https://nodejs.org), about 1.5 GB of free space, and an AI coding agent.

```bash
git clone https://github.com/alenjosesr/tellframe.git my-videos
cd my-videos
npm install
```

Put your name and handle in `brand.json`. Then open the folder in your AI tool and say:

```text
Make a 20-second video about why cats purr. It's for curious people, not experts.
Show me the storyboard before you build anything.
```

To see what you're aiming for first, render the example:

```bash
npm run render -- why-the-sky-is-blue 60
```

The video and its cover land in `videos/why-the-sky-is-blue/out/`. The first render also downloads a small browser, about 140 MB, that draws the frames.

<a id="how-it-works"></a>

## <img src="docs/images/icons/route.svg" width="30" align="top" alt=""> How it works

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/images/how-dark.svg">
  <img src="docs/images/how-light.svg" alt="Five steps. You tell it a topic. It plans, with sourced facts and a storyboard. It builds one scene at a time. It looks at the frames and fixes mistakes. You post the video. You approve the plan before it builds, and the frames before it renders.">
</picture>

If you ask an AI for a whole video in one go, you usually get something that moves but doesn't say much. Tellframe makes the agent work like a small studio: plan first, build in pieces, and look at the result before calling it done.

<a id="it-looks"></a>

## <img src="docs/images/icons/scan-eye.svg" width="30" align="top" alt=""> It looks before it renders

An agent can't see a video by reading its code. So it saves frames as a sheet, opens it, and checks what a viewer would see.

<img src="docs/images/frame-sheet.webp" alt="A sheet of four frames from the example video, each labelled with its frame number and time">

`npm run stills` also measures every word. It lists text that's cut off, covered, or sitting where the apps draw their buttons. This mistake is real, from building the example:

<p align="center">
  <img src="docs/images/before-after.webp" width="820" alt="Before: a green box touches the bottom of a line of text. After: there is clear space between them.">
</p>

<a id="what-you-get"></a>

## <img src="docs/images/icons/sparkles.svg" width="30" align="top" alt=""> What you get

| | | |
|:-:|---|---|
| <img src="docs/images/icons/clapperboard.svg" width="32" alt=""> | **Ready-made scenes** | Headlines, panels, diagrams, cursors, stamps and end cards that move well together |
| <img src="docs/images/icons/palette.svg" width="32" alt=""> | **Three themes** | `night`, `signal` and `paper`, or add your own colours in one file |
| <img src="docs/images/icons/music.svg" width="32" alt=""> | **Music and effects** | Made by code on your computer, so there's no music licence to buy |
| <img src="docs/images/icons/mic.svg" width="32" alt=""> | **A free voice** | An add-on that runs on your computer. ElevenLabs works too, if you have an account |
| <img src="docs/images/icons/captions.svg" width="32" alt=""> | **Subtitles** | An SRT file timed to the voice |
| <img src="docs/images/icons/book-open-check.svg" width="32" alt=""> | **Facts with sources** | Each video lists where its facts come from. The check fails on a fact without one |
| <img src="docs/images/icons/shield-check.svg" width="32" alt=""> | **Checks** | For code that breaks in a render, words that don't fit, and a voice that no longer matches |

<a id="ai-tools"></a>

## <img src="docs/images/icons/bot.svg" width="30" align="top" alt=""> Works with your AI tool

The instructions use two shared formats, `AGENTS.md` and [agent skills](https://agentskills.io), so there's nothing to set up per tool.

| Tool | Where it finds the skills | Status |
|---|---|---|
| [Claude Code](https://code.claude.com/docs/en/overview) | `.claude/skills` | Used to build this project |
| [Codex](https://developers.openai.com/codex/skills) | `.agents/skills` | Follows its docs, not tested yet |
| [Cursor](https://cursor.com/docs/skills) | `.agents/skills` | Follows its docs, not tested yet |
| [Antigravity](https://antigravity.google/docs/skills) | `.agents/skills` | Follows its docs, not tested yet |

If your tool doesn't seem to follow the rules, start with: "Read AGENTS.md first."

<a id="skills"></a>

## <img src="docs/images/icons/wrench.svg" width="30" align="top" alt=""> The five skills

| | Skill | What the agent does | You |
|:-:|---|---|---|
| <img src="docs/images/icons/lightbulb.svg" width="32" alt=""> | **plan-video** | Finds the one idea, sources the facts, writes a storyboard | Approve the plan |
| <img src="docs/images/icons/layers.svg" width="32" alt=""> | **build-scenes** | Builds each scene, with music and effects | |
| <img src="docs/images/icons/mic.svg" width="32" alt=""> | **add-voice** | Writes and speaks the lines, makes subtitles | Choose if you want a voice |
| <img src="docs/images/icons/scan-eye.svg" width="32" alt=""> | **check-video** | Looks at the frames and fixes mistakes | Approve the frames |
| <img src="docs/images/icons/send.svg" width="32" alt=""> | **publish-video** | Renders, picks a cover, writes the title and caption | Post it |

<a id="commands"></a>

## <img src="docs/images/icons/keyboard.svg" width="30" align="top" alt=""> Commands

Your agent runs these for you. You can too.

| Command | What it does |
|---|---|
| `npm run new -- my-video` | Starts a video from the template |
| `npm run dev` | Opens the live preview in your browser |
| `npm run check` | Finds mistakes in code, sources and timing |
| `npm run stills -- my-video 0 60 90` | Saves those frames as a sheet and checks the words |
| `npm run voice -- my-video` | Speaks the lines in `voiceover.json` |
| `npm run render -- my-video 60` | Checks the video, then writes the MP4 with frame 60 as the cover |
| `npm run subtitles -- my-video` | Writes the subtitle file |

Add `--theme=paper` to `stills` or `render` to try another look.

<details>
<summary><b>What's in the folder</b></summary>

```text
brand.json          your name, handle, website and theme
AGENTS.md           the rules every AI tool follows
.agents/skills/     the five skills (.claude/skills is a copy)
videos/
  _template/        what `npm run new` copies
  why-the-sky-is-blue/
    context.md      facts and their sources
    storyboard.md   what happens when
    scenes/         one file per scene
    score.mjs       the music
    voiceover.json  the spoken lines
    out/            your renders (not stored in Git)
shared/             themes and scene components
scripts/            the commands above
```

</details>

<a id="limits"></a>

## <img src="docs/images/icons/construction.svg" width="30" align="top" alt=""> What it doesn't do

- **It doesn't edit camera footage.** It makes animated videos from code. For cutting real footage, look at [HyperFrames](https://github.com/heygen-com/hyperframes).
- **It doesn't generate realistic video.** Every frame is drawn by code.
- **It doesn't post for you.** You get the file, cover, subtitles and caption.
- **The checks don't judge taste.** They find broken things. You decide if it's good.
- **It isn't always free.** Your AI tool may cost money, and see the licence note below.

<a id="licence"></a>

## <img src="docs/images/icons/scale.svg" width="30" align="top" alt=""> Licence

Tellframe's own code is [Apache-2.0](LICENSE).

**[Remotion](https://www.remotion.dev), which draws the videos, has its own licence.** It's free for individuals, non-profits and companies with up to 3 employees, also for commercial videos. Bigger companies need a [paid licence](https://www.remotion.dev/docs/license). Check it before you use Tellframe at work.

The fonts (Archivo, Inter and JetBrains Mono) are under the [SIL Open Font License](shared/assets/fonts), and the icons are from [Lucide](https://lucide.dev) (ISC). The optional voice, [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M), is Apache-2.0.

Want to help? See [CONTRIBUTING.md](CONTRIBUTING.md).

---

<p align="center">Made by <a href="https://alenjoses.com">Alen Joses</a></p>
