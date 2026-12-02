# Choosing the model and the effort for each sub-task

Every sub-task in the plan names a model (`haiku`, `sonnet` or `opus`) and an effort
(`low`, `medium`, `high`, `xhigh`, `max`). The choice is a prediction: *this is the
lightest, fastest setting that will get this task right the first time.*

Two things make the prediction matter in this skill. A young developer is waiting for
every result, so a setting that is slow for no reason costs their attention. And a
weak foundation is expensive to dig out once other code stands on it, so a setting
that is thin for no reason costs quality. Right-sizing serves both.

## Contents

1. Split first
2. Three questions that pick the model
3. Picking the effort
4. Catalogue for browser games
5. Roles that are not build tasks: research, review, the main session
6. When the prediction was wrong
7. Sanity checks on the whole plan
8. Explaining the choice to the developer
9. What a task costs
10. Re-tuning after a stage

## 1. Split first

A task that needs deep thought in one spot and routine typing everywhere else is two
tasks: *design the collision system* (opus, high) and *implement it from the design
note* (sonnet, medium). Keep splitting until each task has one difficulty level, one
clear `done_when`, and fits one focused piece of work (as a rule of thumb: one module,
or five files at most).

Splitting is also what keeps the strongest model affordable: it gets the decision,
and a lighter model gets the typing.

## 2. Three questions that pick the model

Score each question 0, 1 or 2.

| Question | 0 | 1 | 2 |
|---|---|---|---|
| **Is the "what" already decided?** | Fully specified; there is an example in the project to copy | A few local decisions are left | Open design; several valid shapes |
| **How hard is the thinking?** | Follows a known pattern | Ordinary engineering | Subtle: maths, timing, performance, architecture |
| **What breaks if it is subtly wrong?** | One file, and the mistake is visible on screen at once | Several files, or a mistake that only shows later | A foundation other tasks build on, or a failure that stays silent |

Add the three scores:

- **0–1 → haiku.** Small, clear, easy to check by looking.
- **2–3 → sonnet.** The bulk of a game: real features with ordinary decisions.
- **4–6 → opus.** Decisions that shape everything after them, and problems where a
  plausible answer is likely to be quietly wrong.

When the total sits on a boundary, let the third question decide: wide reach goes up,
narrow reach goes down.

The scores are a way to think, not arithmetic to obey. If the table says sonnet and
you can name a concrete reason this task is harder than it looks, say the reason in
the plan and choose opus.

## 3. Picking the effort

Effort is how long the model thinks before and while it acts. Start from the model's
default and move at most one step.

| Model | Default effort |
|---|---|
| haiku | low |
| sonnet | medium |
| opus | high |

Raise one step when the result is hard to verify (you cannot simply look at the
screen), when the task touches many files, or when an earlier attempt failed.

Lower one step when a near-identical example already exists in the project, or when
the task only transcribes a design that has been decided.

`xhigh` and `max` are slow and are reserved for two situations: escalation after a
failure, and a hard, self-contained problem such as a shader that must hit a specific
look, a physics instability, or a frame-rate collapse with no obvious cause. Do not
plan a whole milestone at `xhigh`.

Not every model accepts every level. If a call is refused for that reason, use the
nearest lower level the model accepts and write that in the task's notes.

Pairs you will use most: haiku/low, haiku/medium, sonnet/medium, sonnet/high,
opus/high. Two pairs usually mean the task was sized wrongly: haiku/high (the task is
not really simple, so make it sonnet/medium) and opus/low (the task does not need
opus, so make it sonnet).

## 4. Catalogue for browser games

Starting points, not rules. The stack chosen in the research phase can move a row:
a physics library turns "write collision resolution" (opus) into "configure the
library's colliders" (sonnet).

