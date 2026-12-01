# The Odyssey – Promotie-website

Schoolproject voor het vak **Project (leerjaar 1, periode 2)** van de opleiding Software Developer, MBO Utrecht.

Een statische promotie-website (HTML, CSS en JavaScript) voor de film **The Odyssey** van Christopher Nolan.

> Dit is een schoolproject en **geen officiële website** van de film of van de filmstudio.
> Alle afbeeldingen in `img/` zijn zelfgemaakte illustraties (SVG).

## Pagina's

| Pagina | Bestand | User story |
|---|---|---|
| Home (met call-to-action) | `index.html` | Homepagina maken |
| Onderhoudspagina | `onderhoud.html` | Homepagina maken (unhappy) |
| Galerij | `galerij.html` | Galerij maken, Afbeeldingen downloaden |
| FAQ + vraagformulier | `faq.html` | Vraag stellen |
| Algemene informatie | `informatie.html` | Algemene informatiepagina |
| De makers | `makers.html` | Extra pagina over de "ontwikkelaars" |

## Branches

| Branch | Doel |
|---|---|
| `main` | Werkende, opgeleverde versie |
| `dev` | Ontwikkelversie: hier worden de feature branches in samengevoegd |
| `feature_Userstory_Homepagina` | User story: Homepagina maken |
| `feature_Userstory_Galerij` | User story: Galerij maken |
| `feature_Userstory_VraagStellen` | User story: Vraag stellen |
| `feature_Userstory_AlgemeneInformatie` | User story: Algemene informatiepagina |
| `feature_Userstory_AfbeeldingenDownloaden` | User story: Afbeeldingen downloaden |

Werkwijze: maak een feature branch vanaf `dev` → bouw de user story → review → merge naar `dev` → aan het eind van de sprint merge `dev` naar `main`.

## Unhappy scenario's testen

De unhappy scenario's uit de user stories kun je laten zien met `?test=` achter de URL:

| URL | Wat je ziet |
|---|---|
| `index.html?test=onderhoud` | Doorsturen naar de onderhoudspagina |
| `galerij.html?test=fout` | Afbeeldingen laden niet → placeholder met melding |
| `galerij.html?test=geen-download` | Download is niet beschikbaar → melding |
| `faq.html?test=fout` | Vraagformulier kan niet worden geladen → foutmelding |
| `informatie.html?test=onderhoud` | Informatiepagina in onderhoud |

## Documentatie

Zie de map [`docs/`](docs/):

- [`user-stories.md`](docs/user-stories.md) – alle user stories met scenario's (Gherkin)
- [`product-backlog.md`](docs/product-backlog.md) – backlog met MoSCoW en sprintindeling
- [`testplan.md`](docs/testplan.md) – testplan en testrapport
