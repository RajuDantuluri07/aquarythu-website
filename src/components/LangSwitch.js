"use client";
import { useLang } from './LangProvider';

// Compact EN | తె switch for the header.
export default function LangSwitch() {
  const { lang, setLang, canSwitch } = useLang();
  if (!canSwitch) return null;
  return (
    <div className="lang-switch" role="group" aria-label="Language">
      <button type="button" data-track="lang_switch" data-label="en" className={lang === 'en' ? 'on' : ''} aria-pressed={lang === 'en'} onClick={() => setLang('en')}>EN</button>
      <button type="button" data-track="lang_switch" data-label="te" className={lang === 'te' ? 'on' : ''} aria-pressed={lang === 'te'} onClick={() => setLang('te')} lang="te">తె</button>
      <style>{`
        .lang-switch { display: inline-flex; border: 1px solid #D5DEE8; border-radius: 10px; overflow: hidden; background: #fff; }
        .lang-switch button { border: 0; background: transparent; padding: 8px 12px; font-family: var(--font-main); font-size: 14px; font-weight: 600; color: #52647A; cursor: pointer; line-height: 1; }
        .lang-switch button.on { background: #017FE3; color: #fff; }
        .lang-switch button:focus-visible { outline: 3px solid #017FE3; outline-offset: -3px; }
        @media (max-width: 480px) { .lang-switch button { padding: 7px 10px; font-size: 13px; } }
      `}</style>
    </div>
  );
}
