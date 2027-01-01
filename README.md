# The Weekly Lab

Benvenuti in **The Weekly Lab**, una rivista indipendente dedicata alla scienza, alla tecnologia e all'open source. Nasce dalla curiosità e dal desiderio di rendere idee e scoperte accessibili a chi vuole capire il mondo, una lettura alla volta.

> La scienza non si racconta per stupire, ma per comprendere.

Il sito è statico e non richiede compilazione né dipendenze.

## Pubblicazione su GitHub Pages

1. Copia tutti i file nella **root** del repository e pubblicali sul branch `main`.
2. In **Settings → Pages**, scegli **GitHub Actions** come sorgente. Il workflow pubblica la root di `main` senza compilazione. Il sito sarà disponibile all'indirizzo indicato da GitHub Pages, anche se il repository è pubblicato in una sottocartella.
3. In **Settings → Actions → General**, verifica che le Actions siano abilitate e possano scrivere sul repository. Eventuali regole di protezione di `main` devono consentire al bot di effettuare il push; altrimenti il workflow segnalerà un errore.

Per provare il sito in locale, dalla root esegui `python3 -m http.server 8000` e apri `http://localhost:8000/`. Aprire il file HTML direttamente non è sufficiente: il browser deve poter caricare `edizioni.json` via HTTP.

## Pubblicare un'edizione

Carica il PDF nella cartella `edizioni/` con un nome come `The_Weekly_Lab_Ed_01_2027-01-07.pdf`: il numero deve contenere solo cifre e la data deve essere valida, nel formato `YYYY-MM-DD`. Il workflow **Aggiorna edizioni** viene eseguito quando un PDF viene aggiunto, modificato o rimosso; può essere avviato anche manualmente dalla scheda **Actions**. I nomi non conformi vengono ignorati e segnalati nel log. Il workflow aggiorna `edizioni.json`, ordinando per data e numero decrescenti, e crea un commit solo se il catalogo è cambiato.

L'edizione 00 iniziale è un esempio: il suo PDF non è incluso e i pulsanti restano nascosti. Per pubblicarla, carica un PDF con il nome indicato in `edizioni.json`. La sincronizzazione rimuove dal catalogo le edizioni prive di PDF, compreso l'esempio se il relativo PDF non è stato caricato.

Il workflow **Pubblica su Pages** pubblica la root di `main` anche dopo il completamento della sincronizzazione. Questo passaggio è necessario perché i commit creati con `GITHUB_TOKEN` non avviano un normale workflow su `push`.

## Personalizzare i contenuti

Modifica `titolo`, `annoEditoriale` e l'elenco di stringhe `sommario` in `edizioni.json` dopo che il PDF è stato indicizzato. Puoi aggiungere anche altri campi editoriali: la sincronizzazione li conserva per i file già presenti. I campi `numero`, `data` e `fileName` sono invece ricavati dal nome del PDF. Le nuove edizioni ricevono un titolo predefinito e un sommario vuoto; l'anno editoriale può essere aggiunto manualmente.

### Sommari generati da Muse

Per visualizzare un sommario automatico, configura Muse affinché carichi, insieme a ogni PDF, un file JSON nella stessa cartella `edizioni/`, con lo stesso nome del PDF ma estensione `.json`. Ad esempio, per `The_Weekly_Lab_Ed_01_2027-01-07.pdf`, il file deve chiamarsi `The_Weekly_Lab_Ed_01_2027-01-07.json` e contenere esclusivamente un array JSON di stringhe:

```json
[
  "Fisica: titolo o breve descrizione",
  "Biologia: titolo o breve descrizione",
  "Tecnologia e open source: titolo o breve descrizione"
]
```

Il workflow legge il file anche se arriva dopo il PDF e salva il contenuto in `sommarioAutomatico`. Un `sommario` manuale non vuoto ha sempre la precedenza e non viene modificato. Se il JSON non è valido il workflow termina con un errore, senza aggiornare il catalogo. Senza il file JSON non viene generato alcun sommario: il sito non estrae né riassume autonomamente il PDF.

Per rimuovere un'edizione, elimina il relativo PDF: alla successiva sincronizzazione sarà rimossa anche dal catalogo, con i suoi metadati.
