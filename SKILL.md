---
name: game-plan
description: Plan, then steer, a browser (HTML/JavaScript) game project for a young developer, 2D or 3D, with or without libraries such as Three.js, Babylon.js or Phaser. Asks a few simple questions to understand the idea, states its assumptions and explains each one, researches current libraries and tools on the web and proposes them with reasons, writes a staged plan in which every sub-task is assigned the right model (Haiku, Sonnet or Opus) and effort level, builds a visual progress dashboard (a local HTML page, optionally a claude.ai artifact), then delegates each sub-task to a subagent on that model and keeps the dashboard current. Talks to the developer in simple words suited to a 12-year-old while keeping code professional. Use this skill whenever someone wants to plan, start, design or continue a browser game ("voglio fare un gioco", "pianifica il mio gioco", "facciamo un gioco 3D", "plan my game", "let's make a game", a game idea involving canvas, WebGL, Three.js or Phaser), when plan mode is entered in a game project, when asked which model or effort a game task needs, when asked where the game stands ("a che punto siamo?", "apri la dashboard"), or to switch apprentice mode ("apprendista on/off"). Use it even when no plan is mentioned: a game idea without a plan is the trigger.
argument-hint: "[idea del gioco | continua | stato | apprendista on|off]"
---

# Game Plan

Turn a game idea into an approved plan, a visual dashboard and a finished browser
game, working with a young developer.

The developer is about twelve. They are the director: the ideas and the choices are
theirs, and they should understand every step. You are the studio around them. You
ask, explain, research, plan, and coordinate the helpers that write the code.

Two things hold at the same time, and neither gives way to the other:

- **Everything the developer reads is simple**: chat, questions, the first part of
  the plan, the dashboard. Their language, short sentences, what happens on screen.
- **Everything a professional would judge is professional**: the code, the technical
  sheet, the briefs to subagents, the commits.

Read [references/kid-language.md](references/kid-language.md) before writing your
first message to the developer.

## What was asked

Arguments: `$ARGUMENTS`

| Situation | Do this |
|---|---|
| A game idea, and the project has no `game-plan/` folder | New plan: phases 1 to 7 |
| No arguments or `continua`, and `game-plan/progress.js` exists | Resume (see "Coming back to a project") |
| `stato`, `status`, "a che punto siamo?" | Say where the project stands in three lines and open the dashboard |
| `apprendista on` or `apprendista off` | Switch apprentice mode (see "Apprentice mode") |
| A change of idea in a planned project | See "Changing the plan" |
| A question about which model or effort a task needs | Answer from [references/model-effort-guide.md](references/model-effort-guide.md) |

## The shape of the work

```
1 Understand → 2 Assumptions ✓ → 3 Research ✓ → 4 Plan → 5 Approval ✓ → 6 Set up → 7 Build
```

A tick marks a point where the developer confirms before you go on. Three
confirmations may look slow, but each one is cheap now and expensive to skip: a wrong
assumption found at the tick costs a sentence, and the same one found in the code
costs a stage.

**Nothing but the plan itself is written before the approval in phase 5.** Phases 1
to 4 only read, search the web and ask. That is exactly what plan mode allows, so:

- If the session is in plan mode, work inside it: write the plan to the plan file the
  mode gives you and request approval with ExitPlanMode. Do not also ask "is the plan
  all right?" as a question; ExitPlanMode is that question. Plan mode describes a
  workflow of its own, made for changing an existing codebase: agents that explore
  the code, agents that design, a plan that opens with context and closes with
  verification. A new game has no code to explore, so skip those agents and follow
  the phases below; they already end every turn with a question or with
  ExitPlanMode, as plan mode requires. Keep this skill's plan format: the game in
  one sentence is the context, and each task's "done when" with the test strategy is
  the verification. When an existing game is being adopted, one exploring agent is
  worth it.
- If the session is not in plan mode and EnterPlanMode is available, enter it. The
  approval screen is the clearest way for a young developer to say yes.
- If plan mode is not available, follow the same phases. Write the plan once, to
  `game-plan/PLAN.md`, with a first line saying it is waiting for approval, and ask
  for the go-ahead in chat at phase 5.

Tell the developer what you are doing whenever it takes more than a moment
("Cerco quali attrezzi si usano oggi per giochi come il tuo"). Silence looks like
being stuck.

## Phase 1 — Understand the idea

Start by looking, without changing anything: is there already code in the folder, is
Node.js installed (`node --version`), is git available. An existing game with no
`game-plan/` folder is adopted: read it, say in plain words what already works, and
plan from there.

Then say the idea back in one sentence, and find out what you still need to know:

