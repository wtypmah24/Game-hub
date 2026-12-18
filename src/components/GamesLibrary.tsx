import { useMemo, useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import type { GameCategory, GameConfig, Language } from '../types/game';
import { GameCard } from './GameCard';

type FilterValue = 'all' | 'featured' | GameCategory;

interface GamesLibraryProps {
  games: GameConfig[];
  language: Language;
  t: TranslationDictionary;
}

export function GamesLibrary({ games, language, t }: GamesLibraryProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');

  const availableCategories = useMemo(() => {
    const seen = new Set<GameCategory>();
    for (const game of games) {
      seen.add(game.category);
    }
    return Array.from(seen);
  }, [games]);

  const hasFeatured = useMemo(() => games.some((game) => game.featured), [games]);

  const filteredGames = useMemo(() => {
    if (activeFilter === 'all') {
      return games;
    }
    if (activeFilter === 'featured') {
      return games.filter((game) => game.featured);
    }
    return games.filter((game) => game.category === activeFilter);
  }, [games, activeFilter]);

  return (
    <section id="games" className="section-block" aria-labelledby="games-heading">
      <div className="container">
        <div className="section-header">
          <div className="section-header__text">
            <h2 id="games-heading" className="section-title">
              {t.library.heading}
            </h2>
            <p className="section-subtitle">{t.library.subtitle}</p>
          </div>

          {games.length > 1 && (
            <div className="filter-bar" role="tablist" aria-label={t.library.heading}>
              <button
                type="button"
                role="tab"
                aria-selected={activeFilter === 'all'}
                className={`filter-tab ${activeFilter === 'all' ? 'is-active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                {t.library.filters.all}
              </button>

              {hasFeatured && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === 'featured'}
                  className={`filter-tab ${activeFilter === 'featured' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('featured')}
                >
                  {t.library.filters.featured}
                </button>
              )}

              {availableCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  className={`filter-tab ${activeFilter === category ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(category)}
                >
                  {t.categories[category] ?? category}
                </button>
              ))}
            </div>
          )}
        </div>

        {filteredGames.length > 0 ? (
          <div className="games-grid">
            {filteredGames.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                language={language}
                t={t}
              />
            ))}
          </div>
        ) : (
          <p className="empty-state">{t.library.emptyState}</p>
        )}
      </div>
    </section>
  );
}
