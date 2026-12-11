// Projekty na stronie.
//
// JAK DODAĆ NOWY PROJEKT:
// - główny projekt: dopisz obiekt na końcu tablicy `mainProjects`. Kafelki układają się
//   automatycznie po dwa w rzędzie, więc kolejny projekt stanie obok poprzedniego.
// - mniejszy projekt: dopisz obiekt do `sideProjects`.
//
// ZDJĘCIA: wrzuć plik (PNG, JPG albo WebP) do folderu src/assets/projects/
// i wpisz go w polu `images`, np. images: ['projects/klucze.png'].
// Kilka zdjęć = galeria ze strzałkami. Astro samo zmniejszy je i zamieni na WebP.
// Dopóki pola `images` nie ma, w panelu widać ramkę "zrzut ekranu wkrótce".

import { GITHUB_USER } from './github';

const repo = (name: string) => `https://github.com/${GITHUB_USER}/${name}`;

// Zdjęcie w galerii: sama ścieżka albo ścieżka z własnym opisem (alt), np.
// { src: 'projects/logowanie.webp', alt: 'Ekran logowania z polami login i hasło' }
export type GalleryImage = string | { src: string; alt: string };

export interface ShowcaseItem {
  id: string;
  title: string;
  subtitle: string;      // krótki opis na kafelku
  tag?: string;          // mała etykieta na kafelku (np. język, typ pracy)
  meta?: string;         // linia nad tytułem w panelu (firma, data, zespół)
  images?: GalleryImage[]; // zdjęcia z folderu src/assets/, np. ['projects/klucze.png']
  imageAlt?: string;
  description: string;
  bullets?: string[];
  stack?: string[];
  link?: { href: string; label: string };
}

