export type Language = 'en' | 'uk';

export type GameCategory = 'cards' | 'board' | 'strategy' | 'arcade';

export type GameStatus = 'online' | 'offline' | 'coming_soon';

export type LocalizedText = Record<Language, string>;

export interface GameConfig {
  id: string;
  order: number;
  featured: boolean;
  category: GameCategory;
  status: GameStatus;
  comingSoon?: boolean;
  url: string;
  artwork: string;
  title: LocalizedText;
  description: LocalizedText;
}
