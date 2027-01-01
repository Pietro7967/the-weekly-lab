<div align="center">

# 🧪 The Weekly Lab

**Scienza, Tecnologia, Ricerca e Cultura Open Source**

*«La scienza non si racconta per stupire, ma per comprendere.»*

[![Sito Online](https://img.shields.io/badge/Sito-GitHub_Pages-2563eb?style=flat-square&logo=github)](https://pietro7967.github.io/the-weekly-lab/)
[![Formato](https://img.shields.io/badge/Formato-PDF_A4-dc2626?style=flat-square&logo=adobeacrobatreader)](https://pietro7967.github.io/the-weekly-lab/#archivio)
[![Lingua](https://img.shields.io/badge/Lingua-Italiano-16a34a?style=flat-square)](#)
[![Stato](https://img.shields.io/badge/Stato-Attivo-0f172a?style=flat-square)](#)

[Ultima Edizione](https://pietro7967.github.io/the-weekly-lab/) · [Archivio Completo](https://pietro7967.github.io/the-weekly-lab/#archivio) · [Segnala un tema](https://github.com/Pietro7967/the-weekly-lab/issues)

</div>

---

## Indice
- [Cos'è The Weekly Lab](#-cosè-the-weekly-lab)
- [Filosofia editoriale e doppio livello di lettura](#-filosofia-editoriale-e-doppio-livello-di-lettura)
- [Aree scientifiche e criteri di selezione](#-aree-scientifiche-e-criteri-di-selezione)
- [Architettura del sito e dell'archivio](#-architettura-del-sito-e-dellarchivio)
- [Struttura del repository](#-struttura-del-repository)
- [Come pubblicare una nuova edizione](#-come-pubblicare-una-nuova-edizione)
- [Sincronizzazione con Google Drive](#-sincronizzazione-con-google-drive-opzionale)
- [Sviluppo locale e personalizzazione](#-sviluppo-locale-e-personalizzazione)
- [Contribuire e licenza](#-contribuire-e-licenza)

---

## 🔬 Cos'è The Weekly Lab

**The Weekly Lab** è una pubblicazione periodica indipendente dedicata a **scienza, tecnologia, ricerca e cultura open source**. Nasce con l'obiettivo di offrire un giornale scientifico rigoroso ma leggibile, lontano sia dalla semplice rassegna stampa sia dal sensazionalismo divulgativo.

Ogni numero viene impaginato in **formato PDF A4 (5–6 pagine effettive)** e reso consultabile attraverso questo sito statico ospitato su **GitHub Pages**, che mette in evidenza l'ultima uscita e raccoglie l'archivio ordinato delle edizioni precedenti.

---

## 📖 Filosofia editoriale e doppio livello di lettura

Il principio guida della testata è sintetizzato nel motto:

> *«La scienza non si racconta per stupire, ma per comprendere.»*

Non ci si limita a elencare cosa è stato scoperto: ogni trattazione cerca di chiarire **come lo sappiamo**, **perché è rilevante**, **quali limiti restano aperti** e **quali conseguenze concrete** possono emergere.

Per parlare contemporaneamente a pubblici diversi senza abbassare il rigore, ogni articolo principale adotta una **struttura a doppio livello**:

| Sezione / Livello | Rivolta a | Contenuto principale |
| :--- | :--- | :--- |
| **Corpo giornalistico & *In poche parole*** | **Outsider** (lettore curioso) | Racconto chiaro e coinvolgente, fenomeno spiegato senza gergo opaco, sintesi in 1–2 frasi e impatto pratico o concettuale. |
| ***Sotto il cofano* & *Cosa rimane da capire*** | **Insider** (lettore tecnico) | Metodologie sperimentali, parametri quantitativi, modelli o architetture, limiti dei dati, riferimenti alle fonti e questioni ancora aperte. |

---

## 🧠 Aree scientifiche e criteri di selezione

La redazione monitora quattro grandi ambiti disciplinari, privilegiando risultati verificabili, avanzamenti metodologici concreti, nuove evidenze sperimentali e sviluppi che affinano o mettono alla prova modelli precedenti:

- **Fisica e Astrofisica:** fisica teorica e matematica, relatività generale e cosmologia, fisica quantistica, fisica nucleare e subnucleare, astrofisica e astronomia, materia condensata, fusione nucleare, onde gravitazionali, metrologia.
- **Chimica e Materiali:** chimica organica e inorganica, chimica fisica, catalisi, elettrochimica, chimica computazionale, scienza dei materiali, nanotecnologie, chimica sostenibile.
- **Biologia e Neuroscienze:** biologia molecolare e cellulare, genetica ed epigenetica, evoluzione, biologia sintetica, microbiologia, neuroscienze, biotecnologie, ecologia e biodiversità.
- **Informatica, Tecnologia e Open Source:** intelligenza artificiale, machine learning e deep learning, algoritmi e strutture dati, architetture hardware, supercalcolo, sicurezza informatica, robotica, quantum computing, software scientifico e open source.

---

## 🌐 Architettura del sito e dell'archivio

Il sito web ([pietro7967.github.io/the-weekly-lab](https://pietro7967.github.io/the-weekly-lab/)) è progettato come vetrina editoriale e archivio consultabile:

1. **Sezione "Ultima edizione":** mette in primo piano il numero più recente con data, numero/anno editoriale, sintesi dei contenuti e accesso rapido alla lettura o al download del PDF.
2. **Sezione `#archivio`:** raccoglie le edizioni disponibili ordinate dalla più recente alla più vecchia, con possibilità di consultare l'anteprima o aprire il file PDF completo.
3. **File `edizioni.json`:** funge da indice leggero e leggibile da JavaScript per popolare le schede sul sito, unendo metadati automatici e descrizioni editoriali curate manualmente.

Il sito comprende anche **Interactive**, con esperimenti sulla dilatazione del tempo, sulla crescita di una popolazione e sulla diluizione di un acido, e una pagina di **Metodo e trasparenza** sui principi editoriali. Sono modelli didattici semplificati, non strumenti di laboratorio. La modalità scura segue inizialmente le preferenze del dispositivo e può essere cambiata dal menu; la scelta viene salvata nel browser, se disponibile.

La pagina `interactive.html` presenta gli esperimenti per disciplina, con pagine dedicate a relatività, pendolo, onde, popolazioni, genetica, pH, assorbanza, terremoti e ricerca binaria. Il vecchio indirizzo `laboratori.html` resta disponibile. La pagina Metodo mostra le ultime dieci edizioni leggendo lo stesso `edizioni.json` della home.

Il [feed RSS](https://pietro7967.github.io/the-weekly-lab/feed.xml) permette di seguire le nuove edizioni con un lettore RSS, senza iscrizione email. La pagina `rss.html` spiega come utilizzarlo. Il workflow aggiorna il feed insieme al catalogo quando cambiano i PDF, i sommari JSON o `edizioni.json`; per rigenerarlo localmente esegui `python3 scripts/generate_feed.py`. Se cambia il dominio del sito, aggiorna `SITE_URL` nello script e rigenera il feed.

---

## 🗂 Struttura del repository

```text
the-weekly-lab/
├── index.html                        # Struttura della pagina (Masthead, Ultima edizione, #archivio)
├── styles.css                        # Foglio di stile editoriale tipografico e responsive
├── app.js                            # Logica di caricamento, ordinamento e anteprima PDF
├── edizioni.json                     # Indice strutturato con metadati e sommari delle edizioni
├── edizioni/                         # Archivio dei file PDF A4 (5–6 pagine per numero)
│   └── The_Weekly_Lab_Ed_00_2026-12-31.pdf
├── .github/
│   └── workflows/
│       └── update-editions.yml       # Automazione per aggiornare edizioni.json al caricamento dei PDF
└── README.md
