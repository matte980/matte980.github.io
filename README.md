PROVA

## Lingue e contenuti

Il sito è statico: le pagine inglesi mantengono gli URL originali e quelle
italiane si trovano sotto `/it/`. La navigazione condivisa è in `shared-ui.js`;
le etichette sono in `site-data.js`. Quando si aggiunge una pagina, aggiornare
anche il selettore lingua, i link `hreflang` reciproci e `sitemap.xml`.

Le gallerie usano `gallery.js` per entrambe le lingue. Le introduzioni dei
progetti sono in `Intro/` per l'inglese e in `it/intro/` per l'italiano;
`gallery-order.txt` nelle cartelle delle immagini ne determina l'ordine.
Ogni progetto ha una pagina HTML statica sotto `/inside-research/` o
`/habitare/`, e la versione italiana sotto `/it/`. Dopo modifiche al catalogo
in `gallery.js`, alle introduzioni o all'ordine delle immagini, eseguire
`node tools/generate-project-pages.js` e pubblicare le pagine generate e
`sitemap.xml`. Il generatore richiede Node.js e verifica che le immagini
elencate esistano.
Le introduzioni delle sezioni italiane sono direttamente nelle rispettive
pagine HTML. Per le sezioni inglesi, mantenere il testo HTML statico coerente
con i file `Intro/Intro-Habitare.txt` e `Intro/Intro-Insideresearch.txt`.

La galleria resta un indice delle raccolte. Con JavaScript attivo, i vecchi
URL con fragment o parametri vengono aperti nelle pagine progetto equivalenti;
gli URL non validi rimandano alla homepage della lingua corrente. I fragment
non sono inviati al server, quindi senza JavaScript non possono essere
reindirizzati. Le pagine progetto sono leggibili anche senza JavaScript.
GitHub Pages usa una sola pagina 404: senza JavaScript vengono mostrati entrambi
i messaggi e i link alle rispettive homepage. GitHub Pages non offre regole
server-side per redirect HTTP 301; eventuali redirect richiedono un servizio
esterno o un hosting che li supporti.

Gli strumenti in `tools/` restano disponibili localmente e sono esclusi dalla
pubblicazione tramite la configurazione Jekyll.
