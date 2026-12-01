# Product backlog – The Odyssey promotie-website

Dit document kun je overnemen in Azure DevOps (project **"Promotie-Website"**).

> Vul bij **Toegewezen aan** de namen van jullie teamleden in.
> Zet in DevOps de status van de user stories van de huidige sprint op **Committed**.

## Hiërarchie

```
Epic: Promotie-website The Odyssey
├── Feature: Homepagina
│   └── US1 Homepagina maken
├── Feature: Media
│   ├── US2 Galerij maken
│   └── US5 Afbeeldingen downloaden
├── Feature: Contact
│   └── US3 Vraag stellen
└── Feature: Informatie
    ├── US4 Algemene informatiepagina
    ├── US6 Pagina over de makers
    └── US7 Recensiepagina
```

## Backlog met MoSCoW en sprintindeling

| ID | User story | MoSCoW | Effort (story points) | Sprint | Branch | Toegewezen aan |
|---|---|---|---|---|---|---|
| US1 | Homepagina maken | Must have | 5 | Sprint 1 | `feature_Userstory_Homepagina` | _teamlid_ |
| US2 | Galerij maken | Must have | 5 | Sprint 1 | `feature_Userstory_Galerij` | _teamlid_ |
| US3 | Vraag stellen | Must have | 5 | Sprint 1 | `feature_Userstory_VraagStellen` | _teamlid_ |
| US4 | Algemene informatiepagina | Should have | 3 | Sprint 2 | `feature_Userstory_AlgemeneInformatie` | _teamlid_ |
| US5 | Afbeeldingen downloaden | Should have | 3 | Sprint 2 | `feature_Userstory_AfbeeldingenDownloaden` | _teamlid_ |
| US6 | Pagina over de makers | Could have | 2 | Sprint 3 | `feature_Userstory_DeMakers` | _teamlid_ |
| US7 | Recensiepagina | Could have | 3 | Sprint 3 | _nog niet gemaakt_ | _teamlid_ |
| – | Inloggen / accounts | Won't have | – | – | – | – |

**MoSCoW:**
- **Must have**: zonder dit werkt de website niet (de verplichte pagina's).
- **Should have**: belangrijk, maar de site werkt ook zonder.
- **Could have**: leuke extra's als er tijd over is.
- **Won't have**: doen we deze periode niet.

## Taken per user story

Elke user story krijgt in DevOps deze taken:

| Taak | Inhoud |
|---|---|
| HTML | Screenshot van het wireframe (Figma) van de pagina |
| CSS | Minstens twee responsive wireframes: mobiel en desktop |
| JavaScript | Namen van de functies en screenshots van waar ze gebruikt worden (zie tabel hieronder) |
| Reviewen | Een teamlid bekijkt de code in de feature branch |
| Mergen | Feature branch samenvoegen in `dev` |
| Testen | Testplan uitvoeren en testrapport invullen (zie [testplan.md](testplan.md)) |

### JavaScript-functies per user story

| User story | Bestand | Functies |
|---|---|---|
| US1 | `js/main.js` | `controleerOnderhoud`, `haalTestModus`, `startMenu`, `zetJaartal` |
| US2 | `js/galerij.js` | `openLightbox`, `sluitLightbox`, `toonPlaceholder` |
| US3 | `js/faq.js` | `controleerVeld`, `zetFout`, `verstuurFormulier`, `formulierNietBeschikbaar` |
| US4 | `js/main.js` | `controleerOnderhoud` |
| US5 | `js/galerij.js` | `downloadAlles`, `downloadBestand` |

## User story mapping

| Activiteit | Oriënteren | Bekijken | Contact |
|---|---|---|---|
| **Stappen** | Website openen → menu gebruiken | Afbeeldingen bekijken → vergroten → downloaden | Vragen lezen → vraag stellen |
| **Sprint 1** | US1 Homepagina | US2 Galerij | US3 Vraag stellen |
| **Sprint 2** | US4 Algemene informatie | US5 Downloaden | |
| **Sprint 3** | US6 De makers | US7 Recensies | |
