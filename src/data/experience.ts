// Doświadczenie zawodowe, podzielone na dwie listy:
// - itExperience: praca i praktyki w IT
// - otherExperience: pozostała praca
// Działa tak samo jak projekty główne: kolejny wpis dopisz do właściwej tablicy,
// zdjęcia wrzuć do src/assets/experience/ i wpisz je w polu `images`,
// np. images: ['experience/rekord.jpg']. Kilka zdjęć = galeria.

import type { ShowcaseItem } from './projects';

export const itExperience: ShowcaseItem[] = [
  {
    id: 'rekord',
    title: 'Młodszy programista Full-Stack',
    subtitle: 'Rekord SI · 08.2026',
    tag: 'Praktyki',
    meta: 'Rekord SI · Bielsko-Biała · 08.2026',
    images: ['experience/logo-rekord-si.webp'],
    imageAlt: 'Logo Rekord Systemy Informatyczne',
    description:
      'Praktyki w zespole programistów. Razem z drugą osobą zbudowaliśmy aplikację System Kluczykowy w ASP.NET Core i Angularze.',
    bullets: [
      'Współtworzyłem aplikację System Kluczykowy (opis w sekcji Projekty)',
      'Pisałem zapytania i skrypty korygujące SQL (PostgreSQL) do zmian schematu bazy i migracji danych',
      'Testowałem manualnie scenariusze użytkownika, REST API i działanie aplikacji na telefonach',
    ],
    stack: ['C#', 'ASP.NET Core', 'Angular', 'PostgreSQL', 'Testy manualne'],
  },
  {
    id: 'inigo',
    title: 'Asystent serwisu IT / hardware',
    subtitle: 'Inigo · 02.2026 - 05.2026',
    tag: 'Praktyki',
    meta: 'Inigo · Węgierska Górka · 02.2026 - 05.2026',
    images: ['experience/logo-inigo.webp'],
    imageAlt: 'Logo Inigo',
    description: 'Serwis komputerowy: naprawy, składanie zestawów i pomoc klientom przy wyborze sprzętu.',
    bullets: [
      'Diagnozowałem i usuwałem awarie sprzętu komputerowego i sieciowego',
      'Składałem, modernizowałem i testowałem zestawy komputerowe',
      'Instalowałem i konfigurowałem systemy operacyjne i oprogramowanie, w tym pocztę Outlook i konta Microsoft 365',
      'Wspierałem klientów przy zakupie sprzętu IT',
    ],
    stack: ['Hardware', 'Windows', 'Microsoft 365', 'Sieci'],
  },
  {
    id: 'komputronik',
    title: 'Serwisant sprzętu IT',
    subtitle: 'Grupa Komputronik · 2022 i 2024',
    tag: 'Praktyki',
    meta: 'Grupa Komputronik · Żywiec · 05.2022 oraz 03.2024 (praktyki miesięczne)',
    images: ['experience/logo-komputronik.webp'],
    imageAlt: 'Logo Komputronik',
    description: 'Dwie miesięczne praktyki w serwisie sklepu komputerowego.',
    bullets: [
      'Diagnozowałem problemy sprzętowe, wymieniałem i testowałem podzespoły',
      'Konfigurowałem systemy, oprogramowanie i pocztę Microsoft 365',
      'Doradzałem klientom w wyborze sprzętu',
    ],
    stack: ['Hardware', 'Serwis', 'Windows', 'Obsługa klienta'],
  },
];

export const otherExperience: ShowcaseItem[] = [
  {
    id: 'solid',
    title: 'Pracownik ochrony fizycznej',
    subtitle: 'SOLID Security · od 10.2026',
    tag: 'Obecnie · CCTV',
    meta: 'SOLID Security Sp. z o.o. · Bielsko-Biała · od 10.2026',
    images: ['experience/logo-solid-security.webp'],
    imageAlt: 'Logo SOLID Security',
    description: 'Ochrona galerii handlowej, w tym obsługa systemu monitoringu.',
    bullets: [
      'Obsługuję system monitoringu CCTV galerii handlowej',
      'Otwieram i zamykam obiekt, sprawdzam zabezpieczenia, patroluję parking, korytarze techniczne i zaplecze',
      'Udzielam klientom galerii pomocy i informacji',
    ],
    stack: ['CCTV', 'Bezpieczeństwo', 'Obsługa klienta'],
  },
  {
    id: 'mucca',
    title: "Kierownik zmiany / Maître d'",
    subtitle: 'Burgerownia MUCCA · 2024 - 2026',
    tag: 'Kierowanie zespołem',
    meta: 'Burgerownia MUCCA · Żywiec · 04.2024 - 08.2026',
    images: ['experience/logo-mucca.webp'],
    imageAlt: 'Logo Burgerownia MUCCA',
    description: 'Prowadzenie zmiany w restauracji. Tu nauczyłem się komunikacji w zespole i spokoju pod presją czasu.',
    bullets: [
      'Koordynowałem pracę zespołu na zmianie',
      'Zarządzałem procesami operacyjnymi w systemie POS',
      'Podejmowałem decyzje pod presją czasu, dbając o wysoki standard obsługi',
    ],
    stack: ['Kierowanie zespołem', 'System POS', 'Praca pod presją'],
  },
  {
    id: 'kometa',
    title: 'Technik infrastruktury bowlingowej',
    subtitle: 'Kręgielnia Kometa · 2023 - 2024',
    tag: 'Naprawy maszyn',
    meta: 'Kręgielnia Kometa · Żywiec · 08.2023 - 04.2024',
    images: ['experience/logo-kometa.webp'],
    imageAlt: 'Logo Kometa Bowling Club',
    description: 'Utrzymanie torów i maszyn na kręgielni oraz pomoc techniczna dla gości.',
    bullets: [
      'Uruchamiałem system zarządzania torami',
      'Naprawiałem i konserwowałem pinsettery',
      'Pomagałem gościom przy problemach technicznych, żeby gra szła płynnie',
    ],
    stack: ['Naprawy', 'Konserwacja maszyn', 'Wsparcie techniczne'],
  },
  {
    id: 'parole',
    title: 'Kelner / barman / dostawca',
    subtitle: 'Parole del Gusto · 2023 - 2024',
    tag: 'Obsługa klienta',
    meta: 'Restauracja Parole del Gusto · Żywiec · 05.2023 - 03.2024',
    images: ['experience/logo-parole-del-gusto.webp'],
    imageAlt: 'Logo restauracji Parole del Gusto',
    description: 'Obsługa gości od powitania do rachunku.',
    bullets: [
      'Obsługiwałem kasę, terminal płatniczy i system POS',
      'Dbałem o dobrą atmosferę na sali i rozwiązywałem reklamacje',
    ],
    stack: ['Obsługa klienta', 'System POS'],
  },
];
