---
name: add-voice
description: Adds a spoken voiceover and subtitles to a video in this project, free on this computer or with ElevenLabs. Use when the user asks for a voice, narration, voiceover, another voice, or subtitles.
---

# Add a voice

## 1. Write the lines

Create `videos/<name>/voiceover.json`. `at` is the frame a line starts on, `until` the frame it must end by.

```json
{
  "voice": "af_heart",
  "speed": 1.05,
  "lines": [
    {"at": 6, "until": 88, "text": "Why is the sky blue?"}
  ]
}
```

- Plan about 2.5 words a second. Start a line 6 to 12 frames after its scene starts.
- Say what the screen doesn't. Reading the headline aloud wastes the voice.
- Write full, everyday sentences. Lines of one or two words sound odd.
- Every spoken fact needs a source in `context.md` too.

## 2. Speak it

The voice is an add-on. Install it once per project:

```bash
npm install kokoro-js@1.2.1
```

Then:

```bash
npm run voice -- <name>
```

The first run downloads the free Kokoro voice, about 330 MB. If a line is `TOO LONG`, shorten its words. Don't raise `speed` above 1.15.

Check that the words are clear: `npm run hear -- videos/<name>/assets/audio/voice.wav` writes down what a speech recognizer hears. Its first run downloads a model too.

To try another voice: `npm run voice -- <name> am_michael` saves a sample in `out/`.

## 3. Play it

In `index.tsx`, as in the example video:

```tsx
import lines from './assets/audio/voice.json';
import voice from './assets/audio/voice.wav';
// ...
<Sound score={score} cues={cues} voiceover={voiceover} voice={{src: voice, lines}} />
```

and set `defaultProps: {voiceover: true}`. The music gets quieter under each line by itself.

## ElevenLabs, if the user asks for it

It sounds more expressive, but it's online and uses their paid credits.

1. Run `npm run voice -- <name> --eleven --dry-run`. It's free and shows how many characters it would use.
2. Tell the user that number and wait for a clear yes. Ask again for every video.
3. The key goes in `.env` as `ELEVENLABS_API_KEY`. The user adds it themselves. Never open or print that file, and never accept a key in the chat.

To keep it as the final voice, add `"engine": "eleven"` to `voiceover.json`.

After any change to the voice, run `npm run subtitles -- <name>` again.
