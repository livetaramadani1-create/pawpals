# Moduli 5 – Publikimi dhe mirëmbajtja e Pawpals

## 5.1 Mjediset

| Mjedisi | Qëllimi | Vendndodhja |
|---|---|---|
| Zhvillimi (Development) | Shkrimi dhe kontrolli i kodit | Visual Studio Code dhe Live Server në kompjuter |
| Testimi (Testing) | Prova e funksioneve para dorëzimit | Shfletues lokal dhe versioni GitHub Pages |
| Publikimi (Production) | Versioni publik që vizitohet nga përdoruesit | GitHub Pages |

Nuk ka mjedis staging të veçantë në këtë projekt shkollor.

## 5.2 Komponentët e serverit

GitHub Pages shërben skedarë statikë HTML, CSS, JavaScript dhe imazhe. Aplikacioni aktual **nuk ka backend/API, server aplikacioni ose databazë SQL të lidhur**. `localStorage` punon në shfletuesin e vizitorit. Skedarët SQL në `database/` janë model dhe prova për modulin e dizajnimit, jo databazë aktive e faqes.

## 5.3 Hapat e publikimit

1. Kontrollo që `index.html` të jetë në rrënjën e repository-t.
2. Kontrollo që dosjet `css`, `js`, `images`, `docs` dhe `database` të jenë në rrënjë.
3. Ngarko ose përditëso skedarët në repository-n GitHub.
4. Ruaji ndryshimet me **Commit changes**.
5. Hape **Settings → Pages**.
6. Te **Build and deployment**, zgjidh **Deploy from a branch**.
7. Zgjidh branch `main` dhe folder `/(root)`, pastaj **Save**.
8. Prit përfundimin e publikimit dhe hape adresën GitHub Pages.
9. Kryej smoke test sipas listës në seksionin 5.6.

## 5.4 Siguria dhe privatësia

- Mos vendos fjalëkalime, çelësa API ose sekrete në repository publik.
- Përdor vetëm të dhëna fiktive gjatë demonstrimit.
- Formulari ruan emrin, email-in dhe telefonin në `localStorage`; ato nuk dërgohen në server. Pastro të dhënat testuese pas demonstrimit nëse pajisja përdoret nga të tjerë.
- Teksti i përdoruesit paraqitet me `textContent`; fotografia kontrollohet si imazh.
- Versioni aktual nuk ka autentikim dhe nuk është gati për përdorim real nga një strehimore.
- Në një version real, backend-i duhet të validojë të dhënat nga serveri, të zbatojë autorizim, të përdorë HTTPS dhe të mbrojë të dhënat personale.

## 5.5 Plani i kthimit në versionin e mëparshëm (rollback)

Nëse publikimi i ri ka gabime:

1. Hape repository-n në GitHub dhe shko te historia e commit-eve (**Commits**).
2. Gjej commit-in e fundit që funksiononte si duhet.
3. Përdor **Revert** nëse opsioni është i disponueshëm, ose rikthe skedarët nga versioni i mëparshëm dhe krijo një commit të ri.
4. Kontrollo që `index.html`, `css/style.css` dhe `js/script.js` të jenë në gjendjen e mëparshme të punës.
5. Prit që GitHub Pages të publikojë versionin e kthyer.
6. Hape faqen dhe përsërit smoke test-in.

Rollback-u bëhet me commit të ri, jo duke fshirë pa kontroll historinë e repository-t.

## 5.6 Smoke test pas publikimit

Plotëso statusin pas kontrollit real.

| Kontrolli | Rezultati i pritur | Statusi pas testimit |
|---|---|---|
| Faqja hapet me HTTPS | Shfaqet faqja kryesore pa gabim. | Për t'u plotësuar |
| Fotografia kryesore dhe logoja | Shfaqen pa lidhje të prishura. | Për t'u plotësuar |
| Kartelat fillestare | Shfaqen Max, Mjalt, Milo dhe Mochi nëse localStorage është i pastër. | Për t'u plotësuar |
| Kërkimi | Kërkimi me emër filtron kartelat. | Për t'u plotësuar |
| Filtrat | Qentë dhe Macet shfaqin llojin përkatës. | Për t'u plotësuar |
| Shtimi i kafshës | Kafsha me foto shtohet dhe shfaqet. | Për t'u plotësuar |
| Formulari i adoptimit | Dialogu hapet dhe pranon të dhëna testuese të vlefshme. | Për t'u plotësuar |
| Pamja në telefon | Faqja është e lexueshme dhe kontrollet përdoren lehtë. | Për t'u plotësuar |

## 5.7 Publikimi dhe mirëmbajtja

Pas çdo ndryshimi, testohen funksionet lokale, dërgohen skedarët në GitHub me commit dhe kontrollohet faqja e publikuar. Çdo problem regjistrohet dhe korrigjohet me commit të ri. Kopja e fundit e qëndrueshme ruhet në historinë e GitHub për mundësi rollback-u.
