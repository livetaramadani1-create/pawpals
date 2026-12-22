# Moduli 4 – Plani i testimit të Pawpals

## 4.1 Qëllimi dhe fushëveprimi

Qëllimi është të kontrollohet se funksionet kryesore të Pawpals punojnë siç pritet dhe se faqja mbetet e përdorshme në madhësi të ndryshme ekrani.

**Brenda fushëveprimit:** ngarkimi fillestar, kërkimi, filtrimi, shtimi i kafshës dhe fotos, validimi, fshirja, formulari i adoptimit, ruajtja lokale dhe pamja responsive.

**Jashtë fushëveprimit:** autentikimi, backend-i, databaza MySQL e projektuar dhe dërgimi real i kërkesave te strehimorja, sepse nuk janë të implementuara.

## 4.2 Mjedisi dhe të dhënat e testimit

- Pajisje: kompjuter dhe, nëse është e mundur, telefon.
- Shfletues: Google Chrome ose shfletues modern.
- Mjedisi: versioni lokal me Live Server dhe versioni i publikuar në GitHub Pages.
- Të dhënat: Max, Mjalt, Milo, Mochi; emër testues `Loki`; moshat 0, 1, 30 dhe vlera të pavlefshme; foto testuese JPEG/PNG; email testues `test@example.com`.
- Përdor vetëm të dhëna fiktive, jo të dhëna personale reale.

## 4.3 Orari i testimit

| Faza | Aktiviteti | Koha e planifikuar |
|---|---|---|
| 1 | Kontrolli i ngarkimit dhe pamjes | 20 minuta |
| 2 | Kërkimi dhe filtrimi | 20 minuta |
| 3 | Shtimi, fotografia, validimi dhe fshirja | 30 minuta |
| 4 | Formulari i adoptimit dhe localStorage | 20 minuta |
| 5 | Kontrolli në telefon dhe smoke test pas publikimit | 20 minuta |

## 4.4 Kriteret e hyrjes dhe daljes

**Hyrja:** skedarët janë ngarkuar, faqja hapet dhe ka shfletues modern.

**Dalja:** të gjitha rastet kritike janë ekzekutuar; gabimet janë regjistruar; funksionet kryesore nuk kanë defekte bllokuese. Rastet me status "Dështoi" duhet të korrigjohen dhe të ritestohen.

## 4.5 Dy kërkesa të paqarta të rishkruara

1. **Formulim i paqartë:** "Faqja duhet të jetë e lehtë për përdorim."  
   **Formulim i matshëm:** "Një vizitor duhet të mund të gjejë kafshët, të filtrojë sipas llojit dhe të hapë formularin e adoptimit përmes kontrolleve të dukshme, pa udhëzime shtesë. Këto hapa kontrollohen gjatë testimit të përdorshmërisë."

2. **Formulim i paqartë:** "Fotografia duhet të funksionojë edhe në telefon."  
   **Formulim i matshëm:** "Në një shfletues modern në telefon, përdoruesi duhet të mund të zgjedhë një skedar imazhi nga opsionet që ofron pajisja, ta dërgojë formularin dhe ta shohë fotografinë në kartelën e re."

## 4.6 Analiza e rrezikut (gjasë × dëm)

Shkalla: 1 = shumë e ulët, 5 = shumë e lartë. Prioriteti: 12–25 i lartë; 6–11 mesatar; 1–5 i ulët.

| Funksioni | Rreziku | Gjasë | Dëm | Rezultati | Prioriteti | Masa parandaluese |
|---|---|---:|---:|---:|---|---|
| Kërkimi | Kërkimi nuk gjen emrin për shkak të hapësirave ose shkronjave të mëdha/vogla. | 2 | 2 | 4 | I ulët | Përdor `trim()` dhe `toLowerCase()`; testim me forma të ndryshme të emrit. |
| Filtrimi | Filtri shfaq llojin e gabuar për shkak të vlerave që nuk përputhen. | 2 | 3 | 6 | Mesatar | Përdor vlera të njëjta për `data-filter` dhe llojin në objekt; testo Qentë/Macet. |
| Shtimi i kafshës | Fotoja mund të mos ruhet nëse tejkalohet hapësira e `localStorage` ose imazhi nuk lexohet. | 3 | 4 | 12 | I lartë | Zvogëlimi i fotos me canvas, kontrolli i tipit dhe mesazh gabimi. |
| Kërkesa për adoptim | Kërkesa mund të humbasë kur pastrohet `localStorage` ose përdoret pajisje tjetër. | 3 | 5 | 15 | I lartë | Përdor të dhëna testuese; shpjego kufizimin; në version real përdor backend dhe backup. |

## 4.7 Skenarët e testimit për katër funksione

### Skenari A – Kërkimi
1. Hape faqen.
2. Shkruaj `Max` në kutinë e kërkimit.
3. Kontrollo që të shfaqet Max.
4. Shkruaj tekst që nuk ekziston.
5. Kontrollo mesazhin për mungesë rezultatesh.

### Skenari B – Filtrimi
1. Hape seksionin e kafshëve.
2. Zgjidh filtrin Qentë.
3. Kontrollo që shfaqen vetëm kafshët me llojin Qen.
4. Zgjidh Macet dhe kontrollo rezultatin.
5. Zgjidh Të gjitha.

