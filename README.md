PROVA

## Lingue e contenuti

Il sito è statico: le pagine inglesi mantengono gli URL originali e quelle
italiane si trovano sotto `/it/`. La navigazione condivisa è in `shared-ui.js`;
le etichette sono in `site-data.js`. Quando si aggiunge una pagina, aggiornare
anche il selettore lingua, i link `hreflang` reciproci e `sitemap.xml`.

Le gallerie usano `gallery.js` per entrambe le lingue. Le introduzioni dei
progetti sono in `Intro/` per l'inglese e in `it/intro/` per l'italiano;
`gallery-order.txt` nelle cartelle delle immagini ne determina l'ordine.
Le introduzioni delle sezioni italiane sono direttamente nelle rispettive
pagine HTML. Per le sezioni inglesi, mantenere il testo HTML statico coerente
con i file `Intro/Intro-Habitare.txt` e `Intro/Intro-Insideresearch.txt`.

Con JavaScript attivo, gli URL di galleria non validi rimandano alla homepage
della lingua corrente; senza JavaScript la galleria mostra i link alle raccolte.
GitHub Pages usa una sola pagina 404: senza JavaScript vengono mostrati entrambi
i messaggi e i link alle rispettive homepage. GitHub Pages non offre regole
server-side per redirect HTTP 301; eventuali redirect richiedono un servizio
esterno o un hosting che li supporti.

Gli strumenti in `tools/` restano disponibili localmente e sono esclusi dalla
pubblicazione tramite la configurazione Jekyll.
