# Researching libraries and tools

Libraries for browser games change quickly, and a model's memory lags behind them.
One example is enough to show the risk: Phaser 4 became stable in April 2026 and
broke with Phaser 3, yet most tutorials still describe version 3. A plan built from
memory would mix the two.

So the facts that go into the plan (versions, whether a project is alive, licences)
come from the web on the day of planning. Memory and the map in section 4 only say
where to look.

Research is read-only, so all of it is allowed in plan mode.

## Contents

1. From the game idea to a list of needs
2. How to research one need
3. The scorecard
4. Starting map (snapshot of 2026-12-01)
5. Decisions about the shape of the project
6. Assets
7. Publishing
8. Presenting the result to the developer
9. Recording the result

## 1. From the game idea to a list of needs

Turn the game into needs before looking at any library. Research only the needs this
game has: a one-screen arcade game needs no level editor.

| Need | The question to answer | When the answer can be "nothing" |
|---|---|---|
| Drawing | What draws the game: a 2D framework, a 3D engine, plain canvas? | A tiny 2D game with a few shapes |
| Physics | Do things fall, bounce or collide realistically? | Simple overlap checks are enough |
| Sound | Effects only, or music too? | A handful of sounds |
| Input | Keyboard, touch, gamepad? | The engine usually covers it |
| Levels | Are levels drawn in an editor or generated? | One screen, or generated worlds |
| Art and sound files | Where do images, models and sounds come from? | Shapes drawn by code |
| Tuning panel | Sliders to adjust speed, gravity, colours while playing | Rarely nothing: it is cheap and teaches a lot |
| Project tools | Dev server, formatter, tests | Never nothing |
| Publishing | Where the finished game will live | The game stays on this computer |

## 2. How to research one need

Work in two passes. The first is quick and covers every tool; the second is slower
and is spent only where a real choice is open. The developer is waiting, so the
whole research should take minutes.

