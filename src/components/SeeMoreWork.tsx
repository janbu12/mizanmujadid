"use client";

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext';

export default function SeeMoreWork() {
  const { t } = useTranslation();

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '80px' }}>
      <Link href="/projects" className="btn btn-outline">
        <span className="btn-inner-text">{t.works.seeMoreWork}</span>
        <span className="btn-inner-icon"><ArrowRight size={16} /></span>
      </Link>
    </div>
  );
}
