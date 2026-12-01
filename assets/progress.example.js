window.GAME_PLAN = {
  "schema": 1,
  "language": "it",
  "updated": "2026-12-01",
  "apprentice": true,
  "game": {
    "title": "Asteroidi Fuggitivi",
    "pitch": "Guidi un'astronave in 3D dentro una pioggia di asteroidi e resisti il più a lungo possibile."
  },
  "developer": {
    "name": "Pixel"
  },
  "next": "Quando gli asteroidi arrivano, Opus insegna al gioco a capire quando ti colpiscono.",
  "stack": [
    {
      "name": "Three.js",
      "version": "0.187.0",
      "role": "Disegna il mondo 3D: astronave, asteroidi, stelle.",
      "why": "È il più usato per il 3D nel browser: troviamo esempi per quasi tutto.",
      "url": "https://threejs.org"
    },
    {
      "name": "Vite",
      "version": "8.3.8",
      "role": "Fa partire il gioco sul computer e lo ricarica da solo a ogni modifica.",
      "why": "Vedi subito il risultato di ogni cambiamento, senza premere niente.",
      "url": "https://vite.dev"
    },
    {
      "name": "Howler.js",
      "version": "2.2.4",
      "role": "Fa suonare esplosioni e musica.",
      "why": "Funziona allo stesso modo su tutti i browser e si impara in fretta.",
      "url": "https://howlerjs.com"
    },
    {
      "name": "lil-gui",
      "version": "0.21.0",
      "role": "Un pannello con le manopole per cambiare velocità e colori mentre giochi.",
      "why": "Così regoli il gioco a occhio, senza toccare il codice.",
      "url": "https://lil-gui.georgealways.com"
    },
    {
      "name": "Nessun motore fisico",
      "version": "",
      "role": "Gli urti li calcoliamo noi, con delle sfere invisibili.",
      "why": "Nello spazio non ci sono cadute né rimbalzi complicati: un motore fisico sarebbe un peso inutile.",
      "url": ""
    }
  ],
  "assumptions": [
    {
      "text": "Si gioca con la tastiera, su un computer.",
      "why": "Hai detto che giochi dal PC. I comandi a tocco sono in 'Un giorno, magari'."
    },
    {
      "text": "Un solo giocatore.",
      "why": "Giocare in due online è molto più difficile: meglio prima un gioco finito."
    },
    {
      "text": "Astronave e asteroidi sono modelli gratuiti già pronti.",
      "why": "Così il tempo va nel gioco e non nel disegnare. Li cambi quando vuoi."
    },
    {
      "text": "Il record resta salvato su questo computer.",
      "why": "Non servono account né internet."
    },
    {
      "text": "La prima versione ha una sola modalità: resistere.",
      "why": "Un gioco piccolo e finito è meglio di uno grande a metà."
    }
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
          "status": "done",
          "why_model": "È un lavoro normale, ma tutto il resto ci si appoggia sopra.",
          "done_when": "Si apre una pagina nera con il titolo del gioco.",
          "notes": "",
          "minutes": 2.5,
          "tokens": 104000
        },
        {
          "id": "T1.2",
          "title": "Decidere com'è fatto il gioco dentro",
          "model": "opus",
          "effort": "high",
          "status": "done",
          "why_model": "Qui un errore rovinerebbe tutto il resto, quindi ci pensa il più riflessivo.",
          "done_when": "C'è uno schema dei pezzi del gioco e il cuore del gioco gira a vuoto senza errori.",
          "notes": "",
          "minutes": 9.8,
          "tokens": 181000
        },
        {
          "id": "T1.3",
          "title": "Far apparire lo spazio e l'astronave",
          "model": "sonnet",
          "effort": "medium",
          "status": "done",
          "why_model": "È una parte normale del gioco: ci vuole qualcuno bravo e affidabile.",
          "done_when": "Vedi l'astronave al centro, con le stelle intorno.",
          "notes": "",
          "minutes": 3.1,
          "tokens": 118000
        },
        {
          "id": "T1.4",
          "title": "Guidare l'astronave con le frecce",
          "model": "sonnet",
          "effort": "medium",
          "status": "done",
          "why_model": "È una parte normale del gioco, e si controlla subito giocando.",
          "done_when": "Con le frecce l'astronave si inclina e si sposta senza uscire dallo schermo.",
          "notes": "La prima volta usciva dallo schermo. Sistemato al secondo tentativo, con le istruzioni più precise.",
          "minutes": 4.6,
          "tokens": 141000
        },
        {
          "id": "T1.5",
          "title": "Revisione della tappa",
          "model": "sonnet",
          "effort": "high",
          "status": "done",
          "why_model": "Chi controlla deve essere bravo almeno quanto chi ha costruito.",
          "done_when": "Il codice della tappa è stato riletto e i problemi trovati sono sistemati.",
          "notes": "",
          "minutes": 3.4,
          "tokens": 152000
        }
      ]
    },
    {
      "id": "T2",
      "title": "Pioggia di asteroidi",
      "goal": "Alla fine gli asteroidi ti vengono incontro e, se ti colpiscono, perdi.",
      "tasks": [
        {
          "id": "T2.1",
          "title": "Far arrivare gli asteroidi",
          "model": "sonnet",
          "effort": "medium",
          "status": "doing",
          "why_model": "È una parte normale del gioco: ci vuole qualcuno bravo e affidabile.",
          "done_when": "Gli asteroidi nascono lontano, ti vengono incontro e spariscono dietro di te.",
          "notes": ""
        },
        {
          "id": "T2.2",
          "title": "Capire quando un asteroide ti colpisce",
          "model": "opus",
          "effort": "high",
          "status": "todo",
          "why_model": "Se si sbaglia, attraversi gli asteroidi o esplodi senza motivo. Serve il più attento.",
          "done_when": "Se tocchi un asteroide il gioco se ne accorge sempre, anche quando vai veloce.",
          "notes": ""
        },
        {
          "id": "T2.3",
          "title": "Esplosione e schermata 'Hai perso'",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È una parte normale del gioco, e si controlla guardando.",
          "done_when": "Quando ti colpiscono vedi un'esplosione e puoi ricominciare con un tasto.",
          "notes": ""
        },
        {
          "id": "T2.4",
          "title": "Regolare velocità e numero degli asteroidi",
          "model": "haiku",
          "effort": "low",
          "status": "todo",
          "why_model": "Sono solo numeri in un file: basta il più veloce.",
          "done_when": "La partita è difficile ma non impossibile nei primi 30 secondi.",
          "notes": ""
        },
        {
          "id": "T2.5",
          "title": "Revisione della tappa",
          "model": "opus",
          "effort": "high",
          "status": "todo",
          "why_model": "In questa tappa c'è una parte difficile, quindi controlla il più riflessivo.",
          "done_when": "Il codice della tappa è stato riletto e i problemi trovati sono sistemati.",
          "notes": ""
        }
      ]
    },
    {
      "id": "T3",
      "title": "Punti, suoni e record",
      "goal": "Alla fine il gioco conta i punti, suona e ricorda il tuo record.",
      "tasks": [
        {
          "id": "T3.1",
          "title": "Punteggio sullo schermo",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È una parte normale del gioco.",
          "done_when": "In alto vedi i punti che salgono mentre resisti.",
          "notes": ""
        },
        {
          "id": "T3.2",
          "title": "Suoni e musica",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È una parte normale, con qualche trappola nota dei browser.",
          "done_when": "Senti il motore, l'esplosione e una musica che puoi spegnere.",
          "notes": ""
        },
        {
          "id": "T3.3",
          "title": "Salvare il record",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È piccolo, ma se si sbaglia non te ne accorgi subito.",
          "done_when": "Chiudi il gioco, lo riapri e il tuo record è ancora lì.",
          "notes": ""
        },
        {
          "id": "T3.4",
          "title": "Scrivere i testi del menu",
          "model": "haiku",
          "effort": "low",
          "status": "todo",
          "why_model": "È un lavoro piccolo e chiaro: basta il più veloce.",
          "done_when": "Il menu ha titolo, 'Gioca', 'Comandi' e i crediti.",
          "notes": ""
        },
        {
          "id": "T3.5",
          "title": "Revisione della tappa",
          "model": "sonnet",
          "effort": "high",
          "status": "todo",
          "why_model": "Chi controlla deve essere bravo almeno quanto chi ha costruito.",
          "done_when": "Il codice della tappa è stato riletto e i problemi trovati sono sistemati.",
          "notes": ""
        }
      ]
    },
    {
      "id": "T4",
      "title": "Rifinitura e pubblicazione",
      "goal": "Alla fine il gioco è fluido, bello da vedere e pronto per un link da mandare agli amici.",
      "tasks": [
        {
          "id": "T4.1",
          "title": "Controllare che il gioco resti fluido",
          "model": "opus",
          "effort": "high",
          "status": "todo",
          "why_model": "Capire perché un gioco rallenta è un lavoro da investigatore.",
          "done_when": "Con cento asteroidi sullo schermo il gioco non va a scatti.",
          "notes": ""
        },
        {
          "id": "T4.2",
          "title": "Scia del motore e tremolio dello schermo",
          "model": "sonnet",
          "effort": "medium",
          "status": "todo",
          "why_model": "È una parte normale, e si giudica a occhio.",
          "done_when": "L'astronave lascia una scia e lo schermo trema quando esplodi.",
          "notes": ""
        },
        {
          "id": "T4.3",
          "title": "Controllo finale di tutto il codice",
          "model": "opus",
          "effort": "high",
          "status": "todo",
          "why_model": "È l'ultimo controllo prima che altri ci giochino.",
          "done_when": "Nessun errore nella console e tutti i controlli automatici passano.",
          "notes": ""
        },
        {
          "id": "T4.4",
          "title": "Preparare il pacchetto da pubblicare",
          "model": "sonnet",
          "effort": "low",
          "status": "todo",
          "why_model": "Sono passi già scritti: basta seguirli con cura.",
          "done_when": "C'è un file zip pronto da caricare, e funziona se lo apri da un'altra cartella.",
          "notes": ""
        }
      ]
    }
  ],
  "adult": [
    {
      "text": "Installare Node.js sul computer: serve per far partire il gioco mentre lo costruiamo.",
      "status": "ok"
    },
    {
      "text": "Pubblicare il gioco su itch.io: serve l'account di un adulto.",
      "status": "pending"
    }
  ],
  "later": [
    "Comandi a tocco per giocare dal telefono.",
    "Un boss gigante ogni due minuti.",
    "Sparare agli asteroidi.",
    "Modalità a due giocatori."
  ],
  "concepts": [
    {
      "name": "Game loop",
      "explained": "Il cuore del gioco: un giro che si ripete circa 60 volte al secondo. A ogni giro controlla i tasti, muove tutto e ridisegna lo schermo.",
      "task": "T1.2"
    },
    {
      "name": "Scena e telecamera",
      "explained": "La scena è tutto quello che esiste nel gioco. La telecamera è il punto da cui lo guardiamo: se la sposti, cambia quello che vedi.",
      "task": "T1.3"
    }
  ],
  "log": [
    {
      "date": "2026-11-28",
      "text": "Piano approvato. Si parte."
    },
    {
      "date": "2026-11-28",
      "text": "Il progetto è pronto e si apre nel browser."
    },
    {
      "date": "2026-11-29",
      "text": "L'astronave appare nello spazio."
    },
    {
      "date": "2026-11-30",
      "text": "L'astronave usciva dallo schermo: sistemato al secondo tentativo."
    },
    {
      "date": "2026-11-30",
      "text": "Tappa 1 finita: l'astronave si guida con le frecce."
    },
    {
      "date": "2026-12-01",
      "text": "Iniziata la tappa 2: arrivano gli asteroidi."
    }
  ]
};
