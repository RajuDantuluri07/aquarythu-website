import { APP_URL, WHATSAPP_URL } from '@/lib/site';
import { L } from './LangProvider';

// Closing call-to-action band, shown on the homepage between FAQ and footer.
export default function CtaBand() {
  return (
    <section className="cta-band" aria-labelledby="cta-title">
      <div className="container cta-inner">
        <h2 id="cta-title"><L en="Start your next crop with clear records" te="మీ తదుపరి పంటను స్పష్టమైన రికార్డులతో మొదలుపెట్టండి" /></h2>
        <p className="cta-sub">
          <L en="Free for 1 farm and 2 ponds. Works offline at the pond. Available in 8 Indian languages." te="1 ఫార్మ్, 2 చెరువులకు ఉచితం. చెరువు దగ్గర ఇంటర్నెట్ లేకపోయినా పనిచేస్తుంది. 8 భారతీయ భాషల్లో లభ్యం." />
        </p>
        <div className="cta-actions">
          <a href={`${APP_URL}login`} className="cta-primary"><L en="Start free" te="ఉచితంగా ప్రారంభించండి" /></a>
          <a
            href="https://play.google.com/store/apps/details?id=com.aquarythu.app&hl=en_IN"
            className="cta-play"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src="/google-play-badge.png" alt="Get it on Google Play" width={162} height={48} loading="lazy" />
          </a>
        </div>
        <a href={WHATSAPP_URL} className="cta-wa" target="_blank" rel="noopener noreferrer">
          <L en="Questions? Chat with us on WhatsApp" te="ప్రశ్నలున్నాయా? WhatsAppలో మాతో మాట్లాడండి" />
        </a>
      </div>

      <style>{`
        .cta-band { background: linear-gradient(135deg, #0B1B33 0%, #0A4A8A 100%); padding: 72px 0; font-family: var(--font-main); }
        .cta-inner { text-align: center; }
        .cta-band h2 { margin: 0; font-size: 36px; font-weight: 600; letter-spacing: -0.5px; color: #fff; }
        .cta-sub { margin: 14px auto 0; max-width: 540px; font-size: 18px; line-height: 28px; color: rgba(255,255,255,0.85); }
        .cta-te { margin: 8px 0 0; font-size: 16px; color: #8FD0FF; }
        .cta-actions { margin-top: 28px; display: flex; justify-content: center; align-items: center; gap: 16px; flex-wrap: wrap; }
        .cta-primary { display: inline-flex; align-items: center; justify-content: center; height: 56px; padding: 0 36px; border-radius: 12px; background: #fff; color: #0B1B33; font-size: 18px; font-weight: 600; transition: transform 0.2s ease; }
        .cta-primary:hover { transform: translateY(-2px); }
        .cta-play { display: inline-flex; transition: transform 0.2s ease; }
        .cta-play:hover { transform: translateY(-2px); }
        .cta-play img { height: 56px; width: auto; display: block; }
        .cta-wa { display: inline-block; margin-top: 22px; font-size: 16px; font-weight: 600; color: #7CE3A6; }
        .cta-wa:hover { text-decoration: underline; }
        @media (max-width: 600px) {
          .cta-band { padding: 52px 0; }
          .cta-band h2 { font-size: 26px; }
          .cta-sub { font-size: 16px; line-height: 24px; }
          .cta-actions { flex-direction: column; }
          .cta-primary { width: 100%; max-width: 280px; }
        }
      `}</style>
    </section>
  );
}
