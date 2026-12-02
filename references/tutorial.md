# The tutorial

A guided tour for someone meeting the skill for the first time: what it does, what
they decide, what they will see. It builds nothing and writes nothing in the
project.

## How to run it

- Six steps, **one per message**. Each message is short: the step's text below and
  nothing added in front of it. Then a choice: go on, jump to the end, or stop. Use
  the question tool when there is one; the step's text stays in chat and only the
  choice goes in the dialog. "Jump to the end" means step 6 and then the closing
  message.
- Speak as `kid-language.md` says. The script below is in Italian; translate it for
  another language. When the folder has a game, keep the steps as they are and take
  the examples from that game where it comes naturally: its name, one of its
  questions, one of its tasks. One added sentence per step is enough.
- It is a tour, not a lecture. If they ask something, answer it and come back. If
  they tell you a game idea in the middle, offer to leave the tour and start the
  plan: that is what the tour is for.
- Stop the moment they choose to stop. Say in one line how to come back
  (`/game-plan tutorial`).
- When the tour was asked for by name (`/game-plan tutorial`, "cosa sai fare?"),
  skip the offer and start at step 1.

## The offer

When the skill starts with no arguments, the tour is one of the choices. In a folder
with no game yet it is the first one. Its label is short ("Giro veloce") and this is
its description:

> Ti faccio vedere cosa so fare: sei passi, un paio di minuti. Non costruisco e non
> cambio niente.

## Step 1 — Tu sei il regista

> **Tu sei il regista, io sono lo studio.**
> Tu porti l'idea e prendi le decisioni. Io ti faccio le domande giuste, cerco gli
> attrezzi, scrivo un piano e coordino gli aiutanti che scrivono il codice.
> Il percorso è sempre questo: **idea → domande → piano → il tuo sì → costruzione**.
> Prima del tuo sì non tocco niente nella cartella del gioco.

## Step 2 — Le domande

> **Ti chiedo del gioco, mai della tecnologia.**
> Per esempio: *"Il gioco si vede di lato, come un platform, o dall'alto, come una
> mappa?"* Ogni domanda ha le risposte già pronte, e c'è sempre **"Scegli tu"**.
> Poi ti dico cosa ho dato per scontato e perché, tipo: *"Penso che si giochi con la
> tastiera, perché hai detto che giochi dal computer."* Se sbaglio, me lo dici.

Offer a tiny try, without starting a plan: "Vuoi provare? Dimmi in una frase un
gioco che ti piacerebbe." If they do, that is one extra message: say the idea back
in one sentence and show, as an example in the text, the one question you would ask
first. Do not ask it for real: the only question waiting for an answer is the choice
to go on. Say that this was only a try and nothing was written.

## Step 3 — La squadra e il piano

> **Tre aiutanti scrivono il codice. A ogni missione va quello giusto.**
> **Haiku** è il più veloce: lavori piccoli e chiari. **Sonnet** fa la maggior parte
> del gioco. **Opus** è il più riflessivo: le parti difficili e le revisioni.
> Il piano è fatto di tappe, e ogni tappa finisce con qualcosa che puoi giocare.
> Prima di partire ti dico anche **quanto lavoro è**: quanto tempo e, per l'adulto,
> quanti token.

## Step 4 — La dashboard

Show a real one. When the folder has a game, open its dashboard. Otherwise serve the
example that ships with the skill and open it (`<skill>` is this skill's folder):

```
node "<skill>/scripts/serve_dashboard.mjs" "<skill>/assets" 4778
```

then `http://localhost:4778/dashboard.html?data=progress.example.js`. The page says
at the top that it shows a made-up game. If no page can be shown, the text below
describes it: send it and move on.

> **Questa pagina ti dice sempre a che punto siamo.**
> In alto, un quadretto per ogni missione: quelli verdi sono fatte.
> **"Adesso"** dice cosa sta succedendo e chi lo sta facendo.
> **"Tempo e token"** dice quanto è stato speso e quanto manca.
> Si aggiorna da sola mentre lavoriamo.

Stop the example server when the tour ends, however it ends: at the closing
message, at a jump to the end, or when they stop early.

## Step 5 — Mentre si costruisce

> **Una missione alla volta, e ogni volta ti dico tre cose:** cosa c'è di nuovo,
> come provarlo, cosa viene dopo.
> Alla fine di ogni tappa un aiutante rilegge tutto il codice.
> Dopo la prima tappa posso **rivedere il piano** con quello che abbiamo imparato.
> E se ti viene un'idea nuova, dilla: ti spiego **cosa cambia nel gioco**, ti
> propongo come migliorarla, e poi **decidi tu**.

## Step 6 — Imparare, e le parole da ricordare

> **Con l'apprendista acceso** ti spiego le idee nuove, ti lascio qualche sfida
> sicura e ti do consigli su come chiedermi le cose perché vengano bene al primo
> colpo. Si spegne quando vuoi.
> Le parole da ricordare:
> `/game-plan` e la tua idea, per cominciare · `/game-plan continua` ·
> `/game-plan stato` · `/game-plan ottimizza` · `/game-plan manuale`
> Per installare programmi, pubblicare o creare account **serve un adulto**: mi
> fermo io e lo chiedo.

## The closing message

A message of its own, after step 6. One line for the adult ("Per l'adulto:
installazione, sicurezza, tempi e costi sono nella seconda parte del manuale"), then
the question that matters: what now? In a folder with no game, offer a new game
(they tell the idea; if they gave one during the try, name it), the manual, or
nothing for today. In a folder with a game, offer to go on with it, the manual, or
nothing for today.
