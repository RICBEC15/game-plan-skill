# Formats: the plan, the progress file, the project memory, the briefs

## Contents

1. The plan the developer approves
2. `game-plan/progress.js`, the data behind the dashboard
3. The section added to the project's `CLAUDE.md`
4. The brief for a subagent
5. The report to the developer after a task
6. Concept cards and challenges (apprentice mode)
7. The second plan (after an optimisation pass)

## 1. The plan the developer approves

One document with two parts, written in the developer's language.

The first part is for the developer and is what they approve. It must be readable
from top to bottom by a twelve-year-old without help. The second part, the technical
sheet, is for adults and for the subagents that will build the game. It is written
as for a colleague.

Sizing: three to six stages, two to six build tasks per stage plus a review task.
The first stage is always the smallest thing that can be played (something moves
when a key is pressed), so the developer sees their game alive early. Every stage
ends with something the developer can play or see. Publishing, if wanted, is the
last stage.

Use this structure. The headings are shown in Italian. For English use the second
column; for any other language translate in the same plain style.

| Italian | English |
|---|---|
| il piano | the plan |
| Il gioco in una frase | The game in one sentence |
| Cosa abbiamo deciso insieme | What we decided together |
| Cose che ho dato per scontate | Things I took for granted |
| Ho pensato che… / Perché / Se non è così… | I thought… / Why / If it is not so… |
| Gli attrezzi | The tools |
| Attrezzo / A cosa serve nel gioco / Perché questo | Tool / What it does in the game / Why this one |
| La squadra | The team |
| Le tappe | The stages |
| Tappa 1 | Stage 1 |
| Alla fine potrai | At the end you can |
| N. / Cosa facciamo / Chi / Impegno / Perché questo aiutante / Fatta quando | No. / What we do / Who / Effort / Why this helper / Done when |
| Quanto lavoro è | How much work it is |
| Serve un adulto | Needs an adult |
| Un giorno, magari | One day, maybe |
| Scheda tecnica | Technical sheet |

```markdown
# <Titolo del gioco> — il piano

## Il gioco in una frase
<one sentence a friend would understand>

## Cosa abbiamo deciso insieme
- <each decision taken from the developer's answers>

### Cose che ho dato per scontate
| Ho pensato che… | Perché | Se non è così… |
|---|---|---|
| <assumption> | <reason> | <what changes> |

## Gli attrezzi
| Attrezzo | A cosa serve nel gioco | Perché questo |
|---|---|---|
| <name and version> | <plain words> | <plain words> |

## La squadra
- **Haiku** è il più veloce: fa i lavori piccoli e chiari.
- **Sonnet** fa la maggior parte del gioco: è bravo e affidabile.
- **Opus** è il più riflessivo: lo chiamiamo per le parti difficili.
- **L'impegno** è quanto a lungo ci pensano prima di fare.

## Le tappe

### Tappa 1 — <title>
**Alla fine potrai:** <what the developer can play or see>

| N. | Cosa facciamo | Chi | Impegno | Perché questo aiutante | Fatta quando |
|---|---|---|---|---|---|
| T1.1 | <plain title> | Sonnet | medio | <why_model> | <done_when> |

### Tappa 2 — <title>
…

## Quanto lavoro è
Per costruire tutto il gioco gli aiutanti lavoreranno circa <time range>, un po' alla
volta. **Per l'adulto:** circa <token range> di token. È una stima: la dashboard la
corregge man mano con i tempi veri.

## Serve un adulto
- <each step that needs an adult, and why>

## Un giorno, magari
- <ideas kept for a later version>

---

## Scheda tecnica

For adults and for the agents that build the game.

### Stack
| Component | Package | Exact version | Licence | Checked on | Source |
|---|---|---|---|---|---|

### Research notes
<per need: the candidates, the scorecard with one line of evidence and a link each,
what was rejected and why; Node.js version installed and the `engines` of each tool>

### Architecture
<modules and what each owns; the loop; scene flow; directory layout>

### Forecast
<tasks per model for the whole plan and for each stage, with the range of time and
tokens printed by `check_progress.mjs --forecast`; subagents only>

### Commands
<dev, check, build; "defined by T1.1" until the project is scaffolded>

### Tasks

#### T1.1 — <technical title>
- **Model / effort:** sonnet / medium (decided 1 · depth 1 · reach 1)
- **Depends on:** <task ids, or none>
- **Can run in parallel with:** <task ids, or none>
- **Files:** <paths to create or change>
- **Spec:** <precise description of what to build>
- **Acceptance:** <commands that must pass; behaviour that must be observable>

### Risks and open questions
### Test strategy
```

