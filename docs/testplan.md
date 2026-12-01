# Testplan en testrapport – The Odyssey promotie-website

## Testplan

**Doel:** controleren of elke user story werkt volgens de scenario's (happy en unhappy).
**Testomgeving:** Google Chrome en Microsoft Edge (laatste versie), Windows 11.
**Schermformaten:** mobiel (375 px), tablet (768 px) en desktop (1280 px).
**Methode:** handmatig testen. De unhappy scenario's zet je aan met `?test=` achter de URL.

| Test | User story | Stappen | Verwacht resultaat |
|---|---|---|---|
| T1 | US1 happy | Open `index.html` | Homepagina met de knoppen "Ontdek de reis" en "Bekijk de galerij" |
| T2 | US1 unhappy | Open `index.html?test=onderhoud` | Onderhoudspagina: "Momenteel is deze website in onderhoud." |
| T3 | US2 happy | Menu → Galerij, klik op een afbeelding | 8 afbeeldingen in een raster; de aangeklikte afbeelding wordt groot getoond |
| T4 | US2 happy | Druk in de lightbox op Escape of op × | De lightbox sluit |
| T5 | US2 unhappy | Open `galerij.html?test=fout` | Placeholders met "Deze afbeelding is momenteel niet beschikbaar." |
| T6 | US3 happy | Menu → FAQ | FAQ-pagina met het formulier: naam, e-mail, onderwerp en vraag |
| T7 | US3 happy | Vul alles goed in en verstuur | Bedankmelding verschijnt |
| T8 | US3 validatie | Verstuur een leeg formulier | Onder elk veld: "Dit veld is verplicht." |
| T9 | US3 validatie | Vul als e-mail `test@` in | "Vul een geldig e-mailadres in." |
| T10 | US3 unhappy | Open `faq.html?test=fout` | Geen velden; foutmelding "Het vraagformulier kan momenteel niet worden geladen. Probeer het later opnieuw." |
| T11 | US4 happy | Menu → Algemene informatie | Specificaties, verhaal, personages, cast en de reis |
| T12 | US4 unhappy | Open `informatie.html?test=onderhoud` | Onderhoudspagina: "Momenteel is deze pagina in onderhoud." |
| T13 | US5 happy | Galerij → "Download alle afbeeldingen" | Alle 8 afbeeldingen worden gedownload |
| T14 | US5 unhappy | Open `galerij.html?test=geen-download` en klik op de downloadknop | Melding "Het downloaden van afbeeldingen is momenteel niet beschikbaar." |
| T15 | Responsive | Bekijk elke pagina op 375, 768 en 1280 px | Geen horizontale scrollbalk; op mobiel een hamburgermenu |

## Testrapport

Vul in tijdens de sprint review. **Getest door:** _naam_ · **Datum:** _datum_

| Test | Resultaat (geslaagd / mislukt) | Opmerking |
|---|---|---|
| T1 | | |
| T2 | | |
| T3 | | |
| T4 | | |
| T5 | | |
| T6 | | |
| T7 | | |
| T8 | | |
| T9 | | |
| T10 | | |
| T11 | | |
| T12 | | |
| T13 | | |
| T14 | | |
| T15 | | |
