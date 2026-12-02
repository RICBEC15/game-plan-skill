# game-plan

Una skill per Claude Code che trasforma l'idea di un gioco per browser (HTML,
JavaScript, 2D o 3D) in un piano approvato, una dashboard grafica e un gioco finito,
lavorando con uno sviluppatore di circa 12 anni.

Parla con il ragazzo in modo semplice. Il codice e le istruzioni tecniche restano
professionali.

**Il manuale completo è `manuale.html`**: si apre con un doppio clic, funziona senza
internet, e ha una parte per chi crea il gioco e una per l'adulto (installazione,
sicurezza, tempi e costi, problemi e soluzioni). Questo README ne è il riassunto.

## Cosa fa

1. **Capisce l'idea** con poche domande sul gioco (mai sulla tecnologia).
2. **Dichiara le assunzioni**, spiega il perché di ognuna e chiede conferma.
3. **Cerca sul web** librerie e strumenti aggiornati, li propone con il motivo della
   scelta e un'alternativa, e chiede conferma.
4. **Scrive il piano** a tappe. Ogni sub-task ha il modello (Haiku, Sonnet, Opus),
   l'effort, il perché e "come capisco che funziona".
5. **Chiede l'approvazione** (in modalità plan usa la schermata di approvazione).
6. **Crea la dashboard** nella cartella del gioco.
7. **Costruisce il gioco** una missione alla volta, affidando ogni sub-task a un
   subagent con il modello e l'effort scritti nel piano, e controllando ogni risultato.

## Come si usa

Apri Claude Code nella cartella del gioco (vuota va benissimo) e scrivi:

| Comando | Cosa succede |
|---|---|
| `/game-plan voglio fare un gioco dove…` | Parte un nuovo piano |
| `/game-plan` da solo | Propone cosa fare: riprendere il gioco, il giro guidato, lo stato. In una cartella senza gioco propone per primo il giro guidato |
| `/game-plan continua` | Riprende dal punto in cui eravate |
| `/game-plan tutorial` | Il giro guidato: sei passi brevi per vedere cosa sa fare la skill. Non costruisce e non cambia niente |
| `/game-plan stato` | Dice a che punto siete e apre la dashboard |
| `/game-plan ottimizza` | Tra una tappa e l'altra, propone una nuova versione del piano basata sulle prove |
| `/game-plan manuale` | Apre il manuale |
| `/game-plan apprendista off` | Spegne spiegazioni e sfide |
| `/game-plan apprendista on` | Le riaccende |

La skill parte anche da sola quando si parla di un'idea di gioco, senza il comando.

Per il piano conviene entrare in modalità plan: la skill la usa per tutte le fasi
che non scrivono file (domande, ricerca, piano) e scrive nel progetto solo dopo
l'approvazione.

## Apprendista

Con l'apprendista **acceso**, dopo una missione che introduce un'idea nuova arriva
una scheda di quattro righe ("Cosa hai scoperto: il game loop…") e, quando ha senso,
una piccola sfida facoltativa: cambiare un numero in `config.js` e vedere cosa
succede. Le scoperte compaiono nella dashboard.

Con l'apprendista **spento** restano solo i resoconti brevi: cosa c'è di nuovo, come
provarlo, cosa viene dopo. La qualità del codice non cambia.

## Idee nuove e richieste migliori

Quando il ragazzo propone una modifica, la skill gli risponde prima di toccare il
piano: ripete l'idea in una frase, spiega cosa cambia **per chi gioca**, **per il
gioco che c'è già** e **per il lavoro** (missioni in più e differenza nella
previsione, calcolata dallo script), propone al massimo due miglioramenti ognuno con
il suo perché, e lascia a lui la scelta. Se l'idea va bene così lo dice, senza
inventare correzioni. Una modifica piccola riceve una frase sola. Questo vale sempre,
anche con l'apprendista spento.

Con l'apprendista acceso arrivano anche i consigli su **come chiedere**: una
richiesta completa dice cosa, quando, quanto, cosa resta uguale e come capire che
funziona. Il consiglio arriva dopo che il lavoro è partito, mai al posto del lavoro,
uno per volta e non a ogni richiesta. Le regole stanno in `references/coaching.md`.

## Il giro guidato