| Area | Sub-task | Model / effort | Why |
|---|---|---|---|
| Setup | Scaffold the project from the standard template (bundler, folders, lint, first test) | sonnet / medium | Everything builds on it, but the shape is standard |
| Setup | Add entries to the asset manifest, constants, credits, README sections | haiku / low | Fully specified, visible at once |
| Setup | Rename files or symbols, apply lint fixes | haiku / low | Mechanical |
| Core | Decide the architecture: modules, game state, update/render split, scene flow | opus / high | Highest reach in the project |
| Core | Game loop with fixed timestep, pause and tab-visibility handling | opus / high | Timing bugs are subtle and silent |
| Core | Implement scenes or screens from the agreed architecture | sonnet / medium | Decisions already made |
| Player | Movement and controls using the engine's built-ins | sonnet / medium | Ordinary feature, tested by playing |
| Player | Input layer shared by keyboard, touch and gamepad | sonnet / high | Several files, used by everything |
| Player | Tuning feel: jump height, speed, friction in the config file | haiku / low | Numbers in one file, judged by playing |
| World | Load levels from a level editor's files | sonnet / medium | Ordinary data plumbing |
| World | Procedural generation (terrain, dungeons, endless tracks) | opus / high | Open design, hard to verify by eye |
| World | Add a new level using the existing format | haiku / medium | Pattern to copy |
| Physics | Configure a physics library: bodies, colliders, layers | sonnet / medium | The library does the hard part |
| Physics | Custom collision detection and resolution | opus / high | Maths, edge cases, tunnelling |
| Physics | Character controller on slopes, stairs, moving platforms | opus / high | Known source of subtle bugs |
| 3D | Scene, lights, loading models with the engine's loader | sonnet / medium | Well-documented path |
| 3D | Camera rig: follow, orbit, collisions with walls | opus / high | Quaternions and smoothing go wrong quietly |
| 3D | Custom shader or post-processing effect | opus / high (xhigh if it must match a look) | Specialised and hard to debug |
| 3D | Picking and raycasting against the world | sonnet / high | Standard technique, several coordinate spaces |
| 3D | Asset pipeline: compress and optimise models and textures | sonnet / medium | Tool-driven |
| Graphics | Particle effects, screen shake, tweens with the library | sonnet / medium | Ordinary, judged by eye |
| Graphics | Placeholder sprites or simple shapes | haiku / low | Disposable, visible |
| Audio | Sound manager: load, play, volume, mute, unlock on first tap | sonnet / medium | A few known pitfalls |
| Audio | Hook existing sounds to game events | haiku / medium | Pattern to copy |
| UI | HUD, menus, pause screen, game over | sonnet / medium | Ordinary |
| UI | Texts, labels, translations | haiku / low | Fully specified |
| UI | Touch controls and layout for phones | sonnet / high | Many screen sizes, hard to verify |
| Save | Save and load with versioned data | sonnet / medium | Small, but silent when wrong |
| Enemies | Patrol, chase, simple state machine | sonnet / medium | Ordinary |
| Enemies | Pathfinding beyond a library call, group behaviour | opus / high | Algorithmic |
| Online | Anything multiplayer or with a server | opus / high, with an adult involved | Hardest category; also a safety decision |
| Speed | Find out why the game is slow and fix it | opus / high | Diagnosis, not typing |
| Speed | Apply a known optimisation (pooling, instancing) at a named place | sonnet / high | Decided what, careful how |
| Tests | Unit tests for pure game logic | sonnet / medium | Ordinary |
| Tests | Browser smoke test: the game starts and reaches the first frame | sonnet / medium | Ordinary |
| Bugs | A bug that reproduces every time, in one place | sonnet / medium | Bounded |
| Bugs | A bug that comes and goes, or involves timing or memory | opus / high | Diagnosis is the hard part |
| Publish | Build and package for upload | sonnet / low | Scripted steps |

## 5. Roles that are not build tasks

**Research.** One need per subagent, sonnet/medium: reading, comparing and reporting
with sources. A single fact ("what is the latest version of X?") is haiku/low.

**Review.** The reviewer is at least as strong as the strongest author of the work.
A stage that contains an opus task or a foundation is reviewed at opus/high. A stage
built only by haiku and sonnet is reviewed at sonnet/high. The review before
publishing is opus/high. A stage of only two or three small tasks can share its
review with the next stage.

**A fix with the diagnosis done.** When the main session has already found the cause
(a test that depends on chance, a wrong boundary), what is left is careful typing:
sonnet/medium, with the diagnosis written in the brief. Opus is for the bugs whose
cause is still unknown.

**The cost of starting a subagent.** Every subagent first reads the project's rules
and the code around its change, whatever its model. In a real small game that
start-up was the larger part of a nine-line Haiku task. So do not plan microscopic
tasks: group mechanical edits into one Haiku task with an exact table of changes,
and let the main session make the two-line fixes itself.

**The main session.** It talks to the developer, checks every result, keeps the
dashboard current, and makes edits too small to be worth a subagent (about three tool
calls or fewer). Planning is the highest-reach job in the whole project, so it stays
in the main session. If the main session is itself running on a small model, say so
plainly once and suggest switching to the strongest available model for the planning
step.

## 6. When the prediction was wrong

A subagent saying "done" is a claim. The main session checks `done_when` itself.