**Pass 1: quick facts for every candidate.** Pick two or three candidates per need,
plus the "no library" baseline. One command gives the facts for all of them
(`<skill>` is this skill's folder):

```
node "<skill>/scripts/npm_facts.mjs" three @dimforge/rapier3d-compat vite lil-gui
```

For each package it prints the latest version and how old it is, the licence, the
official site, whether its supported Node.js range includes the Node installed
here, and the version to pin: the newest stable one that is at least two weeks old.
It only reads the registry, so it is allowed in plan mode, and it can run while the
developer is still reading the assumptions.

Without that script, `npm view <package> version license engines homepage` and
`npm view <package> time.<version>` give the same facts one at a time. Without npm,
read `https://registry.npmjs.org/<package>/latest` (a small document) rather than
the full package page, which is too large to fetch.

A tool whose supported range does not include the installed Node is not a
candidate, whatever its version. Read ranges literally: `^22.12 || ^24 || >=26`
does not include Node 25.

If a date cannot be confirmed, write "date not verified" in the plan. Do not guess.

**Pass 2: deeper reading for the open choices.** Usually two or three: which engine,
whether a physics library is needed, sometimes the level format. For those:

1. Go to primary sources: official documentation, the releases page, the project's
   blog. Search results and "top 10" articles are leads to check, not facts.
2. Look for a beginner path in the docs and an example close to this game.
3. Find what changed in the last year: a new major version, a rename, a successor.
4. Put the current year in the search. For version-specific advice, distrust pages
   more than about two years old.
5. Check that every example you intend to follow matches the major version you will
   install.

Do pass 2 inline. Use research subagents (sonnet, medium, one per need, in parallel)
only when three or more needs each require this deeper reading: they are thorough
but slow, and most facts are one command away.

If web search is not available, say so to the developer, use the map in section 4,
mark every version in the plan as "to be verified", and make verification the first
task of the first stage.

## 3. The scorecard

Judge each candidate on five points, each with one line of evidence and a link.

| Point | What it means |
|---|---|
| Fits the game | It does what this game needs without fighting it |
| Alive | Released or maintained recently; issues get answers |
| Learnable | Clear docs, many examples, errors that explain themselves |
| Light | Reasonable download size and setup for a small game |
| Free to use | A licence that allows publishing the game |

Prefer the candidate that fits the game and is alive. Among equals, prefer the more
learnable one: the developer is twelve, and a library with good examples is a
teacher. The best library is sometimes no library.

## 4. Starting map (snapshot of 2026-12-01)

Where to start looking. Every line needs today's check before it enters a plan.

**Drawing, 3D**

- **Three.js** — a 3D rendering library, not a full engine: the game structure is
  yours to build. Largest collection of examples. Releases about monthly and changes
  its API between them, so pin the exact version. Check the current official advice
  on WebGLRenderer versus WebGPURenderer before choosing.
- **Babylon.js** — a full 3D engine with inspector, online playground and a physics
  plugin (Havok). Version 9 arrived in March 2026. More built in, more to learn.
- **PlayCanvas** — an engine built around an online editor.

**Drawing, 2D**

- **Phaser** — the most complete 2D game framework. Version 4 has been stable since
  April 2026 and is not compatible with version 3. Verify every tutorial and every
  remembered API against the version 4 docs.
- **KAPLAY** — the successor of Kaboom.js; very beginner-friendly. At the snapshot
  the stable line was 3001 and the 4000 line was still alpha.
- **Excalibur.js** — a TypeScript-first 2D engine that reached 1.0 in November 2026.
- **PixiJS** — a fast 2D renderer only; everything else is up to you.
- **LittleJS** — a tiny engine for small arcade games.
- **melonJS** — a 2D engine built around the Tiled level editor.
- **Plain canvas** — enough for very small games, and the best way to learn what an
  engine does for you.

**Physics**

- **Rapier** — 2D and 3D, WebAssembly, fast. The `-compat` packages work with
  bundlers without extra setup. A good first candidate.
- **Havok** — the plugin Babylon.js recommends.
- **Jolt Physics** (JS build) — powerful 3D with a harder API.
- **Matter.js** — simple 2D physics, easy for beginners; slow release pace but stable.
- **Planck.js** — a Box2D port for 2D.
- **cannon-es** — no commits since early 2024. Do not start new projects on it.

**Sound**

- **Howler.js** — plays effects and music; stable and quiet. The usual choice.
- **Tone.js** — for music made by code (synths, sequencers), not for simple effects.
- **Web Audio API** — built into the browser; fine for a handful of sounds.

**Tools**

- **Vite** (major version 8 at the snapshot) for the dev server and the build.
- **Vitest** for tests of game logic; **Playwright** for a browser smoke test.
- **Biome**, or **ESLint with Prettier**, for linting and formatting.
- **lil-gui** or **Tweakpane** for a tuning panel.
- **Tiled** and **LDtk** for drawing 2D levels (check LDtk's site for its current state).
- **glTF** as the format for 3D models, with **glTF-Transform** to optimise them.
- **three-mesh-bvh** for fast raycasts and collisions against Three.js meshes.

## 5. Decisions about the shape of the project

These are part of the stack and get a reason in the plan like any library.

**Build tool or none.** Browser modules do not load from a double-clicked file, so a
local server is needed either way. Default to Vite when Node.js is installed, or an
adult agrees to install it: instant reload while developing, the documented path for
every engine above, and a build ready to publish. Choose a no-build setup (an import
map with exact-version CDN addresses and a simple static server) only for tiny games
or when nothing can be installed.

**Language.** Default to JavaScript with `// @ts-check` and JSDoc types. The editor
and the checks catch type mistakes without the developer having to learn a second
syntax. Choose TypeScript when the engine is built around it, when the developer
already knows it, or when an adult prefers it.

**Checks.** One formatter and linter, type checking, unit tests for pure logic, and
one smoke test that starts the game and fails on console errors. A smoke test with
Playwright downloads a browser of several hundred megabytes, which is an adult
checkpoint. When the session has its own browser preview tools, use those for the
smoke check and leave Playwright for the last stage, or out.

**Will it run here?** Build tools, formatters and some libraries ship a native
program. On a computer where a security feature only allows known programs (Windows
Smart App Control, a school or company policy), such a tool may be refused. Plan
mode cannot install anything, so write this as a risk in the plan with its
alternative (usually the no-build setup), and have it tested in a throwaway folder
right after approval, before the first task. Never plan to switch a security
feature off.

**Dependencies, carefully.** Pin exact versions and commit the lockfile. Read the
package name letter by letter before installing: look-alike names are a known attack.
Prefer packages with a long history, and avoid a version published in the last two
weeks. Pin CDN addresses to an exact version too.

## 6. Assets

Use sources whose licence is clear, and record every file in `CREDITS.md` (what,
from where, which licence) on the day it is added.

| Source | Licence at the snapshot |
|---|---|
| Kenney (kenney.nl) | CC0: free, no credit required |
| Quaternius | CC0 or its own free licence, stated per pack |
| Poly Pizza | CC0 or CC-BY per model; CC-BY needs a credit |
| OpenGameArt | Mixed; check each file |
| Freesound | CC0, CC-BY or CC-BY-NC per sound; needs an account, so an adult |
| Google Fonts | Open licences |

Avoid files with no stated licence, files taken from other games, and any CC-BY-NC
file if the game might ever be sold. Downloading from a site outside this table is an
adult checkpoint.

## 7. Publishing

Putting a game online needs an account, and the services set a minimum age: GitHub
and Netlify say 13, itch.io says 13 to use it and 18 or a parent's consent to
publish. A twelve-year-old therefore publishes through an adult's account. Plan it
as the last milestone and list it under the adult checkpoints.

- **itch.io** — upload a zip with `index.html` at its root; made for games.
- **GitHub Pages** — free hosting from a repository.
- **Netlify**, **Cloudflare** — free static hosting.

Check each service's current limits and terms before planning the task.

## 8. Presenting the result to the developer

For each need that involves a real choice, give one recommendation and one
alternative, in the developer's language, starting from what they care about.

> **Per disegnare il mondo 3D: Three.js**
> È il più usato, quindi troviamo esempi per quasi tutto.
> *Alternativa: Babylon.js. Ha più cose già pronte, ma è più grande da imparare.*

Needs with an obvious answer go in a short list with one reason each. Then ask once
whether the set is fine. Do not show the scorecard unless asked; it belongs in the
technical sheet.

## 9. Recording the result

Each chosen tool becomes an entry in the plan's stack: name, exact version, what it
does in the game (plain words), why it was chosen (plain words), and the link to its
official site (the package's `homepage`). The technical sheet's "Research notes"
keep the scorecard, the alternatives that were rejected and why, and the date of the
check.
