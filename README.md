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

## Dodavanje projekata

U `data/projects.js` dodajte objekte u niz `projects`. Dok je niz prazan, prikazuje se dizajnirana najava budućih projekata. Nema izmišljenih rezultata ili projekata.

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

## Projekat „Pitaj pametno“ (blog)

„Pitaj pametno“ je predstavljen kao projekat na dva mesta: u sekciji `#pitaj-pametno` (traka „Novi projekat“, naslov, osnovni podaci) i kao prvi unos u `data/projects.js`, pa se pojavljuje i među „Našim projektima“.

Tekstovi projekta su u folderu `blog/`, jedan HTML fajl po tekstu. Novi tekst dodaješ ovako:

1. Kopiraj postojeći fajl iz `blog/` (na primer `deca-i-ai.html`) pod novim imenom, malim slovima i sa crticama, bez č, ć, š, ž, đ u imenu fajla.
2. U novom fajlu promeni `<title>`, `description`, naslov, vreme čitanja, tekst i izvore.
3. U `index.html`, u sekciji `#pitaj-pametno`, kopiraj jednu `<a class="post-card">` karticu i promeni link, naslov i opis.

U tekstovima stoje samo proverljive tvrdnje: svaka brojka ima izvor na dnu teksta. Iskustva sa radionica pišu se samo ako su stvarna.

## Stranice realizovanih projekata

Detaljan opis projekta ide u folder `projekti/` (trenutno `kultura-podrske.html`). Stranica koristi iste stilove kao blog. Da bi kartica u „Našim projektima“ vodila na nju, u `data/projects.js` upiši putanju u polje `url`, na primer `'projekti/kultura-podrske.html'`.

Projekat „Kultura podrške – mladi za zdravu porodicu“ je istaknut i velikim blokom na početnoj strani (`featured-project` u `index.html`). Na sajtu ne objavljujemo iznose novca iz izveštaja.

## Plan za 2027.

Sekcija `#plan-2027` u `index.html` prikazuje tri projekta, svaki sa jednom rečenicom. Iznad njih stoji traka „Plan projekata za 2027.“ (`plan-status`). Tekst u traci menjaš samo kad Upravni odbor usvoji odluku.

## Struktura

```text
index.html         Sadržaj i SEO metapodaci
styles.css         Vizuelni sistem i responzivni prikaz
app.js             Navigacija, animacije i dinamički sadržaj
blog/              Tekstovi projekta „Pitaj pametno“ i blog.js (traka čitanja)
projekti/          Stranice sa detaljnim opisom realizovanih projekata
data/site.js       Podaci radionice
data/projects.js   Lista projekata
assets/            Logo, fontovi i ostali javni resursi
scripts/           Lokalni server i priprema za hosting
vercel.json        Podešavanja za Vercel (build komanda i folder dist)
_headers           HTTP zaglavlja za staru Cloudflare kopiju (Vercel ga ne čita)
dist/              Pripremljen sajt nakon build-a
dokumenti/         Interni dokumenti (nije u gitu i ne ide na sajt)
```

Animacije poštuju `prefers-reduced-motion` i mogu se pauzirati kružnim dugmetom u donjem levom uglu. Broj članova organizacije je 21. Kontakt, broj članova i projekti menjaju se samo prema potvrđenim podacima.

Godina, datumi i kontakt su već uneti. Vreme početka i Zoom link nisu dostavljeni i nisu izmišljeni. Kada bude poznat konačni domen, postavite apsolutnu adresu za `og:image` i dodajte canonical URL u `index.html`.
