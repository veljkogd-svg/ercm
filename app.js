import { workshop } from './data/site.js';
import { homeQuizzes } from './data/quizzes.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
document.documentElement.classList.add('interactive');
const nav = document.querySelector('#main-nav');
const menuToggle = document.querySelector('.menu-toggle');
const closeMenu = () => {
  nav.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Otvori meni');
  document.body.classList.remove('menu-open');
};
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  if (isOpen) return closeMenu();
  nav.classList.add('is-open');
  menuToggle.setAttribute('aria-expanded', 'true');
  menuToggle.setAttribute('aria-label', 'Zatvori meni');
  document.body.classList.add('menu-open');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuToggle.focus();
  }
  if (event.key === 'Tab' && menuToggle.getAttribute('aria-expanded') === 'true') {
    const items = [...nav.querySelectorAll('a'), menuToggle];
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
window.matchMedia('(min-width: 851px)').addEventListener('change', event => { if (event.matches) closeMenu(); });

// This is the supplied registration total, not a simulated live counter.
document.querySelectorAll('[data-registration-count]').forEach(node => { node.textContent = String(workshop.registrations); });

function safeWebUrl(value) {
  if (typeof value !== 'string' || !value.trim()) return null;
  try {
    const url = new URL(value, location.href);
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

const dialog = document.querySelector('#registration-dialog');
const registrationEmail = document.querySelector('#registration-email');
if (dialog && registrationEmail) {
  const dateInputs = [...dialog.querySelectorAll('[name="workshop-date"]')];
  dateInputs.forEach((input, index) => {
    if (input.value === 'all' || !workshop.dates[index - 1]) return;
    input.value = workshop.dates[index - 1];
  });
  const buildEmailLink = () => {
    const choice = dateInputs.find(input => input.checked)?.value || 'all';
    const selected = choice === 'all' ? workshop.dates.join(' i ') : choice;
    const subject = `Prijava za LinkedIn i CV radionicu: ${selected}`;
    const body = `Zdravo, ERCM Progres!\n\nŽelim da se prijavim za LinkedIn i CV radionicu putem Zooma.\nZanimaju me: ${selected}\n\nIme i prezime: \n\nMolim vas da mi pošaljete detalje radionice.\n\nHvala!`;
    registrationEmail.href = `mailto:${workshop.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };
  dateInputs.forEach(input => input.addEventListener('change', buildEmailLink));
  buildEmailLink();

  const externalRegistration = safeWebUrl(workshop.registrationUrl);
  document.querySelectorAll('[data-register]').forEach(link => {
    if (externalRegistration) { link.href = externalRegistration; return; }
    link.href = registrationEmail.href;
    link.addEventListener('click', event => {
      if (typeof dialog.showModal !== 'function' || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      closeMenu();
      dialog.showModal();
    });
  });
  dialog.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  // Scroll locking also handles the native Escape-to-close dialog behavior.
  const dialogObserver = new MutationObserver(() => { document.documentElement.style.overflow = dialog.open ? 'hidden' : ''; });
  dialogObserver.observe(dialog, { attributes: true, attributeFilter: ['open'] });
}

// ----- Prozori (popup) sa projektima -----
// Link na kartici ima data-dialog="id prozora". Klik otvara prozor umesto nove stranice.
// Bez JavaScript-a link i dalje vodi na stranicu projekta (a Google prati taj link).
document.querySelectorAll('[data-dialog]').forEach(link => {
  link.addEventListener('click', event => {
    // Ctrl/Cmd/Shift + klik ostaje običan link (na primer, otvaranje u novom tabu).
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;

    const projectDialog = document.getElementById(link.dataset.dialog);
    if (!projectDialog) return;

    event.preventDefault(); // ne idi na stranicu projekta
    projectDialog.showModal();
  });
});

// Zatvaranje: dugme × ili klik na tamnu pozadinu. Taster Escape prozor zatvara sam.
document.querySelectorAll('.project-dialog').forEach(projectDialog => {
  projectDialog.querySelector('.dialog-close').addEventListener('click', () => {
    projectDialog.close();
  });

  projectDialog.addEventListener('click', event => {
    // Sadržaj (project-dialog-inner) pokriva ceo prozor. Zato je event.target
    // sam <dialog> samo kada se klikne na tamnu pozadinu oko prozora.
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });
});

// ----- Arhivirani javni pozivi u sekciji Publikacije -----
const closedCallDialog = document.querySelector('#dialog-closed-call');
if (closedCallDialog) {
  const closedTitle = closedCallDialog.querySelector('#closed-call-title');

  document.querySelectorAll('[data-closed-call]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      if (closedTitle && trigger.dataset.callTitle) {
        closedTitle.textContent = trigger.dataset.callTitle;
      }
      if (typeof closedCallDialog.showModal === 'function') {
        closedCallDialog.showModal();
      }
    });
  });

  closedCallDialog.querySelector('[data-close-closed-call]')?.addEventListener('click', () => {
    closedCallDialog.close();
  });
}

// ----- Kutak za medije: kopiranje zvaničnog opisa organizacije -----
const copyPressBtn = document.querySelector('[data-copy-press]');
const pressBoilerplate = document.querySelector('#press-boilerplate');
if (copyPressBtn && pressBoilerplate && navigator.clipboard) {
  let copyTimer = 0;
  copyPressBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pressBoilerplate.textContent.trim());
      copyPressBtn.textContent = 'Opis je kopiran';
      copyPressBtn.classList.add('is-copied');
      clearTimeout(copyTimer);
      copyTimer = window.setTimeout(() => {
        copyPressBtn.textContent = 'Kopiraj zvanični opis';
        copyPressBtn.classList.remove('is-copied');
      }, 2400);
    } catch {
      // Ako pregledač blokira clipboard, korisnik i dalje može ručno označiti tekst.
    }
  });
}

// ----- Tri dodatna interaktivna kviza na početnoj strani (#kvizovi) -----
const hqStage = document.querySelector('#home-quiz-stage');
if (hqStage && homeQuizzes.length) {
  const pickButtons = [...document.querySelectorAll('[data-quiz-pick]')];
  const hqPlay = document.querySelector('#hq-play');
  const hqTopicLabel = document.querySelector('#hq-topic-label');
  const hqCount = document.querySelector('#hq-count');
  const hqScore = document.querySelector('#hq-score');
  const hqBar = document.querySelector('#hq-bar');
  const hqRule = document.querySelector('#hq-rule');
  const hqQuestion = document.querySelector('#hq-question');
  const hqAnswers = document.querySelector('#hq-answers');
  const hqExplanation = document.querySelector('#hq-explanation');
  const hqExplanationTitle = document.querySelector('#hq-explanation-title');
  const hqExplanationText = document.querySelector('#hq-explanation-text');
  const hqNext = document.querySelector('#hq-next');

  const hqResult = document.querySelector('#hq-result');
  const hqResultBadge = document.querySelector('#hq-result-badge');
  const hqResultNumber = document.querySelector('#hq-result-number');
  const hqResultTotal = document.querySelector('#hq-result-total');
  const hqResultTitle = document.querySelector('#hq-result-title');
  const hqResultText = document.querySelector('#hq-result-text');
  const hqNextQuiz = document.querySelector('#hq-next-quiz');
  const hqRestart = document.querySelector('#hq-restart');

  let activeQuizIndex = 0;
  let qIndex = 0;
  let qScore = 0;

  const renderHomeQuestion = () => {
    const quiz = homeQuizzes[activeQuizIndex];
    const item = quiz.questions[qIndex];
    hqTopicLabel.textContent = quiz.badge;
    hqCount.textContent = `Pitanje ${qIndex + 1} od ${quiz.questions.length}`;
    hqScore.textContent = `Tačnih: ${qScore}`;
    hqBar.style.width = `${(qIndex / quiz.questions.length) * 100}%`;
    hqRule.textContent = item.rule;
    hqQuestion.textContent = item.question;

    hqAnswers.innerHTML = '';
    item.answers.forEach((answerText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-answer';
      btn.textContent = answerText;
      btn.addEventListener('click', () => handleHomeAnswer(idx));
      hqAnswers.append(btn);
    });

    hqExplanation.hidden = true;
    hqNext.hidden = true;
  };

  const handleHomeAnswer = chosenIdx => {
    const quiz = homeQuizzes[activeQuizIndex];
    const item = quiz.questions[qIndex];
    const buttons = hqAnswers.querySelectorAll('.quiz-answer');
    buttons.forEach(b => { b.disabled = true; });
    buttons[item.correct].classList.add('is-correct');

    if (chosenIdx === item.correct) {
      qScore += 1;
      hqExplanationTitle.textContent = 'Tačno!';
    } else {
      buttons[chosenIdx].classList.add('is-wrong');
      hqExplanationTitle.textContent = 'Nije tačno.';
    }

    hqExplanationText.textContent = item.explanation;
    hqExplanation.hidden = false;
    hqScore.textContent = `Tačnih: ${qScore}`;
    hqBar.style.width = `${((qIndex + 1) / quiz.questions.length) * 100}%`;

    hqNext.textContent = qIndex === quiz.questions.length - 1 ? 'Pogledaj rezultat' : 'Sledeće pitanje';
    hqNext.hidden = false;
    hqNext.focus();
  };

  const showHomeQuizResult = () => {
    const quiz = homeQuizzes[activeQuizIndex];
    hqPlay.hidden = true;
    hqResult.hidden = false;
    hqResultBadge.textContent = `${quiz.badge} · Tvoj rezultat`;
    hqResultNumber.textContent = String(qScore);
    hqResultTotal.textContent = String(quiz.questions.length);

    if (qScore >= 6) {
      hqResultTitle.textContent = 'Odlično znanje!';
      hqResultText.textContent = 'Prepoznaješ ključne situacije i znaš kako da reaguješ pametno i odgovorno. Isprobaj i sledeću temu iznad!';
    } else if (qScore >= 4) {
      hqResultTitle.textContent = 'Vrlo dobro, uz par važnih lekcija.';
      hqResultText.textContent = 'Većinu situacija dobro procenjuješ, a objašnjenja iz kviza pomoći će ti za one gde je bila dilema.';
    } else {
      hqResultTitle.textContent = 'Vredelo je proveriti!';
      hqResultText.textContent = 'Upravo ovakve situacije najčešće iznenade u praksi. Ponovi kviz još jednom ili pređi na sledeću temu.';
    }

    const nextQuiz = homeQuizzes[(activeQuizIndex + 1) % homeQuizzes.length];
    hqNextQuiz.textContent = `Sledeći kviz: ${nextQuiz.title}`;
    hqResultTitle.focus();
  };

  const selectHomeQuiz = (index, focusQuestion = false) => {
    activeQuizIndex = index;
    qIndex = 0;
    qScore = 0;
    pickButtons.forEach((btn, i) => {
      const active = i === index;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    hqResult.hidden = true;
    hqPlay.hidden = false;
    renderHomeQuestion();
    if (focusQuestion) hqQuestion.focus();
  };

  pickButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => selectHomeQuiz(index, true));
  });

  hqNext.addEventListener('click', () => {
    const quiz = homeQuizzes[activeQuizIndex];
    qIndex += 1;
    if (qIndex < quiz.questions.length) {
      renderHomeQuestion();
      hqQuestion.focus();
    } else {
      showHomeQuizResult();
    }
  });

  hqRestart.addEventListener('click', () => selectHomeQuiz(activeQuizIndex, true));
  hqNextQuiz.addEventListener('click', () => selectHomeQuiz((activeQuizIndex + 1) % homeQuizzes.length, true));

  selectHomeQuiz(0, false);
}

// Dve trake se ukrštaju i klize u suprotnim smerovima. Nazivi dolaze sa vremenske linije.
function buildRibbons(titles) {
  const stage = document.querySelector('#project-ribbons');
  if (!stage || !titles.length) return;
  const makeRibbon = (className, list, label) => {
    const ribbon = document.createElement('div');
    ribbon.className = `ribbon ${className}`;
    const track = document.createElement('div');
    track.className = 'ribbon-track';
    // Dve identične grupe daju neprekidnu petlju (translateX do -50%).
    for (let copy = 0; copy < 2; copy += 1) {
      const group = document.createElement('div');
      group.className = 'ribbon-group';
      // Niz se ponavlja da grupa uvek bude šira od ekrana.
      for (let round = 0; round < 2; round += 1) {
        for (const title of list) {
          const name = document.createElement('span');
          name.className = 'ribbon-name';
          name.textContent = title;
          const mark = document.createElement('span');
          mark.className = 'ribbon-mark';
          mark.textContent = label;
          group.append(name, mark);
        }
      }
      track.append(group);
    }
    ribbon.append(track);
    return ribbon;
  };
  const shifted = [...titles.slice(2), ...titles.slice(0, 2)];
  stage.append(makeRibbon('ribbon-lime', titles, '✳'), makeRibbon('ribbon-ink', shifted, '•'));
  stage.hidden = false;
}

// Nazivi za pokretne trake: naslovi kartica sa vremenske linije (index.html).
const ribbonTitles = [];
document.querySelectorAll('.history-card h3').forEach(heading => {
  ribbonTitles.push(heading.textContent.trim());
});
buildRibbons(ribbonTitles);

// Reveals are progressive enhancement: content stays visible without JavaScript.
let revealObserver;
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  document.documentElement.classList.add('motion-ready');
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.reveal').forEach(element => revealObserver.observe(element));
}

const memberCount = document.querySelector('[data-count-to]');
memberCount.setAttribute('aria-label', '21 član organizacije');
let countFrame = 0;
if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const countObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    countObserver.disconnect();
    const started = performance.now();
    const animate = now => {
      const progress = Math.min((now - started) / 1100, 1);
      memberCount.textContent = String(Math.round(21 * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1 && !reducedMotion.matches) countFrame = requestAnimationFrame(animate);
      else memberCount.textContent = '21';
    };
    countFrame = requestAnimationFrame(animate);
  }, { threshold: .55 });
  countObserver.observe(memberCount);
}

const heroArt = document.querySelector('.hero-art');
heroArt.addEventListener('pointermove', event => {
  if (reducedMotion.matches || !finePointer.matches) return;
  const rect = heroArt.getBoundingClientRect();
  heroArt.style.setProperty('--mouse-x', `${((event.clientX - rect.left) / rect.width - .5) * 17}px`);
  heroArt.style.setProperty('--mouse-y', `${((event.clientY - rect.top) / rect.height - .5) * 17}px`);
});
heroArt.addEventListener('pointerleave', () => {
  heroArt.style.setProperty('--mouse-x', '0px');
  heroArt.style.setProperty('--mouse-y', '0px');
});
document.querySelectorAll('.magnetic').forEach(link => {
  link.addEventListener('pointermove', event => {
    if (reducedMotion.matches || !finePointer.matches) return;
    const bounds = link.getBoundingClientRect();
    link.style.transform = `translate(${(event.clientX - bounds.left - bounds.width / 2) * .05}px, ${(event.clientY - bounds.top - bounds.height / 2) * .1}px)`;
  });
  link.addEventListener('pointerleave', () => { link.style.transform = ''; });
});

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      nav.querySelectorAll('a').forEach(link => {
        const current = link.hash === `#${entry.target.id}`;
        link.classList.toggle('active', current);
        if (current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    }
  }, { rootMargin: '-20% 0px -60% 0px', threshold: 0 });
  document.querySelectorAll('main>section').forEach(section => sectionObserver.observe(section));
}

const motionToggle = document.querySelector('.motion-toggle');
const stopMotion = () => {
  document.documentElement.classList.remove('motion-ready');
  revealObserver?.disconnect();
  cancelAnimationFrame(countFrame);
  memberCount.textContent = '21';
  document.querySelectorAll('.magnetic').forEach(link => { link.style.transform = ''; });
};
motionToggle.addEventListener('click', () => {
  const paused = document.documentElement.classList.toggle('motion-paused');
  motionToggle.setAttribute('aria-pressed', String(paused));
  const label = paused ? 'Pokreni animacije' : 'Pauziraj animacije';
  motionToggle.setAttribute('aria-label', label);
  motionToggle.querySelector('.motion-label').textContent = label;
  motionToggle.querySelector('span').textContent = paused ? '▷' : 'Ⅱ';
  if (paused) stopMotion();
});
reducedMotion.addEventListener('change', event => {
  if (event.matches) stopMotion();
});

// Kada korisnik skroluje nadole, zaglavlje dobija senku (klasa is-scrolled u styles.css).
const siteHeader = document.querySelector('.site-header');

function updateHeaderShadow() {
  if (window.scrollY > 20) {
    siteHeader.classList.add('is-scrolled');
  } else {
    siteHeader.classList.remove('is-scrolled');
  }
}

window.addEventListener('scroll', updateHeaderShadow);
updateHeaderShadow();

// Traka na vrhu pokazuje koliko je stranice pređeno (isti kod kao u blog/blog.js).
const pageProgress = document.querySelector('.page-progress');

function updatePageProgress() {
  // Koliko je korisnik skrolovao od vrha.
  const scrolled = window.scrollY;
  // Koliko ukupno može da se skroluje (visina stranice minus visina ekrana).
  const total = document.documentElement.scrollHeight - window.innerHeight;

  let percent = 0;
  if (total > 0) {
    percent = (scrolled / total) * 100;
  }

  pageProgress.style.width = percent + '%';
}

window.addEventListener('scroll', updatePageProgress);
window.addEventListener('resize', updatePageProgress);
updatePageProgress();

// ----- Vremenska linija projekata -----
// Zelena linija se puni dok skroluješ, a tačka "zasvetli" kada linija stigne do nje.
// Granica je zamišljena linija na 60% visine ekrana: sve iznad nje je "pređeno".
const historyLists = document.querySelectorAll('.history-list');
const historyDots = document.querySelectorAll('.history-dot');

function updateHistory() {
  const limit = window.innerHeight * 0.6;

  historyLists.forEach(list => {
    const rect = list.getBoundingClientRect();
    // Koliki deo liste je iznad granice: 0 = ništa, 1 = cela lista.
    let fill = (limit - rect.top) / rect.height;
    if (fill < 0) fill = 0;
    if (fill > 1) fill = 1;
    // styles.css čita --fill i od njega pravi visinu zelene linije.
    list.style.setProperty('--fill', fill);
  });

  historyDots.forEach(dot => {
    const dotTop = dot.getBoundingClientRect().top;
    if (dotTop < limit) {
      dot.classList.add('is-reached');
    } else {
      dot.classList.remove('is-reached');
    }
  });
}

updateHistory();

// ----- Od ideje do akcije: strelica putuje levo-desno dok skroluješ -----
// Isti princip kao vremenska linija, samo vodoravno.
const journey = document.querySelector('.journey');
const journeySteps = document.querySelectorAll('.journey-step');

function updateJourney() {
  const rect = journey.getBoundingClientRect();
  // Strelica kreće kada vrh trake dođe na 90% visine ekrana (tek se pojavila odozdo)
  // i stiže na kraj kada vrh trake dođe na 30% visine ekrana.
  const start = window.innerHeight * 0.9;
  const end = window.innerHeight * 0.3;

  // 0 = strelica na prvom koraku, 1 = strelica na poslednjem koraku.
  let progress = (start - rect.top) / (start - end);
  if (progress < 0) progress = 0;
  if (progress > 1) progress = 1;
  // styles.css od --progress pravi položaj strelice, zelenu liniju i pomeranje slogana.
  journey.style.setProperty('--progress', progress);

  // Korak "zasvetli" kada strelica stigne do njega.
  // Sa 4 koraka: prvi je na 0, drugi na 1/3, treći na 2/3, poslednji na 1.
  journeySteps.forEach((step, index) => {
    const stepPosition = index / (journeySteps.length - 1);
    if (progress >= stepPosition) {
      step.classList.add('is-reached');
    } else {
      step.classList.remove('is-reached');
    }
  });
}

updateJourney();

// A small scroll response keeps the hero's type connected to the growth motif.
// Trake se pri skrolovanju naginju i razmiču kao makaze.
const ribbonStage = document.querySelector('#project-ribbons');
let scrollFrame = 0;
window.addEventListener('scroll', () => {
  if (scrollFrame || reducedMotion.matches || document.documentElement.classList.contains('motion-paused')) return;
  scrollFrame = requestAnimationFrame(() => {
    const offset = Math.min(window.scrollY * .025, 12);
    document.querySelector('.green-word').style.setProperty('--scroll-shift', `${offset}px`);
    if (ribbonStage && !ribbonStage.hidden) {
      const rect = ribbonStage.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
        ribbonStage.style.setProperty('--tilt', `${((progress - .5) * 14).toFixed(2)}deg`);
      }
    }
    updateHistory();
    updateJourney();
    scrollFrame = 0;
  });
}, { passive: true });

// ----- Google AI Pro za studente: interaktivni prikaz mogućnosti -----
const aiTabs = [...document.querySelectorAll('[data-ai-tab]')];
const aiPanels = [...document.querySelectorAll('[data-ai-panel]')];

if (aiTabs.length && aiPanels.length) {
  const activateAiTab = (tab, moveFocus = false) => {
    const target = tab.dataset.aiTab;
    aiTabs.forEach(item => {
      const selected = item === tab;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    aiPanels.forEach(panel => {
      const active = panel.dataset.aiPanel === target;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });
    if (moveFocus) tab.focus();
  };

  aiTabs.forEach((tab, index) => {
    tab.tabIndex = tab.classList.contains('is-active') ? 0 : -1;
    tab.addEventListener('click', () => activateAiTab(tab));
    tab.addEventListener('keydown', event => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        activateAiTab(aiTabs[(index + 1) % aiTabs.length], true);
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        activateAiTab(aiTabs[(index - 1 + aiTabs.length) % aiTabs.length], true);
      } else if (event.key === 'Home') {
        event.preventDefault();
        activateAiTab(aiTabs[0], true);
      } else if (event.key === 'End') {
        event.preventDefault();
        activateAiTab(aiTabs[aiTabs.length - 1], true);
      }
    });
  });
}
