"use client";

import { useTranslation } from '@/i18n/LanguageContext';

export default function ProjectsHero({ count, tags }: { count: number; tags: string[] }) {
  const { t } = useTranslation();

  return (
    <section className="projects-hero">
      {/* Background Accent */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '500px',
        height: '500px',
        background: 'radial-gradient(circle, rgba(255,107,26,0.08) 0%, transparent 70%)',
        zIndex: 0
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="section-label">
          {t.projects.archiveLabel.replace('{count}', String(count))}
        </div>

        <h1 className="projects-title">
          {t.projects.titlePart1}<span className="text-orange">{t.projects.titleHighlighted1}</span>{t.projects.titleMiddle}<span className="text-orange">{t.projects.titleHighlighted2}</span>
        </h1>

        <div className="projects-tags-container">
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(16px, 2vw, 18px)', maxWidth: '500px', lineHeight: '1.6', marginBottom: '8px' }}>
            {t.projects.paragraph}
          </p>

          <div style={{
            display: 'flex',
            gap: '8px',
            width: '100%',
            overflowX: 'auto',
            paddingBottom: '15px',
            paddingRight: '20px',
            msOverflowStyle: 'none',
            scrollbarWidth: 'none'
          }} className="hide-scrollbar">
            {tags.map(tag => (
              <span key={tag} style={{
                fontSize: '10px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                color: 'var(--text-muted)',
                padding: '8px 16px',
                border: '1px solid var(--card-border)',
                borderRadius: '100px',
                whiteSpace: 'nowrap',
                flexShrink: 0
              }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