The three numbers after the model are the scores from `model-effort-guide.md`. They
make the choice checkable by an adult and adjustable later.

Write the full spec for every task of the first stage. For later stages a short
entry is enough at planning time: model and effort with the scores, dependencies,
the area of the code, and the acceptance. Complete each stage's specs when that
stage starts, because by then the code exists and the files and details can be
exact instead of guessed.

## 2. `game-plan/progress.js`

The dashboard reads this file, and so does any future session that resumes the
project. It is the single place that says where the project stands.

The file is one assignment whose value is strict JSON: double quotes, no comments,
no trailing commas. The dashboard and the check script both depend on that.

```js
window.GAME_PLAN = {
  "schema": 1,
  "language": "it",
  "updated": "2026-12-01",
  "apprentice": true,
  "game": {
    "title": "Asteroidi Fuggitivi",
    "pitch": "Guidi un'astronave in 3D e schivi gli asteroidi il più a lungo possibile."
  },
  "developer": { "name": "Leo" },
  "next": "Opus disegna la struttura del gioco, poi Sonnet fa muovere l'astronave.",
  "stack": [
    {
      "name": "Three.js",
      "version": "0.187.0",
      "role": "Disegna il mondo 3D.",
      "why": "È il più usato: troviamo esempi per quasi tutto.",
      "url": "https://threejs.org"
    }
  ],
  "assumptions": [
    { "text": "Si gioca con la tastiera.", "why": "Hai detto che giochi dal computer." }
  ],
  "milestones": [
    {
      "id": "T1",
      "title": "Primo volo",
      "goal": "Alla fine potrai muovere l'astronave nello spazio con le frecce.",
      "tasks": [
        {
          "id": "T1.1",
          "title": "Preparare il progetto",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È un lavoro normale ma tutto il resto ci si appoggia sopra.",
          "done_when": "Si apre una pagina nera con scritto il titolo del gioco.",
          "notes": ""
        }
      ]
    }
  ],
  "adult": [
    { "text": "Installare Node.js sul computer.", "status": "pending" }
  ],
  "later": ["Modalità a due giocatori."],
  "concepts": [],
  "log": [
    { "date": "2026-12-01", "text": "Piano approvato. Si parte." }
  ]
};
```

Fields:

| Field | Meaning |
|---|---|
| `language` | Language of the dashboard's own labels: `it` or `en`. Other languages fall back to English labels; the texts in this file are shown as written. |
| `updated` | Date of the last change, `YYYY-MM-DD`. |
| `apprentice` | `true` or `false`. See the apprentice section of SKILL.md. |
| `developer.name` | A nickname only. Never a surname or any other personal detail. |
| `next` | One sentence: what happens next. Shown prominently. |
| `stack[]` | One entry per chosen tool: `name`, `version`, `role`, `why`, `url` (https). |
| `assumptions[]` | `text` and `why` for each confirmed assumption. |
| `milestones[].tasks[].model` | `haiku`, `sonnet` or `opus`. |
| `milestones[].tasks[].effort` | `low`, `medium`, `high`, `xhigh` or `max`. |
| `milestones[].tasks[].status` | `todo`, `doing`, `done` or `blocked`. |
| `milestones[].tasks[].why_model` | One plain sentence: why this helper and this effort. |
| `milestones[].tasks[].done_when` | One plain sentence: what the developer will see when it works. |
| `milestones[].tasks[].notes` | What changed along the way: a retry, a model or effort change, a surprise. |
| `milestones[].tasks[].minutes`, `.tokens` | Optional, written when a task is done: how long its subagent ran and how many tokens it used, as the session reported them. |
| `milestones[].tasks[].attempts` | Optional: how many times the task was run before it passed. Absent means once. |
| `plan_version` | Optional: 1 for the first plan, raised by each approved optimisation pass. |
| `adult[]` | Steps that need an adult: `text`, and `status` `pending` or `ok`. |
| `later[]` | Ideas kept for a later version. |
| `concepts[]` | Apprentice mode: `name`, `explained`, and the `task` where it came up. |
| `log[]` | Short diary entries: `date` and `text`. Add newest last. |

