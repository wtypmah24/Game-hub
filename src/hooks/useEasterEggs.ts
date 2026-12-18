import { useCallback, useEffect, useRef, useState } from 'react';
import rawEasterEggs from '../data/easterEggs.json';
import type { EasterEggsConfig, EggEffect } from '../types/easterEggs';
import type { Language, LocalizedText } from '../types/game';

export const easterEggsConfig = rawEasterEggs as EasterEggsConfig;

const KONAMI_SEQUENCE = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

export interface ActiveEggToast {
  id: number;
  title?: string;
  message: string;
}

function pickRandom<T>(items: T[], lastIndex?: number): { item: T; index: number } {
  if (items.length <= 1) {
    return { item: items[0], index: 0 };
  }
  let nextIndex = Math.floor(Math.random() * items.length);
  if (lastIndex !== undefined && nextIndex === lastIndex) {
    nextIndex = (nextIndex + 1) % items.length;
  }
  return { item: items[nextIndex], index: nextIndex };
}

export function useEasterEggs(language: Language) {
  const [toast, setToast] = useState<ActiveEggToast | null>(null);
  const [activeEffect, setActiveEffect] = useState<EggEffect>('none');
  const [quipIndex, setQuipIndex] = useState(0);

  const dismissTimerRef = useRef<number | null>(null);
  const effectTimerRef = useRef<number | null>(null);
  const brandClicksRef = useRef(0);
  const brandClickResetRef = useRef<number | null>(null);
  const konamiProgressRef = useRef(0);
  const keyBufferRef = useRef('');
  const consoleShownRef = useRef(false);
  const lastHeroIndexRef = useRef<number | undefined>(undefined);
  const lastBrandIndexRef = useRef<number | undefined>(undefined);

  const triggerEffect = useCallback((effect: EggEffect = 'none') => {
    if (effect === 'none') {
      return;
    }
    if (effectTimerRef.current !== null) {
      window.clearTimeout(effectTimerRef.current);
    }
    setActiveEffect(effect);
    effectTimerRef.current = window.setTimeout(() => {
      setActiveEffect('none');
    }, 1100);
  }, []);

  const showToast = useCallback((message: string, title?: string, effect: EggEffect = 'none') => {
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
    }
    setToast({
      id: Date.now(),
      title,
      message,
    });
    triggerEffect(effect);
    dismissTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 4800);
  }, [triggerEffect]);

  const dismissToast = useCallback(() => {
    if (dismissTimerRef.current !== null) {
      window.clearTimeout(dismissTimerRef.current);
    }
    setToast(null);
  }, []);

  // Console greeting once on mount
  useEffect(() => {
    if (consoleShownRef.current) {
      return;
    }
    consoleShownRef.current = true;
    const title = easterEggsConfig.consoleGreeting.title[language];
    const msg = easterEggsConfig.consoleGreeting.message[language];
    console.info(
      `%c${title}%c\n${msg}`,
      'color: #e5a93c; font-weight: 700; font-size: 13px;',
      'color: #a1aab8; font-size: 12px;'
    );
  }, [language]);

  // Konami code + secret typed words listener
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      // Check Konami sequence
      const expectedKey = KONAMI_SEQUENCE[konamiProgressRef.current];
      const normalizedKey = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (normalizedKey === expectedKey) {
        konamiProgressRef.current += 1;
        if (konamiProgressRef.current === KONAMI_SEQUENCE.length) {
          konamiProgressRef.current = 0;
          const { item: fortune } = pickRandom(easterEggsConfig.konamiCode.fortunes);
          showToast(
            `${easterEggsConfig.konamiCode.message[language]} ${fortune[language]}`,
            easterEggsConfig.konamiCode.title[language],
            'gold-flash'
          );
          return;
        }
      } else {
        konamiProgressRef.current = normalizedKey === KONAMI_SEQUENCE[0] ? 1 : 0;
      }

      // Check typed secret words (supports English + Ukrainian characters)
      if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
        keyBufferRef.current = (keyBufferRef.current + event.key.toLowerCase()).slice(-24);
        for (const egg of easterEggsConfig.secretWords) {
          const matched = egg.words.some((word) =>
            keyBufferRef.current.endsWith(word.toLowerCase())
          );
          if (matched) {
            keyBufferRef.current = '';
            showToast(
              egg.message[language],
              egg.title[language],
              egg.effect ?? 'none'
            );
            break;
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [language, showToast]);

  // Cleanup timers
  useEffect(() => {
    return () => {
      if (dismissTimerRef.current !== null) window.clearTimeout(dismissTimerRef.current);
      if (effectTimerRef.current !== null) window.clearTimeout(effectTimerRef.current);
      if (brandClickResetRef.current !== null) window.clearTimeout(brandClickResetRef.current);
    };
  }, []);

  const handleBrandClick = useCallback(() => {
    brandClicksRef.current += 1;
    if (brandClickResetRef.current !== null) {
      window.clearTimeout(brandClickResetRef.current);
    }
    brandClickResetRef.current = window.setTimeout(() => {
      brandClicksRef.current = 0;
    }, 1800);

    if (brandClicksRef.current >= easterEggsConfig.brandMultiClick.clicksRequired) {
      brandClicksRef.current = 0;
      const { item, index } = pickRandom(
        easterEggsConfig.brandMultiClick.messages,
        lastBrandIndexRef.current
      );
      lastBrandIndexRef.current = index;
      showToast(item[language], undefined, 'gold-flash');
    }
  }, [language, showToast]);

  const handleHeroDoubleClick = useCallback(() => {
    const { item, index } = pickRandom(
      easterEggsConfig.heroDoubleClick,
      lastHeroIndexRef.current
    );
    lastHeroIndexRef.current = index;
    showToast(item[language]);
  }, [language, showToast]);

  const handleComingSoonClick = useCallback(
    (gameId: string) => {
      const pool: LocalizedText[] =
        easterEggsConfig.comingSoonClicks.byGameId[gameId] ??
        easterEggsConfig.comingSoonClicks.fallback;
      const { item } = pickRandom(pool);
      showToast(item[language]);
    },
    [language, showToast]
  );

  const cycleFooterQuip = useCallback(() => {
    setQuipIndex((prev) => (prev + 1) % easterEggsConfig.footerQuips.length);
  }, []);

  const currentFooterQuip =
    easterEggsConfig.footerQuips[quipIndex]?.[language] ?? '';

  return {
    toast,
    dismissToast,
    activeEffect,
    currentFooterQuip,
    cycleFooterQuip,
    handleBrandClick,
    handleHeroDoubleClick,
    handleComingSoonClick,
  };
}
