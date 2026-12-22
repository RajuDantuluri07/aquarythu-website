import Link from 'next/link';
import { SITE_URL } from '@/lib/site';
import DayTour from './DayTour';
import { L } from './LangProvider';

// "A day on your farm" section: server wrapper (heading, HowTo JSON-LD, CTA)
// around the interactive DayTour. All pond numbers are SAMPLE data, labelled as
// such. Times are examples: real farms feed 3-5 times a day.

const APP_LOGIN = 'https://app.aquarythu.com/login';

const MOMENTS = [
  { time: '6:00 AM', title: 'Feed round', text: 'Set the kilos and log the feed round. It saves on the phone, even without internet.' },
  { time: '9:00 AM', title: 'Check trays', text: 'Record how much feed each tray left. Smart Feed adjusts the next feed from the tray result.' },
  { time: '12:00 PM', title: 'Water test', text: 'Save DO, pH, salinity and temperature. Colours show which readings need action.' },
  { time: 'Weekly', title: 'Sampling day', text: 'Enter average body weight at each sampling. Growth per day is calculated, and a projected weight is shown as an estimate.' },
  { time: '6:00 PM', title: 'Crop report', text: 'Feed, FCR and an estimated harvest projection come together in one crop report.' },
];

const howToJsonLd = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  "name": "A day on your shrimp farm with AquaRythu",
  "description": "How a farmer records feed rounds, tray checks, water tests, weekly sampling and the crop report in AquaRythu during a Vannamei crop. Times are examples.",
  "step": MOMENTS.map((m, i) => ({
    "@type": "HowToStep",
    "position": i + 1,
    "name": `${m.time}: ${m.title}`,
    "text": m.text,
    "url": `${SITE_URL}/#day-on-your-farm`,
  })),
};

export default function DayOnFarm() {
  return (
    <section className="dy-section" id="day-on-your-farm" aria-labelledby="dy-title">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToJsonLd) }}
      />
      <div className="container">
        <h2 id="dy-title"><L en="A day on your farm, in AquaRythu" te="మీ ఫార్మ్‌లో ఒక రోజు, AquaRythuతో" /></h2>
        <p className="dy-sub"><L en="Tap each moment and try it. All numbers are sample data." te="ప్రతి సమయాన్ని నొక్కి ప్రయత్నించండి. అన్ని సంఖ్యలు నమూనా డేటా." /></p>

        <DayTour />

        <p className="dy-note"><L en="Sample pond data. Times are examples; feeding schedules vary by farm." te="నమూనా చెరువు డేటా. సమయాలు ఉదాహరణలు; ఫీడింగ్ షెడ్యూళ్లు ఫార్మ్‌ను బట్టి మారతాయి." /></p>
        <div className="dy-cta">
          <a href={APP_LOGIN} className="dy-btn"><L en="Start free" te="ఉచితంగా ప్రారంభించండి" /></a>
          <Link href="/how-it-works" className="dy-link"><L en="See the full guide" te="పూర్తి గైడ్ చూడండి" /></Link>
        </div>
      </div>

      <style>{`
        .dy-section { padding: 72px 0; background: #F6F9FC; font-family: var(--font-main); }
        .dy-section h2 { margin: 0; text-align: center; font-size: 36px; font-weight: 600; color: #0B1B33; letter-spacing: -0.5px; }
        .dy-sub { margin: 10px 0 0; text-align: center; font-size: 18px; color: #52647A; }
        .dy-note { margin: 36px 0 0; text-align: center; font-size: 13px; color: #52647A; }
        .dy-cta { margin-top: 20px; display: flex; justify-content: center; align-items: center; gap: 20px; flex-wrap: wrap; }
        .dy-btn { display: inline-flex; align-items: center; justify-content: center; height: 52px; padding: 0 32px; border-radius: 12px; background: var(--color-primary); color: #fff; font-size: 17px; font-weight: 600; transition: background 0.2s ease; }
        .dy-btn:hover { background: var(--color-primary-hover); }
        .dy-link { font-size: 16px; font-weight: 600; color: var(--color-primary); }
        .dy-link:hover { text-decoration: underline; }

        @media (max-width: 600px) {
          .dy-section { padding: 52px 0; }
          .dy-section h2 { font-size: 26px; }
        }
      `}</style>
    </section>
  );
}
