import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FcrCalculator from '@/components/FcrCalculator';
import { pageMetadata, SITE_URL, APP_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: "Shrimp FCR Calculator (Free) | Feed Conversion Ratio for Vannamei Farmers",
  description: "Free shrimp FCR calculator. Enter feed used and biomass to get your feed conversion ratio, see if it is excellent, stable or too high, and how much feed 0.1 lower FCR saves.",
  path: '/fcr-calculator',
});

const FAQS = [
  {
    q: "What is FCR in shrimp farming?",
    a: "FCR (feed conversion ratio) is the kilograms of feed used to produce one kilogram of shrimp. An FCR of 1.3 means 1.3 kg of feed was fed for every 1 kg of shrimp produced. Lower is better because less feed is wasted.",
  },
  {
    q: "How do I calculate FCR for a shrimp pond?",
    a: "Divide the total feed used by the total biomass produced. Total biomass is the live shrimp now in the pond (live count × average body weight) plus anything already harvested. Example: 4,500 kg feed ÷ 3,333 kg biomass = FCR 1.35.",
  },
  {
    q: "What is a good FCR for vannamei shrimp?",
    a: "AquaRythu treats an FCR of 1.2 or below as excellent, 1.2 to 1.4 as stable, 1.4 to 1.6 as one to watch and above 1.6 as too high. Real results depend on feed quality, stocking density, water quality, season and how closely trays are checked.",
  },
  {
    q: "How can I lower my FCR?",
    a: "The biggest levers are accurate feed amounts, checking feed trays after every round and adjusting the next feed, keeping water quality in range and recording growth so you do not over-feed. AquaRythu's Smart Feed does the tray-based adjustment for you.",
  },
  {
    q: "Is the FCR calculator free?",
    a: "Yes. The calculator is free to use, needs no login and does not store the numbers you type.",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
    { "@type": "ListItem", "position": 2, "name": "FCR calculator", "item": `${SITE_URL}/fcr-calculator` },
  ],
};

const appJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  "name": "AquaRythu shrimp FCR calculator",
  "url": `${SITE_URL}/fcr-calculator`,
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Web browser",
  "description": "Free calculator for the feed conversion ratio (FCR) of a shrimp pond.",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" },
  "isPartOf": { "@id": `${SITE_URL}/#website` },
  "provider": { "@id": `${SITE_URL}/#organization` },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map((f) => ({
    "@type": "Question",
    "name": f.q,
    "acceptedAnswer": { "@type": "Answer", "text": f.a },
  })),
};