Every text in this file is for the developer: plain words, their language, one or
two sentences. Technical detail belongs in the technical sheet of `PLAN.md`, linked
by the task id.

A stage's state is not stored: the dashboard works it out from its tasks.

When to change the file:

| Moment | Change |
|---|---|
| A task starts | Its `status` becomes `doing`; update `next` and `updated` |
| A task is verified | `status` becomes `done`; add a `log` line; update `next`; record the subagent's duration and tokens when the session reported them |
| A task is stuck | `status` becomes `blocked`; say why in `notes` |
| A model or effort is changed | Change the fields and say why in `notes` |
| The plan changes | Add, change or remove tasks; add a `log` line |
| An adult says yes | That `adult` entry becomes `ok` |
| A concept is explained | Add it to `concepts` |

In the commands below, `<skill>` stands for this skill's folder, the one that
contains `SKILL.md`.

Create the file by writing it whole, then check it. When Node.js is available:

```
node "<skill>/scripts/check_progress.mjs" game-plan/progress.js
```

It catches broken JSON and missing fields before the developer sees an empty page,
and it prints where the project stands.

For the changes in the table above, use the update script instead of editing JSON
by hand. It sets `updated`, keeps the file valid and runs the check. Every command
starts the same way:

```
node "<skill>/scripts/update_progress.mjs" game-plan/progress.js <command>
```

| `<command>` | Effect |
|---|---|
| `task T2.1 doing --next "Poi Opus lavora sugli urti."` | Start a task |
| `task T2.1 done --ms 128353 --tokens 125621 --log "Gli asteroidi arrivano." --next "Ora tocca agli urti."` | Finish a task, with a diary line and what its subagent cost. `--ms` takes the duration exactly as the completion notice gives it; `--minutes` also works |
| `measure T1.2 --ms 633771 --tokens 189864` | Record the cost of a task that is already done |
| `task T2.2 blocked --note "Il kart attraversa la pista quando va veloce."` | Mark a task as stuck; the note is required |
| `assign T2.2 opus xhigh --note "Due tentativi non sono bastati: ci pensa più a lungo."` | Change model or effort; the note is required |
| `concept "Collisione" "Quando due cose del gioco si toccano." --task T2.2` | Record a concept (apprentice mode) |
| `adult 1 ok` | An adult approved the first item of the list |
| `apprentice off` | Switch apprentice mode (`on` or `off`) |
| `next "Sonnet aggiunge i suoni."` | Change only the "next" sentence |
| `log "Abbiamo deciso di aggiungere un secondo livello."` | Add a diary line |
| `add T2 T2.4 "Pausa automatica" sonnet medium --why "…" --done "…" --after T2.2` | Add a task to a stage (`--why` and `--done` are required; `--note` and `--log` are optional) |
| `later "Un boss finale."` | Keep an idea for a later version |
| `task T2.3 done --attempts 2 --ms … --tokens …` | Also record that the task needed a second attempt |
| `edit T4.2 --title "Il menu con i comandi" --why "…" --done "…"` | Reword an open task, keeping its id. Refused for a finished task, like `assign` |
| `revise --log "Piano versione 2: due missioni unite, una spostata prima."` | Mark an approved optimisation pass: raises the plan version and writes the diary line |

**Spent and forecast.** The check script and the dashboard both show what the
finished tasks cost and a forecast for the rest, as a range of time and of tokens.
The forecast adds up a typical range per task for each model (the table is in the
model guide). Once a project has three measured tasks for a model, that model's
range comes from the project itself, so the forecast improves as the game is built.
It counts the subagents only: the main session's own work is extra, and nobody
should read the range as a promise.

Removing or rewording tasks, and adding stages, is done by editing the file,
followed by the check. Without Node.js, edit the file with care and open the dashboard to confirm it
still shows the plan.

## 3. The section added to the project's `CLAUDE.md`

Create `CLAUDE.md` in the project root if there is none, or append this section if
there is one. It keeps every later session and every subagent consistent, even when
this skill is not loaded.

