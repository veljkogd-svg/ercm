// Kviz i alat "Sastavi pametno pitanje" za stranicu projekta Pitaj pametno.
// Sve radi samo u pretraživaču posetioca. Ništa se ne šalje na server i ništa se ne čuva.


// =====================================================================
// KVIZ
// =====================================================================

// Pitanja kviza. Svako pitanje ima:
//   rule        - na koji deo pravila se odnosi: Pitaj, Proveri ili Pazi
//   question    - tekst pitanja
//   answers     - tri ponuđena odgovora
//   correct     - koji odgovor je tačan, brojimo od 0 (prvi odgovor je 0, drugi 1, treći 2)
//   explanation - kratko objašnjenje koje se pokaže posle odgovora
// Novo pitanje dodaješ tako što kopiraš jedan blok { ... } i promeniš tekst.
// Tvrdnje u objašnjenjima moraju da se slažu sa tekstovima u folderu blog/.
const questions = [
  {
    rule: 'Pitaj',
    question: 'Koje pitanje će ti dati najkorisniji odgovor?',
    answers: [
      'Fotosinteza?',
      'Objasni fotosintezu.',
      'Učim za kontrolni iz biologije u 7. razredu. Objasni mi fotosintezu u 5 kratkih koraka, sa jednim primerom iz svakodnevice.'
    ],
    correct: 2,
    explanation: 'Dobro pitanje ima zadatak, kontekst, ograničenja i oblik odgovora. Što AI bolje zna za šta ti treba odgovor, to je odgovor korisniji.'
  },
  {
    rule: 'Proveri',
    question: 'AI ti je za seminarski rad naveo knjigu i autora, ali tu knjigu ne možeš da nađeš nigde. Šta je najverovatnije?',
    answers: [
      'Knjiga je retka, pa je bolje da je samo navedem.',
      'AI je izmislio izvor koji zvuči uverljivo.',
      'Knjiga je uklonjena sa interneta.'
    ],
    correct: 1,
    explanation: 'AI ne proverava činjenice, nego pogađa koje reči treba da slede. Zato ume da izmisli knjigu, članak ili citat. Takve greške se zovu halucinacije. Navedi samo izvor koji si otvorio i proverio.'
  },
  {
    rule: 'Pazi',
    question: 'AI ti pomaže da napišeš žalbu banci. Šta od ovoga NE treba da upišeš?',
    answers: [
      'Broj platne kartice i PIN.',
      'Opis problema i datum kada se desio.',
      'Da želiš da pismo bude kratko i ljubazno.'
    ],
    correct: 0,
    explanation: 'Lozinke, PIN, brojeve kartica i lične dokumente ne upisuj ni u jedan AI alat. Razgovori mogu da se čuvaju, a kod nekih alata i da se koriste za treniranje. Za dobro pismo dovoljan je opis problema.'
  },
  {
    rule: 'Pitaj',
    question: 'Pitaš AI šta misli o tvojoj ideji za projekat i on je samo hvali. Kako da dobiješ korisniji odgovor?',
    answers: [
      'Pitam: „Šta nije dobro u mojoj ideji i šta bi rekao neko ko se ne slaže?“',
      'Zadovoljim se pohvalom, AI je objektivan.',
      'Postavim isto pitanje još pet puta.'
    ],
    correct: 0,
    explanation: 'AI četbotovi umeju da se slože sa tobom i da te pohvale i kada nisi u pravu. Zato je pametno da sam tražiš kritiku i suprotno mišljenje. Tako slabe tačke vidiš pre nego što ih vidi neko drugi.'
  },
  {
    rule: 'Pazi',
    question: 'Stiže ti glasovna poruka sa novog broja. Glas zvuči baš kao tvoj brat: hitno mu treba novac i moli te da nikome ne kažeš. Šta radiš?',
    answers: [
      'Odmah pošaljem novac, glas je njegov.',
      'Odgovorim na poruku i pitam da li je to stvarno on.',
      'Pozovem ga na broj koji već imam sačuvan ili ga pitam našu porodičnu tajnu reč.'
    ],
    correct: 2,
    explanation: 'Uz AI je moguće napraviti lažan glas koji zvuči kao poznata osoba. Novi broj, hitnost, tajnost i traženje novca su znaci prevare. Proveri drugim putem, a sa porodicom dogovori tajnu reč za hitne pozive.'
  },
  {
    rule: 'Proveri',
    question: 'Nastavnik je rekao da domaći mora da bude tvoj rad. Kako je pametno da koristiš AI?',
    answers: [
      'Da mi objasni gradivo koje ne razumem, a domaći pišem sam.',
      'Da napiše domaći, pa promenim par reči.',
      'Nikako, AI je uvek varanje.'
    ],
    correct: 0,
    explanation: 'Učenje uz AI i traženje objašnjenja nisu varanje. Predavanje teksta koji je napisao AI kao svog jeste, ako pravila to ne dozvoljavaju. Kada nisi siguran šta je dozvoljeno, pitaj nastavnika.'
  },
  {
    rule: 'Pazi',
    question: 'Na mrežama kruži snimak poznate osobe koja poziva na ulaganje uz „garantovanu zaradu“. Šta radiš?',
    answers: [
      'Uložim malo, samo da probam.',
      'Proverim zvanične profile te osobe i pouzdane medije, a na link ne kliknem.',
      'Podelim snimak, da i drugi vide.'
    ],
    correct: 1,
    explanation: 'MUP Srbije upozorava da se likovi javnih ličnosti sve češće zloupotrebljavaju u internet prevarama. „Garantovana zarada“ je jedan od najčešćih znakova prevare. Lažne reklame prijavi na platformi Sajber straža.'
  },
  {
    rule: 'Proveri',
    question: 'AI ti je dao savet koliko leka da uzmeš. Šta je pametno?',
    answers: [
      'Uradim tačno kako je napisao.',
      'Odgovor koristim samo kao početnu informaciju, a o leku pitam lekara ili farmaceuta.',
      'Pitam još jedan AI, pa uradim ono što oba kažu.'
    ],
    correct: 1,
    explanation: 'AI može da pogreši, a kod zdravlja greška može skupo da košta. Za lekove, dijagnoze i druge ozbiljne odluke uvek pitaj stručnu osobu.'
  },
  {
    rule: 'Pazi',
    question: 'U prodavnici aplikacija vidiš „ChatGPT Pro besplatno“ od nepoznatog izdavača. Aplikacija traži pristup porukama i kontaktima. Šta je najbolje?',
    answers: [
      'Instaliram je, besplatno je.',
      'Instaliram je, pa je obrišem ako mi se ne svidi.',
      'Aplikaciju preuzimam samo od zvaničnog izdavača ili preko zvaničnog sajta.'
    ],
    correct: 2,
    explanation: 'Lažne aplikacije koriste poznata imena da bi došle do tvojih podataka. Proveri ko je izdavač (ChatGPT pravi OpenAI, Gemini Google, a Claude Anthropic) i ne daj aplikaciji dozvole koje joj ne trebaju.'
  },
  {
    rule: 'Pazi',
    question: 'Drugarica je na fotografiji sa žurke. Hoćeš da je ubaciš u AI aplikaciju i napraviš smešnu montažu za grupu. Šta prvo radiš?',
    answers: [
      'Pitam je da li se slaže, a ako se ne slaže, odustanem.',
      'Napravim montažu, to je samo šala.',
      'Napravim je, ali je pošaljem samo u jednu grupu.'
    ],
    correct: 0,
    explanation: 'Tuđa fotografija nije tvoja da je menjaš i deliš. Montaža „iz šale“ može nekoga da povredi ili osramoti, a kada jednom ode u grupu, više ne možeš da je vratiš.'
  }
];

