"use client";
import { useState } from 'react';
import { useLang, useT } from './LangProvider';

// Interactive "A day on your farm" tour. One pond card per moment; the farmer
// taps and tries it. ALL pond data is SAMPLE data and labelled as such.
// Rules mirror the real app: tray rule (TrayAdjustmentRule) and water ranges
// (performance_config: ideal = OK, ok band = Watch, outside = Act).

const MOMENTS = [
  {
    time: { en: '6:00 AM', te: 'ఉ. 6:00' }, title: { en: 'Feed round', te: 'ఫీడ్ రౌండ్' },
    lead: { en: 'Log a feed round in a few taps', te: 'కొన్ని ట్యాప్‌లతో ఫీడ్ నమోదు' },
    text: { en: 'Set the kilos and tap Log feed. It saves on your phone, even without internet.', te: 'కేజీ సెట్ చేసి ‘ఫీడ్ నమోదు’ నొక్కండి. ఇంటర్నెట్ లేకపోయినా ఫోన్‌లో సేవ్ అవుతుంది.' },
    hint: { en: 'Try it: change the kg and tap Log feed', te: 'ప్రయత్నించండి: కేజీ మార్చి ‘ఫీడ్ నమోదు’ నొక్కండి' },
  },
  {
    time: { en: '9:00 AM', te: 'ఉ. 9:00' }, title: { en: 'Check trays', te: 'చెక్ ట్రేలు' },
    lead: { en: 'Trays tell you how much to feed next', te: 'తదుపరి ఫీడ్ ఎంతో ట్రేలు చెబుతాయి' },
    text: { en: 'Tap each tray to show what is left. The next feed updates by itself.', te: 'ప్రతి ట్రేలో మిగిలినది ఎంచుకోండి. తదుపరి ఫీడ్ దానంతట అదే మారుతుంది.' },
    hint: { en: 'Try it: tap the trays', te: 'ప్రయత్నించండి: ట్రేలను నొక్కండి' },
  },
  {
    time: { en: '12:00 PM', te: 'మ. 12:00' }, title: { en: 'Water test', te: 'నీటి పరీక్ష' },
    lead: { en: 'See water problems early', te: 'నీటి సమస్యలను ముందే గుర్తించండి' },
    text: { en: 'Save DO, pH, salinity and temperature. Colours show what needs action.', te: 'DO, pH, లవణీయత, ఉష్ణోగ్రత సేవ్ చేయండి. రంగులు ఏది అవసరమో చూపిస్తాయి.' },
    hint: { en: 'Try it: tap a reading, then + or −', te: 'ప్రయత్నించండి: ఒక రీడింగ్ నొక్కి + లేదా − నొక్కండి' },
  },
  {
    time: { en: 'Weekly', te: 'వారానికి' }, title: { en: 'Sampling day', te: 'శాంప్లింగ్ రోజు' },
    lead: { en: 'Know how fast your shrimp grow', te: 'రొయ్యలు ఎంత వేగంగా పెరుగుతున్నాయి' },
    text: { en: 'Enter ABW at each sampling. Growth per day is calculated for you.', te: 'ప్రతి శాంప్లింగ్‌లో ABW నమోదు చేయండి. రోజువారీ పెరుగుదల లెక్కించబడుతుంది.' },
    hint: { en: 'Try it: pick a future day', te: 'ప్రయత్నించండి: భవిష్యత్ రోజు ఎంచుకోండి' },
  },
  {
    time: { en: '6:00 PM', te: 'సా. 6:00' }, title: { en: 'Crop report', te: 'క్రాప్ రిపోర్ట్' },
    lead: { en: 'See feed, FCR and your harvest estimate', te: 'ఫీడ్, FCR, పంట అంచనా చూడండి' },
    text: { en: 'Everything you logged becomes one clear report.', te: 'మీరు నమోదు చేసినదంతా ఒకే స్పష్టమైన రిపోర్ట్‌గా మారుతుంది.' },
    hint: { en: 'Sample report for this crop', te: 'ఈ పంటకు నమూనా రిపోర్ట్' },
  },
];

const ROUNDS = ['6 AM', '10 AM', '2 PM', '6 PM'];
const ROUNDS_TE = ['ఉ. 6', 'ఉ. 10', 'మ. 2', 'సా. 6'];
const PLANNED_KG = 120;

