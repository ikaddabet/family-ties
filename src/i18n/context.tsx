import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { getSetting, setSetting } from '../db';
import { Lang, STRINGS, T } from './strings';

const LANG_KEY = 'lang';

type Ctx = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: T;
  isRTL: boolean;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en');
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    (async () => {
      const stored = await getSetting(LANG_KEY);
      if (stored === 'ar' || stored === 'en') setLangState(stored);
      setHydrated(true);
    })();
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    setSetting(LANG_KEY, next).catch(() => {});
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: STRINGS[lang],
      isRTL: lang === 'ar',
    }),
    [lang, setLang],
  );

  // Avoid flashing English then Arabic on first paint.
  if (!hydrated) return null;

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLang(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside LanguageProvider');
  return ctx;
}