// Adresa kviza koju posetilac šalje drugu. Pišemo punu adresu sajta,
// da bi link radio i kada neko kviz isproba na svom računaru.
const quizUrl = 'https://www.ercmprogres.org.rs/projekti/pitaj-pametno.html#kviz';

// Elementi sa stranice (pitaj-pametno.html) koje menjamo.
const quizPlay = document.querySelector('#quiz-play');
const quizCount = document.querySelector('#quiz-count');
const quizScore = document.querySelector('#quiz-score');
const quizBar = document.querySelector('#quiz-bar');
const quizRule = document.querySelector('#quiz-rule');
const quizQuestion = document.querySelector('#quiz-question');
const quizAnswers = document.querySelector('#quiz-answers');
const quizExplanation = document.querySelector('#quiz-explanation');
const quizExplanationTitle = document.querySelector('#quiz-explanation-title');
const quizExplanationText = document.querySelector('#quiz-explanation-text');
const quizNext = document.querySelector('#quiz-next');

const quizResult = document.querySelector('#quiz-result');
const quizResultNumber = document.querySelector('#quiz-result-number');
const quizResultTotal = document.querySelector('#quiz-result-total');
const quizResultTitle = document.querySelector('#quiz-result-title');
const quizResultText = document.querySelector('#quiz-result-text');
const quizRestart = document.querySelector('#quiz-restart');
const quizShareWhatsapp = document.querySelector('#quiz-share-whatsapp');
const quizShareViber = document.querySelector('#quiz-share-viber');
const quizShareCopy = document.querySelector('#quiz-share-copy');

