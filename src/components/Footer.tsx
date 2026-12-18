import type { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary;
  quip: string;
  onCycleQuip: () => void;
}

export function Footer({ t, quip, onCycleQuip }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <a href="#top" className="brand-link brand-link--footer">
            Game Hub
          </a>
          <button
            type="button"
            className="footer-quip-btn"
            onClick={onCycleQuip}
            aria-label={t.footer.nextQuipLabel}
            title={t.footer.nextQuipLabel}
          >
            {quip || t.footer.tagline}
          </button>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#games" className="footer-nav__link">
            {t.nav.games}
          </a>
          <a href="#coming-soon" className="footer-nav__link">
            {t.nav.comingSoon}
          </a>
          <a href="#overview" className="footer-nav__link">
            {t.nav.overview}
          </a>
        </nav>

        <p className="site-footer__copy">
          © {currentYear} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
