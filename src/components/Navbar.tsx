"use client";

import Link from 'next/link';
import { useTranslation } from '@/i18n/LanguageContext';
import MagneticWrapper from './MagneticWrapper';
import { Locale } from '@/i18n/dictionaries';

export function LanguageToggle() {
  const { locale, setLocale } = useTranslation();

  const options: Locale[] = ['en', 'id'];

  return (
    <div className="lang-toggle" role="group" aria-label="Language / Bahasa">
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          className={locale === option ? 'active' : ''}
          aria-pressed={locale === option}
        >
          {option.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Navbar() {
  const { t } = useTranslation();

  return (
    <nav className="navbar" id="navbar">
      <div className="container nav-container">
        <Link href="/" className="logo">
          MIZ<span className="dot">.</span>
        </Link>
        <div className="nav-links">
          <Link href="/">{t.nav.home}</Link>
          <Link href="/#about">{t.nav.about}</Link>
          <Link href="/#services">{t.nav.services}</Link>
          <Link href="/projects">{t.nav.works}</Link>
        </div>
        <div className="nav-actions">
          <LanguageToggle />
          <MagneticWrapper pullFactor={0.2}>
            <Link href="/#contact" className="btn btn-primary" style={{ backgroundColor: '#fff', color: '#000' }}>
              <span className="btn-inner-text">{t.nav.contactMe}</span>
            </Link>
          </MagneticWrapper>
        </div>
      </div>
    </nav>
  );
}
