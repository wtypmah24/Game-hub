import { ComingSoon } from './components/ComingSoon';
import { EggToast } from './components/EggToast';
import { Footer } from './components/Footer';
import { GamesLibrary } from './components/GamesLibrary';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { PortalOverview } from './components/PortalOverview';
import { getActiveGames, getComingSoonGames } from './config/catalog';
import { useEasterEggs } from './hooks/useEasterEggs';
import { useLanguage } from './hooks/useLanguage';

const activeGames = getActiveGames();
const comingSoonGames = getComingSoonGames();

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const {
    toast,
    dismissToast,
    activeEffect,
    currentFooterQuip,
    cycleFooterQuip,
    handleBrandClick,
    handleHeroDoubleClick,
    handleComingSoonClick,
  } = useEasterEggs(language);

  return (
    <div id="top" className={`app-shell effect-${activeEffect}`}>
      <Header
        language={language}
        onLanguageChange={setLanguage}
        onBrandClick={handleBrandClick}
        t={t}
      />

      <main className="main-content">
        <Hero t={t} onHeroDoubleClick={handleHeroDoubleClick} />
        <GamesLibrary games={activeGames} language={language} t={t} />
        <ComingSoon
          games={comingSoonGames}
          language={language}
          t={t}
          onComingSoonClick={handleComingSoonClick}
        />
        <PortalOverview t={t} />
      </main>

      <Footer
        t={t}
        quip={currentFooterQuip}
        onCycleQuip={cycleFooterQuip}
      />

      <EggToast
        toast={toast}
        onDismiss={dismissToast}
        closeLabel={t.toast.dismiss}
      />
    </div>
  );
}
