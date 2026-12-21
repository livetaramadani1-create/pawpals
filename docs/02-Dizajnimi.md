# Moduli 2 – Dizajnimi i Pawpals

## 2.1 Palët e interesit (stakeholders)

| Pala | Interesi / përgjegjësia |
|---|---|
| Vizitori/adoptuesi | Gjen kafshë dhe dërgon kërkesë për adoptim |
| Punonjësi i strehimores | Regjistron dhe përditëson të dhënat e kafshëve dhe shqyrton kërkesat |
| Administratori | Menaxhon përdoruesit, lejet dhe mirëmbajtjen |
| Zhvilluesi | Ndërton, teston dhe mirëmban aplikacionin |
| Mësuesi/vlerësuesi | Kontrollon përmbushjen e kërkesave të projektit |

## 2.2 Kërkesat funksionale

| ID | Kërkesa funksionale | Prioriteti |
|---|---|---|
| FR-01 | Sistemi duhet të shfaqë listën e kafshëve me emër, lloj, moshë dhe fotografi/ilustrim. | Lartë |
| FR-02 | Vizitori duhet të mund të kërkojë kafshë sipas emrit. | Lartë |
| FR-03 | Vizitori duhet të mund të filtrojë listën sipas qenve, maceve ose të gjitha kafshëve. | Lartë |
| FR-04 | Përdoruesi i strehimores duhet të mund të shtojë kafshë me emër, lloj, moshë dhe fotografi. | Lartë |
| FR-05 | Përdoruesi i strehimores duhet të mund të fshijë një kafshë nga lista pas konfirmimit. | Mesëm |
| FR-06 | Vizitori duhet të mund të plotësojë dhe dërgojë formularin demonstrues të kërkesës për adoptim. | Lartë |

**Shënim i implementimit:** FR-04 dhe FR-05 janë të hapura në versionin shkollor dhe nuk mbrohen me llogari punonjësi. Kjo është thjeshtim demonstrues, jo siguri e një sistemi real.

## 2.3 Kërkesat jofunksionale

| ID | Kërkesa jofunksionale | Mënyra e verifikimit |
|---|---|---|
| NFR-01 | Faqja duhet të jetë responsive dhe e lexueshme në telefon, tablet dhe kompjuter. | Kontroll në gjerësi të ndryshme ekrani. |
| NFR-02 | Veprimet kryesore duhet të jenë të kuptueshme, me etiketa dhe mesazhe të qarta në shqip. | Testim me përdorues dhe kontroll të etiketave/mesazheve. |
| NFR-03 | Të dhënat e futura duhet të validohen dhe teksti i përdoruesit të shfaqet në mënyrë të sigurt. | Testim i fushave; përdorimi i `textContent` në JavaScript. |

## 2.4 User stories

1. **Si vizitor**, dua të shoh listën e kafshëve, që të zgjedh një kafshë që mund ta adoptoj.
2. **Si vizitor**, dua të kërkoj sipas emrit, që ta gjej më shpejt kafshën që më intereson.
3. **Si vizitor**, dua të filtroj qentë dhe macet, që të shoh vetëm llojin që preferoj.
4. **Si punonjës i strehimores**, dua të shtoj një kafshë me të dhënat dhe fotografinë e saj, që vizitorët ta shohin.
5. **Si vizitor**, dua të plotësoj kërkesën për adoptim, që strehimorja të ketë të dhënat e mia të kontaktit.

## 2.5 Skica e ekranit kryesor

Skicë konceptuale (wireframe), jo screenshot i aplikacionit:

```text
┌──────────────────────────────────────────────────────────────┐
│ 🐾 Pawpals       Ballina  Kafshët  Rreth nesh  Kontakti       │
├──────────────────────────────────────────────────────────────┤
│ MIRË SE ERDHE NË PAWPALS            [Foto qen dhe mace]       │
│ Le t'u japim kafshëve               [Një mik për jetë]        │
│ një fillim të ri.                                             │
│ [Shiko kafshët]                                               │
├──────────────────────────────────────────────────────────────┤
│ Kafshë gjithsej       Në kërkim të shtëpisë    Kërkesa        │
├──────────────────────────────────────────────────────────────┤
│ Njihuni me kafshët      [Kërko...] [Të gjitha][Qentë][Macet]  │
│ [Kartela Max]          [Kartela Mjalt]   [Kartela Milo]       │
│ [Kartela Mochi]                                                │
├──────────────────────────────────────────────────────────────┤
│ Shto një kafshë të re                                        │
│ Emri [____]  Lloji [___]  Mosha [___]  Fotografia [Zgjidh]   │
│ [Shto kafshën]                                                │
├──────────────────────────────────────────────────────────────┤
│ Le t'u japim kafshëve një shtëpi, kujdes dhe një fillim të ri │
└──────────────────────────────────────────────────────────────┘
```

