"use client";

import Link from 'next/link';
import { ArrowRight, Code, Zap, Target, Layers, Sparkles, Globe, Smartphone, Monitor, ShieldCheck, TrendingUp, CheckCircle } from 'lucide-react';
import ContactForm from '@/components/ContactForm';
import CVPreviewButton from '@/components/CVPreviewButton';
import { useTranslation } from '@/i18n/LanguageContext';
import { CV as CVType } from '@/types/cv';

export function Hero({ cv }: { cv: CVType | null }) {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-layout">
        <div className="hero-side-mockup reveal delay-3 left">
          <div className="mockup-header"><div className="mockup-dot" /><div className="mockup-dot" /><div className="mockup-dot" /></div>
          <div className="mockup-body" style={{ background: 'var(--bg-secondary)', padding: '16px', overflow: 'hidden' }}>
            <pre style={{ margin: 0, color: 'var(--text-muted)', fontSize: '8px', fontFamily: 'monospace', lineHeight: 1.4, textAlign: 'left' }}>
              <span style={{ color: '#c678dd' }}>import</span> Fastify <span style={{ color: '#c678dd' }}>from</span> <span style={{ color: '#98c379' }}>&#39;fastify&#39;</span>;<br />
              <span style={{ color: '#c678dd' }}>import</span> jwt <span style={{ color: '#c678dd' }}>from</span> <span style={{ color: '#98c379' }}>&#39;@fastify/jwt&#39;</span>;<br />
              <span style={{ color: '#c678dd' }}>import</span> cors <span style={{ color: '#c678dd' }}>from</span> <span style={{ color: '#98c379' }}>&#39;@fastify/cors&#39;</span>;<br />
              <br />
              <span style={{ color: '#c678dd' }}>const</span> app = <span style={{ color: '#61afef' }}>Fastify</span>({'{'} logger: <span style={{ color: '#d19a66' }}>true</span> {'}'});<br />
              app.<span style={{ color: '#61afef' }}>register</span>(cors, {'{'} origin: <span style={{ color: '#98c379' }}>&#39;*&#39;</span> {'}'});<br />
              app.<span style={{ color: '#61afef' }}>register</span>(jwt, {'{'} secret: process.env.<span style={{ color: '#e06c75' }}>JWT_SECRET</span> {'}'});<br />
              <br />
              app.<span style={{ color: '#61afef' }}>addHook</span>(<span style={{ color: '#98c379' }}>&#39;onRequest&#39;</span>, <span style={{ color: '#c678dd' }}>async</span> (req, reply) =&gt; {'{'}<br />
              &nbsp;&nbsp;<span style={{ color: '#c678dd' }}>try</span> {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#c678dd' }}>await</span> req.<span style={{ color: '#61afef' }}>jwtVerify</span>();<br />
              &nbsp;&nbsp;{'}'} <span style={{ color: '#c678dd' }}>catch</span> (err) {'{'}<br />
              &nbsp;&nbsp;&nbsp;&nbsp;reply.<span style={{ color: '#61afef' }}>send</span>(err);<br />
              &nbsp;&nbsp;{'}'}<br />
              {'}'});<br />
              <br />
              app.<span style={{ color: '#61afef' }}>post</span>(<span style={{ color: '#98c379' }}>&#39;/upload&#39;</span>, {'{'}<br />
              &nbsp;&nbsp;schema: {'{'} body: {'{'} type: <span style={{ color: '#98c379' }}>&#39;object&#39;</span>, properties: {'{'} file: {'{'} type: <span style={{ color: '#98c379' }}>&#39;string&#39;</span> {'}'} {'}'} {'}'} {'}'}<br />
              {'}'}, <span style={{ color: '#c678dd' }}>async</span> (req, reply) =&gt; {'{'}<br />
              &nbsp;&nbsp;<span style={{ color: '#c678dd' }}>const</span> fileId = <span style={{ color: '#c678dd' }}>await</span> <span style={{ color: '#61afef' }}>processFile</span>(req.body.file);<br />
              &nbsp;&nbsp;<span style={{ color: '#c678dd' }}>return</span> {'{'} success: <span style={{ color: '#d19a66' }}>true</span>, fileId {'}'};<br />
              {'}'});
            </pre>
          </div>
        </div>

        <div className="hero-content">
          <h1 className="reveal">
            {t.hero.titleA}<br />
            <span className="text-orange">{t.hero.titleB}</span>
          </h1>
          <p className="reveal delay-1">{t.hero.greeting}</p>
          <div className="hero-ctas reveal delay-2"  style={{marginBottom: '32px'}}>
            <Link href="/#contact" className="btn btn-primary">
              <span className="btn-inner-text">{t.hero.startAProject}</span>
              <span className="btn-inner-icon"><ArrowRight size={16} /></span>
            </Link>
            <Link href="/projects" className="btn btn-outline">
              <span className="btn-inner-text">{t.hero.viewMyWork}</span>
              <span className="btn-inner-icon"><ArrowRight size={16} /></span>
            </Link>
          </div>
          <div className="hero-ctas reveal delay-2">
            {cv && (
              <CVPreviewButton cvUrl={cv.url} variant="accent" />
            )}
          </div>
        </div>

        <div className="hero-side-mockup reveal delay-3 right">
          <div className="mockup-header"><div className="mockup-dot" /><div className="mockup-dot" /><div className="mockup-dot" /></div>
          <div className="mockup-body" style={{ background: 'var(--bg-secondary)', padding: '16px', overflow: 'hidden' }}>
            <pre style={{ margin: 0, color: 'var(--text-muted)', fontSize: '8px', fontFamily: 'monospace', lineHeight: 1.4, textAlign: 'left' }}>
              <span style={{ color: '#e06c75' }}>version:</span> <span style={{ color: '#98c379' }}>&#39;3.8&#39;</span><br />
              <span style={{ color: '#e06c75' }}>services:</span><br />
              &nbsp;&nbsp;<span style={{ color: '#e06c75' }}>nginx:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>image:</span> <span style={{ color: '#98c379' }}>nginx:alpine</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>ports:</span> [<span style={{ color: '#98c379' }}>&quot;80:80&quot;</span>, <span style={{ color: '#98c379' }}>&quot;443:443&quot;</span>]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>volumes:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- <span style={{ color: '#98c379' }}>./nginx.conf:/etc/nginx/nginx.conf</span><br />
              <br />
              &nbsp;&nbsp;<span style={{ color: '#e06c75' }}>postgres:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>image:</span> <span style={{ color: '#98c379' }}>postgres:15-alpine</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>environment:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#d19a66' }}>POSTGRES_USER:</span> <span style={{ color: '#abb2bf' }}>${'{'}DB_USER{'}'}</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#d19a66' }}>POSTGRES_PASSWORD:</span> <span style={{ color: '#abb2bf' }}>${'{'}DB_PASS{'}'}</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>volumes:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- <span style={{ color: '#98c379' }}>pgdata:/var/lib/postgresql/data</span><br />
              <br />
              &nbsp;&nbsp;<span style={{ color: '#e06c75' }}>minio:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>image:</span> <span style={{ color: '#98c379' }}>minio/minio</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>command:</span> <span style={{ color: '#98c379' }}>server /data --console-address &quot;:9001&quot;</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>environment:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#d19a66' }}>MINIO_ROOT_USER:</span> <span style={{ color: '#abb2bf' }}>${'{'}S3_USER{'}'}</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#d19a66' }}>MINIO_ROOT_PASSWORD:</span> <span style={{ color: '#abb2bf' }}>${'{'}S3_PASS{'}'}</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span style={{ color: '#e06c75' }}>volumes:</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- <span style={{ color: '#98c379' }}>s3data:/data</span><br />
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutSection({ cv }: { cv: CVType | null }) {
  const { t } = useTranslation();

  return (
    <section className="section bg-secondary" id="about">
      <div className="container">
        <div className="section-label reveal">{t.about.label}</div>
        <div className="split-header reveal delay-1 about-header">
          <div className="split-header-left about-profile-row">
            <div className="profile-image-container">
              <img src="/profile.jpg" alt="Muhammad Mizan Al Mujadid" />
            </div>
            <h2>{t.about.heading}</h2>
          </div>
          <div className="split-header-right">
            <p>{t.about.paragraph}</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link href="/#contact" className="btn btn-outline">
                <span className="btn-inner-text">{t.about.contactMe}</span>
                <span className="btn-inner-icon"><ArrowRight size={16} /></span>
              </Link>
              {cv && (
                <CVPreviewButton cvUrl={cv.url} variant='primary' />
              )}
            </div>
          </div>
        </div>

        <div className="process-cards reveal delay-2">
          <div className="process-card">
            <div className="process-card-header">{t.about.card1Title}</div>
            <div className="process-card-body">
              <p>{t.about.card1Body}</p>
              <div className="process-graphic">
                <div className="graphic-overlay"><TrendingUp size={48} /></div>
              </div>
            </div>
          </div>
          <div className="process-card" style={{ borderColor: 'var(--accent-orange)' }}>
            <div className="process-card-header" style={{ backgroundColor: 'var(--accent-orange)', color: '#000' }}>{t.about.card2Title}</div>
            <div className="process-card-body">
              <p>{t.about.card2Body}</p>
              <div className="process-graphic">
                <div className="graphic-overlay"><Layers size={48} /></div>
              </div>
            </div>
          </div>
          <div className="process-card">
            <div className="process-card-header">{t.about.card3Title}</div>
            <div className="process-card-body">
              <p>{t.about.card3Body}</p>
              <div className="process-graphic">
                <div className="graphic-overlay"><CheckCircle size={48} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection() {
  const { t } = useTranslation();

  return (
    <section className="section bg-secondary" id="services">
      <div className="container">
        <div className="section-label reveal">{t.services.label}</div>
        <div className="split-header reveal delay-1">
          <div className="split-header-left">
            <h2>{t.services.heading}</h2>
          </div>
          <div className="split-header-right">
            <p>{t.services.paragraph}</p>
            <a href="#services" className="btn btn-outline">
              <span className="btn-inner-text">{t.services.exploreServices}</span>
              <span className="btn-inner-icon"><ArrowRight size={16} /></span>
            </a>
          </div>
        </div>

        <div className="services-grid reveal delay-2">
          <div className="service-card">
            <div className="service-graphic graphic-web">
              <div className="graphic-overlay"><Globe size={60} /></div>
            </div>
            <h3>{t.services.card1Title}</h3>
            <h4>{t.services.card1Sub1}</h4>
            <p>{t.services.card1Body1}</p>
            <hr style={{ borderColor: 'var(--card-border)', margin: '16px 0' }} />
            <h4>{t.services.card1Sub2}</h4>
            <p>{t.services.card1Body2}</p>
          </div>
          <div className="service-card">
            <div className="service-graphic graphic-mobile">
              <div className="graphic-overlay"><Smartphone size={60} /></div>
            </div>
            <h3>{t.services.card2Title}</h3>
            <h4>{t.services.card2Sub1}</h4>
            <p>{t.services.card2Body1}</p>
            <hr style={{ borderColor: 'var(--card-border)', margin: '16px 0' }} />
            <h4>{t.services.card2Sub2}</h4>
            <p>{t.services.card2Body2}</p>
          </div>
          <div className="service-card">
            <div className="service-graphic graphic-desktop">
              <div className="graphic-overlay"><Monitor size={60} /></div>
            </div>
            <h3>{t.services.card3Title}</h3>
            <h4>{t.services.card3Sub1}</h4>
            <p>{t.services.card3Body1}</p>
            <hr style={{ borderColor: 'var(--card-border)', margin: '16px 0' }} />
            <h4>{t.services.card3Sub2}</h4>
            <p>{t.services.card3Body2}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyWorkSection() {
  const { t } = useTranslation();

  return (
    <section className="section" id="why">
      <div className="container">
        <div className="section-label reveal">{t.why.label}</div>
        <div className="split-header reveal delay-1">
          <div className="split-header-left">
            <h2>{t.why.heading}</h2>
          </div>
          <div className="split-header-right">
            <p>{t.why.paragraph}</p>
            <a href="#contact" className="btn btn-outline">
              <span className="btn-inner-text">{t.why.workWithMe}</span>
              <span className="btn-inner-icon"><ArrowRight size={16} /></span>
            </a>
          </div>
        </div>

        <div className="bento-grid reveal delay-2">
          {/* Large Card */}
          <div className="bento-item large">
            <div className="bento-tag">{t.why.bento1Tag}</div>
            <h3>{t.why.bento1Title}</h3>
            <p>{t.why.bento1Body}</p>
            <div className="why-graphic graphic-web" style={{ marginTop: 'auto', marginBottom: 0, height: '200px' }}>
              <div className="graphic-overlay"><Target size={60} /></div>
            </div>
          </div>

          {/* Wide Card */}
          <div className="bento-item wide">
            <div className="bento-tag">{t.why.bento2Tag}</div>
            <h3>{t.why.bento2Title}</h3>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <p style={{ margin: 0 }}>{t.why.bento2Body}</p>
              <div className="why-graphic graphic-mobile" style={{ width: '240px', height: '100px', marginBottom: 0, flexShrink: 0 }}>
                <div className="graphic-overlay"><Zap size={32} /></div>
              </div>
            </div>
          </div>

          {/* Small Card */}
          <div className="bento-item small">
            <div className="bento-tag">{t.why.bento3Tag}</div>
            <h3>{t.why.bento3Title}</h3>
            <p>{t.why.bento3Body}</p>
          </div>

          {/* Tall Card */}
          <div className="bento-item tall">
            <div className="bento-tag">{t.why.bento4Tag}</div>
            <h3>{t.why.bento4Title}</h3>
            <p>{t.why.bento4Body}</p>
            <div className="why-graphic graphic-desktop" style={{ marginTop: 'auto', marginBottom: 0, height: '240px' }}>
              <div className="graphic-overlay"><ShieldCheck size={60} /></div>
            </div>
          </div>

          {/* Small Card */}
          <div className="bento-item small">
            <div className="bento-tag">{t.why.bento5Tag}</div>
            <h3>{t.why.bento5Title}</h3>
            <p>{t.why.bento5Body}</p>
            <div className="graphic-overlay" style={{ position: 'relative', marginTop: '10px' }}><Sparkles size={32} /></div>
          </div>

          {/* New Wide Card to fill the gap */}
          <div className="bento-item wide">
            <div className="bento-tag">{t.why.bento6Tag}</div>
            <h3>{t.why.bento6Title}</h3>
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
              <p style={{ margin: 0 }}>{t.why.bento6Body}</p>
              <div className="why-graphic graphic-web" style={{ width: '160px', height: '80px', marginBottom: 0, flexShrink: 0 }}>
                <div className="graphic-overlay"><Code size={24} /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CTASection({ cv }: { cv: CVType | null }) {
  const { t } = useTranslation();

  return (
    <section className="section bg-secondary" style={{ position: 'relative' }}>
      <div id="contact" style={{ position: 'absolute', top: '-30px' }}></div>
      <div className="container">
        <div className="section-label reveal">{t.cta.label}</div>
        <div className="contact-grid">
          <div className="cta-text reveal">
            <h2>
              {t.cta.line1}<br />
              {t.cta.line2}<br />
              <span className="text-orange">{t.cta.line3}</span>
            </h2>
            {cv && (
              <CVPreviewButton cvUrl={cv.url} className="mt-6" />
            )}
          </div>
          <div className="contact-form-wrapper reveal delay-1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
