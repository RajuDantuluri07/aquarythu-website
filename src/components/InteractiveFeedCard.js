"use client";
import { useState } from 'react';
import { useT } from './LangProvider';

// Interactive hero demo. The rule mirrors the app's real tray rule
// (TrayAdjustmentRule): score each tray (empty 0, few pellets 1, half 2, full 3),
// average, bucket (<0.5 empty, <1.5 few, <2.5 half, else full), then
// next feed = last feed x factor (+5% / 0% / -15% / -30%).
// All pond data here is SAMPLE data and labelled as such.

const LAST_FEED_KG = 30;

const STATES = [
  { key: 'empty', label: 'Empty', labelTe: 'ఖాళీ', leftover: 0, factor: 1.05, color: '#1F9D55', text: 'Trays empty. Feed increased 5%.', textTe: 'ట్రేలు ఖాళీ. ఫీడ్ 5% పెంచండి.' },
  { key: 'few', label: 'Few pellets', labelTe: 'కొన్ని గుళికలు', leftover: 15, factor: 1.0, color: '#017FE3', text: 'Few pellets left. Feed maintained.', textTe: 'కొద్ది గుళికలు మిగిలాయి. ఫీడ్ అదే.' },
  { key: 'half', label: 'Half tray', labelTe: 'సగం ట్రే', leftover: 40, factor: 0.85, color: '#F28C28', text: 'Half tray left. Feed reduced 15%.', textTe: 'సగం ట్రే మిగిలింది. ఫీడ్ 15% తగ్గించండి.' },
  { key: 'full', label: 'Full tray', labelTe: 'నిండు ట్రే', leftover: 70, factor: 0.7, color: '#E5484D', text: 'Full tray left. Feed reduced 30%.', textTe: 'ట్రే నిండుగా మిగిలింది. ఫీడ్ 30% తగ్గించండి.' },
];

function bucket(trays) {
  const avg = trays.reduce((s, t) => s + t, 0) / trays.length;
  if (avg < 0.5) return 0;
  if (avg < 1.5) return 1;
  if (avg < 2.5) return 2;
  return 3;
}

