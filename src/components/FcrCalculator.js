"use client";

import { useRef, useState } from "react";
import { track } from "@/lib/track";

// FCR = total feed used / biomass produced (live biomass + biomass harvested).
// Bands are the same ones the AquaRythu app shows on the pond card.
const BANDS = [
  { max: 1.2, label: "Excellent", color: "#1F9D55", note: "At or below 1.2. Very efficient feeding." },
  { max: 1.4, label: "Stable", color: "#1F9D55", note: "1.2 to 1.4. Healthy and on track." },
  { max: 1.6, label: "Watch it", color: "#F28C28", note: "1.4 to 1.6. Check trays and feed adjustments closely." },
  { max: Infinity, label: "Too high", color: "#E5484D", note: "Above 1.6. Feed is being wasted or growth is behind." },
];

const num = (n) => {
  const x = Number(n);
  const d = Math.abs(x) < 100 && !Number.isInteger(x) ? 2 : 0;
  return x.toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: d });
};
const read = (v) => (v === "" ? NaN : Number(v));
const zero = (v) => (v === "" ? 0 : Number(v)); // optional fields

export default function FcrCalculator() {
  const [mode, setMode] = useState("biomass"); // "biomass" | "count"
  const [feed, setFeed] = useState("4500");
  const [biomassIn, setBiomassIn] = useState("3333");
  const [count, setCount] = useState("");
  const [abw, setAbw] = useState("");
  const [harvested, setHarvested] = useState("");
  const [price, setPrice] = useState("80");
  const used = useRef(false);

  const touch = () => {
    if (!used.current) { used.current = true; track("fcr_calc_used"); }
  };
  const bind = (setter) => (e) => { touch(); setter(e.target.value); };

  const feedKg = read(feed);
  const biomass =
    mode === "biomass"
      ? read(biomassIn)
      : zero(count) * zero(abw) / 1000 + zero(harvested);
  const anyNegative = (mode === "biomass" ? [feed, biomassIn] : [feed, count, abw, harvested]).some((v) => Number(v) < 0);
  const valid = !anyNegative && feedKg > 0 && biomass > 0 && Number.isFinite(feedKg) && Number.isFinite(biomass);
  const fcr = valid ? feedKg / biomass : null;
  const band = fcr ? BANDS.find((b) => fcr <= b.max) : null;

  // Savings: same biomass, FCR 0.1 lower. Feed needed = FCR x biomass, so the
  // difference is exactly biomass x 0.1 kg.
  const betterFcr = valid ? fcr - 0.1 : null;
  const showSave = valid && betterFcr >= 0.5 && biomass * 0.1 >= 1;
  const saveKg = showSave ? Math.round(biomass * 0.1) : 0;
  const feedAtBetter = showSave ? feedKg - saveKg : 0;
  const p = read(price);
  const saveRs = showSave && p > 0 ? saveKg * p : null;

  const shareText = valid
    ? `My shrimp pond FCR is ${fcr.toFixed(2)} (${band.label}): ${num(feedKg)} kg feed for ${num(biomass)} kg of shrimp. Check yours: https://aquarythu.com/fcr-calculator`
    : "";

  return (
    <div className="fc-card">
      <div className="fc-modes" role="tablist" aria-label="How do you want to enter biomass?">
        <button type="button" role="tab" aria-selected={mode === "biomass"} className={mode === "biomass" ? "on" : ""} onClick={() => { touch(); setMode("biomass"); }}>I know the biomass</button>
        <button type="button" role="tab" aria-selected={mode === "count"} className={mode === "count" ? "on" : ""} onClick={() => { touch(); setMode("count"); }}>Work it out from count × ABW</button>
      </div>

      <div className="fc-grid">
        <label>
          <span>Total feed used (kg)</span>
          <input inputMode="decimal" type="number" min="0" value={feed} onChange={bind(setFeed)} />
        </label>

        {mode === "biomass" ? (
          <label>
            <span>Biomass produced (kg)</span>
            <input inputMode="decimal" type="number" min="0" value={biomassIn} onChange={bind(setBiomassIn)} />
            <small>Live biomass in the pond plus anything already harvested.</small>
          </label>
        ) : (
          <>
            <label>
              <span>Live shrimp count now</span>
              <input inputMode="numeric" type="number" min="0" value={count} onChange={bind(setCount)} placeholder="e.g. 150000" />
            </label>
            <label>
              <span>Average body weight, ABW (g)</span>
              <input inputMode="decimal" type="number" min="0" value={abw} onChange={bind(setAbw)} placeholder="e.g. 22" />
            </label>
            <label>
              <span>Already harvested (kg), optional</span>
              <input inputMode="decimal" type="number" min="0" value={harvested} onChange={bind(setHarvested)} placeholder="0" />
            </label>
          </>
        )}
      </div>

      <div className="fc-result" aria-live="polite" style={{ "--c": band ? band.color : "#52647A" }}>
        {valid ? (
          <>
            <p className="fc-label">Your FCR</p>
            <p className="fc-num">{fcr.toFixed(2)} <span>{band.label}</span></p>
            <p className="fc-calc">{num(feedKg)} kg feed ÷ {num(biomass)} kg biomass</p>
            <p className="fc-note">{band.note}</p>
          </>
        ) : (
          <p className="fc-note">{anyNegative ? "Numbers cannot be negative." : "Enter the feed used and the biomass (both above zero) to see your FCR."}</p>
        )}
      </div>

      {valid && showSave && (
        <div className="fc-save">
          <p>
            <b>What a 0.1 lower FCR is worth.</b> Same {num(biomass)} kg of shrimp at FCR {betterFcr.toFixed(2)}
            {" "}instead of {fcr.toFixed(2)} needs about <b>{num(feedAtBetter)} kg</b> of feed instead of {num(feedKg)} kg:
            you save <b>{num(saveKg)} kg</b>{saveRs ? <> (about <b>₹{num(saveRs)}</b>)</> : null}.
          </p>
          <label className="fc-pricerow">
            Feed price ₹
            <input aria-label="Feed price per kg" className="fc-price" inputMode="decimal" type="number" min="0" value={price} onChange={bind(setPrice)} />
            per kg
          </label>
        </div>
      )}

      {valid && (
        <div className="fc-save">
          <div className="fc-actions">
            <a className="fc-btn" href="https://app.aquarythu.com/login" data-track="fcr_calc_start_free">Track this pond free in AquaRythu</a>
            <a className="fc-btn alt" href={`https://wa.me/?text=${encodeURIComponent(shareText)}`} target="_blank" rel="noopener noreferrer" data-track="fcr_calc_share">Share on WhatsApp</a>
          </div>
          <p className="fc-play">Prefer the Android app? <a href="https://play.google.com/store/apps/details?id=com.aquarythu.app&hl=en_IN" target="_blank" rel="noopener noreferrer">Get it on Google Play</a></p>
        </div>
      )}

      <style>{`
        .fc-card { max-width: 640px; margin: 28px auto 0; text-align: left; background: #fff; border: 1px solid rgba(11,27,51,0.08); border-radius: 20px; padding: 24px; box-shadow: 0 24px 60px rgba(1,127,227,0.14), 0 4px 14px rgba(11,27,51,0.06); }
        .fc-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 4px; padding: 4px; background: #F0F4F8; border-radius: 12px; }
        .fc-modes button { border: 0; background: transparent; padding: 10px 8px; border-radius: 9px; font: inherit; font-size: 14px; font-weight: 600; color: #52647A; cursor: pointer; }
        .fc-modes button.on { background: #fff; color: #017FE3; box-shadow: 0 1px 4px rgba(11,27,51,0.12); }
        .fc-grid { display: grid; gap: 14px; margin-top: 18px; }
        .fc-grid label span { display: block; font-size: 13px; font-weight: 600; color: #52647A; margin-bottom: 6px; }
        .fc-grid input, .fc-price { width: 100%; box-sizing: border-box; font: inherit; font-size: 20px; font-weight: 600; color: #0B1B33; padding: 12px 14px; border: 1px solid #D5DEE8; border-radius: 12px; background: #fff; }
        .fc-grid input:focus, .fc-price:focus { outline: 3px solid rgba(1,127,227,0.35); border-color: #017FE3; }
        .fc-grid small { display: block; margin-top: 6px; font-size: 12px; color: #52647A; }
        .fc-result { margin-top: 20px; padding: 18px; border-radius: 14px; background: color-mix(in srgb, var(--c) 10%, #fff); border-left: 5px solid var(--c); }
        .fc-label { margin: 0; font-size: 12px; font-weight: 600; letter-spacing: .5px; text-transform: uppercase; color: #52647A; }
        .fc-num { margin: 4px 0 0; font-size: 44px; font-weight: 700; line-height: 1; color: var(--c); }
        .fc-num span { font-size: 18px; margin-left: 8px; }
        .fc-calc { margin: 8px 0 0; font-size: 14px; color: #52647A; }
        .fc-note { margin: 6px 0 0; font-size: 15px; color: #0B1B33; }
        .fc-save { margin-top: 16px; font-size: 15px; line-height: 26px; color: #0B1B33; }
        .fc-save p { margin: 0; }
        .fc-pricerow { display: flex; align-items: center; gap: 6px; margin-top: 8px; font-size: 14px; color: #52647A; }
        .fc-pricerow .fc-price { width: 80px; font-size: 15px; padding: 6px 8px; border-radius: 8px; }
        .fc-actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 14px; }
        .fc-btn { flex: 1 1 220px; text-align: center; padding: 13px 16px; border-radius: 12px; background: var(--color-primary); color: #fff; font-weight: 600; font-size: 15px; }
        .fc-play { margin: 12px 0 0; font-size: 14px; color: #52647A; text-align: center; }
        .fc-play a { color: #017FE3; font-weight: 600; }
        .fc-btn:hover { background: var(--color-primary-hover); }
        .fc-btn.alt { background: #fff; color: #0B1B33; border: 1px solid #D5DEE8; }
        @media (max-width: 480px) { .fc-card { padding: 18px; } .fc-num { font-size: 38px; } .fc-modes button { font-size: 13px; } }
      `}</style>
    </div>
  );
}
