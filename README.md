<div align="center">

# 🧪 The Weekly Lab

**Scienza, Tecnologia, Ricerca e Cultura Open Source**

*«La scienza non si racconta per stupire, ma per comprendere.»*

[![Sito Online](https://img.shields.io/badge/Sito-GitHub_Pages-2563eb?style=flat-square&logo=github)](https://pietro7967.github.io/the-weekly-lab/)
[![Formato](https://img.shields.io/badge/Formato-PDF_A4-dc2626?style=flat-square&logo=adobeacrobatreader)](https://pietro7967.github.io/the-weekly-lab/#archivio)
[![Lingua](https://img.shields.io/badge/Lingua-Italiano-16a34a?style=flat-square)](#)
[![Licenza](https://img.shields.io/badge/Stato-Attivo-0f172a?style=flat-square)](#)

[Ultima Edizione](https://pietro7967.github.io/the-weekly-lab/) · [Archivio Completo](https://pietro7967.github.io/the-weekly-lab/#archivio) · [Segnala un tema](https://github.com/Pietro7967/the-weekly-lab/issues)

</div>

---

## Indice
- [Cos'è The Weekly Lab](#-cosè-the-weekly-lab)
- [Approccio editoriale](#-approccio-editoriale)
- [Struttura del repository](#-struttura-del-repository)
- [Pubblicare una nuova edizione](#-pubblicare-una-nuova-edizione)
- [Sincronizzazione con Google Drive](#-sincronizzazione-con-google-drive-opzionale)
- [Sviluppo locale](#-sviluppo-locale)
- [Contribuire e licenza](#-contribuire-e-licenza)

---

## 🔬 Cos'è The Weekly Lab

**The Weekly Lab** è una pubblicazione periodica indipendente che unisce il rigore della letteratura scientifica alla leggibilità di un quotidiano classico. Questo repository ospita il codice sorgente del sito statico (pubblicato tramite **GitHub Pages**) e l'archivio digitale delle edizioni in formato PDF.

---

## 📖 Approccio editoriale

Ogni articolo principale è progettato su un **doppio livello di lettura** per restare accessibile senza rinunciare alla precisione tecnica:

| Livello | Destinatario | Cosa include |
| :--- | :--- | :--- |
| **In poche parole** | *Outsider* (lettore curioso) | Sintesi chiara in 1–2 frasi, contesto e perché la scoperta conta. |
| **Sotto il cofano** | *Insider* (lettore tecnico) | Metodologia sperimentale, parametri quantitativi, limiti dei modelli e fonti originali. |

**Aree monitorate:**
`Fisica e Astrofisica` · `Chimica e Materiali` · `Biologia e Neuroscienze` · `Informatica, IA e Open Source`

---

## 🗂 Struttura del repository

```text
the-weekly-lab/
├── index.html                        # Pagina principale (Ultima edizione + Archivio)
├── styles.css                        # Stile editoriale tipografico e layout responsive
├── app.js                            # Caricamento dinamico, ordinamento e anteprima PDF
├── edizioni.json                     # Indice strutturato con metadati e sommari
├── edizioni/                         # Archivio dei file PDF (5–6 pagine, formato A4)
│   └── The_Weekly_Lab_Ed_00_2026-12-31.pdf
├── .github/
│   └── workflows/
│       └── update-editions.yml       # Workflow automatico di aggiornamento indice
└── README.md
