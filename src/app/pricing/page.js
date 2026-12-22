import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { pageMetadata, SITE_URL, APP_URL } from '@/lib/site';

export const metadata = pageMetadata({
  title: "AquaRythu Pricing | Shrimp Farm Management App from ₹99 per Crop",
  description: "AquaRythu pricing in INR: Free plan, Crop Pass ₹99 per crop, PRO ₹299 per year and Enterprise ₹999 per year. Compare farm and pond limits and features.",
  path: '/pricing',
});

// Single source of truth: the table, cards, JSON-LD and FAQ all read from here.
// Keep in sync with the app (app_config 'pricing'). Prices are in INR.
const PLANS = [
  {
    id: 'free', name: 'Free', price: 0, unit: 'forever', priceLabel: '₹0',
    farms: '1 farm', ponds: '2 ponds', duration: 'No time limit',
    blurb: 'For trying AquaRythu on a small farm. Daily records and Smart Feed are free.',
    cta: 'Start free',
  },
  {
    id: 'crop-pass', name: 'Crop Pass', price: 99, unit: 'per crop', priceLabel: '₹99',
    farms: '1 farm', ponds: 'Up to 10 ponds', duration: '180 days per crop',
    blurb: 'Pay once for a single crop. Unlocks supplements, the crop report and profit analytics.',
    cta: 'Start free', featured: false,
  },
  {
    id: 'pro', name: 'PRO', price: 299, unit: 'per year', priceLabel: '₹299',
    farms: 'Up to 3 farms', ponds: 'Up to 30 ponds', duration: '12 months, every crop',
    blurb: 'Best for farmers running several crops a year. Covers every crop for 12 months.',
    cta: 'Start free', featured: true,
  },
  {
    id: 'enterprise', name: 'Enterprise', price: 999, unit: 'per year', priceLabel: '₹999',
    farms: 'Up to 10 farms', ponds: 'Up to 100 ponds', duration: '12 months, every crop',
    blurb: 'For large farms, consultants and hatcheries managing many farms and ponds.',
    cta: 'Start free', featured: false,
  },
];

const FREE_FEATURES = [
  'Pond, feed, tray-check, water-quality, sampling, expense, stock and harvest records',
  'Blind feed plan and Smart Feed recommendations',
  'Growth, ABW and FCR tracking',
  'Team members with role-based access',
  'Offline recording with automatic sync',
  '8 Indian languages',
];

const PAID_FEATURES = [
  'Supplement schedules',
  'Crop reports (PDF)',
  'Profit analytics',
];

// Rows: [label, free, cropPass, pro, enterprise]
const TABLE = [
  ['Price (INR)', '₹0', '₹99 per crop', '₹299 per year', '₹999 per year'],
  ['Farms', '1', '1', 'Up to 3', 'Up to 10'],
  ['Ponds', '2', 'Up to 10', 'Up to 30', 'Up to 100'],
  ['Validity', 'Unlimited', '180 days per crop', '12 months', '12 months'],
  ['Daily records (feed, tray, water, sampling, harvest)', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Smart Feed recommendations', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Growth, ABW and FCR tracking', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Team members and roles', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Offline mode', 'Yes', 'Yes', 'Yes', 'Yes'],
  ['Supplement schedules', 'No', 'Yes', 'Yes', 'Yes'],
  ['Crop reports (PDF)', 'No', 'Yes', 'Yes', 'Yes'],
  ['Profit analytics', 'No', 'Yes', 'Yes', 'Yes'],
];

const COMPARE = [
  ['Cost', 'Free to ₹999 per year', 'Free, but your time', 'Free to buy a book'],
  ['Smart Feed from tray checks and DOC', 'Yes', 'Manual formulas', 'No'],
  ['FCR, ABW and survival', 'Automatic', 'Manual', 'Manual'],
  ['Works offline at the pond', 'Yes', 'Depends on the app', 'Yes'],
  ['Team roles and owner-only finances', 'Yes', 'Hard to control', 'No'],
  ['Telugu, Tamil, Hindi and 5 more languages', 'Yes', 'No', 'Handwritten'],
  ['Crop report and profit per pond', 'Auto-generated', 'Built by hand', 'Built by hand'],
];