export default function FcrCalculatorPage() {
  return (
    <>
      {[breadcrumbJsonLd, appJsonLd, faqJsonLd].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}
      <Header />
      <main>
        <div className="container fc-breadcrumb">
          <nav aria-label="breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li aria-current="page">FCR calculator</li>
            </ol>
          </nav>
        </div>

        <section className="section fc-hero">
          <div className="container">
            <h1>Shrimp FCR calculator</h1>
            <p className="fc-sub">
              FCR is the kilograms of feed it takes to grow 1 kg of shrimp. Enter your numbers to see yours and whether it is on track.
            </p>
            <FcrCalculator />
            <p className="fc-priv">Free. No login. Your numbers stay on your phone.</p>
          </div>
        </section>

        <section className="section fc-section">
          <div className="container fc-narrow">
            <h2>How FCR is calculated</h2>
            <p className="fc-formula">FCR = total feed used (kg) ÷ biomass produced (kg)</p>
            <p>
              Biomass produced is the live shrimp now in the pond (live count × average body weight in grams ÷ 1,000)
              plus any shrimp already harvested. Example: 4,500 kg of feed ÷ 3,333 kg of biomass = <b>FCR 1.35</b>.
            </p>
          </div>
        </section>

        <section className="section fc-section alt">
          <div className="container fc-narrow">
            <h2>What your FCR means</h2>
            <div className="fc-table-wrap">
              <table className="fc-table">
                <caption>FCR bands used by AquaRythu</caption>
                <thead><tr><th>FCR</th><th>Status</th><th>What to do</th></tr></thead>
                <tbody>
                  <tr><td>1.2 or below</td><td>Excellent</td><td>Keep your current feeding and tray routine.</td></tr>
                  <tr><td>1.2 to 1.4</td><td>Stable</td><td>On track. Keep checking trays every round.</td></tr>
                  <tr><td>1.4 to 1.6</td><td>Watch it</td><td>Look for leftover feed in trays and over-feeding.</td></tr>
                  <tr><td>Above 1.6</td><td>Too high</td><td>Feed is being wasted or growth is behind. Review feed, water and sampling.</td></tr>
                </tbody>
              </table>
            </div>
            <p className="fc-fine">
              These bands are AquaRythu&apos;s guide for vannamei. Your target can differ with feed, density and season.
            </p>
          </div>
        </section>

        <section className="section fc-section">
          <div className="container fc-narrow">
            <h2>Common questions</h2>
            <div className="fc-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <div className="fc-cta">
              <p>Want FCR tracked for every pond automatically, with Smart Feed advice from your tray checks?</p>
              <a className="fc-cta-btn" href={`${APP_URL}login`}>Start free</a>
              <Link className="fc-cta-link" href="/how-it-works">See how it works</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <style>{`
        .fc-breadcrumb { padding-top: 20px; }
        .fc-breadcrumb ol { display: flex; gap: 8px; list-style: none; padding: 0; margin: 0; font-size: 14px; color: #52647A; }
        .fc-breadcrumb li + li::before { content: '/'; margin-right: 8px; }
        .fc-breadcrumb a:hover { color: var(--color-primary); }
        .fc-hero { text-align: center; padding-top: 32px; }
        .fc-hero h1 { font-size: 44px; font-weight: 600; color: #0B1B33; letter-spacing: -1px; margin: 0; }
        .fc-sub { max-width: 560px; margin: 12px auto 0; font-size: 18px; line-height: 28px; color: #52647A; }
        .fc-priv { margin: 14px 0 0; font-size: 13px; color: #52647A; }
        .fc-section h2 { font-size: 28px; font-weight: 600; color: #0B1B33; margin: 0 0 16px; text-align: center; }
        .fc-section.alt { background: #F6F9FC; }
        .fc-narrow { max-width: 760px; }
        .fc-narrow p { line-height: 26px; color: #52647A; font-size: 16px; }
        .fc-formula { text-align: center; font-size: 20px !important; font-weight: 700; color: #017FE3 !important; }
        .fc-table-wrap { overflow-x: auto; }
        .fc-table { width: 100%; border-collapse: collapse; background: #fff; font-size: 15px; }
        .fc-table caption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
        .fc-table th, .fc-table td { padding: 12px 14px; border-bottom: 1px solid rgba(0,0,0,0.08); text-align: left; }
        .fc-table thead th { background: #0B1B33; color: #fff; font-weight: 600; }
        .fc-table td { color: #52647A; }
        .fc-table td:first-child, .fc-table td:nth-child(2) { color: #0B1B33; font-weight: 600; }
        .fc-fine { font-size: 13px !important; margin-top: 12px; }
        .fc-faq { display: grid; gap: 10px; }
        .fc-faq details { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 14px 18px; }
        .fc-faq summary { cursor: pointer; font-weight: 600; color: #0B1B33; }
        .fc-faq p { margin: 10px 0 0; }
        .fc-cta { margin-top: 32px; text-align: center; background: #F6F9FC; border-radius: 16px; padding: 24px; }
        .fc-cta p { margin: 0 0 14px; color: #0B1B33; }
        .fc-cta-btn { display: inline-block; padding: 13px 28px; border-radius: 12px; background: var(--color-primary); color: #fff; font-weight: 600; }
        .fc-cta-btn:hover { background: var(--color-primary-hover); }
        .fc-cta-link { margin-left: 16px; color: var(--color-primary); font-weight: 600; }
        @media (max-width: 600px) { .fc-hero h1 { font-size: 32px; } .fc-section h2 { font-size: 24px; } .fc-table { font-size: 13px; } .fc-table th, .fc-table td { padding: 10px 8px; } }
      `}</style>
    </>
  );
}