Lanciata senza parametri, la skill propone un giro guidato in sei passi: il regista
e lo studio, le domande, la squadra e il piano, la dashboard (ne mostra una vera,
con il gioco di esempio), la costruzione, l'apprendista e i comandi. Un passo per
messaggio, con la scelta di andare avanti, saltare alla fine o fermarsi. Non
costruisce e non scrive niente. Il copione sta in `references/tutorial.md`.

## La dashboard

Nella cartella del gioco viene creata la cartella `game-plan/`:

| File | A cosa serve |
|---|---|
| `dashboard.html` | La pagina. Doppio clic per aprirla; funziona senza internet e si aggiorna da sola mentre resta aperta |
| `progress.js` | I dati: tappe, missioni, stato, modello, effort, attrezzi, decisioni, diario |
| `PLAN.md` | Il piano approvato, con la scheda tecnica per adulti e agenti |

Se nella sessione è disponibile la pubblicazione di Artifact, la skill propone anche
un link privato su claude.ai, comodo per seguire l'avanzamento da un telefono. Lo
aggiorna alla fine di ogni tappa.

## Modelli ed effort

| Tipo di sub-task | Modello | Effort |
|---|---|---|
| Piccolo e chiaro: costanti, testi, elenchi, regolazioni | Haiku | low |
| Funzionalità normali: comandi, menu, suoni, un livello | Sonnet | medium |
| Più file, difficile da verificare | Sonnet | high |
| Architettura, game loop, fisica, matematica 3D, shader, prestazioni, bug difficili, revisioni | Opus | high |

La regola completa, con le tre domande che decidono il modello e cosa fare quando la
scelta si rivela sbagliata, è in `references/model-effort-guide.md`.

## Previsione di tempo e token

Il piano dice, prima dell'approvazione, quanto lavoreranno gli aiutanti e quanti
token serviranno. Durante la costruzione viene registrato il tempo e il consumo
reale di ogni missione; la dashboard, nel riquadro "Tempo e token", mostra quanto è
stato speso e quanto manca per finire la tappa e tutto il gioco. La stima è una
forbice, parte dai valori tipici misurati e, dopo tre missioni misurate per un
modello, usa i tempi del progetto stesso. Conta solo il lavoro dei subagent.

## Una prova reale

Il 1 dicembre 2026 la skill ha costruito da zero un gioco completo, "Meteore e
Stelle" (una navicella schiva le meteore e raccoglie stelle; canvas 2D, nessuna
libreria): 3 tappe, 11 missioni, 158 test automatici.

| Modello | Missioni | Tempo dei subagent | Token dei subagent |
|---|---|---|---|
| Haiku (effort basso) | 1 | meno di 1 minuto | circa 0,1 milioni |
| Sonnet (effort medio o alto) | 7 | circa 19 minuti | circa 0,9 milioni |
| Opus (effort alto) | 3 | circa 22 minuti | circa 0,55 milioni |
| **Totale** | **11** | **circa 42 minuti** | **circa 1,5 milioni** |

A questi si aggiunge il lavoro della sessione principale, che scrive i brief,
controlla ogni risultato nel browser e aggiorna la dashboard.

Lo stesso giorno è stata costruita anche la prima tappa di un gioco 3D con librerie
vere, "Biglia tra i Ghiacci" (Three.js, Rapier, Vite), partendo da un piano
approvato in modalità plan: 5 missioni (3 Sonnet, 2 Opus), circa 32 minuti di lavoro
dei subagent, circa 0,8 milioni di token, 81 test. La revisione di Opus ha misurato
che nel motore fisico l'attrito non rallenta una biglia che rotola, e questo ha
cambiato il piano della tappa successiva prima che qualcuno ci costruisse sopra.

Cosa ha insegnato la prova, ora scritto nella skill:

- **Il controllo della sessione principale serve davvero.** Un test falliva una
  volta su cinque e due subagent lo avevano dato per buono. L'ha trovato la verifica.
- **Le revisioni di Opus rendono.** Non hanno trovato errori nel gioco, ma test
  fragili, commenti superati e sei miglioramenti da fare più avanti.
- **Haiku va bene per modifiche esatte**, con una tabella di valori. Si è fermato da
  solo quando un controllo non passava, invece di aggirarlo.