const FAQS = [
  {
    q: "How much does AquaRythu cost?",
    a: "AquaRythu starts free. The paid plans are Crop Pass at ₹99 per crop, PRO at ₹299 per year and Enterprise at ₹999 per year. All prices are in Indian rupees.",
  },
  {
    q: "What is included in the free plan?",
    a: "The free plan covers 1 farm and 2 ponds with no time limit. It includes daily pond records, feed, tray checks, water quality, sampling, expenses, stock, harvest records, Smart Feed, team members and offline mode.",
  },
  {
    q: "What does a paid plan add?",
    a: "A paid plan unlocks supplement schedules, crop reports and profit analytics, and raises the farm and pond limits. Your records and Smart Feed stay free even if a plan ends.",
  },
  {
    q: "What is the Crop Pass?",
    a: "The Crop Pass is a ₹99 pass for one crop on 1 farm with up to 10 ponds, valid for 180 days. It suits farmers who stock once or twice a year and want crop reports and profit for that crop.",
  },
  {
    q: "Which plan is best for a farmer with several crops a year?",
    a: "PRO at ₹299 per year covers every crop for 12 months on up to 3 farms and 30 ponds, so it is usually cheaper than buying a Crop Pass for each crop once you run more than three crops a year.",
  },
  {
    q: "What happens to my data if my plan ends?",
    a: "Your farm and pond data stays safe. Recording feed, tray checks, water quality, sampling, stock, expenses and harvests, Smart Feed and team members stay free. Supplements, crop reports and profit need an active plan.",
  },
  {
    q: "Can I pay on Android and on the web?",
    a: "Yes. You can buy a plan in the Android app on Google Play or on the web app at app.aquarythu.com.",
  },
];

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Home", "item": `${SITE_URL}/` },
    { "@type": "ListItem", "position": 2, "name": "Pricing", "item": `${SITE_URL}/pricing` },
  ],
};

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/pricing#app`,
  "name": "AquaRythu",
  "url": APP_URL,
  "applicationCategory": "BusinessApplication",
  "operatingSystem": "Android, Web browser",
  "description": "Shrimp farm management software for Vannamei farmers in India with Smart Feed, tray checks, water quality, FCR and profit tracking.",
  "offers": PLANS.map((p) => ({
    "@type": "Offer",
    "name": `${p.name} plan`,
    "description": `${p.farms}, ${p.ponds}. ${p.blurb}`,
    "price": String(p.price),
    "priceCurrency": "INR",
    "url": `${SITE_URL}/pricing#${p.id}`,
    "availability": "https://schema.org/InStock",
    ...(p.price > 0 && {
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": String(p.price),
        "priceCurrency": "INR",
        ...(p.id === 'pro' || p.id === 'enterprise'
          ? { "billingDuration": "P1Y", "unitCode": "ANN" }
          : { "unitText": "per crop" }),
      },
    }),
  })),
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

