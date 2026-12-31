# Contributing to Tellframe

Anyone can suggest a change.

1. [Open an issue](https://github.com/alenjosesr/tellframe/issues/new/choose) that says what is wrong or what you'd like. For anything bigger than a small fix, wait for an answer before you write code.
2. Fork the repository and make the change on a branch.
3. Run `npm test`, `npm run check` and `npm run stills -- why-the-sky-is-blue`, and look at the sheets. Add a test that fails without your change.
4. Open a pull request to `main` that names the issue, for example `Fixes #12`. If it changes how videos look, add a before and after picture.

- Edit skills in `.agents/skills`, then run `npm run skills`.
- New components take their colours from the theme and move with `useCurrentFrame()`.
- Did you try it in Codex, Cursor, Antigravity or another AI tool? An issue that says what worked and what didn't is a real help.

Report security problems [privately](https://github.com/alenjosesr/tellframe/security/advisories/new).
