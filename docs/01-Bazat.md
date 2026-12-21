# Moduli 1 – Bazat e projektit Pawpals

## 1.1 Përshkrimi i produktit, problemi dhe përdoruesit

Pawpals është një aplikacion web për një strehimore kafshësh. Problemi që synon të trajtojë është vështirësia e paraqitjes së kafshëve që kërkojnë adoptim dhe e informimit të njerëzve që dëshirojnë të adoptojnë. Faqja i paraqet kafshët në kartela dhe ofron kërkim, filtrim dhe formular demonstrues për kërkesë adoptimi.

**Përdoruesit kryesorë:**

1. **Vizitori/adoptuesi:** shikon kafshët, kërkon sipas emrit, filtron sipas llojit dhe plotëson kërkesën për adoptim.
2. **Punonjësi i strehimores:** në konceptin e sistemit administron listën e kafshëve dhe të dhënat e tyre.
3. **Administratori:** në konceptin e sistemit mbikëqyr përdoruesit dhe të dhënat.

Në versionin aktual shkollor nuk ka hyrje me llogari dhe role të mbrojtura. Funksionet e shtimit dhe fshirjes janë të hapura në demonstrim.

## 1.2 Lloji dhe arkitektura në tri shtresa

**Lloji:** aplikacion web statik, i përdorshëm në shfletues dhe i përshtatshëm për ekrane të vogla.

Arkitektura e synuar për versionin e plotë përshkruhet në tri shtresa:

| Shtresa | Përgjegjësia | Teknologjia e propozuar |
|---|---|---|
| Prezantimi (Presentation) | Shfaq faqet, kartelat, kërkimin dhe formularët | HTML, CSS, JavaScript në shfletues |
| Logjika e aplikacionit (Application) | Validon kërkesat, kontrollon rregullat dhe komunikon me databazën | Backend/API (nuk është implementuar në versionin aktual) |
| Të dhënat (Data) | Ruan përdoruesit, kafshët, kërkesat dhe favoritet | MySQL (skema është projektuar në `database/schema.sql`) |

**Gjendja reale:** versioni i publikuar përdor vetëm shtresën e prezantimit dhe `localStorage` në shfletues. Backend-i dhe MySQL janë pjesë e projektimit dokumentues, jo pjesë e aplikacionit të publikuar.

## 1.3 Fazat e SDLC-së

1. **Planifikimi:** përcaktimi i problemit, qëllimit, përdoruesve dhe afatit.
2. **Analiza e kërkesave:** mbledhja e funksioneve që duhet të ofrojë aplikacioni.
3. **Dizajnimi:** skica e faqes, arkitektura, entitetet, ERD dhe modeli i databazës.
4. **Zhvillimi/implementimi:** shkrimi i HTML, CSS dhe JavaScript; përgatitja e skedarëve SQL.
5. **Testimi:** testimi i kërkimit, filtrimit, formularëve, ruajtjes dhe pamjes responsive.
6. **Publikimi:** ngarkimi në GitHub dhe aktivizimi i GitHub Pages.
7. **Mirëmbajtja:** korrigjimi i gabimeve, përditësimi i përmbajtjes dhe përmirësimi i sigurisë.

## 1.4 Flowchart dhe pseudokod

Flowchart-i burimor gjendet te [`flowchart.mmd`](flowchart.mmd). Algoritmi paraqet mënyrën si aplikacioni i filtron dhe shfaq kafshët.

### Pseudokodi