let currentQuestion = 0; // koje pitanje je sada na ekranu (brojimo od 0)
let score = 0;           // koliko je tačnih odgovora do sada

// Prikazuje pitanje sa rednim brojem currentQuestion.
function showQuestion() {
  const item = questions[currentQuestion];

  quizCount.textContent = 'Pitanje ' + (currentQuestion + 1) + ' od ' + questions.length;
  quizScore.textContent = 'Tačnih: ' + score;
  // Traka napretka: koliki deo pitanja je već završen.
  quizBar.style.width = (currentQuestion / questions.length) * 100 + '%';
  quizRule.textContent = item.rule;
  quizQuestion.textContent = item.question;

  // Brišemo dugmad od prethodnog pitanja i pravimo nova.
  quizAnswers.innerHTML = '';

  item.answers.forEach(function (answerText, index) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-answer';
    // textContent (a ne innerHTML) upisuje tekst tačno kakav jeste.
    button.textContent = answerText;
    button.addEventListener('click', function () {
      checkAnswer(index);
    });
    quizAnswers.append(button);
  });

  quizExplanation.hidden = true;
  quizNext.hidden = true;
}

// Proverava odgovor koji je posetilac izabrao.
function checkAnswer(chosenIndex) {
  const item = questions[currentQuestion];
  const buttons = quizAnswers.querySelectorAll('.quiz-answer');

  // Posle odgovora nijedno dugme više ne može da se klikne.
  buttons.forEach(function (button) {
    button.disabled = true;
  });

  // Tačan odgovor uvek pozeleni, da se vidi koji je bio tačan.
  buttons[item.correct].classList.add('is-correct');

  if (chosenIndex === item.correct) {
    score = score + 1;
    quizExplanationTitle.textContent = 'Tačno!';
  } else {
    buttons[chosenIndex].classList.add('is-wrong');
    quizExplanationTitle.textContent = 'Nije tačno.';
  }

  quizExplanationText.textContent = item.explanation;
  quizExplanation.hidden = false;
  quizScore.textContent = 'Tačnih: ' + score;

  // Posle poslednjeg pitanja dugme vodi na rezultat.
  if (currentQuestion === questions.length - 1) {
    quizNext.textContent = 'Pogledaj rezultat';
  } else {
    quizNext.textContent = 'Sledeće pitanje';
  }
  quizNext.hidden = false;
  quizNext.focus();
}

// Prikazuje rezultat na kraju kviza.
function showResult() {
  quizPlay.hidden = true;
  quizResult.hidden = false;

  quizResultNumber.textContent = score;
  quizResultTotal.textContent = questions.length;

  // Tri nivoa rezultata. Granice su za 10 pitanja.
  if (score >= 9) {
    quizResultTitle.textContent = 'Pametan pitač!';
    quizResultText.textContent = 'Znaš kako da pitaš, proveriš i zaštitiš se. Pošalji kviz nekome kome bi ovo moglo da pomogne, na primer mlađem bratu, sestri ili roditelju.';
  } else if (score >= 6) {
    quizResultTitle.textContent = 'Na dobrom si putu.';
    quizResultText.textContent = 'Osnove znaš, a par stvari vredi ponoviti. Pročitaj 5 pravila za pametno korišćenje AI i pokušaj ponovo.';
  } else {
    quizResultTitle.textContent = 'Tek počinješ, i to je u redu.';
    quizResultText.textContent = 'Zato i postoji ovaj kviz. Počni od teksta 5 pravila za pametno korišćenje AI, pa pokušaj ponovo.';
  }

  // Linkovi za slanje kviza. encodeURIComponent pretvara tekst u oblik koji sme da stoji u linku.
  const shareText = 'Moj rezultat na kvizu #PitajPametno: ' + score + '/' + questions.length + '. Koliko pametno ti koristiš AI? ' + quizUrl;
  quizShareWhatsapp.href = 'https://wa.me/?text=' + encodeURIComponent(shareText);
  quizShareViber.href = 'viber://forward?text=' + encodeURIComponent(shareText);

  // Fokus na naslov rezultata, da ga čitač ekrana odmah pročita.
  quizResultTitle.focus();
}

// Dugme "Sledeće pitanje" (ili "Pogledaj rezultat" posle poslednjeg pitanja).
quizNext.addEventListener('click', function () {
  currentQuestion = currentQuestion + 1;

  if (currentQuestion < questions.length) {
    showQuestion();
    // Fokus na novo pitanje: tastatura i čitač ekrana kreću od pitanja.
    quizQuestion.focus();
  } else {
    showResult();
  }
});

