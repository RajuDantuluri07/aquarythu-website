"use client";

import { useEffect } from "react";
import Script from "next/script";
import { track } from "@/lib/track";
import { GA_ID as DEFAULT_GA_ID } from "@/lib/site";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || DEFAULT_GA_ID;

function sectionOf(el) {
  const s = el.closest("header, footer, section, [data-loc]");
  if (!s) return "page";
  if (s.dataset.loc) return s.dataset.loc;
  return s.tagName.toLowerCase() === "section" ? (s.className || "section").split(" ")[0] : s.tagName.toLowerCase();
}

// One click listener for the whole site. Links are classified by where they go,
// so no per-button wiring is needed. Anything with data-track="name" is sent as-is.
function classify(a) {
  if (a.dataset.track) return [a.dataset.track, { label: a.dataset.label }];
  if (a.tagName !== "A") return null;
  const href = a.getAttribute("href") || "";
  if (href.includes("play.google.com")) return ["cta_play_store", {}];
  if (href.includes("wa.me")) return ["cta_whatsapp", {}];
  if (href.includes("app.aquarythu.com")) {
    return [href.includes("/login") && /log in|login|లాగిన్/i.test(a.textContent) ? "cta_login" : "cta_start_free", {}];
  }
  if (href === "/pricing") return ["nav_pricing", {}];
  return null;
}

export default function Tracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest && e.target.closest("a, button");
      if (!a) return;
      const hit = classify(a);
      if (hit) track(hit[0], { ...hit[1], location: sectionOf(a), page: location.pathname });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">{`
        window.dataLayer = window.dataLayer || [];
        window.gtag = window.gtag || function(){dataLayer.push(arguments);};
        gtag('js', new Date());
        gtag('config', '${GA_ID}', { anonymize_ip: true });
      `}</Script>
    </>
  );
}
