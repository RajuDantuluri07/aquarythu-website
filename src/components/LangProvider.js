"use client";
import { createContext, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Site-wide English / Telugu switch (homepage only for now). Only ONE language
// is visible at a time. <L> renders both languages in the HTML and hides the
// inactive one, so Telugu stays crawlable and is tagged lang="te". Pages that
// have no Telugu yet always render English and hide the switch, so a page is
// never half English and half Telugu.
const Ctx = createContext({ lang: 'en', setLang: () => {}, canSwitch: false });
const KEY = 'ar_lang';

export function LangProvider({ children }) {
  const [saved, setSaved] = useState('en');
  const pathname = usePathname();
  const canSwitch = pathname === '/';

  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      // Read after mount (not during render) so server and first client render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (s === 'te' || s === 'en') setSaved(s);
    } catch {}
  }, []);

  const setLang = (l) => {
    setSaved(l);
    try { localStorage.setItem(KEY, l); } catch {}
  };

  const lang = canSwitch ? saved : 'en';
  return <Ctx.Provider value={{ lang, setLang, canSwitch }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

// t(en, te): pick the active language string (for client widgets).
export function useT() {
  const { lang } = useLang();
  return (en, te) => (lang === 'te' ? te : en);
}

export function L({ en, te }) {
  const { lang } = useLang();
  return (
    <>
      <span lang="en" hidden={lang !== 'en'}>{en}</span>
      <span lang="te" hidden={lang !== 'te'}>{te}</span>
    </>
  );
}
