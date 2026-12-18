import type { LocalizedText } from './game';

export type EggEffect = 'none' | 'gold-flash' | 'card-tilt';

export interface SecretWordEgg {
  id: string;
  words: string[];
  effect?: EggEffect;
  title: LocalizedText;
  message: LocalizedText;
}

export interface EasterEggsConfig {
  consoleGreeting: {
    title: LocalizedText;
    message: LocalizedText;
  };
  footerQuips: LocalizedText[];
  brandMultiClick: {
    clicksRequired: number;
    messages: LocalizedText[];
  };
  heroDoubleClick: LocalizedText[];
  comingSoonClicks: {
    byGameId: Record<string, LocalizedText[]>;
    fallback: LocalizedText[];
  };
  secretWords: SecretWordEgg[];
  konamiCode: {
    title: LocalizedText;
    message: LocalizedText;
    fortunes: LocalizedText[];
  };
}
