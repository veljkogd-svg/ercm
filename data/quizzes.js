// Tri dodatna edukativna kviza na početnoj strani (ERCM Progres).
// Sve radi lokalno u pretraživaču posetioca, bez čuvanja podataka.

export const homeQuizzes = [
  {
    id: 'bezbednost',
    badge: 'Kviz 01 · Sajber bezbednost',
    title: 'Prepoznaj internet prevaru',
    subtitle: '7 stvarnih situacija sa porukama, mrežama i nalozima.',
    questions: [
      {
        rule: 'Fišing poruka',
        question: 'Stiže ti SMS: „Pošta Srbije: vaš paket ne može biti isporučen zbog nepotpune adrese. Platite taksu od 95 RSD na linku posta-rs-paket.info.“ Šta radiš?',
        answers: [
          'Platitim karticom, 95 dinara je sitnica za paket.',
          'Ne otvaram link i ne unosim karticu — proverim domen i status pošiljke isključivo na zvaničnom sajtu posta.rs.',
          'Odgovorim na SMS i pošaljem svoju tačnu kućnu adresu.'
        ],
        correct: 1,
        explanation: 'Lažni SMS-ovi o paketima su jedna od najčešćih prevara u Srbiji. Cilj nije 95 dinara, već podaci tvoje platne kartice sa lažnog sajta. Zvanični domen Pošte Srbije je posta.rs.'
      },
      {
        rule: 'Zaštita naloga',
        question: 'Drug ti šalje poruku na Instagramu: „Glasaj za mene na konkursu, samo upiši kod koji ti sada stigne u SMS-u.“ Šta se zapravo dešava?',
        answers: [
          'Nalog tvog druga je verovatno preuzet, a kod u SMS-u je zapravo kod za ulazak u TVOJ nalog.',
          'To je obična provera da nisam robot na glasanju.',
          'Slobodno šaljem kod jer u njemu ne piše moja lozinka.'
        ],
        correct: 0,
        explanation: 'Nikada nikome ne šalji verifikacioni kod iz SMS-a ili mejla. Prevaranti preuzmu jedan nalog, pa prijateljima žrtve traže njihov dvofaktorski kod ili link za reset lozinke.'
      },
      {
        rule: 'Lozinke',
        question: 'Koja je najbezbednija navika za čuvanje naloga na društvenim mrežama i mejlu?',
        answers: [
          'Jedna jaka lozinka koju koristim na svim sajtovima da je ne zaboravim.',
          'Različita lozinka za važne naloge (posebno za glavni mejl) + uključena dvofaktorska potvrda (2FA).',
          'Menjanje zadnje cifre u lozinci svakog meseca na svim profilima.'
        ],
        correct: 1,
        explanation: 'Glavni mejl je „ključ“ svih ostalih profila jer na njega stižu linkovi za promenu lozinki. Ako imaš jedinstvenu lozinku i uključenu 2FA zaštitu, curenje podataka sa nekog foruma neće ugroziti tvoje naloge.'
      },
      {
        rule: 'Javni Wi-Fi',
        question: 'Sediš u kafiću, povezan si na otvoren Wi-Fi bez šifre i želiš da proveriš mobilno bankarstvo. Šta je najpametnije?',
        answers: [
          'Isključim Wi-Fi i na minut koristim mobilne podatke svog operatera.',
          'Otvorim banku u „Incognito“ prozoru jer on šifrira javni Wi-Fi.',
          'Svejedno je, javne mreže u kafićima su uvek zaštićene.'
        ],
        correct: 0,
        explanation: 'Incognito režim samo ne čuva istoriju na tvom uređaju — ne štiti vezu na otvorenoj Wi-Fi mreži. Za bankarstvo i važne lozinke van kuće uvek je sigurniji mobilni internet.'
      },
      {
        rule: 'Lažni oglasi',
        question: 'Prodaješ patike preko oglasa. Kupac se odmah javlja na Viberu i šalje link: „Već sam uplatio preko kurirske službe, samo unesi broj kartice i CVC kod da primiš novac.“',
        answers: [
          'Unesem podatke kartice da bi mi legla uplata.',
          'Prekidam komunikaciju — za prijem uplate u Srbiji dovoljan je samo broj tekućeg računa, nikada broj kartice i CVC kod.',
          'Unesem karticu na kojoj trenutno imam malo novca.'
        ],
        correct: 1,
        explanation: 'Da bi ti neko uplatio novac, potreban mu je isključivo broj tvog tekućeg računa. Broj kartice, datum isteka i trocifreni CVC kod sa poleđine služe isključivo za skidanje novca sa računa.'
      },
      {
        rule: 'Deepfake i ucene',
        question: 'Ako neko na internetu preti mladima objavljivanjem privatnih ili montiranih fotografija i traži novac, koji je ispravan korak?',
        answers: [
          'Uplatiti novac da osoba obriše materijal.',
          'Ne uplaćivati novac, sačuvati dokaze (snimke ekrana), obratiti se odrasloj osobi od poverenja i prijaviti policiji (192) ili centru 19833.',
          'Samo obrisati svoj profil i nikome ništa ne govoriti.'
        ],
        correct: 1,
        explanation: 'Uplata novca gotovo nikada ne zaustavlja ucenjivače. Važno je sačuvati dokaze, ne ostajati sam u problemu i odmah prijaviti nadležnim službama (192, Sajber straža ili 19833 za mlade).'
      },
      {
        rule: 'Lažne nagrade',
        question: 'Stranica stara dva dana pod imenom poznatog tržnog centra deli „50 vaučera od 20.000 dinara“ svima koji ostave komentar i popune formular sa ličnim podacima.',
        answers: [
          'Popunim formular, ništa me ne košta da probam.',
          'Proverim datum osnivanja stranice i zvanični sajt tržnog centra — lažne nagradne igre služe za skupljanje ličnih podataka.',
          'Podelim objavu na storiju jer to povećava šansu za dobitak.'
        ],
        correct: 1,
        explanation: 'Prevaranti redovno prave duplikate stranica poznatih brendova bez verifikacije i istorije objava. Pre ostavljanja imena, broja telefona i adrese uvek proveri zvanični sajt brenda.'
      }
    ]
  },
  {
    id: 'zdravlje',
    badge: 'Kviz 02 · Zdrav život i stres',
    title: 'Stres, navike i ravnoteža',
    subtitle: '7 pitanja o učenju, snu, stresu i podršci među mladima.',
    questions: [
      {
        rule: 'San i učenje',
        question: 'Sutra imaš važan ispit ili kontrolni. Šta istraživanja o pamćenju kažu o učenju cele noći bez spavanja?',
        answers: [
          'Mozak tokom sna slaže i učvršćuje naučeno — bez sna opada koncentracija i teže se prisećaš onoga što si čitao.',
          'Nespavanje jedne noći uopšte ne utiče na pamćenje ako popiješ dovoljno kafe.',
          'Najbolje se pamti između 3 i 6 ujutru pred sam ispit.'
        ],
        correct: 0,
        explanation: 'Tokom sna mozak prebacuje informacije iz kratkoročnog u dugoročno pamćenje. Čak i 6 do 8 sati sna pred ispit često donese bolji rezultat nego dodatna tri sata iscrpljenog čitanja.'
      },
      {
        rule: 'Digitalni odmor',
        question: 'Učiš dva sata, umoran si i uzmeš telefon „na 10 minuta“ da skroluješ kratke klipove. Zašto se posle toga često osećaš još umornije?',
        answers: [
          'Brzi nizovi kratkih videa preplavljuju pažnju novim informacijama, pa mozak zapravo nema pravi predah.',
          'Zato što ekran fizički troši kiseonik u sobi.',
          'Zato što je pauza bila prekratka — trebalo je skrolovati bar sat vremena.'
        ],
        correct: 0,
        explanation: 'Prava pauza za mozak je kratko kretanje, čaša vode, istezanje ili pogled kroz prozor bez ekrana. Brzo skrolovanje drži pažnju u punom pogonu i otežava povratak na učenje.'
      },
      {
        rule: 'Prepoznavanje stresa',
        question: 'Koji znak ukazuje da obična trema prelazi u hroničan stres na koji treba obratiti pažnju?',
        answers: [
          'Kratka trema deset minuta pre javnog nastupa ili odgovaranja.',
          'Nedeljama prisutna iscrpljenost, problemi sa snom, razdražljivost i povlačenje od društva i obaveza.',
          'Uzbuđenje pred početak novog projekta ili takmičenja.'
        ],
        correct: 1,
        explanation: 'Kratkotrajna trema pred važan događaj je normalna reakcija tela. Ali kada napetost, nesanica i bezvoljnost traju nedeljama, to je signal da treba usporiti i razgovarati sa nekim.'
      },
      {
        rule: 'Podrška prijatelju',
        question: 'Primećuješ da se blizak drug povukao, stalno je neraspoložen i kaže da mu je „sve previše“. Koja reakcija najviše pomaže?',
        answers: [
          'Kažem mu: „Ma nije ti ništa, drugi imaju mnogo veće probleme, samo misli pozitivno.“',
          'Saslušam ga bez osuđivanja, pokažem da sam tu i predložim da zajedno potražimo savet stručnjaka ili odrasle osobe od poverenja.',
          'Ignorišem to da mu ne bih stajao na muku.'
        ],
        correct: 1,
        explanation: 'Umanjivanje tuđeg problema („nije ti ništa“) zatvara razgovor. Iskreno slušanje bez osude i ohrabrivanje da se obrati psihologu ili savetovalištu pravi ogromnu razliku.'
      },
      {
        rule: 'Kretanje i telo',
        question: 'Koliko redovne fizičke aktivnosti (brza šetnja, trčanje, bicikl, trening) već merljivo pomaže u smanjenju napetosti i stresa?',
        answers: [
          'Samo profesionalni treninzi od najmanje dva sata dnevno imaju efekta.',
          'Već 20 do 30 minuta umerenog kretanja ili šetnje dnevno snižava nivo hormona stresa i popravlja raspoloženje.',
          'Fizička aktivnost utiče samo na mišiće, nema nikakve veze sa stresom.'
        ],
        correct: 1,
        explanation: 'Umereno kretanje podstiče lučenje endorfina, opušta mišićnu napetost i poboljšava kvalitet sna — nije neophodan naporan trening da bi osetio olakšanje.'
      },
      {
        rule: 'Postavljanje granica',
        question: 'Stalno prihvataš tuđe molbe i obaveze iako već kasniš sa svojim obavezama, jer ti je neprijatno da odbiješ. Kako izgleda zdrava granica?',
        answers: [
          'Obećam da ću pomoći, pa se posle ne javljam na telefon.',
          'Mirno i iskreno kažem: „Rado bih pomogao, ali ove nedelje imam previše obaveza i ne mogu da stignem.“',
          'Prihvatim sve i spavam po tri sata.'
        ],
        correct: 1,
        explanation: 'Reći „ne“ na pristojan i jasan način nije sebičnost, već čuvanje zdravlja i poštovanje tuđeg vremena — mnogo je poštenije od obećanja koje ne možeš da ispuniš.'
      },
      {
        rule: 'Besplatna pomoć',
        question: 'Da li u Srbiji postoji besplatna i anonimna telefonska linija za očuvanje mentalnog zdravlja i podršku u krizi?',
        answers: [
          'Da — nacionalna linija za mentalno zdravlje 0800 309 309 (radi 0–24h, besplatan poziv), kao i Centar Srce (0800 300 303).',
          'Ne, psihološka podrška postoji isključivo u privatnim ordinacijama.',
          'Postoji samo ako prethodno pošalješ pismenu molbu poštom.'
        ],
        correct: 0,
        explanation: 'Nacionalna linija 0800 309 309 dostupna je besplatno i anonimno 24 sata dnevno, a mladima su dostupna i studentska i omladinska savetovališta u domovima zdravlja.'
      }
    ]
  },
  {
    id: 'vrednosti',
    badge: 'Kviz 03 · Mediji i društvo',
    title: 'Kritičko mišljenje i dijalog',
    subtitle: '7 situacija o vestima, algoritmima, stereotipima i komunikaciji.',
    questions: [
      {
        rule: 'Provera vesti',
        question: 'Vidiš dramatičan naslov velikim slovima sa tri uzvičnika i rečenicom „ŠOKANTNO! Delite pre nego što obrišu!“, bez imena autora i izvora. Šta je prvi znak opreza?',
        answers: [
          'Takvi naslovi namerno ciljaju strah i bes da bi kliknuo i podelio tekst pre nego što proveriš činjenice.',
          'Ako piše „pre nego što obrišu“, znači da je vest sigurno 100% istinita.',
          'Broj lajkova ispod objave je dovoljan dokaz da je informacija tačna.'
        ],
        correct: 0,
        explanation: 'Senzacionalizam, izazivanje panike i nedostatak potpisa i izvora klasični su znaci klikbejta ili dezinformacije. Pouzdana vest navodi ko, gde, kada i odakle potiče podatak.'
      },
      {
        rule: 'Algoritmi mreža',
        question: 'Zašto ti se na TikToku ili Instagramu čini da „apsolutno svi misle isto“ o nekoj temi čim lajkuješ nekoliko objava o njoj?',
        answers: [
          'Zato što algoritam pravi „filter mehur“ — prikazuje ti sadržaj sličan onome na čemu si se zadržao, a sakriva drugačije poglede.',
          'Zato što mreže prikazuju sve objave svih ljudi potpuno nasumično.',
          'Zato što u društvu zaista ne postoji nijedno drugo mišljenje.'
        ],
        correct: 0,
        explanation: 'Algoritmi društvenih mreža optimizovani su da te zadrže na ekranu, pa ti nude još istog sadržaja. Zato lako stekneš pogrešan utisak da je jedan stav jedini koji postoji.'
      },
      {
        rule: 'Stereotipi',
        question: 'U timu za studentski projekat neko kaže: „Nemoj njoj da daješ programiranje, devojke bolje neka srede prezentaciju.“ Šta je problem u toj rečenici?',
        answers: [
          'To je rodni stereotip koji unapred ograničava ljude prema polu umesto prema stvarnom znanju i interesovanju.',
          'To je naučno pravilo podele rada u IT timovima.',
          'Nema nikakvog problema ako je rečeno uz osmeh.'
        ],
        correct: 0,
        explanation: 'Stereotipi procenjuju pojedinca na osnovu predrasude o grupi, a ne na osnovu njegovih veština. U dobrom timu zadaci se dele prema znanju, želji za učenjem i dogovoru.'
      },
      {
        rule: 'Rešavanje konflikta',
        question: 'U porodici ili timu nastane nesporazum oko podele obaveza. Koji način razgovora najpre vodi dogovoru?',
        answers: [
          '„Ti nikad ništa ne radiš i uvek misliš samo na sebe!“',
          '„Kada sav posao ostane za poslednje veče, pod velikim sam pritiskom — hajde da unapred podelimo ko šta radi.“',
          'Ćutim tri dana i čekam da druga strana sama pogodi zašto sam ljut.'
        ],
        correct: 1,
        explanation: 'Takozvane „ja-poruke“ opisuju konkretan problem i tvoje osećanje bez vređanja druge osobe, dok reči „ti nikad / ti uvek“ odmah izazivaju odbranu i svađu.'
      },
      {
        rule: 'Snimak van konteksta',
        question: 'Na mrežama kruži isečak videa od 8 sekundi u kom izgleda kao da neko izgovara nešto skandalozno. Kako proveravaš da li je manipulacija?',
        answers: [
          'Potražim ceo originalni snimak i datum — kratki isečci često su izvučeni iz konteksta ili stari nekoliko godina.',
          'Odmah napišem oštar komentar ispod snimka.',
          'Ako snimak ima mnogo deljenja, nema potrebe tražiti ceo razgovor.'
        ],
        correct: 0,
        explanation: 'Sečenje rečenice na pola ili objavljivanje starog snimka kao da se desio danas najlakši je oblik manipulacije — čak i bez ikakve AI montaže.'
      },
      {
        rule: 'Pristupačnost i jednake šanse',
        question: 'Organizuješ događaj ili tribinu za mlade u svom gradu. Kako pokazuješ da misliš na jednake šanse svih mladih?',
        answers: [
          'Proverim da li je prostor fizički pristupačan osobama sa invaliditetom i unapred pitam učesnike da li im je potrebna neka prilagodba.',
          'O tome razmišljam tek ako se neko požali na ulazu.',
          'Jednake šanse znače samo da je ulaz besplatan.'
        ],
        correct: 0,
        explanation: 'Uključivanje mladih sa invaliditetom i posebnim potrebama počinje u planiranju događaja — od izbora pristupačnog prostora do jasnih informacija u pozivu.'
      },
      {
        rule: 'Kultura dijaloga',
        question: 'Šta je znak zrelog razgovora kada se sa nekim ne slažeš oko društvene teme?',
        answers: [
          'Napadam argumente i proveravam činjenice, a ne vređam ličnost sagovornika — i spreman sam da čujem drugu stranu.',
          'Pobeđuje onaj ko govori glasnije i prekida sagovornika.',
          'Svakoga ko misli drugačije odmah blokiram i izvređam.'
        ],
        correct: 0,
        explanation: 'Kultura dijaloga ne znači da svi moramo da mislimo isto, već da razlikujemo raspravu o idejama od napada na čoveka.'
      }
    ]
  }
];