const TRAY = [
  { label: 'Empty', labelTe: 'ఖాళీ', leftover: 0, factor: 1.05, color: '#1F9D55' },
  { label: 'Few pellets', labelTe: 'కొన్ని గుళికలు', leftover: 15, factor: 1.0, color: '#017FE3' },
  { label: 'Half tray', labelTe: 'సగం ట్రే', leftover: 40, factor: 0.85, color: '#F28C28' },
  { label: 'Full tray', labelTe: 'నిండు ట్రే', leftover: 70, factor: 0.7, color: '#E5484D' },
];
const trayBucket = (t) => {
  const a = t.reduce((s, v) => s + v, 0) / t.length;
  return a < 0.5 ? 0 : a < 1.5 ? 1 : a < 2.5 ? 2 : 3;
};

// Ranges copied from the app's water scoring (ideal -> OK, ok band -> Watch, else Act).
const WATER = [
  { key: 'do', name: 'DO', nameTe: 'DO', unit: 'mg/L', start: 5.8, step: 0.2, ideal: [5, 14], ok: [4, 18], dec: 1,
    advice: { ok: 'Oxygen is good. Keep aerators on as planned.', watch: 'Oxygen is low. Check the aerators before night.', act: 'Oxygen is too low. Run aerators now.' },
    adviceTe: { ok: 'ఆక్సిజన్ బాగుంది. ప్లాన్ ప్రకారం ఏరేటర్లు నడపండి.', watch: 'ఆక్సిజన్ తక్కువగా ఉంది. రాత్రికి ముందు ఏరేటర్లు చూడండి.', act: 'ఆక్సిజన్ చాలా తక్కువ. ఇప్పుడే ఏరేటర్లు నడపండి.' } },
  { key: 'ph', name: 'pH', nameTe: 'pH', unit: '', start: 8.1, step: 0.1, ideal: [7.8, 8.4], ok: [7.3, 8.8], dec: 1,
    advice: { ok: 'pH is in the ideal range.', watch: 'pH is drifting. Test again in the evening.', act: 'pH is out of range. Check the pond before feeding.' },
    adviceTe: { ok: 'pH ఉత్తమ పరిధిలో ఉంది.', watch: 'pH మారుతోంది. సాయంత్రం మళ్లీ పరీక్షించండి.', act: 'pH పరిధి దాటింది. ఫీడ్ వేసే ముందు చెరువును చూడండి.' } },
  { key: 'sal', name: 'Salinity', nameTe: 'లవణీయత', unit: 'ppt', start: 18, step: 1, ideal: [10, 30], ok: [5, 35], dec: 0,
    advice: { ok: 'Salinity is in the ideal range.', watch: 'Salinity is outside the ideal range. Keep watching it.', act: 'Salinity is far from the safe range.' },
    adviceTe: { ok: 'లవణీయత ఉత్తమ పరిధిలో ఉంది.', watch: 'లవణీయత ఉత్తమ పరిధి బయట ఉంది. గమనిస్తూ ఉండండి.', act: 'లవణీయత సురక్షిత పరిధికి చాలా దూరంగా ఉంది.' } },
  { key: 'temp', name: 'Temp', nameTe: 'ఉష్ణోగ్రత', unit: '°C', start: 30, step: 1, ideal: [28, 31], ok: [26, 33], dec: 0,
    advice: { ok: 'Temperature is good.', watch: 'Temperature is off the best range.', act: 'Temperature is stressful for shrimp.' },
    adviceTe: { ok: 'ఉష్ణోగ్రత బాగుంది.', watch: 'ఉష్ణోగ్రత ఉత్తమ పరిధి బయట ఉంది.', act: 'ఈ ఉష్ణోగ్రత రొయ్యలకు ఒత్తిడి కలిగిస్తుంది.' } },
];
const waterStatus = (w, v) =>
  v >= w.ideal[0] && v <= w.ideal[1] ? 'ok' : v >= w.ok[0] && v <= w.ok[1] ? 'watch' : 'act';
const STATUS_COLOR = { ok: '#1F9D55', watch: '#F28C28', act: '#E5484D' };

