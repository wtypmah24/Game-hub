import type { GameCategory, Language } from '../types/game';

export interface TranslationDictionary {
  meta: {
    pageTitle: string;
  };
  nav: {
    games: string;
    comingSoon: string;
    overview: string;
    menuOpen: string;
    menuClose: string;
    languageLabel: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    cta: string;
    imageAlt: string;
  };
  library: {
    heading: string;
    subtitle: string;
    filters: {
      all: string;
      featured: string;
    };
    emptyState: string;
    playIndicator: string;
    offlineIndicator: string;
    featuredLabel: string;
    opensNewTab: string;
  };
  comingSoon: {
    heading: string;
    subtitle: string;
    statusLabel: string;
    emptyState: string;
  };
  overview: {
    heading: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  footer: {
    tagline: string;
    nextQuipLabel: string;
    copyright: string;
  };
  toast: {
    dismiss: string;
  };
  categories: Record<GameCategory, string>;
  statuses: {
    online: string;
    offline: string;
    coming_soon: string;
  };
}

export const translations: Record<Language, TranslationDictionary> = {
  en: {
    meta: {
      pageTitle: 'Game Hub — Classic Tabletop & Card Games',
    },
    nav: {
      games: 'Games',
      comingSoon: 'Coming Soon',
      overview: 'About',
      menuOpen: 'Open navigation menu',
      menuClose: 'Close navigation menu',
      languageLabel: 'Select language',
    },
    hero: {
      kicker: 'Classic Tabletop & Card Portal',
      title: 'Play classic tabletop games without friction.',
      subtitle:
        "Open a table in seconds. No accounts, no downloads, no mom's permission — just fast browser editions of timeless games.",
      cta: 'Browse Games',
      imageAlt: 'Playing cards and domino tiles arranged on a dark slate gaming table',
    },
    library: {
      heading: 'Games Library',
      subtitle: 'Select any title below to launch the game in a new tab.',
      filters: {
        all: 'All Games',
        featured: 'Featured',
      },
      emptyState: 'No games match the selected filter.',
      playIndicator: 'Play now',
      offlineIndicator: 'Temporarily offline',
      featuredLabel: 'Featured',
      opensNewTab: 'opens in a new tab',
    },
    comingSoon: {
      heading: 'Coming Soon',
      subtitle: 'New tabletop titles currently in preparation for Game Hub.',
      statusLabel: 'In Development',
      emptyState: 'More games will be announced soon.',
    },
    overview: {
      heading: 'Built just for the fun of it',
      items: [
        {
          number: '01.',
          title: 'Instant access',
          description:
            'Every title opens directly in your browser with zero sign-up walls or lobby clutter.',
        },
        {
          number: '02.',
          title: 'Bilingual by design',
          description:
            'Switch smoothly between English and Ukrainian with your preference saved locally.',
        },
      ],
    },
    footer: {
      tagline: 'Lightweight browser gaming portal.',
      nextQuipLabel: 'Show another tabletop joke',
      copyright: 'Game Hub',
    },
    toast: {
      dismiss: 'Dismiss notification',
    },
    categories: {
      cards: 'Card Game',
      board: 'Board Game',
      strategy: 'Strategy',
      arcade: 'Arcade',
    },
    statuses: {
      online: 'Online',
      offline: 'Offline',
      coming_soon: 'Coming Soon',
    },
  },
  uk: {
    meta: {
      pageTitle: 'Game Hub — Класичні настільні та карткові ігри',
    },
    nav: {
      games: 'Ігри',
      comingSoon: 'Незабаром',
      overview: 'Про портал',
      menuOpen: 'Відкрити меню навігації',
      menuClose: 'Закрити меню навігації',
      languageLabel: 'Вибір мови',
    },
    hero: {
      kicker: 'Портал настільних і карткових ігор',
      title: 'Грайте в класичні ігри без зайвих кроків.',
      subtitle:
        'Відкривайте ігровий стіл за секунду. Без реєстрації, завантажень, дозволу мами — лише швидкі браузерні версії улюблених ігор.',
      cta: 'Обрати гру',
      imageAlt: 'Гральні карти та кісточки доміно на темному сланцевому столі',
    },
    library: {
      heading: 'Бібліотека ігор',
      subtitle: 'Натисніть на будь-яку картку нижче, щоб відкрити гру у новій вкладці.',
      filters: {
        all: 'Усі ігри',
        featured: 'Рекомендовані',
      },
      emptyState: 'Немає ігор, що відповідають обраному фільтру.',
      playIndicator: 'Грати зараз',
      offlineIndicator: 'Тимчасово офлайн',
      featuredLabel: 'Рекомендовано',
      opensNewTab: 'відкривається у новій вкладці',
    },
    comingSoon: {
      heading: 'Незабаром',
      subtitle: 'Нові класичні ігри, що готуються до запуску на Game Hub.',
      statusLabel: 'У розробці',
      emptyState: 'Незабаром з’являться нові анонси.',
    },
    overview: {
      heading: 'Створено чисто по прєколу',
      items: [
        {
          number: '01.',
          title: 'Миттєвий запуск',
          description:
            'Кожна гра відкривається одразу в браузері без обов’язкових акаунтів чи зайвих екранів.',
        },
        {
          number: '02.',
          title: 'Двомовний інтерфейс',
          description:
            'Швидке перемикання між англійською та українською зі збереженням вибору у браузері.',
        },
      ],
    },
    footer: {
      tagline: 'Легкий браузерний ігровий портал.',
      nextQuipLabel: 'Показати інший жарт',
      copyright: 'Game Hub',
    },
    toast: {
      dismiss: 'Закрити сповіщення',
    },
    categories: {
      cards: 'Карткова гра',
      board: 'Настільна гра',
      strategy: 'Стратегія',
      arcade: 'Аркада',
    },
    statuses: {
      online: 'Онлайн',
      offline: 'Офлайн',
      coming_soon: 'Незабаром',
    },
  },
};