1. **First failure.** Read what went wrong. Most often the brief left something out.
   Fix the brief and retry on the same setting.
2. **Second failure.** Raise the effort one step. If the task was already one step
   above its model's default, move up one model at that model's default effort.
3. **Opus at xhigh fails.** Stop. Bring it to the developer (and an adult, if the fix
   is a big change) in plain words with choices: simplify the feature, try another
   approach, try another library.

Write every change in the task's `notes` and add a line to the log. The dashboard
should show what really happened, including the corrections. For an apprentice this
is a real lesson: estimates get revised.

It works the other way too. When a kind of task keeps passing first time with ease,
plan the remaining tasks of that kind one step lighter.

## 7. Sanity checks on the whole plan

- Look at the build tasks, leaving the reviews aside (their model follows from the
  review rule). In a typical small game most build tasks are sonnet, haiku takes the
  truly mechanical ones (often one or two per stage), and opus takes a handful:
  the foundations and the hard problems. All opus means the work was not split, or
  the plan is over-cautious. All haiku means the hard parts are hiding inside tasks
  that only look simple.
- Every opus task can name its hard part in one sentence. If it cannot, it is sonnet.
- Every haiku task can be described so precisely that two people would write nearly
  the same code.
- Decisions come first. Opus design tasks sit early in a milestone, so lighter tasks
  build on ground that has been decided.
- Tasks marked parallel touch different files. If two tasks edit the same file, they
  run one after the other.

## 8. Explaining the choice to the developer

Each task carries a `why_model` sentence in the developer's language, and it starts
from the task, not from the model:

- "È un lavoro piccolo e chiaro: basta il più veloce." (haiku)
- "È una parte normale del gioco: ci vuole qualcuno bravo e affidabile." (sonnet)
- "Qui un errore rovinerebbe tutto il resto, quindi ci pensa il più riflessivo." (opus)
- "L'altra volta non è bastato, quindi stavolta ci pensa più a lungo." (effort raised)

One picture explains the whole idea: calling the strongest model for everything is
like calling an architect to hang a picture. It works, but you wait longer and waste
energy. Calling the fastest one to design the house is worse.

Effort in one sentence: *quanto a lungo ci pensa prima di fare*.

## 9. What a task costs

Typical ranges for one subagent task, measured on two real small games. The check
script and the dashboard hold the same numbers and use them for the forecast.

| Model | Time per task | Tokens per task |
|---|---|---|
| haiku | 0.5–1.5 min | 0.09–0.11 million |
| sonnet | 2–7 min | 0.10–0.17 million |
| opus | 4–12 min | 0.16–0.23 million |

Two things follow for planning. Tokens differ far less between models than time
does, because every subagent first reads the project's rules and the code around its
change: the choice of model buys speed and care more than it saves tokens. And the
count of tasks drives the cost more than their models, which is one more reason not
to plan microscopic tasks.

## 10. Re-tuning after a stage

The first choice of model and effort was a prediction made with no evidence. After a
stage the prediction can be checked. Use this table when optimising the plan; "of
the same kind" means tasks alike in what they touch and in how hard they are, not
merely tasks on the same model.

| What the stage showed | For open tasks of the same kind |
|---|---|
| Passed at the first attempt, inside the typical time, nothing found in review | Keep. That is the plan working, not a reason to go lighter |
| Two or more finished well under the typical time, with small changes | Merge neighbours that share files and model; or lower the effort one step |
| Needed a second attempt, or the review found defects in it | One step more: effort first, then model |
| Ran over the typical time, or touched far more files than its spec named | Split it until each part has one difficulty |
| Its subagent reported a deviation or a surprise | Score the three questions again with the new fact. Change the spec before the model |
| The review overturned an assumption | Rewrite the tasks that rest on it, then score them again |
| Haiku made exact edits cleanly | Carve the mechanical parts out of sonnet tasks into one haiku task with an exact table |
| A foundation held up through the stage | Tasks that only follow its pattern can go from opus to sonnet |

Three limits keep the pass honest:

- **Lower only on evidence from at least two tasks.** One easy task is luck.
- **Never lighten a foundation, or the review of a stage that contains opus work.**
  A second attempt costs more than the step that was saved.
- **Do not chase tokens.** They differ little between models. The savings that are
  real come from fewer tasks, from tasks that pass first time, and from finding a
  wrong assumption before code is built on it.

Write each change with its reason and its evidence ("T1.1, T1.3 and T1.4 passed at
the first attempt in 4 to 7 minutes"). A change with no evidence behind it is a
guess, and the first plan already was one.
