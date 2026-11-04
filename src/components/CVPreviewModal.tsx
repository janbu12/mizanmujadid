"use client";

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Download } from 'lucide-react';
import { useTranslation } from '@/i18n/LanguageContext';

interface CVPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  cvUrl: string | null;
  fileName?: string;
}

export default function CVPreviewModal({ isOpen, onClose, cvUrl, fileName }: CVPreviewModalProps) {
  const { t } = useTranslation();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') return null;

  return createPortal(
    <>
      {/* Overlay - menutup seluruh halaman */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(0, 0, 0, 0.9)',
          backdropFilter: 'blur(8px)',
          zIndex: 99999,
        }}
        onClick={onClose}
      />

      {/* Modal box */}
      <div
        style={{
          position: 'fixed',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          backgroundColor: 'var(--bg-secondary, #111)',
          borderRadius: '16px',
          width: 'calc(100vw - 48px)',
          maxWidth: '900px',
          height: 'calc(100vh - 80px)',
          maxHeight: '85vh',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '0 25px 60px rgba(0, 0, 0, 0.6)',
          border: '1px solid var(--card-border, rgba(255,255,255,0.1))',
          zIndex: 100000,
          fontFamily: 'var(--font-body, sans-serif)',
        }}
        onClick={(e: React.MouseEvent) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '16px 24px',
            borderBottom: '1px solid var(--card-border, rgba(255,255,255,0.1))',
            backgroundColor: 'var(--bg-secondary, #111)',
            flexShrink: 0,
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-heading, sans-serif)',
              fontSize: '16px',
              fontWeight: 700,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              color: 'var(--text-primary, #fff)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <FileText size={18} color="var(--accent-orange, #ff6600)" />
            {t.common.previewCV}
            {fileName && (
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 400,
                  letterSpacing: 0,
                  textTransform: 'none',
                  color: 'var(--text-muted, #888)',
                  fontFamily: 'var(--font-body, sans-serif)',
                }}
              >
                — {fileName}
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              border: '1px solid var(--card-border, rgba(255,255,255,0.1))',
              backgroundColor: 'transparent',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted, #888)',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-orange, #ff6600)';
              e.currentTarget.style.color = 'var(--accent-orange, #ff6600)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--card-border, rgba(255,255,255,0.1))';
              e.currentTarget.style.color = 'var(--text-muted, #888)';
            }}
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* PDF Viewer */}
        <div
          style={{
            flex: 1,
            overflow: 'hidden',
            backgroundColor: '#2a2a2e',
            minHeight: 0,
          }}
        >
          {cvUrl ? (
            <embed
              src={cvUrl}
              type="application/pdf"
              style={{
                width: '100%',
                height: '100%',
                display: 'block',
              }}
            />
          ) : null}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: '14px 24px',
            borderTop: '1px solid var(--card-border, rgba(255,255,255,0.1))',
            backgroundColor: 'var(--bg-secondary, #111)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            flexShrink: 0,
            width: '100%',
            boxSizing: 'border-box',
          }}
        >
          <a
            href={cvUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              color: 'var(--text-muted, #888)',
              textDecoration: 'underline',
              textUnderlineOffset: '3px',
            }}
          >
            <Download size={13} />
            {t.common.openInNewTab}
          </a>
          <button
            onClick={onClose}
            className="btn btn-primary"
            style={{ padding: '0', minHeight: '40px' }}
          >
            <span className="btn-inner-text" style={{ padding: '10px 28px' }}>{t.common.close}</span>
          </button>
        </div>
      </div>
    </>,
    document.body
  );
}
