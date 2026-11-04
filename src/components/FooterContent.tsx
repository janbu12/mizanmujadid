"use client";

import Link from 'next/link';
import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';
import { useTranslation } from '@/i18n/LanguageContext';
import CVPreviewButton from './CVPreviewButton';

export default function FooterContent({ cvUrl }: { cvUrl: string | null }) {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top reveal">
          <div className="footer-brand">
            <Link href="/" className="logo">MIZ<span className="dot">.</span></Link>
            <p>{t.footer.description}</p>
          </div>
          <div className="footer-links">
            <div className="footer-col">
              <h4>{t.footer.explore}</h4>
              <ul>
                <li><Link href="/#about">{t.footer.aboutMe}</Link></li>
                <li><Link href="/projects">{t.footer.myWorks}</Link></li>
                <li><Link href="/#why">{t.footer.whyMe}</Link></li>
                <li><Link href="/#services">{t.footer.myServices}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t.footer.services}</h4>
              <ul>
                <li><Link href="/#services">{t.footer.webDevelopment}</Link></li>
                <li><Link href="/#services">{t.footer.mobileApp}</Link></li>
                <li><Link href="/#services">{t.footer.desktopApplications}</Link></li>
                <li><Link href="/#services">{t.footer.apiBackend}</Link></li>
                <li><Link href="/#services">{t.footer.fullstackSolutions}</Link></li>
                <li><Link href="/#services">{t.footer.qaMaintenance}</Link></li>
              </ul>
            </div>
            <div className="footer-col">
              <h4>{t.footer.contactMe}</h4>
              <ul>
                <li><a href="mailto:mizanmujadid2436@gmail.com">{t.footer.email}: mizanmujadid2436@gmail.com</a></li>
                <li><a href="https://wa.me/6281294815544" target="_blank" rel="noopener noreferrer">{t.footer.whatsapp}: +62 812 9481 5544</a></li>
              </ul>
              <h4 style={{ marginTop: '32px' }}>{t.footer.previewCV}</h4>
              {cvUrl ? (
                <CVPreviewButton cvUrl={cvUrl} variant='primary' />
              ) : (
                <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>{t.footer.cvComingSoon}</span>
              )}
              <h4 style={{ marginTop: '32px' }}>{t.footer.followMe}</h4>
              <div style={{ display: 'flex', gap: '16px' }}>
                <a href="https://www.linkedin.com/in/mizan-mujadid" target="_blank" rel="noopener noreferrer"><FaLinkedin size={20} /></a>
                <a href="https://github.com/janbu12" target="_blank" rel="noopener noreferrer"><FaGithub size={20} /></a>
                <a href="https://www.instagram.com/_mznm" target="_blank" rel="noopener noreferrer"><FaInstagram size={20} /></a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-huge-text reveal delay-1">
          MIZAN
        </div>

        <div className="footer-bottom">
          &copy; {new Date().getFullYear()} - Muhammad Mizan Al Mujadid | {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
