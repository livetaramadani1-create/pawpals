# Moduli 3 – Programimi i Pawpals

## 3.1 Mjetet dhe hapat e programimit

**Mjetet:** Visual Studio Code, HTML5, CSS3, JavaScript, Google Chrome dhe GitHub Pages.

**Hapat:**
1. Krijimi i strukturës së projektit dhe skedarëve të veçantë HTML, CSS dhe JavaScript.
2. Ndërtimi i seksioneve semantike të faqes në `index.html`.
3. Dizajnimi i ngjyrave, kartelave, formularëve dhe media queries në `css/style.css`.
4. Krijimi i listës së kafshëve si array objektesh në `js/script.js`.
5. Implementimi i shfaqjes së kafshëve, kërkimit, filtrimit, shtimit dhe fshirjes.
6. Implementimi i formularit të adoptimit dhe ruajtjes në `localStorage`.
7. Testimi në shfletues dhe publikimi në GitHub Pages.

## 3.2 Ndarja e skedarëve

- `index.html` – struktura dhe formularët.
- `css/style.css` – pamja dhe dizajni responsive.
- `js/script.js` – logjika e aplikacionit.

## 3.3 Array i objekteve

Në JavaScript, `defaultAnimals` është një array (varg) me objekte. Çdo objekt përfaqëson një kafshë me `id`, `name`, `type`, `age` dhe `image`. Kjo e bën të lehtë shtimin dhe shfaqjen e shumë kafshëve me të njëjtën strukturë.

## 3.4 Funksionet kryesore të kodit

| Funksioni / pjesa | Roli |
|---|---|
| `saveData()` | Ruan kafshët dhe kërkesat në `localStorage`. |
| `createTextElement()` | Krijon element HTML dhe vendos tekstin me `textContent`. |
| `showAnimals()` | Kërkon, filtron dhe shfaq kartelat e kafshëve. |
| `updateStatistics()` | Përditëson numrat e statistikave. |
| `preparePhoto()` | Lexon dhe zvogëlon fotografinë e zgjedhur para ruajtjes. |
| `deleteAnimal(id)` | Fshin kafshën pas konfirmimit. |
| `openAdoptionForm(animal)` | Hap dialogun për kafshën e zgjedhur. |

Formulari i kafshës shton objekt të ri në array dhe pastaj thërret `saveData()` dhe `showAnimals()`. Formulari i adoptimit shton kërkesë në array `requests`.

## 3.5 Validimi dhe siguria bazë

- Emri është fushë e detyrueshme dhe ka kufi `maxlength`.
- Mosha pranohet vetëm si numër i plotë nga 0 deri në 30.
- Fotografia është e detyrueshme dhe kontrollohet që tipi MIME të fillojë me `image/`.
- Formulari i adoptimit kërkon emër, email dhe telefon; fusha email ka `type="email"`.
- Teksti i përdoruesit futet në DOM me `textContent`, jo me `innerHTML`, për të shmangur interpretimin e tekstit si HTML.

## 3.6 Ruajtja me localStorage

Përdoren çelësat `pawpals-animals` dhe `pawpals-requests`. `JSON.stringify()` i kthen array-t në tekst për ruajtje dhe `JSON.parse()` i lexon përsëri si të dhëna JavaScript.

Kufizim: ruajtja është vetëm në shfletuesin aktual. Nuk ka sinkronizim mes vizitorëve ose pajisjeve dhe pastrimi i të dhënave të shfletuesit mund t'i fshijë.

## 3.7 Funksionet e përfunduara dhe kufizimet

- Shfaqje e kafshëve: e implementuar.
- Shtim i kafshës me fotografi të detyrueshme: e implementuar.
- Fshirje e kafshës: e implementuar.
- Kërkim dhe filtrim: të implementuara.
- Kërkesë për adoptim: e implementuar si demonstrim lokal.
- Ndryshim/redaktim i të dhënave të një kafshe: nuk është implementuar në versionin aktual.
- Backend dhe databazë SQL: nuk janë të lidhura me frontend-in.

## 3.8 Si të provohet

Hape faqen në shfletues. Shto një kafshë me të dhëna testuese dhe foto, provo kërkimin dhe filtrat, fshije një kafshë dhe provo formularin e adoptimit. Rifresko faqen për të kontrolluar ruajtjen lokale.