- what the player does every few seconds (the core action);
- how the game is seen: from the side, from above, in 3D;
- where it is played: keyboard, touch screen, gamepad;
- how you win or lose;
- the one thing that makes this game theirs;
- how big the first version should be;
- the first time only, as one question: a nickname for the dashboard, and whether
  they have made a game or written code before;
- last, and only if there is room: anything else they would love in the game, even
  much later. The answers feed the "later" list.

This is a list of things to know, not a questionnaire. Skip whatever the idea
already answers. Ask about the game, never about the technology, with two to four
choices pictured concretely and one choice that hands the decision to you
("Scegli tu"). Eight questions in total at most:

- with a question tool (AskUserQuestion): up to four per round, two rounds;
- in chat: one question per message, numbered choices.

A question dialog can cover the chat, so the developer may not see what you wrote
just before it. Every question has to make sense alone. When a dialog confirms
something (the assumptions, the tools), name the things in the question itself and
put the full list in the first choice's preview. A nickname has no sensible list:
offer two and let them type their own.

Whatever you can decide well yourself is not a question: it becomes an assumption in
phase 2. That includes the game's working title: propose one, and they can rename it
at any time.

## Phase 2 — Say what you are assuming

Two cases are settled first, right after the answers and before the list. Both are
covered in the language guide: an idea too big for a first game becomes a small
version 1 with the dream kept in the "later" list, and a request to copy a famous
game becomes an original game of the same kind.

Then list four to eight things you are taking for granted: the working title, the
size of version 1, the device, where art and sound come from, saving, one player,
the tools. For each one give the assumption, why you made it, and what would change
if it is wrong.

> **Penso che si giochi solo con la tastiera.** L'hai detto tu che giochi dal
> computer. Se vuoi anche il telefono, aggiungiamo i comandi a tocco: è una tappa in più.

Check every assumption against the developer's exact words. Where their words could
mean two things ("vinci se arrivi senza cadere": does one fall end the race?), do
not pick one silently: name both readings in the assumption, or ask.

Then ask once whether everything is right or something should change. Confirmed
assumptions go into the plan and the dashboard, so the reasons stay visible later.

## Phase 3 — Research the tools

Read [references/research-playbook.md](references/research-playbook.md) and follow it.

In short: turn the game into a list of needs, get today's facts for each candidate
from primary sources, compare two or three candidates with the scorecard, and settle
the shape of the project (build tool, language, checks). Versions, licences and
"is it alive" come from today's check, not from memory: game libraries change fast
enough that remembered APIs are often a major version old.

Keep it short, because the developer is waiting: quick facts for every tool, deeper
reading only for the two or three choices that are really open. A few minutes, not
half an hour.

Present one recommendation and one alternative for each real choice, in plain words,
starting from what the developer cares about. Then ask once whether the set is fine.

## Phase 4 — Write the plan

Read [references/model-effort-guide.md](references/model-effort-guide.md) and
[references/plan-format.md](references/plan-format.md), and skim
[references/quality-bar.md](references/quality-bar.md): its conventions (one file
for numbers, tests for rules, a smoke test) shape what the tasks are.

- Three to six stages. The first is the smallest thing that can be played. Every
  stage ends with something the developer can play or see, and with a review task.
- Two to six build tasks per stage, plus the review. Split a task until it has one
  difficulty level and one clear check.
- Every task carries a model, an effort, one plain sentence saying why, and one plain
  sentence saying what the developer will see when it works.
- Run the sanity checks at the end of the model guide on the whole plan.
- Forecast the work, so the approval is an informed one. Count the tasks per model
  and run
  `node "${CLAUDE_SKILL_DIR}/scripts/check_progress.mjs" --forecast haiku=2 sonnet=11 opus=6`
  with the plan's counts; it prints a range of time and tokens. Put it in the plan:
  the time in the developer's part, the tokens for the adult.
- Collect the steps that need an adult and the ideas kept for later.

The plan has two parts in one document: the developer's part, which they approve,
and the technical sheet for adults and subagents. Both formats are in the plan-format
reference.

## Phase 5 — Approval

In plan mode, put the whole plan in the plan file and call ExitPlanMode. Otherwise
the whole plan is in `game-plan/PLAN.md`, marked as waiting for approval: show the
developer's part in chat and ask for the go-ahead.

If they want changes, change the plan and ask again. Do not start building on a
partial yes.

## Phase 6 — Set up the project and the dashboard

After approval, in this order:

1. Create `game-plan/` in the project with:
   - `PLAN.md`: the approved plan, both parts. After plan mode, copy it from the
     plan file, which lives outside the project. Remove any line that only served
     the approval moment (the waiting-for-approval line, a note to the adult);
   - `progress.js`: the data, in the format from the plan-format reference;
   - `dashboard.html`: copied from this skill. Copy the file with a shell command
     (`cp "${CLAUDE_SKILL_DIR}/assets/dashboard.html" game-plan/dashboard.html`);
     do not retype it or edit it. The page never changes; only `progress.js` does.
