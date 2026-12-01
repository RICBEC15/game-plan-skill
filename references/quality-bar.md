# Quality bar for the code

The developer is twelve; the code is not. This is the code they will read, change
and learn from, so it has to be the kind a professional would be glad to inherit:
small pieces with clear names, no tricks, and checks that catch mistakes before the
developer does.

Paste the relevant parts of this file into the project's `CLAUDE.md` when the
project is set up, adapted to the chosen stack, so every subagent works to the same
bar. Where the chosen engine has its own strong conventions, follow the engine.

## Contents

1. Structure
2. Time and the game loop
3. State and logic
4. One place for numbers
5. Input
6. Assets and loading
7. Drawing and speed
8. 3D specifics
9. Sound
10. Robustness
11. Comfort and accessibility
12. Safety
13. Tools and checks
14. Version control
15. Names and comments
16. Definition of done for a task
17. End-of-milestone review

## 1. Structure

- ES modules, one responsibility per file, no global variables.
- A predictable layout, for example:

  ```
  index.html
  src/
    main.js          entry point: creates the game and starts it
    config.js        every tunable number
    game/            rules and state (no drawing code)
    scenes/          menu, play, game over
    entities/        player, enemies, pickups
    systems/         input, audio, physics, save
    ui/              HUD and menus
  public/assets/     images, models, sounds
  tests/
  ```

- Files stay short enough to read in one sitting. Split before a file passes about
  300 lines.

## 2. Time and the game loop

- Drive the loop with `requestAnimationFrame`, or the engine's own loop.
- Movement uses elapsed time, never "pixels per frame", so the game runs at the same
  speed on a 60 Hz and a 144 Hz screen.
- Run physics and game rules on a fixed timestep with an accumulator, and clamp the
  elapsed time after a pause so the game does not jump.
- Pause when the tab is hidden (`visibilitychange`) and resume cleanly.

## 3. State and logic

- Keep rules separate from drawing: updating the world and rendering it are
  different functions. Rules that do not touch the screen can be tested.
- One owner for each piece of state. Other modules ask or listen; they do not reach
  in and change it.
- Scene changes go through a small state machine (menu → play → pause → game over),
  not through scattered flags.

## 4. One place for numbers

Every tunable value (speeds, gravity, sizes, colours, timings, key bindings) lives in
`config.js` with a comment saying what it changes on screen. This is what makes the
game easy to balance, and it is where the apprentice's challenges happen: changing a
number there is safe and the effect is visible at once.

## 5. Input

- One input module translates keys, touches and gamepad buttons into game actions
  (`jump`, `left`, `fire`). Game code asks for actions, never for key codes.
- Support both WASD and arrow keys. Prevent the page from scrolling on game keys.
- On touch screens, controls sit where thumbs reach and are large enough to hit.

## 6. Assets and loading

- A manifest lists every asset. A loading screen shows progress. A missing file
  produces a clear message, not a black screen.
- Sizes fit the game: compressed textures and models, audio in a web format.
- Every asset has a line in `CREDITS.md`.

## 7. Drawing and speed

- Target 60 frames per second on an ordinary laptop. Add a frame-rate overlay that
  can be switched on in development.
- Handle window resize and high-density screens (`devicePixelRatio`, capped at 2).
- Do not create objects inside the loop when it can be avoided; reuse them (pooling)
  for bullets, particles and enemies.
- Measure before optimising. A guess about what is slow is usually wrong.

## 8. 3D specifics

- Dispose of geometries, materials and textures that are no longer used.
- Share materials and geometries between identical objects; use instancing for many
  copies.
