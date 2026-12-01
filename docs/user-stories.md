# User stories – The Odyssey promotie-website

Vorm: *Als een [rol], wil ik [actie], zodat [reden].*
Scenario's in Gherkin (Gegeven / Wanneer / Dan). Elke user story heeft een happy en een unhappy scenario.

---

## Sprint 1

### US1 – Homepagina maken

**Feature:** Homepagina maken
**Als** een bezoeker
**wil ik** de homepagina kunnen bezoeken
**zodat** ik informatie over het mediaproduct kan bekijken.

**Scenario (happy):** De bezoeker surft naar de website
- **Gegeven** dat de bezoeker een werkende internetbrowser gebruikt
- **Wanneer** ik de URL van de website invoer in de browser
- **Dan** wordt de homepagina getoond
- **En** bevat de homepagina een duidelijke call-to-action knop

**Scenario (unhappy):** De homepagina wordt niet weergegeven door onderhoudswerkzaamheden
- **Gegeven** dat de bezoeker een werkende internetbrowser gebruikt
- **Wanneer** ik de URL van de website invoer
- **Dan** zie ik een onderhoudspagina met de melding: "Momenteel is deze website in onderhoud."

Gerealiseerd in: `index.html`, `onderhoud.html`, `js/main.js` (`controleerOnderhoud`). Testen: `index.html?test=onderhoud`.

---

### US2 – Galerij maken

**Feature:** Galerij maken
**Als** een bezoeker
**wil ik** afbeeldingen kunnen bekijken van het mediaproduct
**zodat** ik een visueel beeld krijg en enthousiast word over het mediaproduct.

**Scenario (happy):** Galerijpagina openen en afbeelding vergroten
- **Gegeven** dat de bezoeker zich op de website bevindt
- **Wanneer** de bezoeker via het hoofdmenu naar de pagina "Galerij" navigeert
- **Dan** wordt de galerijpagina succesvol geopend
- **En** worden minimaal zes afbeeldingen in een rasterindeling getoond
- **Wanneer** de bezoeker een afbeelding selecteert
- **Dan** wordt de geselecteerde afbeelding vergroot weergegeven

**Scenario (unhappy):** Afbeelding niet beschikbaar in de galerij
- **Gegeven** dat een afbeelding uit de galerij niet succesvol kan worden geladen
- **Wanneer** de bezoeker de galerijpagina opent
- **Dan** wordt op de positie van de afbeelding een placeholder weergegeven
- **En** bevat deze placeholder de tekst: "Deze afbeelding is momenteel niet beschikbaar."

Gerealiseerd in: `galerij.html`, `js/galerij.js` (`openLightbox`, `toonPlaceholder`). Testen: `galerij.html?test=fout`.

---

### US3 – Vraag stellen

**Feature:** Vraag stellen
**Als** een bezoeker
**wil ik** een vraag kunnen indienen via een formulier
**zodat** ik een antwoord kan krijgen op mijn vraag over het mediaproduct.

**Scenario (happy):** Vraagformulier succesvol weergeven
- **Gegeven** dat de bezoeker zich op de homepage bevindt
- **Wanneer** de bezoeker via het hoofdmenu naar de pagina "FAQ" navigeert
- **Dan** wordt de FAQ-pagina weergegeven
- **En** is het vraagformulier zichtbaar
- **En** bevat het vraagformulier alle verplichte invoervelden

**Scenario (unhappy):** Het vraagformulier kan niet worden geopend
- **Gegeven** dat het vraagformulier niet beschikbaar is
- **Wanneer** de bezoeker via het hoofdmenu naar de pagina "FAQ" navigeert
- **Dan** worden de velden van het vraagformulier niet weergegeven
- **En** zie ik een foutmelding met de tekst: "Het vraagformulier kan momenteel niet worden geladen. Probeer het later opnieuw."

Gerealiseerd in: `faq.html`, `js/faq.js` (`controleerVeld`, `verstuurFormulier`, `formulierNietBeschikbaar`). Testen: `faq.html?test=fout`.

---

## Sprint 2

### US4 – Algemene informatiepagina

**Feature:** Algemene informatiepagina
**Als** bezoeker van de website
**wil ik** uitgebreide informatie kunnen lezen over het mediaproduct
**zodat** ik meer inzicht krijg in de inhoud, kenmerken en achtergrond van het mediaproduct.

**Scenario (happy):** Algemene informatiepagina weergeven
- **Gegeven** dat de bezoeker zich op de homepage bevindt
- **Wanneer** de bezoeker via het hoofdmenu naar de pagina "Algemene informatie" navigeert
- **Dan** wordt de pagina "Algemene informatie" weergegeven
- **En** bevat de pagina relevante informatie over het mediaproduct
- **En** bevat de pagina relevante kenmerken en specificaties van het mediaproduct

**Scenario (unhappy):** De algemene informatiepagina wordt niet weergegeven
- **Gegeven** dat de pagina "Algemene informatie" tijdelijk niet beschikbaar is
- **Wanneer** de bezoeker via het hoofdmenu naar de pagina "Algemene informatie" navigeert
- **Dan** wordt een onderhoudspagina weergegeven
- **En** ziet de bezoeker de melding: "Momenteel is deze pagina in onderhoud."

Gerealiseerd in: `informatie.html`, `onderhoud.html`. Testen: `informatie.html?test=onderhoud`.

---

### US5 – Afbeeldingen downloaden

**Feature:** Afbeeldingen downloaden
**Als** bezoeker van de website
**wil ik** afbeeldingen uit de galerij kunnen downloaden
**zodat** ik deze afbeeldingen voor persoonlijk gebruik kan bewaren.

**Scenario (happy):** Afbeeldingen downloaden
- **Gegeven** dat de bezoeker zich op de galerijpagina bevindt
- **En** er één of meer afbeeldingen beschikbaar zijn voor download
- **Wanneer** de bezoeker op de downloadknop klikt
- **Dan** wordt een verzameling van de beschikbare afbeeldingen gedownload naar het apparaat van de bezoeker

**Scenario (unhappy):** Download niet beschikbaar
- **Gegeven** dat er geen afbeeldingen beschikbaar zijn voor download
- **Wanneer** de bezoeker op de downloadknop klikt
- **Dan** wordt er niets gedownload
- **En** ziet de bezoeker de melding: "Het downloaden van afbeeldingen is momenteel niet beschikbaar."

Gerealiseerd in: `galerij.html`, `js/galerij.js` (`downloadAlles`, `downloadBestand`). Testen: `galerij.html?test=geen-download`.

---

## Sprint 3 (extra's)

### US6 – Pagina over de makers

**Als** bezoeker **wil ik** lezen wie de film hebben gemaakt **zodat** ik weet wat ik van de film kan verwachten.

- **Gegeven** dat de bezoeker zich op de website bevindt
- **Wanneer** de bezoeker via het hoofdmenu naar "De makers" navigeert
- **Dan** ziet de bezoeker informatie over de regisseur en de studio's

Gerealiseerd in: `makers.html`.

### US7 – Recensiepagina (nog niet gebouwd)

**Als** bezoeker **wil ik** quotes van de pers lezen **zodat** ik weet wat critici van de film vinden.

Let op: gebruik alleen echte quotes met de naam van het medium en een link naar de bron.