// Sampling (sample data). ADG = (latest - previous) / days between samplings.
const SAMPLING = { prevDoc: 78, prevAbw: 19.4, lastDoc: 85, lastAbw: 22.0 };
// Report (sample data). Biomass gain = feed / FCR.
const REPORT = { feedKg: 4500, fcr: 1.35 };

export default function DayTour() {
  const { lang } = useLang();
  const t = useT();
  const [cur, setCur] = useState(0);
  const [kg, setKg] = useState(30);
  const [round, setRound] = useState(0);
  const [logged, setLogged] = useState([]); // [{r, kg}]
  const [saved, setSaved] = useState(false);
  const [trays, setTrays] = useState([2, 1, 2, 2]);
  const [water, setWater] = useState(WATER.map((w) => w.start));
  const [sel, setSel] = useState(0);
  const [fut, setFut] = useState(14);

  const totalToday = logged.reduce((s, x) => s + x.kg, 0);

  const logFeed = () => {
    setLogged((prev) => [...prev.filter((x) => x.r !== round), { r: round, kg }]);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const head = (
    <div className="dt-top">
      <div><b>{t('Pond 2 · Vannamei', 'చెరువు 2 · వనామీ')}</b><small>{t('DOC 85 · Crop 3', 'DOC 85 · పంట 3')}</small></div>
      <span className="dt-samp">{t('Sample pond', 'నమూనా చెరువు')}</span>
    </div>
  );

  let card;
  if (cur === 0) {
    card = (
      <>
        {head}
        <p className="dt-lbl">{t('Feed round', 'ఫీడ్ రౌండ్')}</p>
        <div className="dt-chips">
          {ROUNDS.map((r, i) => {
            const done = logged.some((x) => x.r === i);
            return (
              <button type="button" key={r} className={`dt-chip${round === i ? ' on' : ''}${done ? ' done' : ''}`}
                onClick={() => { setRound(i); setSaved(false); }}>{t(r, ROUNDS_TE[i])}{done ? ' ✓' : ''}</button>
            );
          })}
        </div>
        <p className="dt-lbl">{t('How much did you feed?', 'ఎంత ఫీడ్ వేశారు?')}</p>
        <div className="dt-stepper">
          <button type="button" aria-label={t('Less feed', 'ఫీడ్ తగ్గించు')} onClick={() => { setKg((v) => Math.max(0, +(v - 0.5).toFixed(1))); setSaved(false); }}>−</button>
          <output>{kg.toFixed(1)} {t('kg', 'కేజీ')}</output>
          <button type="button" aria-label={t('More feed', 'ఫీడ్ పెంచు')} onClick={() => { setKg((v) => +(v + 0.5).toFixed(1)); setSaved(false); }}>+</button>
        </div>
        <button type="button" className={`dt-btn${saved ? ' saved' : ''}`} onClick={logFeed}>{saved ? t('Saved ✓', 'సేవ్ అయింది ✓') : t('Log feed', 'ఫీడ్ నమోదు')}</button>
        <p className="dt-note" role="status">{saved ? t('Saved on your phone · will sync when online', 'ఫోన్‌లో సేవ్ అయింది · ఆన్‌లైన్ వచ్చాక సింక్ అవుతుంది') : ''}</p>
        <div className="dt-sum"><span>{t('Today so far', 'ఈరోజు ఇప్పటివరకు')}</span><b>{t(`${totalToday.toFixed(1)} kg of ${PLANNED_KG.toFixed(1)} kg planned`, `${totalToday.toFixed(1)} కేజీ / ${PLANNED_KG.toFixed(1)} కేజీ ప్లాన్`)}</b></div>
      </>
    );
  } else if (cur === 1) {
    const r = TRAY[trayBucket(trays)];
    const pct = Math.round((r.factor - 1) * 100);
    card = (
      <>
        {head}
        <p className="dt-lbl">{t('Tap a tray to change it', 'మార్చడానికి ట్రేను నొక్కండి')}</p>
        <div className="dt-grid4">
          {trays.map((v, i) => (
            <button type="button" key={i} className="dt-read" style={{ borderColor: TRAY[v].color }}
              aria-label={t(`Tray ${i + 1}: ${TRAY[v].label}. Tap to change.`, `ట్రే ${i + 1}: ${TRAY[v].labelTe}. మార్చడానికి నొక్కండి.`)}
              onClick={() => setTrays((p) => p.map((x, j) => (j === i ? (x + 1) % 4 : x)))}>
              <b style={{ color: TRAY[v].color }}>{TRAY[v].leftover}%</b><small>{t(TRAY[v].label, TRAY[v].labelTe)}</small>
            </button>
          ))}
        </div>
        <p className="dt-fine">{t('Percent = feed left in the tray', 'శాతం = ట్రేలో మిగిలిన ఫీడ్')}</p>
        <div className="dt-adv" style={{ background: `${r.color}1A`, borderColor: r.color }} role="status">
          {t(`${r.label} overall. ${pct > 0 ? `Feed up ${pct}%` : pct === 0 ? 'Feed kept the same' : `Feed down ${-pct}%`}.`, `మొత్తం మీద: ${r.labelTe}. ${pct > 0 ? `ఫీడ్ ${pct}% పెంచండి` : pct === 0 ? 'ఫీడ్ అదే' : `ఫీడ్ ${-pct}% తగ్గించండి`}.`)}
        </div>
        <div className="dt-sum"><span>{t('Next feed', 'తదుపరి ఫీడ్')} · 30.0 {t('kg', 'కేజీ')} × {r.factor.toFixed(2)}</span>
          <b style={{ color: r.color, fontSize: 28 }}>{(30 * r.factor).toFixed(1)} {t('kg', 'కేజీ')}</b></div>
      </>
    );
  } else if (cur === 2) {
    const w = WATER[sel];
    const v = water[sel];
    const st = waterStatus(w, v);
    const bump = (d) => setWater((p) => p.map((x, i) => (i === sel ? +(x + d * w.step).toFixed(2) : x)));
    card = (
      <>
        {head}
        <p className="dt-lbl">{t('Today\'s water test · tap a reading', 'ఈరోజు నీటి పరీక్ష · రీడింగ్ నొక్కండి')}</p>
        <div className="dt-grid4">
          {WATER.map((x, i) => {
            const s = waterStatus(x, water[i]);
            return (
              <button type="button" key={x.key} className={`dt-read${i === sel ? ' sel' : ''}`} style={{ borderColor: STATUS_COLOR[s] }}
                onClick={() => setSel(i)}>
                <b>{water[i].toFixed(x.dec)}</b><small>{t(x.name, x.nameTe)} {x.unit}</small>
              </button>
            );
          })}
        </div>
        <div className="dt-stepper small">
          <button type="button" aria-label={t(`Decrease ${w.name}`, `${w.nameTe} తగ్గించు`)} onClick={() => bump(-1)}>−</button>
          <output>{t(w.name, w.nameTe)} {v.toFixed(w.dec)}</output>
          <button type="button" aria-label={t(`Increase ${w.name}`, `${w.nameTe} పెంచు`)} onClick={() => bump(1)}>+</button>
        </div>
        <div className="dt-adv" style={{ background: `${STATUS_COLOR[st]}1A`, borderColor: STATUS_COLOR[st] }} role="status">{t(w.advice[st], w.adviceTe[st])}</div>
        <svg className="dt-spark" viewBox="0 0 300 60" width="100%" height="60" aria-hidden="true">
          <polyline fill="none" stroke="#017FE3" strokeWidth="3" points="0,34 50,30 100,38 150,26 200,32 250,24 300,28" />
          <text x="0" y="58" fontSize="10" fill="#52647A">{t('last 7 days (sample)', 'గత 7 రోజులు (నమూనా)')}</text>
        </svg>
      </>
    );
  } else if (cur === 3) {
    const days = SAMPLING.lastDoc - SAMPLING.prevDoc;
    const adg = (SAMPLING.lastAbw - SAMPLING.prevAbw) / days;
    const proj = SAMPLING.lastAbw + adg * fut;
    card = (
      <>
        {head}
        <table className="dt-table"><tbody>
          <tr><td>{t('Previous sampling', 'మునుపటి శాంప్లింగ్')} · DOC {SAMPLING.prevDoc}</td><td>{SAMPLING.prevAbw.toFixed(1)} {t('g', 'గ్రా')}</td></tr>
          <tr><td>{t('Latest sampling', 'తాజా శాంప్లింగ్')} · DOC {SAMPLING.lastDoc}</td><td>{SAMPLING.lastAbw.toFixed(1)} {t('g', 'గ్రా')}</td></tr>
          <tr><td>{t('Growth per day (calculated)', 'రోజువారీ పెరుగుదల (లెక్కించినది)')}</td><td style={{ color: '#0A7F4F' }}>{adg.toFixed(2)} {t('g/day', 'గ్రా/రోజు')}</td></tr>
        </tbody></table>
        <p className="dt-lbl">{t('Projected weight in…', 'అంచనా బరువు…')}</p>
        <div className="dt-chips">
          {[7, 14, 21].map((d) => (
            <button type="button" key={d} className={`dt-chip${fut === d ? ' on' : ''}`} onClick={() => setFut(d)}>+{d} {t('days', 'రోజులు')}</button>
          ))}
        </div>
        <p className="dt-big" role="status">{proj.toFixed(1)} {t('g', 'గ్రా')}<span className="dt-est">{t('ESTIMATE', 'అంచనా')}</span></p>
        <p className="dt-fine">{t(`At DOC ${SAMPLING.lastDoc + fut}. Estimate only: it assumes growth continues at the same rate as the last sampling. Real growth often slows as shrimp get bigger, so sample again to confirm.`, `DOC ${SAMPLING.lastDoc + fut} వద్ద. ఇది అంచనా మాత్రమే: గత శాంప్లింగ్‌లో ఉన్న వేగంతోనే పెరుగుదల కొనసాగుతుందని ఊహిస్తుంది. రొయ్యలు పెద్దవయ్యే కొద్దీ పెరుగుదల తరచూ తగ్గుతుంది, కాబట్టి నిర్ధారించడానికి మళ్లీ శాంప్లింగ్ చేయండి.`)}</p>
      </>
    );
  } else {
    const bio = Math.round(REPORT.feedKg / REPORT.fcr);
    card = (
      <>
        {head}
        <p className="dt-lbl">{t('Pond 2 · Crop performance', 'చెరువు 2 · పంట పనితీరు')}</p>
        <div className="dt-stat2">
          <div><small>{t('Total feed used', 'మొత్తం వాడిన ఫీడ్')}</small><b>{REPORT.feedKg.toLocaleString('en-IN')} {t('kg', 'కేజీ')}</b></div>
          <div><small>{t('Live FCR', 'ప్రస్తుత FCR')}</small><b>{REPORT.fcr.toFixed(2)}</b></div>
        </div>
        <p className="dt-lbl">{t('Estimated harvest projection', 'అంచనా పంట దిగుబడి')}</p>
        <p className="dt-big">{bio.toLocaleString('en-IN')} {t('kg', 'కేజీ')}<span className="dt-est">{t('ESTIMATE', 'అంచనా')}</span></p>
        <p className="dt-fine">{t(`Illustrative biomass gain: ${REPORT.feedKg.toLocaleString('en-IN')} kg feed ÷ ${REPORT.fcr.toFixed(2)} FCR. This is not automatically the total harvest weight.`, `ఉదాహరణ బయోమాస్ పెరుగుదల: ${REPORT.feedKg.toLocaleString('en-IN')} కేజీ ఫీడ్ ÷ ${REPORT.fcr.toFixed(2)} FCR. ఇది ఆటోమేటిక్‌గా మొత్తం పంట బరువు కాదు.`)}</p>
        <p className="dt-lbl">{t('Crop history · FCR (sample)', 'పంట చరిత్ర · FCR (నమూనా)')}</p>
        <div className="dt-hist"><div>{t('Crop 1', 'పంట 1')}<b>1.52</b></div><div>{t('Crop 2', 'పంట 2')}<b>1.41</b></div><div className="now">{t('This crop', 'ఈ పంట')}<b>1.35</b></div></div>
      </>
    );
  }

  const te = lang === 'te' ? 'te' : undefined;
  return (
    <div className="dt-root">
      <div className="dt-line" role="tablist" aria-label="A day on your farm">
        {MOMENTS.map((x, i) => (
          <button type="button" role="tab" key={x.title.en} id={`dt-tab-${i}`} aria-selected={cur === i} aria-controls="dt-panel"
            data-track="tour_step" data-label={String(i + 1)} className={`dt-step${cur === i ? ' on' : ''}`} onClick={() => setCur(i)}>
            <i className="dt-dot" aria-hidden="true" />
            <b lang={te}>{x.time[lang]}</b>
            <span lang={te}>{x.title[lang]}</span>
          </button>
        ))}
      </div>

      <div className="dt-stage">
        <div className="dt-cap">
          {/* Every moment's text stays in the HTML (hidden when inactive) so crawlers and answer engines can read it. */}
          {MOMENTS.map((x, i) => (
            <div key={x.title.en} hidden={cur !== i}>
              <h3 lang={te}>{x.title[lang]}</h3>
              <p className="lead" lang={te}>{x.lead[lang]}</p>
              <p lang={te}>{x.text[lang]}</p>
              <span className="dt-hint" lang={te}>👆 {x.hint[lang]}</span>
            </div>
          ))}
        </div>
        <div className="dt-card" id="dt-panel" role="tabpanel" aria-labelledby={`dt-tab-${cur}`}>{card}</div>
      </div>

      <style>{`
        .dt-root { font-family: var(--font-main); }
        .dt-line { display: grid; grid-template-columns: repeat(5, 1fr); position: relative; margin: 32px 0 28px; }
        .dt-line::before { content: ''; position: absolute; left: 10%; right: 10%; top: 9px; height: 3px; background: #D5E6F7; }
        .dt-step { position: relative; text-align: center; cursor: pointer; background: none; border: 0; font: inherit; color: #52647A; padding: 0 2px; }
        .dt-dot { display: block; margin: 0 auto 8px; width: 21px; height: 21px; border-radius: 50%; background: #fff; border: 4px solid #A9CDEE; position: relative; z-index: 1; transition: all 0.2s ease; }
        .dt-step.on .dt-dot { background: #017FE3; border-color: #017FE3; box-shadow: 0 0 0 6px rgba(1,127,227,0.18); }
        .dt-step b { display: block; font-size: 12px; letter-spacing: 0.5px; text-transform: uppercase; color: #017FE3; }
        .dt-step span { font-size: 15px; font-weight: 600; color: #0B1B33; }
        .dt-step:focus-visible { outline: 3px solid #017FE3; outline-offset: 4px; border-radius: 8px; }
        .dt-stage { display: grid; grid-template-columns: 1fr 1.1fr; gap: 40px; align-items: center; }
        .dt-cap h3 { margin: 0; font-size: 28px; font-weight: 600; color: #0B1B33; }
        .dt-cap h3 span { font-size: 20px; color: #52647A; font-weight: 500; }
        .dt-cap p { margin: 12px 0 0; font-size: 17px; line-height: 1.6; color: #52647A; }
        .dt-cap p.lead { color: #0B1B33; font-weight: 500; }
        .dt-hint { display: inline-flex; margin-top: 18px; background: #E8F4FE; color: #0A5CA8; font-weight: 600; font-size: 14px; padding: 8px 12px; border-radius: 10px; }
        .dt-card { background: #fff; border: 1px solid rgba(11,27,51,0.08); border-radius: 20px; padding: 22px; box-shadow: 0 24px 60px rgba(1,127,227,0.14); min-height: 420px; }
        .dt-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; }
        .dt-top b { font-size: 17px; color: #0B1B33; }
        .dt-top small { display: block; color: #52647A; margin-top: 2px; font-size: 13px; }
        .dt-samp { font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: #017FE3; background: #E8F4FE; padding: 4px 9px; border-radius: 999px; white-space: nowrap; }
        .dt-lbl { margin: 18px 0 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; color: #52647A; }
        .dt-chips { display: flex; gap: 8px; flex-wrap: wrap; }
        .dt-chip { border: 1px solid #D5DEE8; background: #F6F9FC; border-radius: 10px; padding: 9px 14px; cursor: pointer; font: inherit; font-weight: 600; color: #0B1B33; }
        .dt-chip.on { background: #017FE3; border-color: #017FE3; color: #fff; }
        .dt-chip.done { background: #E6F6EE; border-color: #B7E3CB; color: #0A7F4F; }
        .dt-chip.on.done { background: #017FE3; border-color: #017FE3; color: #fff; }
        .dt-stepper { display: flex; align-items: center; justify-content: center; gap: 18px; margin: 6px 0; }
        .dt-stepper button { width: 46px; height: 46px; border-radius: 12px; border: 1px solid #D5DEE8; background: #fff; font-size: 24px; cursor: pointer; color: #0B1B33; }
        .dt-stepper output { font-size: 40px; font-weight: 700; min-width: 150px; text-align: center; color: #0B1B33; }
        .dt-stepper.small { margin-top: 14px; }
        .dt-stepper.small output { font-size: 26px; min-width: 140px; }
        .dt-btn { width: 100%; margin-top: 14px; height: 52px; border: 0; border-radius: 12px; background: #017FE3; color: #fff; font: inherit; font-size: 17px; font-weight: 700; cursor: pointer; transition: background 0.2s ease; }
        .dt-btn.saved { background: #0A7F4F; }
        .dt-note { min-height: 20px; margin: 8px 0 0; font-size: 13px; color: #52647A; text-align: center; }
        .dt-sum { display: flex; justify-content: space-between; align-items: center; gap: 10px; border-top: 1px solid rgba(11,27,51,0.08); margin-top: 14px; padding-top: 14px; font-size: 14px; color: #52647A; }
        .dt-sum b { color: #0B1B33; }
        .dt-grid4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
        .dt-read { border: 2px solid #E3EBF3; border-radius: 14px; padding: 12px 4px; text-align: center; background: #F6F9FC; cursor: pointer; font: inherit; }
        .dt-read b { display: block; font-size: 20px; color: #0B1B33; }
        .dt-read small { color: #52647A; font-size: 12px; }
        .dt-read.sel { background: #fff; box-shadow: 0 6px 16px rgba(0,0,0,0.08); }
        .dt-read:focus-visible, .dt-chip:focus-visible, .dt-btn:focus-visible, .dt-stepper button:focus-visible { outline: 3px solid #017FE3; outline-offset: 2px; }
        .dt-adv { margin-top: 14px; padding: 12px 14px; border-radius: 12px; border-left: 4px solid; font-weight: 600; font-size: 14px; line-height: 1.45; color: #0B1B33; }
        .dt-fine { font-size: 12px; color: #52647A; line-height: 1.5; margin: 8px 0 0; }
        .dt-spark { display: block; margin-top: 12px; }
        .dt-table { width: 100%; border-collapse: collapse; margin-top: 6px; font-size: 15px; }
        .dt-table td { padding: 9px 0; border-bottom: 1px solid rgba(11,27,51,0.07); color: #0B1B33; }
        .dt-table td:last-child { text-align: right; font-weight: 700; }
        .dt-big { font-size: 44px; font-weight: 700; color: #017FE3; line-height: 1; margin: 12px 0 2px; }
        .dt-est { display: inline-block; background: #FFF3E0; color: #B35A00; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; vertical-align: middle; margin-left: 8px; letter-spacing: 0.4px; }
        .dt-stat2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .dt-stat2 div { background: #F6F9FC; border-radius: 14px; padding: 14px; }
        .dt-stat2 b { font-size: 28px; display: block; color: #0B1B33; }
        .dt-stat2 small { color: #52647A; }
        .dt-hist { display: flex; gap: 8px; }
        .dt-hist div { flex: 1; background: #F6F9FC; border-radius: 12px; padding: 10px; text-align: center; font-size: 13px; color: #52647A; }
        .dt-hist b { display: block; font-size: 18px; color: #0B1B33; }
        .dt-hist .now { background: #E6F6EE; }
        @media (max-width: 820px) {
          .dt-stage { grid-template-columns: 1fr; gap: 24px; }
          .dt-step span { font-size: 12px; }
          .dt-step b { font-size: 10px; }
          .dt-cap h3 { font-size: 24px; }
          .dt-card { min-height: 0; padding: 18px; }
          .dt-stepper output { font-size: 34px; min-width: 120px; }
        }
        @media (max-width: 420px) { .dt-grid4 { grid-template-columns: repeat(2, 1fr); } }
      `}</style>
    </div>
  );
}
