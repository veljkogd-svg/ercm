# ERCM Progres

Responzivna prezentaciona stranica na srpskoj latinici. Čist HTML, CSS i JavaScript, bez biblioteka, CMS-a, baze podataka ili serverske aplikacije. Potreban je Node.js 20 ili noviji samo za lokalni pregled i pripremu fajlova.

Fontovi IBM Plex Sans (promenljiva težina od 400 do 700, za tekst i naslove) i IBM Plex Mono (400 i 500, za male oznake) hostuju se lokalno iz `assets/fonts/`, sa podrškom za srpsku latinicu. Licenca (SIL Open Font License) je u `assets/fonts/IBMPlex-OFL.txt`. Posetioci ne kontaktiraju Google Fonts servere.

## Lokalni pregled

```sh
npm run dev
```

Otvorite `http://127.0.0.1:4173`. Instalacija paketa nije potrebna. Zaustavljanje servera: `Ctrl+C`.

Ako Windows PowerShell blokira `npm.ps1`, koristite `npm.cmd run dev` i `npm.cmd run build`. Nije potrebno menjati sistemske dozvole.

```sh
npm run build
npm run preview
```

Build kopira samo javne fajlove u `dist/`. Taj direktorijum sadrži sve što je potrebno za hosting. Lokalna evidencija `.build-files.json` omogućava uklanjanje starih kopija kada se izvorni fajl ukloni. Build briše samo ranije generisane fajlove, a ne nepoznate datoteke ili direktorijume.

## Objavljivanje (Vercel)

Sajt je na Vercel-u, koji je povezan sa privatnim repozitorijumom `ercmpr`. Kod se čuva u dva repozitorijuma, pa posle commit-a idu dve komande:

```sh
git push origin main
git push ercmpr main
```

Druga komanda objavljuje sajt: Vercel sam pokreće `npm run build` i objavljuje folder `dist` (podešeno u `vercel.json`).

**Važno:** Vercel je na besplatnom (Hobby) planu, pa privatni repozitorijum prihvata samo commit-e koje potpiše vlasnik naloga, GitHub nalog `veljkogd-svg`. Zato je u ovom projektu (samo ovde, ne globalno) podešen taj potpis. Proverava se ovako:

```sh
git config user.name
git config user.email
```

Treba da piše `veljkogd-svg` i `352119862+veljkogd-svg@users.noreply.github.com`. Ako commit potpiše drugi nalog, Vercel prikaže „Deployment Blocked“.

## Radionica i prijave

Podaci su u `data/site.js`:

- `registrations: 17` je ručno unet broj prijava. Sajt nema sistem za automatsko brojanje.
- Termini su **24. januara 2027. i 21. februara 2027.**, online preko Zooma. Godina je potvrđena; vreme održavanja nije dostavljeno.
- `registrationUrl: null` uključuje prijavu putem email klijenta na `ercmprogres@gmail.com`. Sam klik ne šalje prijavu i ne povećava broj prijava.
- Kada postoji obrazac za prijavu, unesite njegovu punu `https://` adresu u `registrationUrl`.

Posle promene podataka ponovo pokrenite build i objavite ažuriranje. Vidljivi statički tekst u `index.html` služi i kao sadržaj pre učitavanja JavaScripta; uskladite ga kada menjate termine ili kontakt.

## Projekti kroz godine (vremenska linija i prozori)

U sekciji `#projekti` u `index.html` je vremenska linija „Projekti kroz godine“ (2025. → 2026. → 2027.). Realizovani projekti su:

| Projekat | Period | Podrška | Stranica |
| --- | --- | --- | --- |
| Most jednakih prava | mart – jun 2025. | ne navodi se | `projekti/most-jednakih-prava.html` |
| Sport i inovacije | jul – avgust 2025. | ne navodi se | nema (namerno samo kratka kartica) |
| StudRun 2025 | jul – novembar 2025. | Ministarstvo turizma i omladine | `projekti/studrun.html` |
| Zelena agenda za mlade | tokom 2025. | nije dostavljena | nema (kratka kartica) |
| Izaberi zdravlje – mladi bez stresa | tokom 2025. | nije dostavljena | nema (kratka kartica) |
| Kultura podrške | decembar 2025 – jul 2026. | Ministarstvo za brigu o porodici i demografiju | `projekti/kultura-podrske.html` |
| Porodica kao izbor budućnosti | 1. jul – 31. avgust 2026. | Ministarstvo za brigu o porodici i demografiju | `projekti/porodica-kao-izbor-buducnosti.html` |
| StudRun 2026 | jul – oktobar 2026. | Ministarstvo turizma i omladine | `projekti/studrun.html#studrun-2026` |