export default function InteractiveFeedCard() {
  const t = useT();
  // Sample start: three half trays and one with few pellets -> average 1.75 -> half tray.
  const [trays, setTrays] = useState([2, 1, 2, 2]);
  const result = STATES[bucket(trays)];
  const nextFeed = (LAST_FEED_KG * result.factor).toFixed(1);
  const pct = Math.round((result.factor - 1) * 100);
  const pctText = pct > 0 ? `+${pct}%` : pct === 0 ? '0%' : `${pct}%`;

  const cycle = (i) =>
    setTrays((prev) => prev.map((v, idx) => (idx === i ? (v + 1) % 4 : v)));

  return (
    <div className="ic-card">
      <div className="ic-top">
        <div>
          <p className="ic-pond">{t('Pond 2 · Vannamei', 'చెరువు 2 · వనామీ')}</p>
          <p className="ic-meta">{t(`DOC 85 · Last feed ${LAST_FEED_KG.toFixed(1)} kg`, `DOC 85 · చివరి ఫీడ్ ${LAST_FEED_KG.toFixed(1)} కేజీ`)}</p>
        </div>
        <span className="ic-sample">{t('Sample pond · Try it', 'నమూనా చెరువు · ప్రయత్నించండి')}</span>
      </div>

      <p className="ic-label">{t('Check trays. Tap a tray to change it.', 'చెక్ ట్రేలు. మార్చడానికి ట్రేను నొక్కండి.')}</p>
      <div className="ic-trays">
        {trays.map((v, i) => {
          const s = STATES[v];
          return (
            <button
              type="button"
              key={i}
              className="ic-tray"
              onClick={() => cycle(i)}
              aria-label={t(`Tray ${i + 1}: ${s.label}. Tap to change.`, `ట్రే ${i + 1}: ${s.labelTe}. మార్చడానికి నొక్కండి.`)}
            >
              <span
                className="ic-ring"
                style={{ '--p': `${s.leftover === 0 ? 4 : s.leftover}%`, '--c': s.color }}
              >
                <b>{s.leftover}%</b>
              </span>
              <small style={{ color: s.color }}>{t(s.label, s.labelTe)}</small>
            </button>
          );
        })}
      </div>
      <p className="ic-legend">{t('Percent = feed left in the tray', 'శాతం = ట్రేలో మిగిలిన ఫీడ్')}</p>

      <div className="ic-advice" style={{ '--c': result.color }} aria-live="polite">
        <span className="ic-dot" aria-hidden="true" />
        <div>
          <p lang={t('en', 'te')}>{t(result.text, result.textTe)}</p>
        </div>
      </div>

      <div className="ic-feed">
        <div>
          <p className="ic-label">{t('Next feed', 'తదుపరి ఫీడ్')}</p>
          <p className="ic-calc">
            {LAST_FEED_KG.toFixed(1)} {t('kg', 'కేజీ')} × {result.factor.toFixed(2)} ({pctText})
          </p>
        </div>
        <p className="ic-number" key={nextFeed} style={{ color: result.color }}>{nextFeed} {t('kg', 'కేజీ')}</p>
      </div>

      <style>{`
        .ic-card { width: 100%; max-width: 470px; margin: 0 auto; text-align: left; background: #fff; border: 1px solid rgba(11,27,51,0.08); border-radius: 20px; padding: 22px; box-shadow: 0 24px 60px rgba(1,127,227,0.16), 0 4px 14px rgba(11,27,51,0.06); font-family: var(--font-main); }
        .ic-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .ic-pond { margin: 0; font-size: 18px; font-weight: 600; color: #0B1B33; }
        .ic-meta { margin: 2px 0 0; font-size: 13px; color: #52647A; }
        .ic-sample { font-size: 11px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: #017FE3; background: #E8F4FE; padding: 4px 9px; border-radius: 999px; white-space: nowrap; }
        .ic-label { margin: 18px 0 0; font-size: 12px; font-weight: 600; letter-spacing: 0.5px; text-transform: uppercase; color: #52647A; }
        .ic-trays { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; }
        .ic-tray { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 8px 2px; background: #F6F9FC; border: 1px solid transparent; border-radius: 14px; cursor: pointer; font-family: inherit; transition: transform 0.15s ease, border-color 0.15s ease; }
        .ic-tray:hover { border-color: rgba(1,127,227,0.35); }
        .ic-tray:active { transform: scale(0.95); }
        .ic-tray:focus-visible { outline: 3px solid #017FE3; outline-offset: 2px; }
        .ic-ring { width: 58px; height: 58px; border-radius: 50%; background: conic-gradient(var(--c) var(--p), #E3EBF3 0); display: grid; place-items: center; transition: background 0.3s ease; }
        .ic-ring b { width: 42px; height: 42px; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 12px; font-weight: 700; color: #0B1B33; }
        .ic-tray small { font-size: 12px; font-weight: 600; text-align: center; line-height: 14px; }
        .ic-legend { margin: 8px 0 0; font-size: 12px; color: #52647A; text-align: center; }
        .ic-advice { display: flex; gap: 10px; align-items: flex-start; margin-top: 14px; padding: 12px 14px; border-radius: 12px; background: color-mix(in srgb, var(--c) 12%, #fff); border-left: 4px solid var(--c); transition: background 0.3s ease, border-color 0.3s ease; }
        .ic-advice p { margin: 0; font-size: 14px; line-height: 20px; font-weight: 600; color: #0B1B33; }
        .ic-advice .ic-te { margin-top: 2px; font-weight: 500; color: #52647A; }
        .ic-dot { flex: none; width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; background: var(--c); }
        .ic-feed { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(11,27,51,0.08); }
        .ic-feed .ic-label { margin: 0; }
        .ic-calc { margin: 4px 0 0; font-size: 13px; color: #52647A; }
        .ic-number { margin: 0; font-size: 36px; font-weight: 700; line-height: 1; white-space: nowrap; animation: ic-pop 0.35s ease; }
        @keyframes ic-pop { from { transform: scale(0.85); opacity: 0.4; } to { transform: scale(1); opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ic-number, .ic-ring, .ic-advice, .ic-tray { animation: none; transition: none; } }
        @media (max-width: 480px) {
          .ic-card { padding: 18px; border-radius: 16px; }
          .ic-ring { width: 50px; height: 50px; }
          .ic-ring b { width: 36px; height: 36px; font-size: 11px; }
          .ic-number { font-size: 30px; }
          .ic-sample { font-size: 10px; }
        }
      `}</style>
    </div>
  );
}