```markdown
## Game plan

This project is run with the `game-plan` skill.

- The developer is about twelve and is the director of this game. Everything said or
  shown to them is in <language>, in plain words, short. Code, commits and technical
  notes are professional.
- The plan is `game-plan/PLAN.md`. Progress lives in `game-plan/progress.js` and is
  shown by `game-plan/dashboard.html`.
- When a task from the plan is delegated to a subagent, run that subagent on the
  model and the effort written for the task in the plan.
- A task is finished only when its acceptance check has been run and passed. Then
  update `game-plan/progress.js` and commit.
- Ask an adult before installing software, creating accounts, publishing, paying,
  adding online features, or downloading assets from a site not already in
  `CREDITS.md`.

### Stack
<component, exact version, one line of version-specific warnings>

### Commands
<dev, check, build. Before the project is scaffolded write "defined by T1.1"; the
scaffolding task replaces this with the real commands>

### Conventions
<the parts of the quality bar that apply to this stack>
```

## 4. The brief for a subagent

A subagent knows only what the brief says. Write it as for a capable colleague who
has never seen the project. Start it with the Agent tool, passing the task's `model`
and `effort` from the plan.

Three things a subagent does not have unless the brief gives them:

- **The project's rules.** It may not load the project's `CLAUDE.md` by itself, so
  the brief names the files to read first, by absolute path.
- **A browser.** It can run commands and tests but usually cannot see the game.
  Ask it to say plainly what it could not check on screen; that part of the
  verification is the main session's.
- **The design decisions made so far.** Point it at the architecture note and at the
  entity that is the pattern to follow, and pass on what the previous task's report
  said the next one needs to know.

```
You are implementing one task in a browser game project at <absolute path> (work
only inside that folder and use absolute paths).

Task <id>: <technical title>

Goal: <one or two sentences: what must exist when you finish, what it is for, and
what will be built on it next>

Context: read these before starting: <absolute paths: CLAUDE.md, the architecture
note, the task's entry in PLAN.md, the files this task builds on>.
Stack: <libraries with exact versions; what must not be installed>.

Scope: <files to create or change>. Do not change anything else. Do not touch the
game-plan/ folder and do not commit: the main session commits after verifying. If
you believe something outside this scope must change, stop and report it instead.

Spec: <the precise description from the technical sheet>

Acceptance (run these yourself and report the results): <the commands that must
pass; the tests that must exist; any server you start must be stopped again>

Conventions: follow CLAUDE.md. Tunable numbers go in config.js. Identifiers in
English; comments in <language>, explaining why. Tests never depend on chance or on
real time (pass in a fixed random source and a fixed clock) nor on today's tuning
values (pass their own numbers), so they pass every time and a later tuning task
does not break them. A test that pins the exact shape of shared state may be updated
where your new field requires it; say so in the report.

Library notes: <version-specific facts from the research, with the docs link, for
example "Phaser 4: the v3 pipeline API no longer exists">. When unsure about an API,
read the documentation for this exact version instead of relying on memory.

When you finish, report (under 250 words): the files you created or changed; how
you verified each acceptance point (command and result); what you could not check
without a browser; what the next task needs to know; anything uncertain or left
out; and any number in config.js that a beginner could safely change to see an
effect.

Do not write explanations for the developer. The main session does that.
```

A review task gets a different brief. Its job is to read, not to build:

```
You are reviewing stage <n> of a browser game project at <absolute path>.

Goal: read everything built in this stage with fresh eyes before more code is
stacked on it. <What the stage delivered, and what the next stage will add.>
Problems that would mislead the next agents, or that get more expensive once they
build on top, are the ones worth finding now.

Context: read first: <CLAUDE.md, the architecture note, the plan's technical sheet,
the quality bar's review checklist>; then every source and test file.

What to do about what you find:
- Fix defects that are small and unambiguous (a wrong comment, a missing cleanup, a
  mismatch between the note and the code, a missing or fragile test). Keep each fix
  minimal and keep the design.
- Do not redesign, add features or start the next stage. For anything larger or
  debatable, change nothing and describe it as a proposed task: what, why, where,
  rough size.
- Do not touch the game-plan/ folder and do not commit.

Acceptance: <the check command> passes after your fixes.

Report (under 400 words): a one-line verdict on whether the next stage can safely
build on this code; what you fixed, most serious first; what you propose, most
serious first; what you could not verify. An honest list of problems is more useful
than reassurance, and "nothing serious found" is a fine answer when it is true.
```