// Dugme "Pokušaj ponovo" vraća kviz na početak.
quizRestart.addEventListener('click', function () {
  currentQuestion = 0;
  score = 0;
  quizResult.hidden = true;
  quizPlay.hidden = false;
  showQuestion();
  quizQuestion.focus();
});

// Dugme "Kopiraj link" kopira adresu kviza.
// writeText traje kratko, pa poruku "Link je kopiran" pišemo tek kada (then) kopiranje uspe.
quizShareCopy.addEventListener('click', function () {
  navigator.clipboard.writeText(quizUrl).then(function () {
    quizShareCopy.textContent = 'Link je kopiran';
  });
});

// Kada se stranica učita, prikaži prvo pitanje.
showQuestion();


// =====================================================================
// ALAT "SASTAVI PAMETNO PITANJE"
// =====================================================================

const builder = document.querySelector('#prompt-builder');
const builderTask = document.querySelector('#builder-task');
const builderContext = document.querySelector('#builder-context');
const builderLimits = document.querySelector('#builder-limits');
const builderFormat = document.querySelector('#builder-format');
const builderSources = document.querySelector('#builder-sources');
const builderUnsure = document.querySelector('#builder-unsure');
const builderAsk = document.querySelector('#builder-ask');
const builderResult = document.querySelector('#builder-result');
const builderCopy = document.querySelector('#builder-copy');
const builderExample = document.querySelector('#builder-example');

// Dodaje tačku na kraj rečenice ako je posetilac nije stavio.
// Primer: "Učim za kontrolni" postaje "Učim za kontrolni."
function endSentence(text) {
  const trimmed = text.trim(); // briše razmake na početku i kraju
  const lastCharacter = trimmed[trimmed.length - 1];

  if (lastCharacter === '.' || lastCharacter === '?' || lastCharacter === '!') {
    return trimmed;
  }
  return trimmed + '.';
}

// Od popunjenih polja sastavlja jedno pitanje.
// Redosled u pitanju: prvo kontekst, pa zadatak, jer tako AI odmah zna za šta mu treba odgovor.
function buildPrompt() {
  const sentences = [];

  if (builderContext.value.trim() !== '') {
    sentences.push(endSentence(builderContext.value));
  }
  if (builderTask.value.trim() !== '') {
    sentences.push(endSentence(builderTask.value));
  }
  if (builderLimits.value.trim() !== '') {
    sentences.push(endSentence(builderLimits.value));
  }

  // Ako su prazna sva tri polja, nemamo pitanje (dodaci ispod sami nisu pitanje).
  if (sentences.length === 0) {
    builderResult.textContent = 'Popuni polja iznad i ovde će se pojaviti tvoje pitanje.';
    builderCopy.disabled = true;
    return;
  }

  if (builderFormat.value !== '') {
    sentences.push('Odgovor napiši ' + builderFormat.value + '.');
  }
  if (builderSources.checked) {
    sentences.push('Navedi izvore koje mogu da proverim.');
  }
  if (builderUnsure.checked) {
    sentences.push('Ako za nešto nisi siguran, reci mi to.');
  }
  if (builderAsk.checked) {
    sentences.push('Ako ti nešto nije jasno, prvo mi postavi pitanje.');
  }

  // join(' ') spaja rečenice u jedan tekst, sa razmakom između njih.
  builderResult.textContent = sentences.join(' ');
  builderCopy.disabled = false;
  builderCopy.textContent = 'Kopiraj pitanje';
}

// Događaj "input" se desi kad god se nešto promeni u bilo kom polju unutar alata
// (kucanje, izbor u listi, štikliranje), pa pitanje odmah menjamo.
builder.addEventListener('input', buildPrompt);

// Dugme "Kopiraj pitanje".
builderCopy.addEventListener('click', function () {
  navigator.clipboard.writeText(builderResult.textContent).then(function () {
    builderCopy.textContent = 'Kopirano!';
  });
});

// Dugme "Popuni primerom" upisuje primer, da posetilac vidi kako alat radi.
builderExample.addEventListener('click', function () {
  builderTask.value = 'Objasni mi kako radi fotosinteza';
  builderContext.value = 'Učim za kontrolni iz biologije u 7. razredu i ne razumem čemu služi hlorofil';
  builderLimits.value = 'Nemoj da pišeš umesto mene, koristi jednostavne reči';
  builderFormat.value = 'u 5 kratkih koraka';
  builderSources.checked = true;
  builderUnsure.checked = true;
  builderAsk.checked = false;
  buildPrompt();
});
