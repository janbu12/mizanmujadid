"use client";

import Link from 'next/link';
import { ArrowRight, Target, Calendar } from 'lucide-react';
import OptimizedImage from './OptimizedImage';
import { formatProjectDate } from '@/lib/dateUtils';
import { Project } from '@/types/project';
import { useTranslation } from '@/i18n/LanguageContext';
import { localizedField } from '@/i18n/projectText';

export function WorksSection({ portfolioData }: { portfolioData: Project[] }) {
  const { t, locale } = useTranslation();

  return (
    <section className="section" id="works">
      <div className="container">
        <div className="section-label reveal">{t.works.label}</div>
        <div className="split-header reveal delay-1">
          <div className="split-header-left">
            <h2>{t.works.heading}</h2>
          </div>
          <div className="split-header-right">
            <p>{t.works.paragraph}</p>
            <Link href="/projects" className="btn btn-outline">
              <span className="btn-inner-text">{t.works.viewMyWork}</span>
              <span className="btn-inner-icon"><ArrowRight size={16} /></span>
            </Link>
          </div>
        </div>

        <div className="works-list">
          {portfolioData.map((work) => (
            <div className="work-item reveal delay-1" key={work.id}>
              <div className="work-info">
                <div className="work-logo">
                  <span className="icon"><Target size={16} /></span> {t.works.portfolioBrand}
                </div>
                <div className="work-duration" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: 'var(--accent-orange)', fontWeight: 600, marginBottom: '8px' }}>
                  <Calendar size={14} />
                  {formatProjectDate(work.startDate, work.endDate, work.isOngoing, locale)}
                  {work.isOngoing && <span className="status-badge" style={{ backgroundColor: 'var(--accent-orange)', color: '#000', padding: '2px 8px', borderRadius: '4px', fontSize: '10px' }}>{t.common.ongoing}</span>}
                </div>
                <h3>{localizedField(locale, work.title, work.titleId)}</h3>
                <p>{localizedField(locale, work.description, work.descriptionId)}</p>
                <div className="work-tags">
                  {work.tags?.map((tag: string, i: number) => (
                    <span key={i} className="work-tag">{tag}</span>
                  ))}
                </div>
                <div>
                  <Link href={`/projects/${work.slug}`} className="btn btn-outline">
                    <span className="btn-inner-text">{t.works.viewCaseStudy}</span>
                    <span className="btn-inner-icon"><ArrowRight size={16} /></span>
                  </Link>
                </div>
              </div>
              <div className="work-image-container" style={{ padding: 0, position: 'relative', overflow: 'hidden', borderRadius: '0 12px 12px 0' }}>
                {work.image ? (
                   <OptimizedImage
                    src={work.image}
                    alt={work.titleId || work.title}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    quality={90}
                  />
                ) : (
                  <div className="work-image-mock" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
                    <div className="mockup-header"><div className="mockup-dot" /><div className="mockup-dot" /><div className="mockup-dot" /></div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
