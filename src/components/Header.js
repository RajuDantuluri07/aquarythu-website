"use client";
import { useState } from 'react';
import Link from 'next/link';
import LangSwitch from './LangSwitch';
import { L } from './LangProvider';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="container header-container">
        <Link href="/" className="logo" onClick={closeMenu}>
          <img src="/logo.png" alt="AquaRythu" width={160} height={48} />
        </Link>

        <nav className="header-nav" aria-label="Main navigation">
          <Link href="/how-it-works"><L en="How It Works" te="ఎలా పనిచేస్తుంది" /></Link>
          <Link href="/#features"><L en="Features" te="ఫీచర్లు" /></Link>
          <Link href="/pricing"><L en="Pricing" te="ధరలు" /></Link>
          <Link href="/about"><L en="About" te="మా గురించి" /></Link>
          <Link href="/contact"><L en="Contact" te="సంప్రదించండి" /></Link>
        </nav>

        <div className="header-actions">
          <a href="https://app.aquarythu.com/login" className="header-login"><L en="Log in" te="లాగిన్" /></a>
          <LangSwitch />
          <button
            type="button"
            className="mobile-menu-btn"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOpen ? (
                <path d="M6 6l12 12M6 18L18 6" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Mobile navigation">
          <div className="container mobile-nav-inner">
            <Link href="/how-it-works" onClick={closeMenu}><L en="How It Works" te="ఎలా పనిచేస్తుంది" /></Link>
            <Link href="/#features" onClick={closeMenu}><L en="Features" te="ఫీచర్లు" /></Link>
            <Link href="/pricing" onClick={closeMenu}><L en="Pricing" te="ధరలు" /></Link>
            <Link href="/about" onClick={closeMenu}><L en="About" te="మా గురించి" /></Link>
            <Link href="/contact" onClick={closeMenu}><L en="Contact" te="సంప్రదించండి" /></Link>
            <a href="https://app.aquarythu.com/login" onClick={closeMenu}><L en="Log in" te="లాగిన్" /></a>
          </div>
        </nav>
      )}

      <style>{`
        .header {
          background-color: #ffffff;
          padding: 12px 0;
          position: sticky;
          top: 0;
          z-index: 100;
          border-bottom: 1px solid rgba(0, 0, 0, 0.06);
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }

        .header-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          position: relative;
        }

        .logo {
          display: flex;
          align-items: center;
        }

        .logo img {
          height: 48px;
          width: auto;
        }

        .header-nav {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .header-nav a {
          font-family: var(--font-main);
          font-size: 15px;
          font-weight: 500;
          color: #52647A;
          white-space: nowrap;
          transition: color 0.2s ease;
        }

        .header-nav a:hover,
        .header-nav a:focus-visible {
          color: #0B1B33;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .header-login {
          white-space: nowrap;
          font-family: var(--font-main);
          font-size: 15px;
          font-weight: 600;
          color: #0B1B33;
          padding: 10px 14px;
          border-radius: 10px;
          transition: color 0.2s ease;
        }

        .header-login:hover {
          color: #017FE3;
        }

        .header-cta {
          white-space: nowrap;
          font-family: var(--font-main);
          font-size: 15px;
          font-weight: 600;
          color: #ffffff;
          background: var(--color-primary);
          padding: 10px 18px;
          border-radius: 10px;
          transition: background 0.2s ease;
        }

        .header-cta:hover {
          background: var(--color-primary-hover);
        }

        .mobile-nav-inner a.mobile-cta {
          background: var(--color-primary);
          color: #ffffff;
          text-align: center;
          border-radius: 10px;
          margin-top: 8px;
          font-weight: 600;
        }

        .mobile-menu-btn {
          display: none;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: 1px solid var(--color-border);
          border-radius: 8px;
          padding: 6px;
          color: #0B1B33;
          cursor: pointer;
        }

        .mobile-nav {
          display: none;
          background: #ffffff;
          border-top: 1px solid rgba(0, 0, 0, 0.06);
          padding: 12px 0 16px;
        }

        .mobile-nav-inner {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .mobile-nav-inner a {
          font-family: var(--font-main);
          font-size: 16px;
          font-weight: 500;
          color: #0B1B33;
          padding: 10px 4px;
          border-bottom: 1px solid #f1f5f9;
        }

        .mobile-nav-inner a:last-child {
          border-bottom: none;
        }

        @media (max-width: 960px) {
          .header-nav {
            display: none;
          }
          .mobile-menu-btn {
            display: inline-flex;
          }
          .mobile-nav {
            display: block;
          }
        }

        @media (max-width: 768px) {
          .header {
            padding: 8px 0;
          }
          .header-actions {
            margin-left: auto;
            gap: 6px;
          }
          .header-login {
            padding: 8px 8px;
            font-size: 14px;
          }
          .header-cta {
            padding: 8px 14px;
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .header-login {
            display: none;
          }
          .logo img {
            height: 32px;
          }
        }
      `}</style>
    </header>
  );
}
