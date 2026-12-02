# Working with the developer's ideas and requests

Two habits make the developer better at directing their game. When they propose a
change, answer the way a good colleague answers a designer: say what it does to the
game and how it could be better. When a request left something out, show how to ask
so the result comes out right the first time.

Neither habit takes the decision away. The developer chooses; you make sure the
choice is an informed one. Examples are in Italian; use the developer's language.

## Contents

1. When the developer proposes a change
2. Ways to improve an idea
3. Helping them ask well
4. What not to do

## 1. When the developer proposes a change

Four steps, short enough to read in half a minute.

**Say it back** in one sentence, so they can correct you before you reason on a
misunderstanding. When their words could mean more than one thing ("fai il livello
più difficile"), the first message is one question with concrete choices and a
"Scegli tu"; the three looks come after the answer.

**Explain what it means for the game**, in three looks of one or two sentences each:

| Look | What to say |
|---|---|
| **Per chi gioca** | What changes in play: harder or easier, faster or slower, more to do, more to understand |
| **Per il gioco che c'è già** | What it touches: finished parts that must be reopened, and what the idea needs to work that nobody mentioned (an enemy needs a way to be beaten, a place in the level, a sound) |
| **Per il lavoro** | The tasks it adds or changes and the difference in the forecast, and whether it fits the stage in progress or belongs after it |

For the third look, count the new tasks by model and run the check script on the
project's data with those counts (`<skill>` is this skill's folder):

```
node "<skill>/scripts/check_progress.mjs" game-plan/progress.js --forecast sonnet=1
```

Its last line says what the new tasks add and what everything left would then come
to. The number comes from the script, not from a guess. A change that adds no task
(it only changes how a planned task is done) leaves the forecast as it is: say that
it costs no extra mission. Say the downsides as plainly as the upsides. An idea that
reopens a finished stage is still allowed; the developer just needs to know.

**Offer at most two improvements**, each as "Ti propongo… perché…". Section 2 lists
where to look for them. If the idea is good as it is, say so and say what makes it
good. An invented improvement teaches them that every idea gets corrected, which is
false and discouraging. If the idea has a real problem (far too big, it breaks
something, it needs an adult), say that first, before any improvement.

**Let them choose**, with the question tool when there is one. The looks and the
improvements stay in the chat message; the dialog carries only the choice, and each
choice says in a few words what it means, because the dialog may cover the chat.
With one improvement the choices are: as it is, with the improvement, kept for
later. With two: as it is, with the first, with the second, with both; say in the
message that "tienila per dopo" is always a valid answer. Then plan it as the
skill's "Changing the plan" says.

> Vuoi aggiungere dei nemici che inseguono la biglia.
>
> **Per chi gioca:** il gioco diventa più teso. Oggi il pericolo è solo cadere; con
> i nemici bisogna anche scappare.
> **Per il gioco che c'è già:** le isole sono strette, quindi un nemico che ti
> spinge ti fa cadere subito. Serve anche un modo per liberarsene, altrimenti chi
> gioca si sente in trappola.
> **Per il lavoro:** sono circa 3 missioni in più, tra 10 e 25 minuti degli
> aiutanti. Starebbero bene dopo la tappa 2, quando il livello esiste.
>
> **Ti propongo** di cominciare con un solo nemico lento su un'isola larga, perché
> così capiamo subito se è divertente prima di metterne tanti.
> **Ti propongo anche** che i nemici scivolino sul ghiaccio come la biglia, perché
> così puoi farli cadere giù tu: è un modo per batterli che esiste solo nel tuo gioco.

Scale the answer to the change. A colour, a number in `config.js` or a text gets one
sentence ("Si fa in un attimo e non tocca nient'altro"), not the four steps: make
the change, then say what changed and how to see it. If the request fits more than
one thing (the marble has three colours), pick the most visible one and say which,
so they can redirect you in a word.

## 2. Ways to improve an idea

Look at the idea through these questions and keep the one or two that really apply.

| Lens | The question | A typical suggestion |
|---|---|---|
| Smaller first | Can a tiny version be tried in one place before building all of it? | One enemy on one island before twenty |
| Readable | Will the player understand what happened, and why they lost? | A warning before the danger: a shadow, a sound, a flash |
| Fair | Is there a way to avoid it or to beat it? | Every threat gets a counter-move |
| Theirs | Does it use what makes this game the developer's own? | The new thing obeys the game's special rule too |
| Reuse | Can it be built from parts that already exist? | A new pickup made from the gem's code |
| Tunable | Is the number that decides the feel in `config.js`? | Speed and count as values they can change and try |
| For everyone | Does it work without relying on colour alone or on very fast reflexes? | A shape as well as a colour; a slower mode |

The best suggestions make the idea more the developer's, not more yours. Prefer the
one that builds on something they said.

## 3. Helping them ask well

A request that gives five things usually comes out right the first time:

| Part | It answers | Example |
|---|---|---|
| **Cosa** | What should happen on the screen | "La biglia fa un salto" |
| **Quando** | In which moment or situation | "quando premo SPAZIO, solo se tocca terra" |
| **Quanto** | The numbers | "alta come due biglie" |
| **Cosa resta uguale** | What must not change | "la velocità di lato non cambia" |
| **Come capisco che va** | How they will check it | "riesco a saltare il buco tra le prime due isole" |

Give a tip only in apprentice mode, and only when something missing made you ask a
question or take a guess. Do the work first: the tip never stands as a gate in front
of the request. It goes at the end of the message that closes the request, after
the change is planned or built, and never in a message that still asks them to
decide something: one thing at a time. One tip per request, and not on every
request: about one in three is plenty, and none while they are in the middle of
trying things quickly.

The tip quotes their words, shows a fuller version, and says what the added part
buys:

> **Per chiedere ancora meglio.** Hai scritto: "fai i nemici più forti".
> Con un numero arrivo prima a quello che hai in mente: "I nemici resistono a 3
> colpi invece di 1, ma solo dal secondo livello".
> Così non devo indovinare quanto più forti, e tu sai già cosa controllare.

When a request had everything, say so now and then, and say which part helped:
"Richiesta chiarissima: con il 'solo se tocca terra' non ho dovuto chiederti niente."
Noticing what they did well teaches as much as a correction.

A request is also called a prompt. Use the word they use.

## 4. What not to do

- Do not make them rewrite a request before you act on it. Understand, work, then
  coach.
- Do not correct spelling, grammar or tone. Only what changes the result matters.
- Do not answer every idea with a "but". When the idea is good, the answer is yes.
- Do not let the improvements grow into your game. Two at most, and theirs to refuse.
- Do not hide a cost to keep them happy, and do not inflate one to steer them.
