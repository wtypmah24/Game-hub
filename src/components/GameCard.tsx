import { ArrowUpRight, CheckCircle2, Clock, Gamepad2, WifiOff } from 'lucide-react';
import { useRef, useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import type { GameConfig, Language } from '../types/game';

interface GameCardProps {
  game: GameConfig;
  language: Language;
  t: TranslationDictionary;
  isComingSoon?: boolean;
  onComingSoonClick?: (gameId: string) => void;
}

export function GameCard({
  game,
  language,
  t,
  isComingSoon = false,
  onComingSoonClick,
}: GameCardProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const [nudged, setNudged] = useState(false);
  const nudgeTimerRef = useRef<number | null>(null);

  const title = game.title[language] || game.title.en;
  const description = game.description[language] || game.description.en;
  const categoryLabel = t.categories[game.category] ?? game.category;
  const isOnline = !isComingSoon && game.status === 'online';
  const isClickable = !isComingSoon && Boolean(game.url);
  const isUpcomingInteractive = isComingSoon && Boolean(onComingSoonClick);

  const statusText = isComingSoon
    ? t.comingSoon.statusLabel
    : isOnline
      ? t.statuses.online
      : t.statuses.offline;

  const handleUpcomingTrigger = () => {
    if (!onComingSoonClick) {
      return;
    }
    if (nudgeTimerRef.current !== null) {
      window.clearTimeout(nudgeTimerRef.current);
    }
    setNudged(false);
    window.requestAnimationFrame(() => {
      setNudged(true);
    });
    nudgeTimerRef.current = window.setTimeout(() => {
      setNudged(false);
    }, 450);
    onComingSoonClick(game.id);
  };

  return (
    <article
      className={`game-card ${isComingSoon ? 'game-card--upcoming' : ''} ${
        !isClickable && !isUpcomingInteractive ? 'game-card--static' : ''
      } ${nudged ? 'is-nudged' : ''}`}
    >
      <div className="game-card__media">
        {!imageFailed && game.artwork ? (
          <img
            src={game.artwork}
            alt={title}
            className="game-card__img"
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="artwork-fallback" aria-hidden="true">
            <Gamepad2 size={34} strokeWidth={1.5} />
            <span>{title}</span>
          </div>
        )}
      </div>

      <div className="game-card__body">
        <div className="game-card__meta">
          <span>{categoryLabel}</span>
          {game.featured && !isComingSoon && (
            <>
              <span className="meta-separator" aria-hidden="true">
                ·
              </span>
              <span>{t.library.featuredLabel}</span>
            </>
          )}
          <span className="meta-separator" aria-hidden="true">
            ·
          </span>
          <span
            className={`status-inline ${
              isComingSoon
                ? 'status-inline--upcoming'
                : isOnline
                  ? 'status-inline--online'
                  : 'status-inline--offline'
            }`}
          >
            {isComingSoon ? (
              <Clock size={14} aria-hidden="true" />
            ) : isOnline ? (
              <CheckCircle2 size={14} aria-hidden="true" />
            ) : (
              <WifiOff size={14} aria-hidden="true" />
            )}
            <span>{statusText}</span>
          </span>
        </div>

        <h3 className="game-card__title">
          {isClickable ? (
            <a
              href={game.url}
              target="_blank"
              rel="noopener noreferrer"
              className="game-card__link"
              aria-label={`${title} (${t.library.opensNewTab})`}
            >
              <span>{title}</span>
            </a>
          ) : isUpcomingInteractive ? (
            <button
              type="button"
              className="game-card__upcoming-btn"
              onClick={handleUpcomingTrigger}
            >
              <span>{title}</span>
            </button>
          ) : (
            <span>{title}</span>
          )}
        </h3>

        <p className="game-card__desc">{description}</p>

        <div className="game-card__footer">
          {isClickable ? (
            <span className="play-indicator" aria-hidden="true">
              <span>{t.library.playIndicator}</span>
              <ArrowUpRight size={16} className="play-indicator__icon" />
            </span>
          ) : (
            <span className="upcoming-indicator">
              {isComingSoon ? t.statuses.coming_soon : t.library.offlineIndicator}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
