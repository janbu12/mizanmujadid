'use client';

import { useRef, useEffect, useState } from 'react';
import { ArrowUpRight, Calendar } from 'lucide-react';
import { formatProjectDate } from '@/lib/dateUtils';
import { Project as ProjectType } from '@/types/project';
import Link from 'next/link';
import OptimizedImage from './OptimizedImage';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '@/i18n/LanguageContext';
import { localizedField } from '@/i18n/projectText';

interface ProjectCardProps {
  project: ProjectType;
  isActive: boolean;
  onToggle: () => void;
  showDescription?: boolean;
  showTags?: boolean;
}

export default function ProjectCard({ 
  project, 
  isActive, 
  onToggle, 
  showDescription = true,
  showTags = true 
}: ProjectCardProps) {
  const lastInteractionTime = useRef(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const { t, locale } = useTranslation();

  // Gunakan useEffect untuk mendeteksi layar setelah mount
  // Ini mencegah Hydration Mismatch
  useEffect(() => {
    const checkIsDesktop = () => {
      setIsDesktop(window.innerWidth > 768);
    };
    
    checkIsDesktop();
    window.addEventListener('resize', checkIsDesktop);
    return () => window.removeEventListener('resize', checkIsDesktop);
  }, []);
  
  const handleInteraction = (e: React.PointerEvent | React.MouseEvent) => {
    if (window.innerWidth <= 768) {
      const now = Date.now();
      if (now - lastInteractionTime.current < 300) return;
      
      e.preventDefault();
      e.stopPropagation();
      
      lastInteractionTime.current = now;
      onToggle();
    }
  };

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`gallery-item ${isActive ? 'mobile-active' : ''}`}
      onPointerDown={handleInteraction}
      onClick={(e) => {
        if (window.innerWidth <= 768) {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      style={{ touchAction: 'pan-y' }}
    >
      <div className="gallery-image-wrapper">
        {project.image ? (
          <OptimizedImage
            src={project.image}
            alt={project.titleId || project.title}
            fill
            className="gallery-image"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            quality={85}
          />
        ) : (
          <div className="gallery-placeholder">{t.card.noImage}</div>
        )}
        
        <div className="gallery-overlay">
          <AnimatePresence mode="wait">
            {(isActive || isDesktop) && (
              <motion.div 
                key="content"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.3 }}
                className="gallery-content"
              >
                {showTags && (
                  <div 
                    className="gallery-tags" 
                    onPointerDown={(e) => e.stopPropagation()} 
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.tags?.map((tag: string) => (
                      <span key={tag} className="gallery-tag">{tag}</span>
                    ))}
                  </div>
                )}
                <h3 className="gallery-title">{localizedField(locale, project.title, project.titleId)}</h3>
                <div className="gallery-duration" style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--accent-orange)', marginBottom: '12px', fontWeight: 600 }}>
                  <Calendar size={12} />
                  {formatProjectDate(project.startDate, project.endDate, project.isOngoing, locale)}
                  {project.isOngoing && <span style={{ backgroundColor: 'var(--accent-orange)', color: '#000', padding: '1px 6px', borderRadius: '3px', fontSize: '9px' }}>{t.common.ongoing}</span>}
                </div>
                {showDescription && <p className="gallery-desc">{localizedField(locale, project.description, project.descriptionId)}</p>}
                
                <div className="gallery-link-container" onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>
                  <Link href={`/projects/${project.slug}`} className="gallery-link">
                    {t.card.viewProject} <ArrowUpRight size={18} className="arrow" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