StudRun 2025 i 2026 dele jednu stranicu; deo za 2026. ima `id="studrun-2026"`. Kada stigne izveštaj za 2026, u prozor `dialog-studrun-2026` dodaj rezultate.

**Ko je podržao projekat ne piše na karticama.** Vidi se tek kad se klikne: u prozoru (`dialog-support`) i na stranici projekta (`project-support` i „Podrška“ u osnovnim podacima). Za Most jednakih prava i Sport i inovacije podrška se namerno ne navodi nigde.

Kako radi:

- Svaka kartica (`history-card`) ima link u naslovu sa `data-dialog="id prozora"`. Klik otvara prozor (`<dialog class="project-dialog">`, na dnu `index.html`) sa kratkim opisom i dugmetom „Pročitaj ceo opis“.
- Bez JavaScript-a (i za Google) taj link vodi pravo na stranicu projekta u folderu `projekti/`.
- Dok se skroluje, zelena linija se puni, a tačka pored projekta „zasvetli“ kad linija stigne do nje (`updateHistory` u `app.js`). Godina levo ostaje zalepljena dok prolaze projekti te godine (`position: sticky`).
- Naslovi kartica se sami pojavljuju i na pokretnim trakama iznad.

Novi realizovan projekat dodaješ u četiri koraka:

1. Kopiraj stranicu iz `projekti/` (na primer `studrun.html`), promeni ime fajla, `<title>`, `description`, canonical i `og:` adrese i tekst. Red `<meta name="robots" content="noindex, follow">` ostavi kako jeste.
2. U `index.html` kopiraj jedan `<li class="history-item">` i promeni datum, naziv, opis, link i `data-dialog`.
3. Na dnu `index.html` kopiraj jedan `<dialog class="project-dialog">`, daj mu isti `id` kao u `data-dialog` i upiši podršku i rezultate.
4. **Ne** dodaj stranicu u `sitemap.xml` (u pretrazi je samo početna, vidi „Google i SEO“).

Na sajtu ne objavljujemo iznose novca, a ni brojeve učesnika iz izveštaja: rezultate pišemo rečima. Podršku ističemo formulom „Uz finansijsku podršku …“.

## Od ideje do akcije (animacija u „O nama“)

Na kraju sekcije `#o-nama` je traka sa četiri koraka iz opisa organizacije: Ideja → Učimo → Povezujemo se → Pravimo pomak. Dok se skroluje nadole, strelica iz logotipa putuje udesno i pali korake, a krupan slogan „Ideje pokreću · Mladi menjaju · ERCM Progres“ klizi ulevo. Kad se skroluje nagore, sve ide nazad.

Sve pokreće jedna CSS promenljiva `--progress` (od 0 do 1) koju računa `updateJourney()` u `app.js`. Kada su animacije pauzirane ili isključene, strelica mirno stoji na poslednjem koraku i svi koraci su upaljeni.

## Kratke kartice

**Sport i inovacije** namerno ima samo kratku karticu (datum, naziv, jedna rečenica): bez prozora, bez stranice i bez podrške. Tako je Veljko tražio, pa se to ne dopunjuje.

Zelena agenda za mlade i Izaberi zdravlje su realizovani tokom 2025, ali za njih još nemamo mesece, podršku ni izveštaj. Zato imaju kratku karticu (`history-card-short`): datum „Tokom 2025.“, naziv i jednu rečenicu, bez prozora i bez stranice. Kada stignu podaci, kartica dobija link sa `data-dialog`, „Pogledaj projekat“, prozor i stranicu u `projekti/` (koraci iznad), a klasa `history-card-short` se briše.

Svi projekti su sada na vremenskoj liniji; ranija lista kartica iz `data/projects.js` je uklonjena. Nema izmišljenih rezultata ili projekata.

Svaki objekat podržava sledeća polja:

| Polje | Sadržaj |
| --- | --- |
| `title` | naziv stvarnog projekta |
| `description` | kratak opis |
| `image` | opciona putanja, npr. `assets/projekat.webp` |
| `imageAlt` | smislen opis fotografije |
| `url` | opciona puna adresa projekta |
| `category` | opciona oblast ili vrsta projekta |

Fotografije smestite u `assets/`. Koristite optimizovane WebP/AVIF/JPEG fajlove i stvarne podatke. Projekat bez URL-a ne vodi na posebnu stranicu. Raspored podržava proširivanje niza.

## Projekat „Pitaj pametno“

**Ideja kampanje:** „AI ti daje odgovore. Pametna pitanja su na tebi.“ Sve se oslanja na jedno pravilo koje se lako pamti, **Pitaj. Proveri. Pazi.** (Pitaj jasno, proveri odgovor, pazi šta deliš). Hešteg je `#PitajPametno`.

Gde se projekat vidi na sajtu:

- **Početna, odmah ispod uvodnog dela** (sekcija `#pitaj-pametno`, pre trake i pre Google AI Pro dela): tri velika dugmeta (kviz, alat, izazov), pravilo 3P, istaknuta rečenica, 5 tekstova i poziv „Pošalji pitanje“. Red sa osnovnim podacima (Vrsta, Za koga, Gde, Status) je namerno sklonjen sa početne; ostao je samo na stranici projekta.
- **Meni:** „Pitaj pametno“ je prvi link i ima svetlozeleni marker (`nav-campaign-link`).
- **Uvod (hero):** link „Novi projekat: Kviz #PitajPametno“ vodi pravo na kviz. Traka ispod sekcije ima „PITAJ. PROVERI. PAZI.“
- **Vremenska linija:** tamna kartica „U toku“ za 2026. vodi na stranicu projekta.
- **Svaki tekst u `blog/`** na kraju ima zeleni poziv na kviz (`quiz-cta`).

### Stranica projekta: `projekti/pitaj-pametno.html`

Na njoj su kviz, alat „Sastavi pametno pitanje“, izazov „7 dana pametnog AI-ja“, rečnik AI pojmova, svi tekstovi, kontakti za pomoć i „Pošalji pitanje“. Na vrhu su ista tri dugmeta kao na početnoj, pa posetilac odmah skače gde želi (`#kviz`, `#sastavi`, `#izazov`, `#recnik`, `#tekstovi`, `#pomoc`, `#pitanje`).

Kviz i alat pokreće `projekti/pitaj-pametno.js`. Sve radi u pretraživaču posetioca: ništa se ne šalje na server i ništa se ne čuva.

**Novo pitanje u kvizu:** u `pitaj-pametno.js`, u nizu `questions`, kopiraj jedan blok `{ ... }` i promeni tekst. `correct` je redni broj tačnog odgovora i broji se od 0 (prvi odgovor je 0). Objašnjenje mora da se slaže sa tekstovima u `blog/`, bez izmišljenih podataka. Granice za rezultat (9+ i 6+) u funkciji `showResult` važe za 10 pitanja; ako se broj pitanja promeni, promeni i njih.

**Link za deljenje kviza:** https://www.ercmprogres.org.rs/projekti/pitaj-pametno.html#kviz (ovaj link ide u opis profila na mrežama i na QR kod).

Stranica ima `noindex`, kao i ostale stranice osim početne.

### Tekstovi projekta (blog)

Tekstovi projekta su u folderu `blog/`, jedan HTML fajl po tekstu. Novi tekst dodaješ ovako:

1. Kopiraj postojeći fajl iz `blog/` (na primer `deca-i-ai.html`) pod novim imenom, malim slovima i sa crticama, bez č, ć, š, ž, đ u imenu fajla.
2. U novom fajlu promeni `<title>`, `description`, naslov, vreme čitanja, tekst i izvore.
3. U `index.html`, u sekciji `#pitaj-pametno`, kopiraj jednu `<a class="post-card">` karticu i promeni link, naslov i opis.
4. U `projekti/pitaj-pametno.html`, u delu „Tekstovi projekta“, dodaj isti link.

U tekstovima stoje samo proverljive tvrdnje: svaka brojka ima izvor na dnu teksta. Iskustva sa radionica pišu se samo ako su stvarna.