After a review, the main session decides every proposal and writes the decision in
`PLAN.md`: folded into an upcoming task's spec, a new task with its own model and
effort, or the "later" list. Tell the developer in two sentences what the review
found and what changes in the plan.

## 5. The report to the developer after a task

Three short parts, in their language:

1. **What is new**, in terms of the screen.
2. **Try it**: one action they can take right now.
3. **What comes next**, and who will do it.

> **Fatto: l'astronave si muove.** Con le frecce si inclina e gira, e lo spazio
> intorno scorre.
> **Prova:** tieni premuta la freccia sinistra e guarda come si piega.
> **Adesso:** Sonnet aggiunge gli asteroidi.

Keep failures and corrections in the report when they happened: *"La prima volta
l'astronave usciva dallo schermo. L'abbiamo fatto sistemare e adesso torna indietro
da sola."*

## 6. Concept cards and challenges (apprentice mode)

Only when `apprentice` is `true`. At most one card per task, and only when the task
really introduced an idea worth knowing. Skipping is better than forcing.

A card has four lines:

> **Cosa hai scoperto: il game loop**
> È il cuore del gioco: un giro che si ripete circa 60 volte al secondo.
> A ogni giro controlla i tasti, muove tutto e ridisegna lo schermo.
> Lo trovi in `src/main.js`, nella funzione `tick`.

Add the concept to `concepts` in `progress.js` so the dashboard shows it.

A challenge is optional and always safe: change one number, colour or text in
`config.js` and see what happens. Ask for a prediction first, because guessing and
then checking is how the idea sticks.

> **Sfida, se ti va:** in `src/config.js` cambia `SHIP_TURN_SPEED` da 2 a 6.
> Prima di provare: secondo te cosa succede?

Never make progress wait for a challenge. If their change breaks something, help
them undo it and treat it as a find, not a mistake.

## 7. The second plan (after an optimisation pass)

What the developer and the adult approve is a short document about the difference,
not the whole plan again. In plan mode it goes in the plan file; otherwise it is
shown in chat. Headings in Italian here; in English: "What we learned in stage 1",
"What changes", "How much work is left", "The stages that are left".

```markdown
# <Titolo del gioco> — piano, versione 2

## Cosa abbiamo imparato nella tappa 1
- <three or four plain sentences: what worked, what surprised us>

## Cosa cambia
| Missione | Prima | Adesso | Perché |
|---|---|---|---|
| T3.2 e T3.3 | Due missioni di Sonnet | Una missione sola | Sono piccole e toccano gli stessi file |

Tutto il resto resta com'era.

## Quanto lavoro resta
| | Prima | Adesso |
|---|---|---|
| Missioni | 14 | 13 |
| Tempo degli aiutanti | circa … | circa … |
| Token (per l'adulto) | circa … | circa … |

## Le tappe che restano
<the stage tables of the first plan's format, only for stages not finished>

---

## Scheda tecnica, versione 2

### Evidence
<the measurements in short, the review's verdict and decisions, what the developer
said after playing>

### Changes
<for each changed task: old and new model and effort with the three scores, and
what changes in its spec>
```

"Prima" and "Adesso" in the forecast are the ranges the check script printed before
and after the change. When the pass finds nothing to change, the document says so
in two sentences and shows the forecast once: there is nothing to approve.

After approval:

- `PLAN.md`: replace the tables and entries of the changed stages, and add the
  version to a `### Plan history` list at the top of the technical sheet (version,
  date, one line of evidence, one line per change). Finished stages stay as they
  were written.
- `progress.js`: change the open tasks with the update script's `add`, `edit` and
  `assign`; they refuse finished tasks, which keeps the rule below. Then
  `revise --log "Piano versione 2: <what changes, in plain words>"` raises
  `plan_version` and writes the diary line. The dashboard shows the version.
- Ids: finished tasks never change. A new task gets a new id. A merged task keeps
  the id of the first of the two; the other id is retired, not reused.
