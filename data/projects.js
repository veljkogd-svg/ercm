// Dodajte stvarne projekte u ovaj niz. Prazan niz prikazuje pripremljen placeholder.
// Nazivi se automatski pojavljuju i na pokretnim trakama u sekciji „Naši projekti“.
// Oblik jednog projekta:
// {
//   title: 'Naziv projekta',
//   description: 'Kratak opis projekta.',
//   image: 'assets/ime-fotografije.webp', // opciono
//   imageAlt: 'Opis sadržaja fotografije',
//   url: 'https://...', // opciono; bez URL-a nema linka na drugu stranicu
//   category: 'Edukacija', // opciono
// }
export const projects = [
  {
    title: 'Pitaj pametno',
    category: 'Aktuelni projekat',
    description: 'Projekat o pametnom i bezbednom korišćenju veštačke inteligencije, iz ugla mladih, dece i porodice.',
    url: '#pitaj-pametno', // vodi na sekciju projekta na ovoj stranici
  },
  {
    title: 'Kultura podrške – mladi za zdravu porodicu',
    // Period je privremeno sklonjen dok ne budemo imali periode za sve projekte.
    // Da ga vratiš, obriši "//" ispred sledećeg reda:
    // category: 'Period realizacije: decembar 2025 – jul 2026.',
    description: 'Radionice, obuke, paneli i Forum mladih. Uz finansijsku podršku Ministarstva za brigu o porodici i demografiju.',
    url: 'projekti/kultura-podrske.html', // posebna stranica sa opisom projekta
  },
  {
    title: 'Most jednakih prava',
    description: 'Gradimo most ka društvu u kome svaki mladi čovek ima ista prava i iste šanse.',
  },
  {
    title: 'StudRun',
    description: 'Studentska trka koja na istom startu spaja sport, druženje i zdrave navike.',
  },
  {
    title: 'Zelena agenda za mlade',
    description: 'Mladi predlažu ideje i prave male korake koji čuvaju životnu sredinu.',
  },
  {
    title: 'Izaberi zdravlje – mladi bez stresa',
    description: 'Učimo kako da sačuvamo mentalno i fizičko zdravlje i da stres savladamo na vreme.',
  },
];