export default function Pricing() {
  return (
    <>
      {[breadcrumbJsonLd, productJsonLd, faqJsonLd].map((ld, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
        />
      ))}
      <Header />
      <main>
        <div className="container pr-breadcrumb">
          <nav aria-label="breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li aria-current="page">Pricing</li>
            </ol>
          </nav>
        </div>

        <section className="section pr-hero">
          <div className="container">
            <h1>AquaRythu pricing</h1>
            <p className="pr-sub">
              Start free. Pay ₹99 for one crop, or ₹299 a year for every crop. All prices in Indian rupees.
            </p>

            <div className="pr-grid">
              {PLANS.map((p) => (
                <article key={p.id} id={p.id} className={`pr-card${p.featured ? ' featured' : ''}`}>
                  {p.featured && <span className="pr-badge">Best for most farmers</span>}
                  <h2>{p.name}</h2>
                  <p className="pr-price">
                    <span>{p.priceLabel}</span> <small>{p.unit}</small>
                  </p>
                  <p className="pr-blurb">{p.blurb}</p>
                  <ul>
                    <li>{p.farms}</li>
                    <li>{p.ponds}</li>
                    <li>{p.duration}</li>
                  </ul>
                  <a className="pr-cta" href={APP_URL + 'login'}>{p.cta}</a>
                </article>
              ))}
            </div>
            <p className="pr-note">
              Buy a plan inside the app after you start free. Android and web.
            </p>
          </div>
        </section>

        <section className="section pr-section">
          <div className="container">
            <h2>What is free and what is paid</h2>
            <div className="pr-two">
              <div>
                <h3>Free on every plan</h3>
                <ul>{FREE_FEATURES.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
              <div>
                <h3>Needs a Crop Pass, PRO or Enterprise</h3>
                <ul>{PAID_FEATURES.map((f) => <li key={f}>{f}</li>)}</ul>
              </div>
            </div>
          </div>
        </section>

        <section className="section pr-section alt">
          <div className="container">
            <h2>Compare AquaRythu plans</h2>
            <div className="pr-table-wrap">
              <table className="pr-table">
                <caption>AquaRythu plans compared by price, limits and features</caption>
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">Free</th>
                    <th scope="col">Crop Pass</th>
                    <th scope="col">PRO</th>
                    <th scope="col">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {TABLE.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => <td key={i}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section pr-section">
          <div className="container">
            <h2>AquaRythu compared with spreadsheets and paper log books</h2>
            <div className="pr-table-wrap">
              <table className="pr-table">
                <caption>How AquaRythu compares with a spreadsheet and a paper log book</caption>
                <thead>
                  <tr>
                    <th scope="col">Need</th>
                    <th scope="col">AquaRythu</th>
                    <th scope="col">Spreadsheet</th>
                    <th scope="col">Paper log book</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE.map(([label, ...cells]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      {cells.map((c, i) => <td key={i}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="section pr-section alt" id="faq">
          <div className="container">
            <h2>Pricing questions</h2>
            <div className="pr-faq">
              {FAQS.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
            <p className="pr-note">
              Need more than 100 ponds or a custom setup? <Link href="/contact">Contact us</Link>.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />

      <style>{`
        .pr-breadcrumb { padding-top: 20px; }
        .pr-breadcrumb ol { display: flex; gap: 8px; list-style: none; padding: 0; margin: 0; font-size: 14px; color: #52647A; }
        .pr-breadcrumb li + li::before { content: '/'; margin-right: 8px; }
        .pr-breadcrumb a:hover { color: var(--color-primary); }
        .pr-hero { text-align: center; padding-top: 32px; }
        .pr-hero h1 { font-size: 44px; font-weight: 600; color: #0B1B33; letter-spacing: -1px; margin: 0; }
        .pr-sub { max-width: 560px; margin: 12px auto 0; font-size: 18px; line-height: 28px; color: #52647A; }
        .pr-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; margin-top: 40px; text-align: left; }
        .pr-card { position: relative; background: #fff; border: 1px solid rgba(0,0,0,0.1); border-radius: 16px; padding: 28px 22px; display: flex; flex-direction: column; }
        .pr-card.featured { border: 2px solid var(--color-primary); box-shadow: 0 12px 32px rgba(1,127,227,0.14); }
        .pr-badge { position: absolute; top: -13px; left: 20px; background: var(--color-primary); color: #fff; font-size: 12px; font-weight: 600; padding: 4px 10px; border-radius: 999px; }
        .pr-card h2 { font-size: 20px; margin: 0; color: #0B1B33; }
        .pr-price { margin: 12px 0 0; }
        .pr-price span { font-size: 36px; font-weight: 700; color: var(--color-primary); }
        .pr-price small { font-size: 14px; color: #52647A; }
        .pr-blurb { font-size: 14px; line-height: 21px; color: #52647A; margin: 10px 0 0; }
        .pr-card ul { list-style: none; padding: 0; margin: 16px 0 20px; display: grid; gap: 8px; font-size: 15px; color: #0B1B33; }
        .pr-card li::before { content: '✓'; color: var(--color-primary); font-weight: 700; margin-right: 8px; }
        .pr-cta { margin-top: auto; text-align: center; padding: 12px; border-radius: 10px; font-weight: 600; background: var(--color-primary); color: #fff; }
        .pr-cta:hover { background: var(--color-primary-hover); }
        .pr-note { margin-top: 20px; font-size: 14px; color: #52647A; }
        .pr-note a { color: var(--color-primary); font-weight: 600; }
        .pr-section h2 { font-size: 30px; font-weight: 600; color: #0B1B33; margin: 0 0 24px; text-align: center; }
        .pr-section.alt { background: #F6F9FC; }
        .pr-two { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; max-width: 900px; margin: 0 auto; }
        .pr-two h3 { font-size: 18px; margin: 0 0 12px; color: #0B1B33; }
        .pr-two ul { margin: 0; padding-left: 20px; display: grid; gap: 8px; color: #52647A; line-height: 22px; }
        .pr-table-wrap { overflow-x: auto; }
        .pr-table { width: 100%; max-width: 960px; margin: 0 auto; border-collapse: collapse; background: #fff; font-size: 15px; }
        .pr-table caption { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
        .pr-table th, .pr-table td { padding: 12px 14px; border-bottom: 1px solid rgba(0,0,0,0.08); text-align: left; }
        .pr-table thead th { background: #0B1B33; color: #fff; font-weight: 600; }
        .pr-table tbody th { font-weight: 500; color: #0B1B33; }
        .pr-table td { color: #52647A; }
        .pr-faq { max-width: 760px; margin: 0 auto; display: grid; gap: 10px; }
        .pr-faq details { background: #fff; border: 1px solid rgba(0,0,0,0.08); border-radius: 12px; padding: 14px 18px; }
        .pr-faq summary { cursor: pointer; font-weight: 600; color: #0B1B33; }
        .pr-faq p { margin: 10px 0 0; line-height: 24px; color: #52647A; }
        @media (max-width: 960px) { .pr-grid { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 600px) {
          .pr-hero h1 { font-size: 32px; }
          .pr-grid { grid-template-columns: 1fr; }
          .pr-two { grid-template-columns: 1fr; }
          .pr-section h2 { font-size: 24px; }
          .pr-table { font-size: 13px; }
          .pr-table th, .pr-table td { padding: 10px 8px; }
        }
      `}</style>
    </>
  );
}
