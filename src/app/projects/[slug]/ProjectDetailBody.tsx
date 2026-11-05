'use client';

import Link from 'next/link';
import OptimizedImage from '@/components/OptimizedImage';
import LightboxGallery from '@/components/LightboxGallery';
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, User, Briefcase } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { formatProjectDate } from '@/lib/dateUtils';
import { useTranslation } from '@/i18n/LanguageContext';
import { localizedField } from '@/i18n/projectText';
import RelatedProjectWrapper from './RelatedProjectWrapper';
import { Project as ProjectType } from '@/types/project';

export interface ProjectDetailData {
  title: string;
  description: string;
  titleId?: string;
  descriptionId?: string;
  contentId?: string;
  tags: string[];
  image?: string;
  gallery?: string[];
  content?: string;
  role?: string;
  client?: string;
  demoUrl?: string;
  githubUrl?: string;
  startDate?: string;
  endDate?: string;
  isOngoing?: boolean;
}

interface ProjectDetailBodyProps {
  project: ProjectDetailData;
  recommendedProjects: ProjectType[];
}

export default function ProjectDetailBody({ project, recommendedProjects }: ProjectDetailBodyProps) {
  const { t, locale } = useTranslation();

  // Pilih konten sesuai locale; fallback ke EN jika versi ID kosong
  const title = localizedField(locale, project.title, project.titleId);
  const description = localizedField(locale, project.description, project.descriptionId);
  const content = locale === 'id' ? (project.contentId || project.content) : project.content;

  return (
    <>
      {/* Dynamic Hero Section */}
      <section className="project-detail-hero">
        {project.image ? (
          <OptimizedImage
            src={project.image}
            alt={title}
            fill
            priority
            className="hero-image"
            style={{ objectFit: 'cover' }}
          />
        ) : (
          <div className="hero-image" style={{ background: 'linear-gradient(135deg, var(--bg-secondary), #2a1408)' }} />
        )}
        <div className="hero-overlay" />

        <div className="hero-content-wrapper">
          <div className="container">
            <Link href="/projects" className="back-link">
              <ArrowLeft size={18} />
              {t.project.backToArchive}
            </Link>
            <h1 className="project-title-large">{title}</h1>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              {project.tags.map((tag: string) => (
                <span key={tag} className="project-detail-tag" style={{
                  padding: '8px 20px',
                  backgroundColor: 'rgba(255,107,26,0.1)',
                  color: 'var(--accent-orange)',
                  borderRadius: '100px',
                  fontSize: '10px',
                  fontWeight: '700',
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  border: '1px solid rgba(255,107,26,0.2)'
                }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Study Content Section */}
      <section style={{ position: 'relative', zIndex: 5 }}>
        <div className="container">
          <div className="detail-grid">

            {/* Left Column: Narrative */}
            <div className="detail-main">
              <div className="section-label" style={{ marginBottom: '16px' }}>{t.project.background}</div>
              <h2 style={{ fontSize: '32px', marginBottom: '24px' }}>{t.project.overview}</h2>
              <p style={{ fontSize: '20px', lineHeight: '1.7', color: 'var(--text-primary)', marginBottom: '40px' }}>
                {description}
              </p>

              {content && (
                <div className="content-area">
                  <div className="section-label" style={{ marginBottom: '16px' }}>{t.project.deepDive}</div>
                  <div className="content-body">
                    {content}
                  </div>
                </div>
              )}

              {/* Enhanced Visual Gallery */}
              {project.gallery && project.gallery.length > 0 && (
                <div className="gallery-section" style={{ marginTop: '100px' }}>
                  <div className="section-label" style={{ marginBottom: '16px' }}>{t.project.showcase}</div>
                  <h2 style={{ fontSize: '32px', marginBottom: '40px' }}>{t.project.interfaceExploration}</h2>
                  <LightboxGallery images={project.gallery} title={title} />
                </div>
              )}
            </div>

            {/* Right Column: Metadata Sidebar */}
            <div className="detail-sidebar">
              <div className="sidebar-card" style={{
                backgroundColor: 'rgba(255,255,255,0.02)',
                padding: '40px',
                borderRadius: '24px',
                border: '1px solid var(--card-border)',
                backdropFilter: 'blur(10px)'
              }}>
                <h3 style={{ fontSize: '12px', letterSpacing: '3px', textTransform: 'uppercase', marginBottom: '40px', color: 'var(--text-muted)' }}>
                  {t.project.details}
                </h3>

                <div className="info-item" style={{ marginBottom: '32px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                  <div style={{ color: 'var(--accent-orange)' }}><Calendar size={24} /></div>
                  <div>
                    <div className="info-label" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{t.project.timeline}</div>
                    <div className="info-value" style={{ fontSize: '16px', fontWeight: '600' }}>{formatProjectDate(project.startDate, project.endDate, project.isOngoing, locale)}</div>
                  </div>
                </div>

                {project.role && (
                  <div className="info-item" style={{ marginBottom: '32px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--accent-orange)' }}><Briefcase size={24} /></div>
                    <div>
                      <div className="info-label" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{t.project.role}</div>
                      <div className="info-value" style={{ fontSize: '16px', fontWeight: '600' }}>{project.role}</div>
                    </div>
                  </div>
                )}

                {project.client && (
                  <div className="info-item" style={{ marginBottom: '48px', display: 'flex', gap: '20px', alignItems: 'center' }}>
                    <div style={{ color: 'var(--accent-orange)' }}><User size={24} /></div>
                    <div>
                      <div className="info-label" style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '4px' }}>{t.project.client}</div>
                      <div className="info-value" style={{ fontSize: '16px', fontWeight: '600' }}>{project.client}</div>
                    </div>
                  </div>
                )}

                <div className="detail-action-buttons" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {project.demoUrl && (
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                      <span className="btn-inner-text">{t.project.livePreview}</span>
                      <span className="btn-inner-icon"><ExternalLink size={18} /></span>
                    </a>
                  )}
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center' }}>
                      <span className="btn-inner-text">{t.project.sourceCode}</span>
                      <span className="btn-inner-icon"><FaGithub size={20} /></span>
                    </a>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Continue Exploring Section */}
      {recommendedProjects.length > 0 && (
        <section style={{ padding: '120px 0', borderTop: '1px solid var(--card-border)', marginTop: '100px' }}>
          <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
              <div>
                <div className="section-label" style={{ marginBottom: '16px' }}>{t.project.nextSteps}</div>
                <h2 style={{ fontSize: 'clamp(32px, 4vw, 48px)', fontWeight: '800' }}>{t.project.continueExploring}</h2>
              </div>
              <Link href="/projects" className="btn-text" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                color: 'var(--text-muted)',
                fontSize: '14px',
                fontWeight: '600'
              }}>
                {t.project.viewFullArchive} <ArrowRight size={16} />
              </Link>
            </div>

            <RelatedProjectWrapper projects={recommendedProjects} />
          </div>
        </section>
      )}
    </>
  );
}