export const mainProjects: ShowcaseItem[] = [
  {
    id: 'klucze',
    title: 'System Kluczykowy',
    subtitle: 'Ewidencja kluczy do aut służbowych',
    tag: 'C# · Angular',
    meta: 'Rekord SI · 08.2026 · zespół 2 osoby',
    images: [
      { src: 'projects/system-kluczykowy-panel-admina.webp', alt: 'System Kluczykowy: panel administratora w ciemnym motywie z listą aut, statusami kluczy i licznikami' },
      { src: 'projects/system-kluczykowy-panel-admina-jasny.webp', alt: 'System Kluczykowy: ten sam panel administratora w jasnym motywie' },
      { src: 'projects/system-kluczykowy-logowanie.webp', alt: 'System Kluczykowy: ekran logowania z logo Rekord Systemy Informatyczne' },
      { src: 'projects/system-kluczykowy-dodawanie-klucza.webp', alt: 'System Kluczykowy: formularz dodawania nowego klucza z marką, modelem i tablicą rejestracyjną' },
      { src: 'projects/system-kluczykowy-generowanie-qr.webp', alt: 'System Kluczykowy: generowanie kodu QR dla klucza Toyoty Yaris' },
      { src: 'projects/system-kluczykowy-historia-kluczy.webp', alt: 'System Kluczykowy: historia wypożyczeń klucza z ostatnich 30 dni' },
      { src: 'projects/system-kluczykowy-wynik-raportu.webp', alt: 'System Kluczykowy: wynik porównania stanu kluczy z brakującymi kluczami w szafce' },
    ],
    imageAlt: 'System Kluczykowy: panel administratora z listą aut, statusami kluczy i licznikami',
    description:
      'Aplikacja webowa, w której pracownik pobiera i zwraca klucz do auta służbowego, skanując kod QR telefonem albo wpisując go ręcznie. Firma od razu widzi, kto ma kluczyki i od kiedy.',
    bullets: [
      'REST API w ASP.NET Core z logowaniem JWT i rolami (administrator / pracownik)',
      'Baza PostgreSQL przez Entity Framework Core z migracjami',
      'Panel administratora w Angularze: rejestr floty ze statusami, historia wypożyczeń z 30 dni, raporty i etykiety QR do druku',
      'Dokumentacja techniczna: README, struktura i architektura aplikacji',
    ],
    stack: ['C#', 'ASP.NET Core (.NET 10)', 'EF Core', 'JWT', 'PostgreSQL', 'Angular 21', 'TypeScript', 'SCSS'],
    link: { href: repo('System-Kluczykowy'), label: 'Zobacz kod' },
  },
  {
    id: 'grafik',
    title: 'Grafik Manager',
    subtitle: 'Układanie grafików pracy dla zespołów',
    tag: 'C# · WPF',
    meta: 'Projekt własny · aplikacja desktopowa',
    images: ['projects/grafik-manager-luty-2026.webp'],
    imageAlt: 'Grafik Manager: miesięczny grafik zmian z kolorami ról, narzędziami po lewej i statystykami godzin',
    description:
      'Aplikacja desktopowa w WPF do zarządzania zespołami z kilku działów. Zastępuje czasochłonne, ręczne układanie grafików: wybierasz dział, pracownika, rolę i godziny, a potem klikasz w dzień.',
    bullets: [
      'Osobne grafiki dla działów (np. sala, kuchnia, food truck) i kolory dla ról',
      'Gotowe przedziały godzin i dodawanie zmian jednym kliknięciem',
      'Statystyki przepracowanych godzin w miesiącu dla każdej osoby',
      'Zapis i wczytywanie grafików oraz baz pracowników, eksport do Excela',
    ],
    stack: ['C#', '.NET', 'WPF', 'Excel'],
    link: { href: repo('Grafik-Manager'), label: 'Zobacz kod' },
  },
  {
    id: 'kingdom',
    title: 'Kingdom Defense',
    subtitle: 'Gra tower defense w malowanym stylu',
    tag: 'Godot 4 · GDScript',
    meta: 'Projekt własny · gamedev',
    images: [
      { src: 'projects/kingdom-defense-poziom-01.webp', alt: 'Kingdom Defense, poziom 1. Owcza Łąka: zielona łąka z krętą drogą i pierwszymi wieżami' },
      { src: 'projects/kingdom-defense-poziom-02.webp', alt: 'Kingdom Defense, poziom 2. Wężowy Trakt: kręta droga z mostem nad kałużą' },
      { src: 'projects/kingdom-defense-poziom-03.webp', alt: 'Kingdom Defense, poziom 3. Dwa Mosty: rzeka z dwoma mostami zwodzonymi' },
      { src: 'projects/kingdom-defense-poziom-04.webp', alt: 'Kingdom Defense, poziom 4. Rozstaje: rozstaje dróg nad rzeką z mostami' },
      { src: 'projects/kingdom-defense-poziom-05.webp', alt: 'Kingdom Defense, poziom 5. Skalny Tunel: górska przełęcz z tunelem w skałach' },
      { src: 'projects/kingdom-defense-poziom-06.webp', alt: 'Kingdom Defense, poziom 6. Złota Zatoka: słoneczna zatoka z pustynią i plażą' },
      { src: 'projects/kingdom-defense-poziom-07.webp', alt: 'Kingdom Defense, poziom 7. Skarb Piratów: pirackie wybrzeże ze statkiem na morzu' },
      { src: 'projects/kingdom-defense-poziom-08.webp', alt: 'Kingdom Defense, poziom 8. Wieża Wojny: Wieża Wojny przyspieszająca wrogów nad rzeką' },
      { src: 'projects/kingdom-defense-poziom-09.webp', alt: 'Kingdom Defense, poziom 9. Martwe Piaski: pustynia z piramidą i bossem Mumią' },
      { src: 'projects/kingdom-defense-poziom-10.webp', alt: 'Kingdom Defense, poziom 10. Archipelag: wyspy połączone drewnianymi pomostami' },
      { src: 'projects/kingdom-defense-poziom-11.webp', alt: 'Kingdom Defense, poziom 11. Lodowy Bród: zima z zamarzniętą rzeką i bossem Lodowym Olbrzymem' },
      { src: 'projects/kingdom-defense-poziom-12.webp', alt: 'Kingdom Defense, poziom 12. Czarny Zamek: lodowa twierdza z katapultami i bossem Zimowym Golemem' },
    ],
    imageAlt: 'Kingdom Defense: poziomy gry z wieżami, drogami i wrogami',
    description:
      'Gra tower defense w malowanym stylu, napisana w Godocie 4 (GDScript). Stawiasz wieże na miejscach budowy, ulepszasz je i bronisz królestwa przed falami wrogów.',
    bullets: [
      '12 poziomów: od zielonych wzgórz przez pustynię i wyspy po lodową twierdzę',
      '6 rodzajów wież (m.in. Łucznicy, Magowie, Artyleria, Statek), każda z 3 poziomami i wyborem jednego z dwóch ulepszeń',
      'Mosty zwodzone, tunele, portale, Bohater-Rycerz i statek na morzu',
      'Bossowie: Mumia, Lodowy Olbrzym i Zimowy Golem, a do tego ok. 20 rodzajów wrogów',
    ],
    stack: ['Godot 4', 'GDScript', 'Grafika 2D'],
    link: { href: repo('kingdom-defense'), label: 'Zobacz kod' },
  },
  {
    id: 'kalendarz',
    title: 'Kalendarz frekwencji',
    subtitle: 'Obecności i frekwencja na studiach',
    tag: 'JavaScript · Supabase',
    meta: 'Projekt własny · aplikacja webowa',
    images: [
      { src: 'projects/kalendarz-frekwencji-panel-dnia.webp', alt: 'Kalendarz frekwencji: panel dnia z zaznaczaniem obecności na zajęciach' },
      { src: 'projects/kalendarz-frekwencji-miesiac.webp', alt: 'Kalendarz frekwencji: widok miesiąca z zajęciami i procentami frekwencji z przedmiotów' },
      { src: 'projects/kalendarz-frekwencji-telefon.webp', alt: 'Kalendarz frekwencji: widok na telefonie z kalendarzem i listą przedmiotów' },
      { src: 'projects/kalendarz-frekwencji-ustawienia.webp', alt: 'Kalendarz frekwencji: okno ustawień kalendarza' },
    ],
    imageAlt: 'Kalendarz frekwencji: widok miesiąca, panel dnia z obecnościami i procenty z przedmiotów',
    description:
      'Aplikacja webowa dla studentów: planujesz zajęcia, zaznaczasz obecność i od razu widzisz procent frekwencji z każdego przedmiotu.',
    bullets: [
      'Plan zajęć w widoku kalendarza',
      'Zaznaczanie obecności i liczenie frekwencji dla każdego przedmiotu',
      'Dane trzymane w Supabase',
    ],
    stack: ['JavaScript', 'Supabase', 'HTML', 'CSS'],
    link: { href: repo('Kalendarz-frekwencji'), label: 'Zobacz kod' },
  },
  {
    id: 'portfolio',
    title: 'Strona-Portfolio',
    subtitle: 'Ta strona: moje portfolio w Astro',
    tag: 'Astro · TypeScript',
    meta: 'Projekt własny · 12.2026 · strona internetowa',
    images: ['projects/strona-portfolio-start.webp', 'projects/strona-portfolio-projekty.webp'],
    imageAlt: 'Strona-Portfolio: pierwszy ekran z napisem Twój przyszły pracownik oraz sekcja projektów z kafelkami i panelem',
    description:
      'Strona, którą właśnie oglądasz. Jednostronicowe portfolio z projektami, umiejętnościami, doświadczeniem i kontaktem, zrobione z dbałością o telefony, dostępność, SEO i czytelność dla AI.',
    bullets: [
      'Układ dopasowany do ekranów od 320 do 1920 px, kafelki z panelami i galeriami zdjęć',
      'Treść widoczna bez JavaScriptu, dane strukturalne JSON-LD i mapa strony dla wyszukiwarek i AI',
      'Zdjęcia zamieniane na WebP przez astro:assets, lokalne fonty przycięte do polskich znaków',
      'Automatyczna publikacja na GitHub Pages przez GitHub Actions po każdym pushu',
    ],
    stack: ['Astro', 'TypeScript', 'CSS', 'GitHub Actions', 'GitHub Pages'],
    link: { href: repo('Strona-Portfolio'), label: 'Zobacz kod' },
  },
];

