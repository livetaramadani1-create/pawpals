# Pawpals 🐾

**Pawpals** është një aplikacion web shkollor për prezantimin e qenve dhe maceve që kërkojnë një shtëpi. Vizitorët mund të shohin kafshët, t'i kërkojnë dhe filtrojnë, ndërsa formularët demonstrojnë shtimin e një kafshe dhe dërgimin e një kërkese për adoptim.

## Lidhjet

- **Faqja e publikuar (GitHub Pages):** https://livetaramadani1-create.github.io/pawpals/
- **Repository:** https://github.com/livetaramadani1-create/pawpals

## Pamje e aplikacionit

Për dorëzim, shto një screenshot të vërtetë të faqes në `docs/screenshots/pawpals-home.png`. Në Windows mund të përdorësh `Windows + Shift + S`, pastaj ruaje figurën me atë emër.

## Funksionet kryesore

- Shfaqja e kafshëve në kartela.
- Kërkimi i kafshëve sipas emrit.
- Filtrimi sipas llojit: qen ose mace.
- Shtimi i kafshës me emër, lloj, moshë dhe fotografi të detyrueshme.
- Fshirja e një kafshe nga lista.
- Formulari për kërkesë adoptimi.
- Përditësimi i statistikave të kafshëve dhe kërkesave.
- Ruajtja e listës dhe kërkesave në `localStorage` të shfletuesit.

## Teknologjitë dhe mjetet

- HTML5 për strukturën semantike.
- CSS3 për dizajnin dhe përshtatjen në ekrane të ndryshme.
- JavaScript për kërkimin, filtrimin, formularët dhe ruajtjen e të dhënave.
- Visual Studio Code për redaktimin e kodit.
- Google Chrome (ose shfletues tjetër modern) për testim.
- GitHub për ruajtjen e kodit dhe GitHub Pages për publikim.

## Struktura e projektit

```text
Pawpals/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── heart-paw.png
├── docs/
│   ├── 01-Bazat.md
│   ├── 02-Dizajnimi.md
│   ├── 03-Programimi.md
│   ├── 04-Testimi.md
│   ├── 05-Publikimi.md
│   ├── ERD.mmd
│   ├── flowchart.mmd
│   └── screenshots/
│       └── pawpals-home.png
├── database/
│   ├── schema.sql
│   ├── seed.sql
│   └── invalid_inserts.sql
├── LICENSE
└── .gitignore
```

## Si hapet projekti lokalisht

1. Shkarko ose klono repository-n.
2. Hape dosjen `Pawpals` në Visual Studio Code.
3. Hape `index.html` në shfletues, ose përdor shtesën Live Server.
4. Testo kërkimin, filtrat, shtimin/fshirjen e kafshëve dhe formularin e adoptimit.

## Si funksionon ruajtja e të dhënave

Versioni aktual është një aplikacion frontend. Të dhënat ruhen në `localStorage` të shfletuesit ku përdoret faqja. Kjo do të thotë se të dhënat dhe fotografitë e shtuara nuk ndahen automatikisht me vizitorët e tjerë dhe mund të humbasin nëse pastrohen të dhënat e shfletuesit.

Skedarët `database/schema.sql` dhe `database/seed.sql` paraqesin modelin relacional të projektuar për modulin e dizajnimit. **Baza SQL nuk është e lidhur me versionin aktual të faqes**; për lidhje reale do të nevojitej backend/API dhe konfigurim i sigurt i databazës.

## Privatësia

Formulari i demonstrimit kërkon emrin, email-in dhe telefonin e personit që kërkon adoptim. Të dhënat ruhen lokalisht në shfletues dhe nuk dërgohen në strehimore. Për demonstrim përdor vetëm të dhëna testuese, jo të dhëna personale të njerëzve realë. Mos përdor këtë version për menaxhimin e vërtetë të kërkesave.

## Licenca dhe materialet e jashtme

- Kodi i projektit: MIT License (shih `LICENSE`).
- Fontet Fredoka dhe Nunito: ngarkohen nga Google Fonts; familjet përkatëse publikohen nën SIL Open Font License. Kontrollo faqen e familjes së fontit për hollësitë e licencës.
- Fotografitë e kafshëve dhe fotografia hero: merren nga `images.unsplash.com` (Unsplash). Shih URL-të në `js/script.js` dhe `index.html`; autori individual nuk është regjistruar në kodin aktual, prandaj duhet plotësuar krediti i fotografit nëse kërkohet nga mësuesja.
- `images/heart-paw.png`: grafikë lokale e projektit. Burimi/autorësia duhet shënuar nga autori i projektit nëse nuk është krijuar vetë.
- Emoji 🐾, 🐶 dhe 🐱: simbole Unicode të paraqitura nga pajisja/shfletuesi.

Licenca MIT e kodit nuk zëvendëson licencat e fotografive, fonteve ose materialeve të palëve të treta.

## Deklarimi i përdorimit të IA-së

Inteligjenca artificiale është përdorur si ndihmë për ide, organizimin e strukturës, shkrimin dhe kontrollimin e disa pjesëve të kodit dhe dokumentacionit. Autori duhet ta lexojë, testojë dhe kuptojë të gjithë kodin dhe të jetë në gjendje ta shpjegojë vetë.

## Autori

**Emri dhe mbiemri:** [Shkruaj emrin dhe mbiemrin tënd]

## Dokumentacioni i moduleve

- [Moduli 1 – Bazat](docs/01-Bazat.md)
- [Moduli 2 – Dizajnimi](docs/02-Dizajnimi.md)
- [Moduli 3 – Programimi](docs/03-Programimi.md)
- [Moduli 4 – Testimi](docs/04-Testimi.md)
- [Moduli 5 – Publikimi](docs/05-Publikimi.md)
- [ERD – diagrami i databazës](docs/ERD.md) (pamja Mermaid) dhe [skedari burimor](docs/ERD.mmd)
- [Flowchart – rrjedha e algoritmit](docs/flowchart.md) (pamja Mermaid) dhe [skedari burimor](docs/flowchart.mmd)
- [Regjistri i materialeve dhe licencave](docs/materialet-dhe-licencat.md)
- [Schema SQL](database/schema.sql)
- [Seed SQL](database/seed.sql)
- [Testet me futje të gabuara](database/invalid_inserts.sql)