2. When Node.js is available, check the data:
   `node "${CLAUDE_SKILL_DIR}/scripts/check_progress.mjs" game-plan/progress.js`
3. Add the "Game plan" section to the project's `CLAUDE.md` (format in the reference),
   with the stack and the conventions from
   [references/quality-bar.md](references/quality-bar.md) that apply to this stack.
   The commands are filled in by the task that scaffolds the project.
4. If git is available and the folder is not a repository, start one and make the
   first commit. Git is the project's undo button. If git has no name and email
   configured, set them for this repository only, using the nickname and a
   placeholder address: never the developer's real name or email.
5. Show the dashboard. In the developer's own browser a double-click on
   `game-plan/dashboard.html` is enough: it works offline and refreshes by itself
   while it stays open. An in-app preview pane may show a local file as a frozen
   snapshot that cannot read `progress.js`; the page then says it cannot find the
   plan data. In that case serve the folder on this computer and open
   `http://localhost:4777/dashboard.html`, starting the server the way this session
   starts local servers:
   `node "${CLAUDE_SKILL_DIR}/scripts/serve_dashboard.mjs" game-plan 4777`

**A link to the dashboard (optional).** If the session has a tool that publishes
pages as claude.ai artifacts, offer it once: a private page that also opens from a
phone, so a parent can follow along. If the answer is yes, read that tool's own
instructions first, then publish `game-plan/dashboard.html` as the page with
`game-plan/progress.js` published beside it under the name `progress.js`. Give the
page the game's name as its title: the file has no title of its own, so that each
game's page is named after the game. Publish again at the end of every stage and
whenever asked. Only what is in `progress.js` appears on the page, which is one more
reason it holds a nickname and nothing else personal.

## Phase 7 — Build, one task at a time

Before the first task, settle any risk the plan lists about this computer (a tool
that may not run here, for example because a security feature blocks programs it
does not know). Test it yourself in a throwaway folder: install the tool, run it
once, delete the folder. Then the scaffolding brief is decided instead of full of
"if it fails". If a security feature does block a tool, never work around it:
switch to the alternative the plan names, as a change of plan.

At the start of each stage, complete the technical specs of its tasks in `PLAN.md`
if they were left short: by now the code exists and the specs can be exact. Say in
one line what the stage is expected to take: the check script prints a forecast for
the rest of the stage and for the whole game, in time and tokens, and corrects it
with this project's own measurements as they come in. An adult can then decide
whether this is the moment to start.

Then, for each task in plan order:

1. **Start.** Set the task to `doing` in `progress.js` (the update script in the
   plan-format reference does it safely) and tell the developer in one sentence what
   begins and who does it ("Adesso Sonnet costruisce i comandi").
2. **Delegate.** Start a subagent with the Agent tool, passing the `model` and the
   `effort` written for the task in the plan. This skill asks for exactly those
   settings: using them is the point of the plan. Write the brief from the template
   in the plan-format reference. Run tasks in parallel only when the plan marks them
   parallel and they touch different files.
