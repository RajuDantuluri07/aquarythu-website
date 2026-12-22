"use client";

import { useLang } from "./LangProvider";
import { useHeroFocus } from "./HeroFocus";

const WORDS = {
  en: ["feed", "FCR", "profit"],
  te: ["ఫీడ్", "FCR", "లాభం"],
};

// Headline "Know your [feed → FCR → profit]." – the word follows the hero focus,
// which the demo card below also follows.
export default function RotatingWord() {
  const { lang } = useLang();
  const { focus } = useHeroFocus();
  const words = WORDS[lang] || WORDS.en;

  return (
    <span className="rw" aria-hidden="true">
      <span key={`${lang}-${focus}`} className="rw-word">{words[focus]}</span>
      <style>{`
        .rw { display: inline-block; color: var(--color-primary); }
        .rw-word { display: inline-block; animation: rw-in 0.4s ease both; }
        @keyframes rw-in {
          from { opacity: 0; transform: translateY(40%); }
          to { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) { .rw-word { animation: none; } }
      `}</style>
    </span>
  );
}
