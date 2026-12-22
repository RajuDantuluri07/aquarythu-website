import Link from 'next/link';
import { SITE_URL } from '@/lib/site';

// "A day on your farm" timeline. Pure HTML/CSS (server component, no JS).
// All numbers in the mini cards are SAMPLE data, labelled as such. Times are
// examples: real farms feed 3-5 times a day. Telugu lines use lang="te".

const APP_LOGIN = 'https://app.aquarythu.com/login';

const MOMENTS = [
  {
    time: '6:00 AM',
    title: 'Feed round',
    titleTe: 'ఫీడ్ రౌండ్',
    text: 'Log each feed round in a few taps, even offline at the pond.',
    textTe: 'కొన్ని ట్యాప్‌లతో ప్రతి ఫీడ్ రౌండ్‌ను నమోదు చేయండి.',
  },
  {
    time: '9:00 AM',
    title: 'Check trays',
    titleTe: 'చెక్ ట్రేలు',
    text: 'Record how much feed the trays left. Smart Feed adjusts the next round.',
    textTe: 'ట్రేలలో మిగిలిన ఫీడ్ నమోదు చేయండి. స్మార్ట్ ఫీడ్ తదుపరి రౌండ్‌ను సర్దుబాటు చేస్తుంది.',
  },
  {
    time: '12:00 PM',
    title: 'Water test',
    titleTe: 'నీటి పరీక్ష',
    text: 'Save DO, pH and salinity so changes show up before they become problems.',
    textTe: 'DO, pH, లవణీయత నమోదు చేయండి. సమస్యలు పెరగకముందే గుర్తించండి.',
  },
  {
    time: '6:00 PM',
    title: 'Evening log',
    titleTe: 'సాయంత్రం నమోదు',
    text: 'Everything is saved. Feed, FCR and survival are ready for your crop report.',
    textTe: 'అన్నీ సేవ్ అవుతాయి. ఫీడ్, FCR, సర్వైవల్ మీ క్రాప్ రిపోర్ట్‌కు సిద్ధం.',
  },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "A day on your shrimp farm with AquaRythu",
  "description": "How a farmer records feed rounds, tray checks, water tests and the evening log in AquaRythu during a Vannamei crop. Times are examples.",
  "step": MOMENTS.map((m, i) => ({
    "@type": "HowToStep",
    "position": i + 1,
    "name": `${m.time}: ${m.title}`,
    "text": m.text,
    "url": `${SITE_URL}/#day-${i + 1}`,
  })),
};

function Ring({ pct }) {
  return (
    <span className="dy-ring" style={{ '--p': `${pct}%` }}>
      <b>{pct}%</b>
    </span>
  );
}

function MiniCard({ index }) {
  if (index === 0) {
    return (
      <div className="dy-mini">
        <div className="dy-mini-head"><span>Round 1 of 4</span><em>Done ✓</em></div>
        <p className="dy-big">7.1 kg</p>
        <div className="dy-chips">
          <i className="on" /><i /><i /><i />
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="dy-mini">
        <div className="dy-mini-head"><span>Trays eaten</span><em>-5% next round</em></div>
        <div className="dy-rings">
          <Ring pct={100} /><Ring pct={80} /><Ring pct={80} /><Ring pct={60} />
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="dy-mini">
        <div className="dy-mini-head"><span>Water quality</span><em>OK</em></div>
        <dl className="dy-rows">
          <div><dt>DO</dt><dd>5.8 mg/L</dd></div>
          <div><dt>pH</dt><dd>8.1</dd></div>
          <div><dt>Salinity</dt><dd>18 ppt</dd></div>
        </dl>
      </div>
    );
  }
  return (
    <div className="dy-mini">
      <div className="dy-mini-head"><span>Today · DOC 42</span><em>Saved ✓</em></div>
      <dl className="dy-rows">
        <div><dt>Feed</dt><dd>28.5 kg</dd></div>
        <div><dt>FCR</dt><dd>1.28</dd></div>
        <div><dt>Survival</dt><dd>82%</dd></div>
      </dl>
    </div>
  );
}