export interface SideProject {
  name: string;
  language: string;
  description: string;
  url?: string; // brak linku = karta "wkrótce na GitHubie"
  note?: string; // odręczna notatka ze strzałkami nad tą kartą i następną (para projektów)
}

export const sideProjects: SideProject[] = [
  {
    name: 'WojnyMagazynoweWPF',
    language: 'C#',
    description: 'Aplikacja desktopowa w C# i WPF, projekt ze studiów.',
    url: repo('WojnyMagazynoweWPF'),
  },
  {
    name: 'ConsoleArenaFight',
    language: 'C#',
    description: 'Tekstowa gra RPG w konsoli: walki z potworami na arenie, złoto, skrzynie z łupami i sklep z ekwipunkiem.',
    url: repo('ConsoleArenaFight'),
  },
  {
    name: 'edytor-pdf',
    language: 'TypeScript',
    description: 'Edytor plików PDF napisany w TypeScript.',
    url: repo('edytor-pdf'),
    note: 'Po co płacić za licencję, skoro mogę zrobić sam?',
  },
  {
    name: 'edytor-wideo',
    language: 'Python',
    description: 'Edytor wideo dla Windows z osią czasu: przycinanie, wycinanie i łączenie filmów, zapis z kompresją lub do MP3. PySide6 + ffmpeg, jeden plik .exe.',
    url: repo('edytor-wideo'),
  },
];
