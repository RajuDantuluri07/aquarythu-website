"use client";

import { useEffect, useState } from "react";
import { useLang } from "./LangProvider";

const WORDS = {
  en: ["feed", "FCR", "profit"],
  te: ["ఫీడ్", "FCR", "లాభం"],
};

// Headline "Know your [feed → FCR → profit]." – only the word changes.
export default function RotatingWord() {
  const { lang } = useLang();
  const words = WORDS[lang] || WORDS.en;
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % 3), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="rw" aria-hidden="true">
      <span key={`${lang}-${i}`} className="rw-word">{words[i]}</span>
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
