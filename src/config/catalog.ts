import rawGames from '../data/games.json';
import type { GameConfig } from '../types/game';

const games = (rawGames as GameConfig[]).slice().sort((a, b) => a.order - b.order);

export function isComingSoonGame(game: GameConfig): boolean {
  return Boolean(game.comingSoon) || game.status === 'coming_soon';
}

export function getActiveGames(): GameConfig[] {
  return games.filter((game) => !isComingSoonGame(game));
}

export function getComingSoonGames(): GameConfig[] {
  return games.filter((game) => isComingSoonGame(game));
}

export function getAllGames(): GameConfig[] {
  return games;
}
