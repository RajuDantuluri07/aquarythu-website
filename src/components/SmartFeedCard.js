// Hero visual built in HTML/CSS (no image, no JS): a looping "Smart Feed" demo.
// All numbers are SAMPLE data and the card says so. Animation is CSS-only and
// is turned off for visitors who prefer reduced motion (they see the final state).

const TRAYS = [
  { id: 1, eaten: 100 },
  { id: 2, eaten: 80 },
  { id: 3, eaten: 80 },
  { id: 4, eaten: 60 },
];

export default function SmartFeedCard() {
  return (
    <div
      className="sf-card"
      role="img"
      aria-label="Sample Smart Feed screen: day 42 of culture, trays 80 percent eaten, today's feed adjusted from 30.0 to 28.5 kilograms"
    >
      <div className="sf-top">
        <div>
          <p className="sf-pond">Pond 3 · Vannamei</p>
          <p className="sf-meta">Hatchery seed · 1.5 acres</p>
        </div>
        <span className="sf-sample">Sample pond</span>
      </div>

      <div className="sf-stats">
        <div><span>42</span><small>DOC</small></div>
        <div><span>14.2 g</span><small>ABW</small></div>
        <div><span>82%</span><small>Survival</small></div>
        <div><span>1.28</span><small>FCR</small></div>
      </div>

      <div className="sf-section">
        <p className="sf-label">Check trays · last round</p>
        <div className="sf-trays">
          {TRAYS.map((t, i) => (
            <div className="sf-tray" key={t.id}>
              <div className="sf-ring" style={{ '--eaten': t.eaten, '--delay': `${i * 0.25}s` }}>
                <span>{t.eaten}%</span>
              </div>
              <small>Tray {t.id}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="sf-advice">
        <span className="sf-dot" aria-hidden="true" />
        <p>
          Trays mostly eaten, with one left over. <strong>Reduce next round by 5%.</strong>
        </p>
      </div>

      <div className="sf-feed">
        <div>
          <p className="sf-label">Feed today</p>
          <p className="sf-sub">Smart Feed adjusted</p>
        </div>
        <div className="sf-number" aria-hidden="true">
          <span className="sf-old">30.0 kg</span>
          <span className="sf-new">28.5 kg</span>
        </div>
      </div>

      <style>{`
        .sf-card {
          width: 100%;
          max-width: 460px;
          margin: 0 auto;
          text-align: left;
          background: #fff;
          border: 1px solid rgba(11, 27, 51, 0.08);
          border-radius: 20px;
          padding: 22px;
          box-shadow: 0 24px 60px rgba(1, 127, 227, 0.16), 0 4px 14px rgba(11, 27, 51, 0.06);
          font-family: var(--font-main);
        }
        .sf-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .sf-pond { margin: 0; font-size: 18px; font-weight: 600; color: #0B1B33; }
        .sf-meta { margin: 2px 0 0; font-size: 13px; color: #52647A; }
        .sf-sample {
          font-size: 11px; font-weight: 600; letter-spacing: 0.6px; text-transform: uppercase;
          color: #52647A; background: #EEF3F8; padding: 4px 9px; border-radius: 999px; white-space: nowrap;
        }
        .sf-stats {
          display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px;
          margin-top: 18px; padding: 12px 4px; background: #F6F9FC; border-radius: 14px; text-align: center;
        }
        .sf-stats span { display: block; font-size: 18px; font-weight: 700; color: #0B1B33; }
        .sf-stats small { font-size: 12px; color: #52647A; }
        .sf-section { margin-top: 18px; }
        .sf-label { margin: 0; font-size: 12px; font-weight: 600; letter-spacing: 0.6px; text-transform: uppercase; color: #52647A; }
        .sf-trays { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; margin-top: 10px; }
        .sf-tray { display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .sf-tray small { font-size: 12px; color: #52647A; }
        @property --p { syntax: '<percentage>'; inherits: false; initial-value: 0%; }
        .sf-ring {
          --p: calc(var(--eaten) * 1%);
          width: 62px; height: 62px; border-radius: 50%;
          background: conic-gradient(#017FE3 var(--p), #E3EBF3 0);
          display: grid; place-items: center;
          animation: sf-fill 8s ease-out infinite;
          animation-delay: var(--delay);
        }
        .sf-ring span {
          width: 46px; height: 46px; border-radius: 50%; background: #fff;
          display: grid; place-items: center; font-size: 13px; font-weight: 700; color: #0B1B33;
        }
        .sf-advice {
          display: flex; gap: 10px; align-items: flex-start;
          margin-top: 18px; padding: 12px 14px; background: #E8F4FE; border-radius: 12px;
        }
        .sf-advice p { margin: 0; font-size: 14px; line-height: 20px; color: #0B1B33; }
        .sf-dot { flex: none; width: 8px; height: 8px; margin-top: 6px; border-radius: 50%; background: #017FE3; animation: sf-pulse 2s ease-in-out infinite; }
        .sf-feed {
          display: flex; justify-content: space-between; align-items: center;
          margin-top: 16px; padding-top: 16px; border-top: 1px solid rgba(11, 27, 51, 0.08);
        }
        .sf-sub { margin: 2px 0 0; font-size: 13px; color: #52647A; }
        .sf-number { position: relative; min-width: 130px; height: 40px; text-align: right; }
        .sf-number span {
          position: absolute; right: 0; top: 0; font-size: 32px; font-weight: 700; line-height: 40px; white-space: nowrap;
        }
        .sf-old { color: #9AA9BA; text-decoration: line-through; animation: sf-old 8s ease-in-out infinite; }
        .sf-new { color: #017FE3; animation: sf-new 8s ease-in-out infinite; }

        @keyframes sf-fill {
          0% { --p: 0%; }
          40%, 100% { --p: calc(var(--eaten) * 1%); }
        }
        @keyframes sf-old {
          0%, 45% { opacity: 1; transform: none; }
          55%, 92% { opacity: 0; transform: translateY(-8px); }
          100% { opacity: 1; transform: none; }
        }
        @keyframes sf-new {
          0%, 45% { opacity: 0; transform: translateY(8px); }
          55%, 92% { opacity: 1; transform: none; }
          100% { opacity: 0; transform: translateY(8px); }
        }
        @keyframes sf-pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.35; } }

        @media (prefers-reduced-motion: reduce) {
          .sf-ring, .sf-dot, .sf-old, .sf-new { animation: none; }
          .sf-old { opacity: 0; }
          .sf-new { opacity: 1; transform: none; }
        }
        @media (max-width: 480px) {
          .sf-card { padding: 18px; border-radius: 16px; }
          .sf-ring { width: 54px; height: 54px; }
          .sf-ring span { width: 40px; height: 40px; font-size: 12px; }
          .sf-number span { font-size: 28px; }
        }
      `}</style>
    </div>
  );
}
