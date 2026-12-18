import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import type { TranslationDictionary } from '../i18n/translations';
import type { Language } from '../types/game';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onBrandClick?: () => void;
  t: TranslationDictionary;
}

export function Header({ language, onLanguageChange, onBrandClick, t }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleBrandClick = () => {
    setMobileMenuOpen(false);
    onBrandClick?.();
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a href="#top" className="brand-link" onClick={handleBrandClick}>
          <svg
            className="brand-mark"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2.25"
              y="2.25"
              width="19.5"
              height="19.5"
              rx="4.5"
              stroke="currentColor"
              strokeWidth="1.75"
            />
            <line
              x1="12"
              y1="5.5"
              x2="12"
              y2="18.5"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.4"
            />
            <circle cx="7.5" cy="9" r="1.5" fill="var(--color-accent)" />
            <circle cx="16.5" cy="15" r="1.5" fill="var(--color-accent)" />
          </svg>
          <span>Game Hub</span>
        </a>

        <nav className="primary-nav" aria-label="Primary navigation">
          <a href="#games" className="nav-link">
            {t.nav.games}
          </a>
          <a href="#coming-soon" className="nav-link">
            {t.nav.comingSoon}
          </a>
          <a href="#overview" className="nav-link">
            {t.nav.overview}
          </a>
        </nav>

        <div className="header-actions">
          <div
            className="lang-switcher"
            role="group"
            aria-label={t.nav.languageLabel}
          >
            <button
              type="button"
              className={`lang-switcher__btn ${language === 'en' ? 'is-active' : ''}`}
              aria-pressed={language === 'en'}
              onClick={() => onLanguageChange('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={`lang-switcher__btn ${language === 'uk' ? 'is-active' : ''}`}
              aria-pressed={language === 'uk'}
              onClick={() => onLanguageChange('uk')}
            >
              УКР
            </button>
          </div>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? t.nav.menuClose : t.nav.menuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            {mobileMenuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav"
          aria-label="Mobile navigation"
        >
          <div className="container mobile-nav__inner">
            <a href="#games" className="mobile-nav__link" onClick={handleNavClick}>
              {t.nav.games}
            </a>
            <a href="#coming-soon" className="mobile-nav__link" onClick={handleNavClick}>
              {t.nav.comingSoon}
            </a>
            <a href="#overview" className="mobile-nav__link" onClick={handleNavClick}>
              {t.nav.overview}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
