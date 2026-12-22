"use client";

import { useEffect, useState } from "react";
import { L } from "./LangProvider";

// Mobile-only bar with the two main CTAs. It shows whenever the hero buttons,
// the closing CTA band and the footer are all off screen, so a phone visitor
// can always reach "Start free" / Google Play without scrolling past the demo.
export default function StickyCta() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const targets = [".hero-cta-group", ".cta-band", "footer"]
      .map((s) => document.querySelector(s))
      .filter(Boolean);
    if (!targets.length || !("IntersectionObserver" in window)) return;
    const visible = new Set();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      setShow(visible.size === 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`sticky-cta${show ? " on" : ""}`} data-loc="sticky-bar" aria-hidden={!show}>
      <a
        href="https://play.google.com/store/apps/details?id=com.aquarythu.app&hl=en_IN"
        className="sc-download"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
      >
        <svg className="sc-icon" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path fill="currentColor" d="M5 2.6v18.8c0 .6.6.9 1.1.6l15-9.4c.5-.3.5-1 0-1.3l-15-9.3C5.6 1.7 5 2 5 2.6z"/></svg>
        <L en="Download the app" te="యాప్ డౌన్‌లోడ్ చేయండి" />
      </a>
      <style>{`
        .sticky-cta { display: none; }
        @media (max-width: 600px) {
          .sticky-cta {
            display: flex; gap: 10px; position: fixed; left: 0; right: 0; bottom: 0; z-index: 50;
            padding: 10px 16px calc(10px + env(safe-area-inset-bottom));
            background: rgba(255,255,255,0.96); border-top: 1px solid rgba(11,27,51,0.08);
            box-shadow: 0 -6px 20px rgba(11,27,51,0.10);
            transform: translateY(110%); transition: transform 0.25s ease;
          }
          .sticky-cta.on { transform: none; }
          .sc-download { flex: 1; height: 50px; display: flex; align-items: center; justify-content: center; gap: 10px; background: var(--color-primary); color: #fff; font-weight: 700; font-size: 17px; border-radius: 12px; }
        }
        @media (prefers-reduced-motion: reduce) { .sticky-cta { transition: none; } }
      `}</style>
    </div>
  );
}
