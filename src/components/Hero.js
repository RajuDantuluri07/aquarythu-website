import InteractiveFeedCard from "./InteractiveFeedCard";
import CountUp from "./CountUp";
import RotatingWord from "./RotatingWord";
import HeroFocus from "./HeroFocus";
import { L } from "./LangProvider";

const PLATFORM_STATS = {
  farms: 120,
  ponds: 360,
  acres: 798,
  languages: 8,
};

export default function Hero() {
  return (
    <HeroFocus>
    <section className="hero-section">
      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="sr-only"><L en="Know your feed, FCR and profit." te="మీ ఫీడ్, FCR, లాభం తెలుసుకోండి." /></span>
            <span className="hero-title-line" aria-hidden="true">
              <L en="Know your " te="మీ " /><RotatingWord /><L en="." te=" తెలుసుకోండి." />
            </span>
          </h1>
          <p className="hero-subtitle">
            <L
              en="Smart feed management, check-tray monitoring, shrimp growth and water quality — all your ponds in one app."
              te="స్మార్ట్ ఫీడ్ నిర్వహణ, చెక్ ట్రే పర్యవేక్షణ, రొయ్యల పెరుగుదల, నీటి నాణ్యత — మీ అన్ని చెరువులు ఒకే యాప్‌లో."
            />
          </p>
          <div className="hero-cta-group">
            <a href="https://app.aquarythu.com/login" className="hero-start-free">
              <L en="Start free" te="ఉచితంగా ప్రారంభించండి" />
            </a>
            <a
              href="https://play.google.com/store/apps/details?id=com.aquarythu.app&hl=en_IN"
              className="play-store-badge-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/google-play-badge.png"
                alt="Get it on Google Play"
                width={216}
                height={64}
                className="play-store-badge"
              />
            </a>
          </div>
        </div>
        
        <div className="hero-visual">
          <InteractiveFeedCard />
        </div>

        <div className="platform-stats">
          <div className="stat-item">
            <span className="stat-number"><CountUp to={PLATFORM_STATS.farms} suffix="+" /></span>
            <span className="stat-label"><L en="FARMS" te="ఫార్మ్‌లు" /></span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number"><CountUp to={PLATFORM_STATS.ponds} suffix="+" /></span>
            <span className="stat-label"><L en="PONDS" te="చెరువులు" /></span>
          </div>
          <div className="stat-divider hidden-mobile"></div>
          <div className="stat-item">
            <span className="stat-number"><CountUp to={PLATFORM_STATS.acres} suffix="+" /></span>
            <span className="stat-label"><L en="ACRES" te="ఎకరాలు" /></span>
          </div>
          <div className="stat-divider"></div>
          <div className="stat-item">
            <span className="stat-number"><CountUp to={PLATFORM_STATS.languages} /></span>
            <span className="stat-label"><L en="LANGUAGES" te="భాషలు" /></span>
          </div>
        </div>
      </div>

      <style>{`
        .sr-only { position:absolute; width:1px; height:1px; margin:-1px; padding:0; overflow:hidden; clip:rect(0,0,0,0); white-space:nowrap; border:0; }
        .hero-section {
          padding-top: 72px;
          padding-bottom: 60px;
          display: flex;
          align-items: flex-start;
          position: relative;
          background-color: #ffffff;
        }

        /* Very subtle ambient background glow */
        .hero-section::before {
          content: '';
          position: absolute;
          top: -30%;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 800px;
          background: radial-gradient(circle, rgba(1, 127, 227, 0.05) 0%, rgba(255, 255, 255, 0) 70%);
          border-radius: 50%;
          z-index: 0;
          pointer-events: none;
        }

        .hero-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 16px; 
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 100%;
          padding: 0 20px;
          box-sizing: border-box;
        }

        .hero-content {
          width: 100%;
          max-width: 850px;
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 2;
          margin-bottom: -16px; /* Pulls the image closer to the CTA */
        }

        .hero-eyebrow {
          margin: 0 0 14px;
          font-family: var(--font-main);
          font-size: 14px;
          font-weight: 600;
          letter-spacing: 0.6px;
          text-transform: uppercase;
          color: var(--color-primary);
        }

        .hero-te {
          margin: 12px 0 0;
          font-size: 20px;
          font-weight: 500;
          color: #0B1B33;
        }

        .hero-trust {
          margin: 14px 0 0;
          font-family: var(--font-main);
          font-size: 14px;
          color: #52647A;
        }

        .hero-title {
          width: 100%;
          max-width: 100%;
          text-align: center;
          overflow-wrap: break-word;
          font-family: var(--font-main);
          font-size: 60px;
          line-height: 1.18;
          font-weight: 600; 
          color: #0B1B33;
          margin-bottom: 0px;
          letter-spacing: -1.5px;
        }

        .hero-start-free span[lang="te"] { font-size: 16px; }
        .hero-title span[lang="te"] { font-size: 0.72em; line-height: 1.35; }

        .hero-title-line {
          display: block;
          white-space: nowrap;
        }

        .highlight-blue {
          color: var(--color-primary);
        }

        .hero-subtitle {
          width: 100%;
          max-width: 540px;
          margin-left: auto;
          margin-right: auto;
          text-align: center;
          overflow-wrap: break-word;
          font-family: var(--font-main);
          font-size: 18px;
          line-height: 28px;
          color: #52647A;
          margin-top: 14px;
          margin-bottom: 0;
          font-weight: 400;
        }

        .hero-cta-group {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 16px;
          margin-top: 28px;
        }

        .hero-start-free {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          height: 64px;
          padding: 0 36px;
          font-family: var(--font-main);
          font-size: 18px;
          font-weight: 600;
          color: #ffffff;
          background: var(--color-primary);
          border-radius: 12px;
          transition: transform 0.2s ease, background 0.2s ease;
        }

        .hero-start-free:hover {
          background: var(--color-primary-hover);
          transform: translateY(-2px);
        }

        .play-store-badge-link {
          display: inline-flex;
          transition: transform 0.2s ease, opacity 0.2s ease;
        }

        .play-store-badge-link:hover {
          transform: translateY(-2px);
          opacity: 0.9;
        }

        .play-store-badge {
          height: 64px;
          width: auto;
          display: block;
        }



        .hero-visual {
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 0 20px;
          margin-top: 16px;
        }

        .hero-img-combined {
          width: 100%;
          max-width: 980px; 
          height: auto;
          display: block;
          object-fit: contain;
          transition: transform 0.5s ease;
          /* Subtle shadow for a premium feel without being overly heavy */
          filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.15));
          z-index: 10;
        }

        .hero-img-combined:hover {
          transform: translateY(-5px);
        }

        .platform-stats {
          width: 100%;
          max-width: 900px;
          margin: 32px auto 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
        }

        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          flex: 1;
        }

        .stat-number {
          font-family: var(--font-main);
          font-size: 26px;
          font-weight: 700;
          color: #017FE3;
          line-height: 1.1;
        }

        .stat-label {
          font-family: var(--font-main);
          font-size: 12px;
          font-weight: 600;
          color: #52647A;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .stat-divider {
          width: 1px;
          height: 28px;
          background-color: rgba(0, 0, 0, 0.08);
        }

        @media (max-width: 1100px) {
          .hero-title { font-size: 3.8rem; }
        }

        @media (max-width: 968px) {
          .hero-section {
            padding-top: 50px;
            padding-bottom: 40px;
          }
          .hero-container {
            gap: 20px;
          }
          .hero-title {
            font-size: 50px;
          }
        }
        
        @media (max-width: 600px) {
          .hero-section {
            padding-top: 22px;
            padding-bottom: 24px;
            width: 100%;
            overflow: hidden;
            box-sizing: border-box;
          }
          .hero-container {
            gap: 8px;
            padding-left: 24px;
            padding-right: 24px;
            width: 100%;
            max-width: 100vw;
            box-sizing: border-box;
          }
          .hero-title { 
            font-size: min(31px, 8vw);
            line-height: 1.12;
            letter-spacing: -1.5px;
            font-weight: 700;
            width: 100%;
            max-width: 100%;
            box-sizing: border-box;
            margin: 0 auto;
          }
          .hero-te { font-size: 17px; }
          .hero-eyebrow { font-size: 12px; }
          .hero-subtitle {
            font-size: 16px;
            line-height: 1.45;
            margin-top: 10px;
            max-width: 350px;
            margin-left: auto;
            margin-right: auto;
          }
          /* Mobile: text, then the pond demo, then both CTAs side by side (1 x 2, same size) */
          .hero-content { display: contents; }
          .hero-title { order: 1; }
          .hero-subtitle { order: 2; }
          .hero-visual { order: 3; }
          .hero-cta-group { order: 4; }
          .platform-stats { order: 5; }
          .hero-cta-group {
            flex-direction: row;
            flex-wrap: nowrap;
            width: 100%;
            max-width: 340px;
            margin-top: 8px;
            gap: 10px;
          }
          .hero-start-free,
          .play-store-badge-link {
            flex: 1 1 0;
            min-width: 0;
            width: 0;
            height: 52px;
            box-sizing: border-box;
          }
          .hero-start-free {
            padding: 0 8px;
            font-size: 16px;
            line-height: 1.2;
            text-align: center;
            border-radius: 10px;
          }
          .play-store-badge-link {
            justify-content: center;
            align-items: center;
          }
          .play-store-badge {
            height: 100%;
            width: 100%;
            object-fit: contain;
          }
          .hero-visual {
            padding: 0;
            margin-top: 10px;
          }

          .hero-img-combined {
            width: 100%;
            max-width: none;
            height: auto;
            display: block;
            object-fit: contain;
            margin: 0 auto;
            transform: none;
          }
          
          .platform-stats {
            display: grid;
            grid-template-columns: 1fr 1px 1fr;
            grid-template-rows: auto auto;
            gap: 24px 0;
            margin-top: 40px;
            padding: 0;
            width: 100%;
            max-width: 320px;
          }
          
          .stat-item {
            flex: none;
            width: 100%;
          }
          
          .stat-number {
            font-size: 22px;
          }
          
          .stat-divider {
            height: 100%;
            margin: 0 auto;
          }
          
          .stat-divider.hidden-mobile {
            display: none;
          }
        }

        @media (max-width: 380px) {
          .hero-container {
            padding-left: 20px;
            padding-right: 20px;
          }
        }

        /* Desktop: text on the left, pond demo card on the right. Mobile/tablet stay stacked. */
        @media (min-width: 969px) {
          .hero-section { padding-top: 64px; padding-bottom: 48px; }
          .hero-container {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            align-items: center;
            column-gap: 56px;
            row-gap: 40px;
            text-align: left;
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 32px;
          }
          .hero-content { align-items: flex-start; max-width: none; margin-bottom: 0; }
          .hero-title { text-align: left; font-size: clamp(40px, 4.6vw, 60px); }
          .hero-te { text-align: left; }
          .hero-subtitle { text-align: left; margin-left: 0; margin-right: 0; max-width: 520px; }
          .hero-cta-group { justify-content: flex-start; }
          .hero-visual { padding: 0; margin-top: 0; justify-content: flex-end; }
          .platform-stats { grid-column: 1 / -1; max-width: 1000px; margin-top: 8px; }
        }
      `}</style>
    </section>
    </HeroFocus>
  );
}