- Keep an eye on draw calls and triangle counts with the engine's stats.
- Models are glTF, optimised before they enter the project.
- One unit equals one metre, Y is up (or the engine's convention), and it is written
  down once.
- Measure what the physics engine really does before building a feature on it. A
  short headless run settles questions that intuition gets wrong: in a real project
  friction turned out not to slow a rolling ball at all, so "ice" and "snow" needed
  a drag rule, not a friction number.
- Physics that runs in Node is tested in Node, on the real engine, with fixed step
  counts. A hand-made fake of the physics world tests the fake.

## 9. Sound

- Sound starts only after the first click or tap; browsers block it earlier.
- One audio module with volume, mute, and a remembered setting.
- Sounds are preloaded, and short effects can overlap.

## 10. Robustness

- A top-level error handler shows a friendly message and logs the detail.
- Saved data carries a version number and survives being missing or corrupt.
- No errors or warnings in the browser console during normal play. The page
  declares its own icon: without one the browser asks for `/favicon.ico` and logs a
  404.
- The game can be restarted without reloading the page.
- Starting the game needs no typing. The project has a start file for the
  developer's system that runs the local server and opens the browser (on Windows a
  `.cmd` next to `index.html`, on macOS a `.command`), and it explains itself when
  something is missing instead of closing at once.
- Opened with a double-click, as a file, the page says how to start the game.
  Browsers do not load a game's modules from a file, so without this a young
  developer sees a title and nothing else. Show the help when the page is a file
  and when the game's script fails to load; this one text lives in `index.html`,
  because it is needed exactly when the code cannot run.

## 11. Comfort and accessibility

- Pause is always available. Keys can be seen in a help screen.
- Never use colour alone to carry meaning (red enemy, green friend also differ in shape).
- Respect `prefers-reduced-motion`: offer to turn off screen shake and flashing.
- Text is readable: enough size and contrast.

## 12. Safety

The player and the developer may both be children.

- No analytics, ads, trackers or third-party scripts beyond the chosen libraries.
- No network calls while playing, except loading the game's own files.
- No chat, no accounts, no collection of names or any personal detail. An online
  feature is a decision for an adult, made before it is planned.
- No secrets or keys in the code.
- Content suited to the developer's age.

## 13. Tools and checks

- Formatter and linter configured from the first commit, with a single command.
- Type checking on (`// @ts-check` with JSDoc, or TypeScript).
- Unit tests for pure logic: scoring, collisions maths, level rules, save data.
- Tests never depend on chance or on real time. Randomness and clocks are passed in,
  so a test hands the code a fixed source. A test that fails one run in five teaches
  everyone to ignore failures.
- Tests do not depend on today's tuning values: they pass their own numbers, so
  changing `config.js` to balance the game breaks nothing.
- One smoke test: the page loads, the first frame is drawn, the console is clean.
- `npm run dev`, `npm run check` and `npm run build` (or their equivalents) exist and
  are written in the README and in `CLAUDE.md`.

## 14. Version control

- Git from the start, even if the project never leaves this computer. It is the undo
  button.
- One commit per finished task, with a message that says what changed and why.
- `node_modules`, build output and editor files are ignored.

## 15. Names and comments

- Identifiers in English: it is what every library, tutorial and error message uses,
  and it is what the developer will meet everywhere.
- Comments in the developer's language, explaining why, not what.
- Names say what a thing is for: `playerSpeed`, not `ps`.
- No clever one-liners. If a line needs a second read, rewrite it.

## 16. Definition of done for a task

A task is done when all of these are true:

1. Its `done_when` check passes, verified by running the game, not by reading code.
2. Format, lint, types and tests pass: judged by the command's exit code, not by how
   the last lines of output look. When the code involves randomness or timing, run
   the tests several times; a failure that comes and goes is still a failure.
3. The browser console is clean during the checked behaviour.
4. New numbers are in `config.js`; new assets are in the manifest and in `CREDITS.md`.
5. Nothing outside the task's scope was changed.
6. The work is committed.

## 17. End-of-milestone review

The reviewer reads the milestone's changes with fresh eyes and reports, most serious
first:

- behaviour that does not match the plan, or breaks an earlier milestone;
- timing, memory or cleanup problems (listeners never removed, objects never disposed);
- logic that belongs in another module, or state with two owners;
- missing tests for rules that can be tested;
- anything in sections 10 to 12 that slipped;
- code the developer would struggle to read, with a simpler shape suggested.

Fix what matters before the next milestone starts. Carry the rest into the plan as
tasks, each with its own model and effort.