- **Ogni subagent ha un costo fisso di avvio**: le missioni minuscole conviene
  raggrupparle o farle fare alla sessione principale.
- **Una missione Opus può durare una decina di minuti**: va detto al ragazzo, e
  l'attesa va riempita.

## Il secondo piano

Finita la prima tappa la skill propone di ottimizzare il resto del piano, e lo si
può chiedere tra due tappe con `/game-plan ottimizza`. Raccoglie le prove (tempi e
token misurati, tentativi, esito della revisione, osservazioni del ragazzo),
riscrive solo le missioni non ancora iniziate, mostra cosa cambia e perché con la
previsione di prima e di adesso, e chiede una nuova approvazione. Se le prove non
giustificano cambi, lo dice e lascia il piano com'è.

## Quando serve un adulto

La skill si ferma e chiede un adulto prima di: installare programmi, creare account,
pubblicare online, spendere soldi, aggiungere funzioni online o multiplayer,
scaricare file da siti non ancora usati nel progetto. Al ragazzo chiede solo un
soprannome.

## Installazione

La skill va nella cartella delle skill di Claude Code, in modo che esista il file
`~/.claude/skills/game-plan/SKILL.md`. Serve **git**.

**macOS e Linux**

```bash
git clone https://github.com/RICBEC15/game-plan-skill.git ~/.claude/skills/game-plan
```

**Windows (PowerShell)**

```powershell
git clone https://github.com/RICBEC15/game-plan-skill.git "$env:USERPROFILE\.claude\skills\game-plan"
```

Poi apri una **nuova** sessione di Claude Code: la skill compare come `/game-plan`.

### Solo per un progetto

Per avere la skill in un solo progetto invece che ovunque, clonala dentro il
progetto:

```bash
git clone https://github.com/RICBEC15/game-plan-skill.git .claude/skills/game-plan
```

### Aggiornare

```bash
git -C ~/.claude/skills/game-plan pull
```

Su Windows: `git -C "$env:USERPROFILE\.claude\skills\game-plan" pull`.

### Senza git

Scarica lo zip da GitHub (**Code → Download ZIP**), estrailo e rinomina la cartella
in `game-plan`, in modo che esista `~/.claude/skills/game-plan/SKILL.md`
(su Windows `%USERPROFILE%\.claude\skills\game-plan\SKILL.md`).

### Disinstallare

Cancella la cartella `~/.claude/skills/game-plan`.

### Requisiti

Facoltativi ma consigliati: **Node.js** (serve agli script della skill e alla
maggior parte dei giochi) e **git** (è il tasto "annulla" del progetto).

## Com'è fatta

```
game-plan/
├── manuale.html                    il manuale per le persone (non lo legge Claude)
├── SKILL.md                        il flusso di lavoro
├── references/
│   ├── kid-language.md             come parlare con uno sviluppatore di 12 anni
│   ├── research-playbook.md        come cercare e valutare librerie e strumenti
│   ├── model-effort-guide.md       come scegliere modello ed effort
│   ├── plan-format.md              formato di piano, dati, brief e resoconti
│   ├── quality-bar.md              standard di qualità del codice
│   ├── coaching.md                 come rispondere a un'idea e come aiutare a chiedere bene
│   └── tutorial.md                 il copione del giro guidato
├── assets/
│   ├── dashboard.html              la pagina della dashboard (con ?data=file.js mostra un altro file di dati)
│   └── progress.example.js         un esempio completo di dati
└── scripts/
    ├── check_progress.mjs          controlla progress.js e riassume lo stato
    ├── update_progress.mjs         aggiorna stato, modello, effort, diario, apprendista
    ├── serve_dashboard.mjs         mostra la dashboard su http://localhost (solo questo PC)
    └── npm_facts.mjs               versione, data, licenza e compatibilità delle librerie, lette oggi
```

Per adattarla: il tono sta in `kid-language.md`, le regole sui modelli in
`model-effort-guide.md`, gli standard del codice in `quality-bar.md`, il modo di
rispondere alle idee in `coaching.md`, i passi del giro guidato in `tutorial.md`. La mappa delle
librerie in `research-playbook.md` è una fotografia del 1 dicembre 2026: la skill
verifica comunque tutto sul web a ogni piano.
