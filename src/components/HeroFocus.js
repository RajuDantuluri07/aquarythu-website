"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { track } from "@/lib/track";

// Shared state for the hero: which topic (0 feed, 1 FCR, 2 profit) the headline
// word AND the demo card are showing. It auto-advances until the visitor
// touches the card, then stays where they put it.
const Ctx = createContext({ focus: 0, auto: true, pick: () => {}, stop: () => {} });
export const useHeroFocus = () => useContext(Ctx);
export const FOCUS_KEYS = ["feed", "fcr", "profit"];

export default function HeroFocus({ children }) {
  const [focus, setFocus] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setFocus((n) => (n + 1) % 3), 3200);
    return () => clearInterval(id);
  }, [auto]);

  const stop = useCallback(() => setAuto(false), []);
  const pick = useCallback((i) => {
    setAuto(false);
    setFocus(i);
    track("hero_view", { view: FOCUS_KEYS[i] });
  }, []);

  return <Ctx.Provider value={{ focus, auto, pick, stop }}>{children}</Ctx.Provider>;
}
