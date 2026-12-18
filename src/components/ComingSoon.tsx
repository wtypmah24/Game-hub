import type { TranslationDictionary } from '../i18n/translations';
import type { GameConfig, Language } from '../types/game';
import { GameCard } from './GameCard';

interface ComingSoonProps {
  games: GameConfig[];
  language: Language;
  t: TranslationDictionary;
  onComingSoonClick?: (gameId: string) => void;
}

export function ComingSoon({
  games,
  language,
  t,
  onComingSoonClick,
}: ComingSoonProps) {
  return (
    <section
      id="coming-soon"
      className="section-block section-block--bordered"
      aria-labelledby="coming-soon-heading"
    >
      <div className="container">
        <div className="section-header">
          <div className="section-header__text">
            <h2 id="coming-soon-heading" className="section-title">
              {t.comingSoon.heading}
            </h2>
            <p className="section-subtitle">{t.comingSoon.subtitle}</p>
          </div>
        </div>

        {games.length > 0 ? (
          <div className="games-grid">
            {games.map((game) => (
              <GameCard
                key={game.id}
                game={game}
                language={language}
                t={t}
                isComingSoon
                onComingSoonClick={onComingSoonClick}
              />
            ))}
          </div>
        ) : (
          <p className="empty-state">{t.comingSoon.emptyState}</p>
        )}
      </div>
    </section>
  );
}