```text
FILLIM
  Lexo listën e kafshëve nga localStorage
  NËSE lista nuk ekziston ATËHERË
      Përdor listën fillestare të kafshëve
  FUNDI NËSE

  Lexo tekstin e kërkimit dhe filtrin e zgjedhur
  numri_shfaqur = 0

  PËR ÇDO kafshë NË listën e kafshëve BËJ
      përputhet_emri = emri i kafshës përmban tekstin e kërkimit
      përputhet_lloji = filtri është "Të gjitha" OSE lloji përputhet

      NËSE përputhet_emri DHE përputhet_lloji ATËHERË
          Shfaq kartelën e kafshës
          numri_shfaqur = numri_shfaqur + 1
      PËRNDRYSHE
          Mos e shfaq kartelën
      FUNDI NËSE
  FUNDI PËR

  NËSE numri_shfaqur = 0 ATËHERË
      Shfaq mesazhin "Nuk u gjet asnjë kafshë"
  FUNDI NËSE
FUND
```

Pseudokodi përmban **kushtin** `NËSE ... ATËHERË` dhe **ciklin** `PËR ÇDO`.

## 1.5 Roli i HTML, CSS, JavaScript dhe SQL

- **HTML:** ndërton strukturën semantike: header, navigimin, seksionet, kartelat, formularët dhe dialogun.
- **CSS:** përcakton ngjyrat, fontet, hapësirat, kartelat dhe përshtatjen në telefon përmes media queries.
- **JavaScript:** shfaq kafshët, kërkon, filtron, shton dhe fshin kafshë, validon formularët dhe ruan të dhënat në `localStorage`.
- **SQL:** përdoret për të krijuar dhe menaxhuar databazën relacionale të projektuar. SQL nuk ekzekutohet nga faqja aktuale, sepse nuk ka backend të lidhur.

## 1.6 Tabelat e databazës dhe çfarë ruhet

| Tabela | Çfarë ruan | Fusha kryesore |
|---|---|---|
| `Users` | Të dhënat e përdoruesve dhe rolin | `user_id`, `full_name`, `email`, `phone`, `role` |
| `Animals` | Të dhënat për kafshët | `animal_id`, `name`, `species`, `age_years`, `status`, `photo_url` |
| `Adoption_Requests` | Kërkesat e adoptimit | `request_id`, `animal_id`, `user_id`, `message`, `status` |
| `Favorites` | Kafshët e preferuara të përdoruesve | `user_id`, `animal_id`, `created_at` |

## 1.7 Licenca, materialet dhe privatësia

- **Kodi:** MIT License; teksti i licencës gjendet në skedarin `LICENSE`.
- **Fontet:** Fredoka dhe Nunito ngarkohen përmes Google Fonts; familjet janë nën SIL Open Font License. Në dorëzim duhet të ruhen emrat e fonteve dhe referenca e licencës.
- **Fotografitë:** fotografitë e kafshëve në kod merren nga Unsplash (`images.unsplash.com`). URL-të gjenden në `index.html` dhe `js/script.js`. Autori individual i fotografive nuk është regjistruar në kod dhe duhet shtuar nëse kërkohet kreditimi i fotografit.
- **Grafika lokale:** `images/heart-paw.png`; autori duhet të shënojë burimin e saj (e krijuar vetë, e gjeneruar me IA, ose burim tjetër) para dorëzimit.
- **Emoji:** simbole Unicode, të paraqitura nga sistemi operativ/shfletuesi.

**Privatësia:** formulari i adoptimit kërkon emër, email dhe telefon. Në këtë version demonstrues, të dhënat ruhen në `localStorage` në pajisjen/shfletuesin aktual dhe nuk dërgohen në server. Për testim duhen përdorur të dhëna fiktive. Përdoruesit nuk duhet të fusin të dhëna reale personale.

## 1.8 Përllogaritja e çmimit (vlerësim shkollor)

| Përshkrimi | Llogaritja | Shuma |
|---|---:|---:|
| Puna | 12 orë × 5 € / orë | 60,00 € |
| Shpenzime të tjera | Internet/materiale | 5,00 € |
| Nëntotali | 60 € + 5 € | 65,00 € |
| Fitimi | 15% × 65 € | 9,75 € |
| **Çmimi i vlerësuar** | 65 € + 9,75 € | **74,75 €** |

Ky është vlerësim ilustrues për detyrën shkollore, jo ofertë reale tregtare.
