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
      <a href="https://app.aquarythu.com/login" className="sc-start" tabIndex={show ? 0 : -1}>
        <L en="Start free" te="ఉచితంగా ప్రారంభించండి" />
      </a>
      <a
        href="https://play.google.com/store/apps/details?id=com.aquarythu.app&hl=en_IN"
        className="sc-play"
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={show ? 0 : -1}
      >
        <img src="/google-play-badge.png" alt="Get it on Google Play" width={216} height={64} />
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
          .sc-start, .sc-play { flex: 1 1 0; width: 0; min-width: 0; height: 48px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; }
          .sc-start { background: var(--color-primary); color: #fff; font-weight: 600; font-size: 16px; line-height: 1.2; text-align: center; border-radius: 10px; padding: 0 8px; }
          .sc-play img { height: 100%; width: 100%; object-fit: contain; display: block; }
        }
        @media (prefers-reduced-motion: reduce) { .sticky-cta { transition: none; } }
      `}</style>
    </div>
  );
}
