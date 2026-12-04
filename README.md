# EpiMovies

Per il progetto della settimana 9 di EPICODE ho realizzato un piccolo catalogo di film e serie ispirato a Netflix. Ho usato React e Vite, con React Bootstrap per la griglia, la navbar e la modale delle recensioni.

Il catalogo prende titoli e locandine da OMDb. Puoi cercare un titolo dalla navbar e cliccare su una scheda per leggere le recensioni, scriverne una con un voto da 1 a 5 o eliminarla. Le recensioni vengono gestite dall’API commenti di Strive School. [OMDb API](https://www.omdbapi.com/)

## Extra · Filtro per categoria

La homepage parte con **Tutte le categorie** e mostra le collezioni **Star Wars**, **Harry Potter** e **Il Signore degli Anelli**, ognuna nella sua sezione. Le tre richieste a OMDb partono insieme e il catalogo raccoglie i risultati con `Promise.all`.

Dal menu **Categorie** puoi scegliere una sola collezione oppure tornare alla vista completa. Per esempio, puoi selezionare **Harry Potter** e cercare `chamber` nella navbar per trovare *Harry Potter and the Chamber of Secrets*. Il menu e la ricerca usano i film già scaricati, quindi puoi cambiare filtro subito.

## Avvio in locale

Serve Node.js 20.19 o successivo nella serie 20, oppure Node.js 22.12 o successivo. Dalla cartella del progetto, installa le dipendenze.

```bash
npm install
```

Crea un file `.env` nella cartella in cui si trova `package.json` e inserisci la tua chiave OMDb e il tuo token per l’API delle recensioni.

```dotenv
VITE_OMDBAPI=la_tua_chiave_omdb
VITE_API_TOKEN=il_tuo_token_strive_school
```

Avvia il progetto e apri l’indirizzo che Vite stampa nel terminale.

```bash
npm run dev
```

Puoi usare `npm run lint` per controllare il codice e `npm run build` per creare la build di produzione nella cartella `dist`.