### Skenari C – Shtimi i kafshës
1. Plotëso emrin, llojin dhe moshën.
2. Zgjidh një fotografi.
3. Kliko Shto kafshën.
4. Kontrollo kartelën e re dhe fotografinë.
5. Rifresko faqen dhe kontrollo ruajtjen në localStorage.
6. Provo edhe dërgimin pa fotografi; sistemi duhet ta refuzojë.

### Skenari D – Kërkesa për adoptim
1. Kliko Adopto te një kartelë.
2. Kontrollo që dialogu tregon kafshën e zgjedhur.
3. Plotëso emrin, email-in dhe telefonin me të dhëna testuese.
4. Dërgo formularin.
5. Kontrollo mesazhin e suksesit dhe rritjen e numrit të kërkesave.

## 4.8 Rastet e testimit (test cases)

**Shënim:** kolona "Rezultati aktual" dhe "Statusi" plotësohen pasi t'i ekzekutosh testet realisht. Mos i shëno si të kaluara pa i provuar.

| ID | Funksioni | Hapat / të dhënat | Rezultati i pritur | Rezultati aktual | Statusi |
|---|---|---|---|---|---|
| TC-01 | Ngarkimi | Hape faqen me të dhëna fillestare. | Shfaqet faqja dhe kartelat pa gabim. | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-02 | Kërkimi | Shkruaj `mAx`. | Shfaqet Max (kërkimi nuk dallon shkronjat e mëdha/vogla). | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-03 | Filtrimi | Kliko Qentë. | Shfaqen vetëm Max dhe Milo (nëse të dhënat fillestare nuk janë ndryshuar). | Funksion sipas rezultatit te pritur | Kaluar (Passed)|
| TC-04 | Pa rezultate | Kërko `xyz123`. | Shfaqet mesazhi "Nuk u gjet asnjë kafshë". | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-05 | Shtim i vlefshëm | Emri Loki, lloji Qen, mosha 2, foto JPEG. | Kafsha shtohet dhe shfaqet me foto. | Funksion sipas rezultatit te pritur | Kaluar (Passed)|
| TC-06 | Foto e munguar | Plotëso fushat, por mos zgjidh foto. | Kafsha nuk shtohet; shfaqet mesazhi se fotoja është e detyrueshme. | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-07 | Mosha jashtë kufijve | Provo moshën 31 ose -1. | Vlera refuzohet nga validimi i formularit/kodit. | Funksion sipas rezultatit te pritur | Kaluar (Passed)|
| TC-08 | Skedar jo-imazh | Përpiqu të dërgosh skedar që nuk është imazh, nëse shfletuesi lejon zgjedhjen. | Shfaqet mesazh për skedar fotografie; kafsha nuk shtohet. | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-09 | Fshirje – anulim | Kliko Fshij dhe pastaj Cancel. | Kafsha mbetet në listë. |  Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-10 | Fshirje – konfirmim | Kliko Fshij dhe pastaj OK. | Kafsha largohet nga lista dhe localStorage përditësohet. | Funksion sipas rezultatit te pritur  
| Kaluar (Passed)|
| TC-11 | Adoptim i vlefshëm | Plotëso emër, `test@example.com` dhe telefon testues. | Kërkesa regjistrohet dhe numri i kërkesave rritet. | Funksion sipas rezultatit te pritur | Kaluar (Passed)|
| TC-12 | Email i pavlefshëm | Shkruaj `test@` dhe provo dërgimin. | Validimi i shfletuesit nuk lejon dërgimin. | Funksion sipas rezultatit te pritur | Kaluar (Passed) |
| TC-13 | Responsive | Hape faqen në ekran të ngushtë/telefon. | Përmbajtja përshtatet pa dalje horizontale të panevojshme; formulari lexohet. | Funksion sipas rezultatit te pritur | Kaluar (Passed)|

## 4.9 Klasat e ekuivalencës dhe vlerat kufitare

| Fusha | Klasa e vlefshme | Klasa e pavlefshme | Vlerat kufitare për testim |
|---|---|---|---|
| Emri | 1–30 karaktere, jo bosh | bosh ose mbi 30 karaktere | 0, 1, 30, 31 karaktere |
| Mosha | numër i plotë 0–30 | numër negativ, mbi 30, decimal ose bosh | -1, 0, 1, 30, 31 |
| Fotografia | skedar me MIME që fillon `image/` | pa skedar ose skedar jo-imazh | 0 skedarë, 1 skedar imazhi |
| Email | adresë në format të vlefshëm | tekst pa format email-i | `a@b.com`, `a@`, bosh |
| Lloji | Qen ose Mace | vlerë tjetër | dy opsionet e listës |

## 4.10 Matrica e gjurmueshmërisë

| Kërkesa | Rastet e testimit |
|---|---|
| FR-01 – Shfaqja e kafshëve | TC-01 |
| FR-02 – Kërkimi sipas emrit | TC-02, TC-04 |
| FR-03 – Filtrimi sipas llojit | TC-03 |
| FR-04 – Shtimi i kafshës me foto | TC-05, TC-06, TC-07, TC-08 |
| FR-05 – Fshirja e kafshës | TC-09, TC-10 |
| FR-06 – Kërkesa për adoptim | TC-11, TC-12 |
| NFR-01 – Dizajni responsive | TC-13 |
| NFR-02 – Mesazhe/etiketa të qarta | TC-04, TC-06, TC-08, TC-11 |
| NFR-03 – Validimi dhe shfaqja e sigurt | TC-06, TC-07, TC-08, TC-12 |