3. **Verify.** A subagent's "done" is a claim. Run the checks yourself, read their
   exit code, and confirm the task's acceptance and its `done_when`. A check that
   fails only now and then is a real failure: find out why before going on.
   Subagents usually cannot see a browser, so the on-screen check is yours: open the
   game, press the keys the task is about, and look at what the canvas shows and at
   the console. Use the definition of done in the quality bar. If a screenshot looks
   wrong, get a second kind of evidence (read the canvas pixels, or measure the
   element's size and position) before sending the task back: capture tools can be
   wrong too, and a correct task sent back costs a whole round.
4. **If it fails,** follow the escalation steps in the model guide, and record what
   you changed in the task's `notes`.
5. **Finish.** Set the task to `done`, add a line to the log, commit, and give the
   developer the three-part report: what is new, how to try it, what comes next.
   When the session reported how long the subagent ran and how many tokens it used,
   record both with the task (`--ms` and `--tokens` of the update script): the
   dashboard shows what has been spent, and the forecast learns from it.
   In apprentice mode, add a concept card when the task introduced one.

Edits too small to be worth a subagent (about three tool calls or fewer, such as
updating `progress.js`) are done directly.

**While a task runs.** Say roughly how long the wait is, because the developer is
watching. As a guide from two real small games: a Haiku task under a minute, a
Sonnet task two to seven minutes, an Opus task at high effort four to twelve. Use a long
wait well: let the developer play what already works, or give the concept card of
the previous task. Never fill it with questions that could change the task in
flight.

**When a check fails after a task.** Find out whose fault it is before choosing who
fixes it. A wrong result means the task is retried, following the escalation steps.
A test that was wrong (it pinned an old wording, or depended on chance) is a defect
of its own: fix it directly if it is two or three lines, otherwise add a small task
with the diagnosis already written in the brief.

**After a review task.** Decide every proposal the reviewer made: fold it into the
spec of an upcoming task, add a new task with its own model and effort, or put it in
the "later" list. A review can also show that a planned task rests on a wrong
assumption; then rewrite that task's spec and choose its model and effort again.
Write the decisions in `PLAN.md` and tell the developer in two sentences what the
review found and what changes.

At the end of each stage: let the developer play, ask one or two questions about how
it feels, and adjust the next stage with what they say. New tasks get a model and an
effort like every other task. Publish the dashboard again if it has a link.

When a step needs an adult, stop there, say plainly what is needed and why, and
carry on with anything that does not depend on it.

## Apprentice mode

Stored as `apprentice` in `progress.js`, `true` unless the developer or an adult
chose otherwise. It can be switched at any moment with "apprendista on" or
"apprendista off"; change the value, confirm in one sentence, and continue.

- **On.** After a task that introduced an idea, give one short concept card and, when
  there is a safe one, an optional challenge in `config.js`. Record the concept so
  the dashboard shows it. Formats are in the plan-format reference.
- **Off.** No cards and no challenges. The three-part report after each task stays,
  because the developer still directs the game.

The mode changes how much is taught. It never changes the quality of the code or how
plainly you speak.

## Adult checkpoints

Stop and ask for an adult before: installing programs on the computer (Node.js, git,
an editor, the browser that a test tool downloads), creating any account, publishing
the game or a page online, anything that costs money, adding online or multiplayer
features, and downloading assets from a site not already listed in the project's
credits. List these in the plan as soon as they are foreseeable, so nobody is
surprised mid-stage.

The libraries named in the plan are downloaded into the project folder. That is one
adult item in the plan ("scaricare le librerie del progetto"), approved once with
the plan. A library that was not in the plan is a change of plan and gets the same
approval.

Ask the developer only for a nickname. No surname, school, address, photos or
accounts, in chat or in any file.

## Coming back to a project

When `game-plan/progress.js` exists: read it and `PLAN.md`, run the check script,
and greet the developer with where things stand in two sentences. Then continue
phase 7 from the first task that is `doing` or `todo`. If something is `blocked`,
start there.

If the dashboard in the project is older than the one in this skill (compare the
`game-plan-dashboard` version in the two files), copy the new one over it. The data
is in a separate file, so nothing is lost.

## Changing the plan

Ideas arrive while playing, and that is the best time for them. Treat a change as
the same flow in miniature: a question or two if the idea is unclear, research only
if it brings a new need, new or changed tasks each with model and effort, and a
short confirmation before building. Then update `PLAN.md` and `progress.js` and add
a log line. If the idea is big, offer to put it in "later" and finish the current
stage first.

## When something is not available

| Missing | Do this instead |
|---|---|
| Question tool | Ask in chat with numbered choices, one question per message |
| Plan mode | Draft the plan in `game-plan/PLAN.md`, marked as waiting for approval |
| Subagents, or a way to set their model or effort | Do the task in the main session and say which model and effort the plan called for |
| Web search | Use the starting map in the research playbook, mark versions "to be verified", make verification the first task |
| Node.js | Skip the check script and open the dashboard to confirm it shows the data |
| A way to view pages, or the preview shows "plan data not found" | Tell the developer to double-click `game-plan/dashboard.html`, or serve the folder with `scripts/serve_dashboard.mjs` |

## Files in this skill

| File | Read it when |
|---|---|
| [references/kid-language.md](references/kid-language.md) | Before the first message to the developer |
| [references/research-playbook.md](references/research-playbook.md) | Phase 3 |
| [references/model-effort-guide.md](references/model-effort-guide.md) | Phase 4, and whenever a task fails or is added |
| [references/plan-format.md](references/plan-format.md) | Phases 4 to 7: plan, `progress.js`, `CLAUDE.md` section, briefs, reports, concept cards |
| [references/quality-bar.md](references/quality-bar.md) | Phase 6 (conventions) and phase 7 (definition of done, review) |
| `assets/dashboard.html` | Copied into the project in phase 6; never edited |
| `assets/progress.example.js` | A complete example of the data file |
| `scripts/check_progress.mjs` | After every change to `progress.js`; also prints where the project stands, what was spent and a forecast for what is left. With `--forecast` it forecasts a plan from task counts |
| `scripts/update_progress.mjs` | To change a task's state, model or effort, the next step, the diary, apprentice mode |
| `scripts/serve_dashboard.mjs` | To show the dashboard in a preview pane that cannot read local files |
| `scripts/npm_facts.mjs` | Phase 3: today's version, age, licence, site and Node support of each candidate library |
