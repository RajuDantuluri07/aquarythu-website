"use client";
import { useState } from 'react';
import { useT } from './LangProvider';
import { useHeroFocus, FOCUS_KEYS } from './HeroFocus';
import { track } from '@/lib/track';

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

// Sample crop numbers, the same ones the "day on your farm" tour shows.
const BIOMASS_KG = 3333;
const FEED_COST_PER_KG = 80;
const OTHER_COST = 180000; // seed, labour, power, etc. (sample)
const num = (n) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
const lakh = (v) => `₹${(Math.abs(v) / 100000).toFixed(2)}`;

export default function InteractiveFeedCard() {
  const t = useT();
  const { focus, pick, stop } = useHeroFocus();
  const [feedUsed, setFeedUsed] = useState(4500);
  const [price, setPrice] = useState(280);
  const touched = (what) => { stop(); track('hero_interact', { view: FOCUS_KEYS[focus], what }); };
  // Sample start: three half trays and one with few pellets -> average 1.75 -> half tray.
  const [trays, setTrays] = useState([2, 1, 2, 2]);
  const result = STATES[bucket(trays)];
  const nextFeed = (LAST_FEED_KG * result.factor).toFixed(1);
  const pct = Math.round((result.factor - 1) * 100);
  const pctText = pct > 0 ? `+${pct}%` : pct === 0 ? '0%' : `${pct}%`;

  const cycle = (i) => {
    touched('tray');
    setTrays((prev) => prev.map((v, idx) => (idx === i ? (v + 1) % 4 : v)));
  };

  const fcr = feedUsed / BIOMASS_KG;
  const revenue = BIOMASS_KG * price;
  const totalCost = 4500 * FEED_COST_PER_KG + OTHER_COST;
  const profit = revenue - totalCost;
  const TABS = [t('Feed', 'ఫీడ్'), 'FCR', t('Profit', 'లాభం')];

  return (
    <div className="ic-card">
      <div className="ic-top">
        <div>
          <p className="ic-pond">{t('Pond 2 · Vannamei', 'చెరువు 2 · వనామీ')}</p>
          <p className="ic-meta">{focus === 0 ? t(`DOC 85 · Last feed ${LAST_FEED_KG.toFixed(1)} kg`, `DOC 85 · చివరి ఫీడ్ ${LAST_FEED_KG.toFixed(1)} కేజీ`) : t('DOC 85 · Crop so far', 'DOC 85 · ఇప్పటివరకు పంట')}</p>
        </div>
        <span className="ic-sample">{t('Sample pond · Try it', 'నమూనా చెరువు · ప్రయత్నించండి')}</span>
      </div>

      <div className="ic-tabs" role="tablist" aria-label={t('Demo view', 'డెమో వీక్షణ')}>
        {TABS.map((label, i) => (
          <button type="button" role="tab" key={i} aria-selected={focus === i}
            className={`ic-tab${focus === i ? ' on' : ''}`} onClick={() => pick(i)}>{label}</button>
        ))}
      </div>

      <div className="ic-body">
      {focus === 0 && (
        <div className="ic-view" key="feed">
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
        </div>
      )}

      {focus === 1 && (
        <div className="ic-view" key="fcr">
          <p className="ic-label">{t('Feed used so far. Drag to change.', 'ఇప్పటివరకు వాడిన ఫీడ్. మార్చడానికి లాగండి.')}</p>
          <input type="range" className="ic-range" min="3500" max="5500" step="100" value={feedUsed}
            aria-label={t('Feed used in kg', 'వాడిన ఫీడ్ (కేజీ)')}
            onChange={(e) => { touched('slider'); setFeedUsed(Number(e.target.value)); }} />
          <div className="ic-rows">
            <p><span>{t('Feed used', 'వాడిన ఫీడ్')}</span><b>{num(feedUsed)} {t('kg', 'కేజీ')}</b></p>
            <p><span>{t('Biomass gained', 'పెరిగిన బయోమాస్')}</span><b>{num(BIOMASS_KG)} {t('kg', 'కేజీ')}</b></p>
          </div>
          <div className="ic-advice" style={{ '--c': '#017FE3' }}>
            <span className="ic-dot" aria-hidden="true" />
            <div><p lang={t('en', 'te')}>{t('FCR = feed used ÷ biomass gained. Lower is better.', 'FCR = వాడిన ఫీడ్ ÷ పెరిగిన బయోమాస్. తక్కువైతే మంచిది.')}</p></div>
          </div>
          <a className="ic-link" href="/fcr-calculator">{t('Calculate your own FCR →', 'మీ స్వంత FCR లెక్కించండి →')}</a>
        </div>
      )}

      {focus === 2 && (
        <div className="ic-view" key="profit">
          <p className="ic-label">{t('Harvest price per kg. Tap + or −.', 'కేజీ అమ్మకం ధర. + లేదా − నొక్కండి.')}</p>
          <div className="ic-step">
            <button type="button" aria-label={t('Lower price', 'ధర తగ్గించు')} onClick={() => { touched('price'); setPrice((v) => Math.max(200, v - 10)); }}>−</button>
            <output>₹{price}{t('/kg', '/కేజీ')}</output>
            <button type="button" aria-label={t('Raise price', 'ధర పెంచు')} onClick={() => { touched('price'); setPrice((v) => Math.min(400, v + 10)); }}>+</button>
          </div>
          <div className="ic-rows">
            <p><span>{t('Sales', 'ఆదాయం')} ({num(BIOMASS_KG)} {t('kg', 'కేజీ')})</span><b>{lakh(revenue)} {t('L', 'లక్ష')}</b></p>
            <p><span>{t('Feed', 'ఫీడ్')} ({num(4500)} {t('kg', 'కేజీ')} × ₹{FEED_COST_PER_KG})</span><b>{lakh(4500 * FEED_COST_PER_KG)} {t('L', 'లక్ష')}</b></p>
            <p><span>{t('Seed, labour, power', 'విత్తనం, కూలీ, కరెంట్')}</span><b>{lakh(OTHER_COST)} {t('L', 'లక్ష')}</b></p>
          </div>
        </div>
      )}
      </div>

      {focus === 1 && (
        <div className="ic-feed">
          <div>
            <p className="ic-label">{t('Live FCR', 'ప్రస్తుత FCR')}</p>
            <p className="ic-calc">{num(feedUsed)} ÷ {num(BIOMASS_KG)}</p>
          </div>
          <p className="ic-number" key={fcr.toFixed(2)} style={{ color: '#017FE3' }}>{fcr.toFixed(2)}</p>
        </div>
      )}
      {focus === 2 && (
        <div className="ic-feed">
          <div>
            <p className="ic-label">{profit >= 0 ? t('Profit', 'లాభం') : t('Loss', 'నష్టం')}</p>
            <p className="ic-calc">{t('Sales − costs', 'ఆదాయం − ఖర్చు')}</p>
          </div>
          <p className="ic-number" key={profit} style={{ color: profit >= 0 ? '#1F9D55' : '#E5484D' }}>{profit < 0 ? '−' : ''}{lakh(profit)} {t('L', 'లక్ష')}</p>
        </div>
      )}
      {focus === 0 && (
      <div className="ic-feed">
        <div>
          <p className="ic-label">{t('Next feed', 'తదుపరి ఫీడ్')}</p>
          <p className="ic-calc">
            {LAST_FEED_KG.toFixed(1)} {t('kg', 'కేజీ')} × {result.factor.toFixed(2)} ({pctText})
          </p>
        </div>
        <p className="ic-number" key={nextFeed} style={{ color: result.color }}>{nextFeed} {t('kg', 'కేజీ')}</p>
      </div>
      )}

      <style>{`
        .ic-card { width: 100%; max-width: 470px; margin: 0 auto; text-align: left; background: #fff; border: 1px solid rgba(11,27,51,0.08); border-radius: 20px; padding: 22px; box-shadow: 0 24px 60px rgba(1,127,227,0.16), 0 4px 14px rgba(11,27,51,0.06); font-family: var(--font-main); }
        .ic-tabs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; margin-top: 16px; padding: 4px; background: #F0F4F8; border-radius: 12px; }
        .ic-tab { border: 0; background: transparent; padding: 8px 4px; border-radius: 9px; font-family: inherit; font-size: 14px; font-weight: 600; color: #52647A; cursor: pointer; transition: background 0.2s ease, color 0.2s ease; }
        .ic-tab.on { background: #fff; color: #017FE3; box-shadow: 0 1px 4px rgba(11,27,51,0.12); }
        .ic-tab:focus-visible { outline: 3px solid #017FE3; outline-offset: 1px; }
        .ic-body { min-height: 236px; }
        .ic-view { animation: ic-fade 0.3s ease; }
        @keyframes ic-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        .ic-range { width: 100%; margin: 14px 0 4px; accent-color: #017FE3; height: 28px; }
        .ic-rows { margin-top: 10px; }
        .ic-rows p { display: flex; justify-content: space-between; gap: 12px; margin: 0; padding: 9px 0; border-bottom: 1px solid rgba(11,27,51,0.07); font-size: 14px; color: #52647A; }
        .ic-rows b { color: #0B1B33; font-weight: 700; white-space: nowrap; }
        .ic-step { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 12px 0 6px; }
        .ic-step button { width: 44px; height: 44px; border-radius: 12px; border: 1px solid #D5DEE8; background: #fff; font-size: 24px; cursor: pointer; color: #0B1B33; }
        .ic-step button:focus-visible { outline: 3px solid #017FE3; outline-offset: 2px; }
        .ic-step output { font-size: 30px; font-weight: 700; min-width: 140px; text-align: center; color: #0B1B33; }
        .ic-link { display: inline-block; margin-top: 10px; font-size: 14px; font-weight: 600; color: #017FE3; }
        .ic-link:hover { text-decoration: underline; }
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
        @media (prefers-reduced-motion: reduce) { .ic-view, .ic-number, .ic-ring, .ic-advice, .ic-tray { animation: none; transition: none; } }
        @media (max-width: 480px) {
          .ic-card { padding: 14px; border-radius: 16px; }
          .ic-tabs { margin-top: 10px; }
          .ic-label { margin-top: 12px; }
          .ic-legend { display: none; }
          .ic-advice { margin-top: 10px; padding: 10px 12px; }
          .ic-feed { margin-top: 12px; padding-top: 12px; }
          .ic-body { min-height: 190px; }
          .ic-ring { width: 50px; height: 50px; }
          .ic-ring b { width: 36px; height: 36px; font-size: 11px; }
          .ic-number { font-size: 30px; }
          .ic-sample { font-size: 10px; }
        }
      `}</style>
    </div>
  );
}