## Stranice realizovanih projekata

Detaljan opis projekta ide u folder `projekti/`. Stranica koristi iste stilove kao blog. Stranice su povezane linkom „Sledeći projekat“ na dnu: Most jednakih prava → StudRun → Kultura podrške → Porodica kao izbor budućnosti → Pitaj pametno (`projekti/pitaj-pametno.html`).

Tekst za „Porodica kao izbor budućnosti“ je **okvirni**: napisan je prema nazivu projekta (ciljevi i teme, bez rezultata). Kada stigne izveštaj, proveri ga i dopuni rezultatima, i na stranici i u prozoru `dialog-porodica`.

## Google i SEO

Adresa sajta je **https://www.ercmprogres.org.rs** (adresa bez `www` automatski vodi na nju).

- **U Google pretrazi želimo samo početnu stranu.** Sve ostale stranice (`projekti/` i `blog/`) imaju u `<head>` red `<meta name="robots" content="noindex, follow">`: Google ih ne prikazuje u rezultatima, ali sme da prati linkove sa njih. Svaka nova stranica (projekat ili blog tekst) mora da ima taj red.
- `robots.txt` namerno dozvoljava čitanje celog sajta. Kad bismo zabranili folder, Google ne bi mogao da vidi `noindex` i adresa bi ipak mogla da se pojavi u pretrazi.
- `sitemap.xml` sadrži samo početnu stranu. Nove stranice se ovde **ne** dodaju.
- Svaka stranica u `<head>` ima `<link rel="canonical">` sa svojom punom adresom i `og:` podatke za deljenje na mrežama (sa punom adresom slike).
- `index.html` ima podatke o organizaciji za Google (`<script type="application/ld+json">`).
- `google4393c7f614b64c0a.html` je potvrda da je sajt naš za Google Search Console. **Ne brisati** ga i ne menjati mu sadržaj, inače Google gubi potvrdu. Nalazi se na spisku fajlova u `scripts/build.mjs`.

Jednom (ručno) treba prijaviti sajt Google-u:

1. Otvori [Google Search Console](https://search.google.com/search-console) i dodaj sajt `https://www.ercmprogres.org.rs`.
2. Potvrdi da je sajt vaš (najlakše preko DNS zapisa kod registra domena ili HTML oznake koju Google da).
3. U meniju „Sitemaps“ upiši `sitemap.xml` i pošalji.
4. Za ostale stranice **ne** traži indeksiranje („Request indexing“). Stranice koje su već bile u pretrazi nestaju same kad Google ponovo poseti stranicu i vidi `noindex` (obično za nekoliko dana do par nedelja). Brže može preko „Removals“ u Search Console-u.

## Plan za 2027.

Sekcija `#plan-2027` u `index.html` prikazuje tri projekta, svaki sa jednom rečenicom. Iznad njih stoji traka „Plan projekata za 2027.“ (`plan-status`). Tekst u traci menjaš samo kad Upravni odbor usvoji odluku.

## Struktura

```text
index.html         Sadržaj i SEO metapodaci
styles.css         Vizuelni sistem i responzivni prikaz
app.js             Navigacija, animacije i dinamički sadržaj
blog/              Tekstovi projekta „Pitaj pametno“ i blog.js (traka čitanja)
projekti/          Stranice projekata; pitaj-pametno.html i .js su kviz i alati projekta
data/site.js       Podaci radionice
assets/            Logo, fontovi i ostali javni resursi
scripts/           Lokalni server i priprema za hosting
robots.txt         Pravila za pretraživače
sitemap.xml        Spisak svih stranica za Google
vercel.json        Podešavanja za Vercel (build komanda i folder dist)
_headers           HTTP zaglavlja za staru Cloudflare kopiju (Vercel ga ne čita)
dist/              Pripremljen sajt nakon build-a
dokumenti/         Interni dokumenti (nije u gitu i ne ide na sajt)
```

Animacije poštuju `prefers-reduced-motion` i mogu se pauzirati kružnim dugmetom u donjem levom uglu. Broj članova organizacije je 21. Kontakt, broj članova i projekti menjaju se samo prema potvrđenim podacima.

Godina, datumi i kontakt su već uneti. Vreme početka i Zoom link nisu dostavljeni i nisu izmišljeni.
