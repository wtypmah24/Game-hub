import { ArrowDownRight, Gamepad2 } from 'lucide-react';
import { useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';

interface HeroProps {
  t: TranslationDictionary;
  onHeroDoubleClick?: () => void;
}

const HERO_IMAGE_PATH = '/src/assets/images/hero_game_hub_1797526176296.jpg';

export function Hero({ t, onHeroDoubleClick }: HeroProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-kicker">{t.hero.kicker}</p>
          <h1 id="hero-heading" className="hero-title">
            {t.hero.title}
          </h1>
          <p className="hero-subtitle">{t.hero.subtitle}</p>
          <div className="hero-actions">
            <a href="#games" className="btn-primary">
              <span>{t.hero.cta}</span>
              <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="hero-media" onDoubleClick={onHeroDoubleClick}>
          {!imageFailed ? (
            <img
              src={HERO_IMAGE_PATH}
              alt={t.hero.imageAlt}
              className="hero-media__img"
              referrerPolicy="no-referrer"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <div className="artwork-fallback artwork-fallback--hero" role="img" aria-label={t.hero.imageAlt}>
              <Gamepad2 size={44} strokeWidth={1.5} aria-hidden="true" />
              <span>Game Hub</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