export default function DayOnFarm() {
  return (
    <section className="dy-section" id="day-on-your-farm" aria-labelledby="dy-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <div className="container">
        <h2 id="dy-title">A day on your farm, in AquaRythu</h2>
        <p className="dy-sub">From the first feed round to the evening log.</p>
        <p className="dy-sub-te" lang="te">మీ ఫార్మ్‌లో ఒక రోజు, AquaRythuతో</p>

        <ol className="dy-list">
          {MOMENTS.map((m, i) => (
            <li className="dy-item" id={`day-${i + 1}`} key={m.time}>
              <span className="dy-dot" aria-hidden="true" />
              <p className="dy-time">{m.time}</p>
              <h3>{m.title} <span lang="te">{m.titleTe}</span></h3>
              <MiniCard index={i} />
              <p className="dy-text">{m.text}</p>
              <p className="dy-text-te" lang="te">{m.textTe}</p>
            </li>
          ))}
        </ol>

        <p className="dy-note">Sample pond data. Times are examples; feeding schedules vary by farm.</p>
        <div className="dy-cta">
          <a href={APP_LOGIN} className="dy-btn">Start free</a>
          <Link href="/how-it-works" className="dy-link">See the full guide</Link>
        </div>
      </div>

      <style>{`
        .dy-section { padding: 72px 0; background: #F6F9FC; font-family: var(--font-main); }
        .dy-section h2 { margin: 0; text-align: center; font-size: 36px; font-weight: 600; color: #0B1B33; letter-spacing: -0.5px; }
        .dy-sub { margin: 10px 0 0; text-align: center; font-size: 18px; color: #52647A; }
        .dy-sub-te { margin: 4px 0 0; text-align: center; font-size: 16px; color: #017FE3; }
        .dy-list { list-style: none; margin: 44px 0 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; position: relative; }
        .dy-list::before {
          content: ''; position: absolute; left: 12%; right: 12%; top: 6px; height: 3px; border-radius: 3px;
          background: linear-gradient(90deg, #017FE3, #6BB8F2); transform-origin: left;
        }
        .dy-item { position: relative; padding-top: 28px; text-align: left; }
        .dy-dot { position: absolute; top: 0; left: 50%; width: 15px; height: 15px; margin-left: -7px; border-radius: 50%; background: #fff; border: 4px solid #017FE3; z-index: 1; }
        .dy-time { margin: 0; text-align: center; font-size: 13px; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; color: #017FE3; }
        .dy-item h3 { margin: 4px 0 12px; text-align: center; font-size: 18px; font-weight: 600; color: #0B1B33; }
        .dy-item h3 span { display: block; margin-top: 2px; font-size: 14px; font-weight: 500; color: #52647A; }
        .dy-mini { background: #fff; border: 1px solid rgba(11,27,51,0.08); border-radius: 16px; padding: 14px; box-shadow: 0 10px 30px rgba(1,127,227,0.08); min-height: 136px; }
        .dy-mini-head { display: flex; justify-content: space-between; align-items: center; gap: 8px; font-size: 12px; font-weight: 600; color: #52647A; }
        .dy-mini-head em { font-style: normal; font-size: 11px; font-weight: 700; color: #0A7F4F; background: #E6F6EE; padding: 3px 8px; border-radius: 999px; white-space: nowrap; }
        .dy-big { margin: 14px 0 10px; font-size: 32px; font-weight: 700; color: #0B1B33; }
        .dy-chips { display: flex; gap: 6px; }
        .dy-chips i { flex: 1; height: 8px; border-radius: 4px; background: #E3EBF3; }
        .dy-chips i.on { background: #017FE3; }
        .dy-rings { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 16px; }
        .dy-ring { width: 100%; max-width: 44px; aspect-ratio: 1; margin: 0 auto; border-radius: 50%; background: conic-gradient(#017FE3 var(--p), #E3EBF3 0); display: grid; place-items: center; }
        .dy-ring b { width: 74%; height: 74%; border-radius: 50%; background: #fff; display: grid; place-items: center; font-size: 10px; font-weight: 700; color: #0B1B33; }
        .dy-rows { margin: 14px 0 0; display: grid; gap: 8px; }
        .dy-rows div { display: flex; justify-content: space-between; font-size: 14px; }
        .dy-rows dt { color: #52647A; }
        .dy-rows dd { margin: 0; font-weight: 700; color: #0B1B33; }
        .dy-text { margin: 14px 0 0; font-size: 14px; line-height: 21px; color: #0B1B33; text-align: center; }
        .dy-text-te { margin: 6px 0 0; font-size: 14px; line-height: 22px; color: #52647A; text-align: center; }
        .dy-note { margin: 28px 0 0; text-align: center; font-size: 13px; color: #52647A; }
        .dy-cta { margin-top: 20px; display: flex; justify-content: center; align-items: center; gap: 20px; flex-wrap: wrap; }
        .dy-btn { display: inline-flex; align-items: center; justify-content: center; height: 52px; padding: 0 32px; border-radius: 12px; background: var(--color-primary); color: #fff; font-size: 17px; font-weight: 600; transition: background 0.2s ease; }
        .dy-btn:hover { background: var(--color-primary-hover); }
        .dy-link { font-size: 16px; font-weight: 600; color: var(--color-primary); }
        .dy-link:hover { text-decoration: underline; }

        /* Scroll reveal: only where the browser supports scroll-driven animations;
           elsewhere everything is simply visible. */
        @supports (animation-timeline: view()) {
          @media (prefers-reduced-motion: no-preference) {
            .dy-list::before { animation: dy-draw linear both; animation-timeline: view(); animation-range: entry 10% cover 55%; }
            .dy-item { animation: dy-rise linear both; animation-timeline: view(); animation-range: entry 0% entry 70%; }
          }
        }
        @keyframes dy-draw { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes dy-rise { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }

        @media (max-width: 960px) {
          .dy-list { grid-template-columns: repeat(2, 1fr); row-gap: 36px; }
          .dy-list::before { display: none; }
        }
        @media (max-width: 600px) {
          .dy-section { padding: 52px 0; }
          .dy-section h2 { font-size: 26px; }
          .dy-list { grid-template-columns: 1fr; padding-left: 22px; row-gap: 28px; }
          .dy-list::before { display: block; left: 6px; right: auto; top: 8px; bottom: 8px; width: 3px; height: auto; transform-origin: top; }
          .dy-item { padding-top: 0; padding-left: 14px; }
          .dy-dot { left: -22px; top: 3px; margin-left: 0; }
          .dy-time, .dy-item h3, .dy-text, .dy-text-te { text-align: left; }
          .dy-item h3 span { display: inline; margin-left: 4px; }
          .dy-item h3 span::before { content: '· '; }
        }
        @media (max-width: 600px) {
          @supports (animation-timeline: view()) {
            @media (prefers-reduced-motion: no-preference) {
              .dy-list::before { animation-name: dy-draw-y; }
            }
          }
        }
        @keyframes dy-draw-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
      `}</style>
    </section>
  );
}
