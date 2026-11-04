"use client";

import { useState } from 'react';
import { Download } from 'lucide-react';
import CVPreviewModal from './CVPreviewModal';

interface CVPreviewButtonProps {
  cvUrl: string | null;
  className?: string;
  label?: string;
  variant?: 'accent' | 'outline' | 'primary';
}

export default function CVPreviewButton({ cvUrl, className, label = 'Preview CV', variant = 'outline' }: CVPreviewButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!cvUrl) return null;

  // Ambil nama file dari URL (bagian terakhir sebelum query)
  const fileName = cvUrl.split('/').pop()?.split('?')[0];

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`btn btn-${variant} ${className || ''}`}
        style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', width: 'fit-content' }}
      >
        <span className="btn-inner-text" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Download size={14} /> {label}
        </span>
      </button>
      <CVPreviewModal isOpen={isOpen} onClose={() => setIsOpen(false)} cvUrl={cvUrl} fileName={fileName} />
    </>
  );
}
