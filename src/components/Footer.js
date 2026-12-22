"use client";
import Link from 'next/link';
import { L } from './LangProvider';

export default function Footer() {
  // On the homepage, smooth-scroll to the section. On other pages the element
  // doesn't exist, so let the browser follow the /#id link to the homepage.
  const handleScroll = (e, id) => {
    const element = document.getElementById(id);
    if (element) {
      e.preventDefault();
      e.stopPropagation();
      const yOffset = -80; // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
      
      // Forcefully clean the URL hash if it leaked through
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    }
  };
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <img src="/logo-white.png" alt="AquaRythu" width={144} height={48} loading="lazy" decoding="async" style={{ height: '48px', width: 'auto', marginBottom: '12px' }} />
            <p><L en="Shrimp farm management software for India." te="భారతదేశానికి రొయ్యల ఫార్మ్ నిర్వహణ సాఫ్ట్‌వేర్." /></p>
          </div>
          <div className="footer-links">
            <div className="link-group">
              <p className="link-group-title"><L en="Product" te="ఉత్పత్తి" /></p>
              <a href="/how-it-works"><L en="How It Works" te="ఎలా పనిచేస్తుంది" /></a>
              <a href="/pricing"><L en="Pricing" te="ధరలు" /></a>
              <a href="/fcr-calculator"><L en="FCR Calculator" te="FCR కాలిక్యులేటర్" /></a>
              <Link href="/#features" onClick={(e) => handleScroll(e, 'features')}><L en="Features" te="ఫీచర్లు" /></Link>
              <Link href="/#faq" onClick={(e) => handleScroll(e, 'faq')}><L en="FAQ" te="తరచుగా ప్రశ్నలు" /></Link>
            </div>
            <div className="link-group">
              <p className="link-group-title"><L en="Company" te="కంపెనీ" /></p>
              <a href="/about"><L en="About Us" te="మా గురించి" /></a>
              <a href="/contact"><L en="Contact" te="సంప్రదించండి" /></a>
              <a href="/privacy"><L en="Privacy Policy" te="గోప్యతా విధానం" /></a>
              <a href="/terms"><L en="Terms of Service" te="సేవా నిబంధనలు" /></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} AquaRythu Inc. <L en="All rights reserved." te="అన్ని హక్కులు రిజర్వ్ చేయబడ్డాయి." /></p>
        </div>
      </div>
      <style>{`
        .footer {
          background-color: var(--color-primary-strong);
          padding: 48px 0 24px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }

        .footer-content {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 40px;
          margin-bottom: 40px;
        }

        .footer-brand p {
          color: rgba(255, 255, 255, 0.95);
        }

        .footer-links {
          display: flex;
          gap: 80px;
        }

        .link-group-title {
          margin: 0 0 16px;
          font-weight: 600;
          color: #ffffff;
        }

        .link-group a {
          display: block;
          color: #ffffff;
          margin-bottom: 8px;
          text-underline-offset: 3px;
        }

        .link-group a:hover,
        .link-group a:focus-visible {
          text-decoration: underline;
        }

        .footer-bottom {
          text-align: center;
          color: rgba(255, 255, 255, 0.95);
          font-size: 0.85rem;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.2);
        }

        @media (max-width: 768px) {
          .footer {
            padding: 40px 0 24px;
          }
          .footer-content {
            flex-direction: column;
            gap: 32px;
          }
          .footer-links {
            flex-direction: column;
            gap: 32px;
          }
        }
      `}</style>
    </footer>
  );
}