## 2.6 Entitetet, tipet dhe rregullat

Entitetet bazohen në modelin relacional të skedarit `../database/schema.sql`.

| Entiteti/fusha | Tipi SQL | Rregulli / kufizimi |
|---|---|---|
| Users.user_id | INT | PK, AUTO_INCREMENT |
| Users.full_name | VARCHAR(100) | NOT NULL |
| Users.email | VARCHAR(150) | NOT NULL, UNIQUE |
| Users.phone | VARCHAR(25) | Mund të jetë NULL |
| Users.role | VARCHAR(20) | NOT NULL; vetëm visitor, shelter_staff, admin |
| Animals.animal_id | INT | PK, AUTO_INCREMENT |
| Animals.name | VARCHAR(80) | NOT NULL |
| Animals.species | VARCHAR(10) | NOT NULL; vetëm Dog ose Cat në databazë |
| Animals.age_years | SMALLINT UNSIGNED | NOT NULL; vlerë 0–30 |
| Animals.sex | VARCHAR(10) | unknown, female ose male |
| Animals.status | VARCHAR(20) | available, reserved ose adopted |
| Animals.photo_url | VARCHAR(500) | Mund të jetë NULL |
| Adoption_Requests.request_id | INT | PK, AUTO_INCREMENT |
| Adoption_Requests.animal_id | INT | FK → Animals.animal_id |
| Adoption_Requests.user_id | INT | FK → Users.user_id |
| Adoption_Requests.status | VARCHAR(20) | pending, approved ose rejected |
| Favorites.user_id | INT | PK përbërë + FK → Users.user_id |
| Favorites.animal_id | INT | PK përbërë + FK → Animals.animal_id |

## 2.7 Matrica CRUD

C = Create/krijo, R = Read/lexo, U = Update/ndrysho, D = Delete/fshij.

| Roli | Animals | Users | Adoption_Requests | Favorites |
|---|---|---|---|---|
| Vizitor | R | — | C (kërkesë) | C/R/D (në modelin e ardhshëm) |
| Punonjës i strehimores | C/R/U/D | R | R/U | — |
| Administrator | C/R/U/D | C/R/U/D | R/U/D | R/D |

Kjo matricë përshkruan lejet e synuara për sistemin e plotë. Versioni aktual frontend nuk ka autentikim dhe autorizim; nuk i zbaton këto role.

## 2.8 ERD – marrëdhëniet

Skedari burimor i diagramit është [`ERD.mmd`](ERD.mmd). Ai paraqet katër tabela, çelësat primarë/të huaj dhe marrëdhëniet:

- `Users` 1:N `Adoption_Requests`.
- `Animals` 1:N `Adoption_Requests`.
- `Users` N:M `Animals`, përmes tabelës ndërmjetëse `Favorites`.

## 2.9 Normalizimi deri në 3NF

**Forma e parë normale (1NF):** çdo fushë mban një vlerë atomike. Për shembull, email-i dhe telefoni ruhen në fusha të ndara; nuk ruhet listë email-esh në një qelizë.

**Forma e dytë normale (2NF):** tabelat me çelës të përbërë nuk kanë fusha që varen vetëm nga një pjesë e çelësit. Te `Favorites`, çelësi është `(user_id, animal_id)` dhe `created_at` lidhet me kombinimin e plotë.

**Forma e tretë normale (3NF):** fushat jo-kyçe varen nga çelësi, jo nga një fushë tjetër jo-kyçe. Të dhënat e përdoruesit ruhen te `Users`, jo kopjohen në çdo kërkesë adoptimi; të dhënat e kafshës ruhen te `Animals`, ndërsa te `Adoption_Requests` ruhen vetëm referencat me FK dhe detajet e kërkesës.

**Anomalitë që shmangen:**

- **Anomalia e përditësimit:** pa ndarje, ndryshimi i email-it të një përdoruesi do të duhej bërë në shumë kërkesa. Me `Users`, ndryshohet në një vend.
- **Anomalia e futjes:** pa tabelë të veçantë `Animals`, nuk do të mund të regjistrohej një kafshë pa pasur një kërkesë adoptimi.
- **Anomalia e fshirjes:** fshirja e një kërkese nuk duhet të fshijë të dhënat e përdoruesit ose kafshës.

## 2.10 Skedarët SQL dhe testet me futje të gabuara

- `../database/schema.sql` krijon databazën dhe katër tabelat me PK, FK dhe kufizime CHECK/UNIQUE.
- `../database/seed.sql` fut pesë rreshta demonstrues në secilën tabelë.
- `../database/invalid_inserts.sql` përmban dy komanda që pritet të dështojnë: një FK që nuk ekziston dhe një vlerë që shkel CHECK.

Përdor MySQL 8.0.16 ose më të ri që kufizimet `CHECK` të zbatohen. SQL është model i projektuar dhe nuk lidhet aktualisht me faqen GitHub Pages.
