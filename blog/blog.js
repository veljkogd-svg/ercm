// Traka na vrhu stranice pokazuje koliko je teksta pročitano.
// Koristi se na svim stranicama u folderu blog/.

const progressBar = document.querySelector('.reading-progress');

function updateReadingProgress() {
  // Koliko je korisnik skrolovao od vrha.
  const scrolled = window.scrollY;
  // Koliko ukupno može da se skroluje (visina stranice minus visina ekrana).
  const total = document.documentElement.scrollHeight - window.innerHeight;

  let percent = 0;
  if (total > 0) {
    percent = (scrolled / total) * 100;
  }

  progressBar.style.width = percent + '%';
}

window.addEventListener('scroll', updateReadingProgress);
window.addEventListener('resize', updateReadingProgress);
updateReadingProgress();

// ----- Deljenje teksta -----
// Adresu trenutne stranice ubacujemo u linkove za Facebook, LinkedIn i WhatsApp.
// encodeURIComponent pretvara adresu u oblik koji sme da stoji unutar drugog linka.
const pageUrl = encodeURIComponent(window.location.href);
const pageTitle = encodeURIComponent(document.title);

const facebookLink = document.querySelector('.share-facebook');
const linkedinLink = document.querySelector('.share-linkedin');
const whatsappLink = document.querySelector('.share-whatsapp');
const copyButton = document.querySelector('.share-copy');

// Proveravamo da li element postoji, jer neke stranice nemaju dugmad za deljenje.
if (facebookLink) {
  facebookLink.href = 'https://www.facebook.com/sharer/sharer.php?u=' + pageUrl;
}

if (linkedinLink) {
  linkedinLink.href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + pageUrl;
}

if (whatsappLink) {
  whatsappLink.href = 'https://wa.me/?text=' + pageTitle + '%20' + pageUrl;
}

if (copyButton) {
  copyButton.addEventListener('click', function () {
    // Kopira adresu stranice, pa korisnik može da je nalepi gde želi.
    navigator.clipboard.writeText(window.location.href);
    copyButton.textContent = 'Link je kopiran';
  });
}
