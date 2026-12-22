"use client";
import { createContext, useContext, useEffect, useState } from 'react';

// Site-wide English / Telugu switch. The default (and what crawlers see first)
// is English; the visitor's choice is remembered in localStorage. <L> renders
// BOTH languages in the HTML and hides the inactive one, so Telugu text stays
// crawlable and is labelled with lang="te".
const Ctx = createContext({ lang: 'en', setLang: () => {} });
const KEY = 'ar_lang';

export function LangProvider({ children }) {
  const [lang, setLangState] = useState('en');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      // Read after mount (not during render) so server and first client render match.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved === 'te' || saved === 'en') setLangState(saved);
    } catch {}
  }, []);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch {}
  };

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);

export function L({ en, te }) {
  const { lang } = useLang();
  return (
    <>
      <span lang="en" hidden={lang !== 'en'}>{en}</span>
      <span lang="te" hidden={lang !== 'te'}>{te}</span>
    </>
  );
}
