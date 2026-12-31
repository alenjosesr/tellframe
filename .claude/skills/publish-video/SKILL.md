---
name: publish-video
description: Renders a finished video in this project and prepares everything needed to post it, including the cover, subtitles, title, caption and hashtags. Use when the user wants the final MP4, a thumbnail, a caption, or to post on YouTube Shorts, Instagram Reels or TikTok.
---

# Render and prepare to post

## 1. Render

Only after check-video.

```bash
npm run render -- <name> <cover frame>
npm run subtitles -- <name>
```

Pick a cover frame where the headline is complete. Everything lands in `videos/<name>/out/`: the MP4, the cover, and the subtitles if there's a voice. Add `--no-voice` for a version without the voice.

## 2. Check the file

- Its length matches the storyboard.
- Open the cover and look at it small. It appears as a thumbnail.
- Ask the user to watch it once on a phone with sound, and once without.

## 3. Write the post

Fill in `post.md`.

- **Title:** the words people would type into search, under 100 characters. "How to…" and "Why…" work when they're true.
- **Caption:** the point in the first line, since the rest is folded away. Then the source or a link.
- **Hashtags:** five at most, about the topic.
- Never promise something the video doesn't show.

## 4. Posting

The user posts it. If they ask you to, show them the title, caption, account and who can see it, then wait for a clear yes.

Tell them about these before they post:

- YouTube, Instagram and TikTok each have a setting for content made with AI. Suggest checking the current rules, especially with a realistic voice.
- Upload the subtitles on YouTube: Subtitles, Add, Upload file, With timing.

Afterwards, write the link and date in the video's `README.md`.
