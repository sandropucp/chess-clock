# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Goal

A chess clock web app. Stack: Vite, React (JavaScript), Tailwind CSS 4, Vitest, ESLint. Ask before you add any other library.

## Commands

```sh
npm run dev                         # start the dev server
npm run check                       # lint, tests, build; stops at the first error (CI runs this)
npm run lint                        # eslint .
npx vitest run                      # run all tests 1 time
npx vitest run src/App.test.jsx     # run 1 test file
npx vitest run -t "shows the text"  # run tests whose name matches
npm run build                       # production build to dist/
```

## Files

- `src/App.jsx`: the page. `src/main.jsx`: the React entry point. `src/index.css`: Tailwind (`@import "tailwindcss";`, no config file).
- `src/App.test.jsx`, `src/example.test.js`: tests. They run in Node with no DOM and use `renderToString`.
- `vite.config.js`: Vite and Vitest config. `eslint.config.js`: ESLint flat config.
- `.github/workflows/check.yml`: runs `npm run check` on each pull request to `main` (job `check`, Node 26.13.0).

## Rules

1. For time, use `Date.now()` differences. Do not count `setInterval` ticks.
2. Pass the current time into each function. Do not call `Date.now()` inside clock logic.
3. Save each accepted plan as `plan.md`.
4. Do 1 slice on 1 branch. Do not merge a pull request. `main` is protected.
5. Do not change a test so that it passes. Tell me first.
6. Do not put names, schools, photos or keys in the project.
