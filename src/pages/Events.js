import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Events() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('events.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('common.events')}
          </div>
        </div>
      </section>

      <section>
        <div
          className="container"
          style={{
            textAlign: 'center',
            padding: '4rem 1.25rem',
            minHeight: '40vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <span className="eyebrow">{t('events.eyebrow')}</span>
          <h2 style={{ fontSize: '2.5rem', margin: '0.75rem 0 1rem' }}>
            {t('events.heading')}
          </h2>
          <p style={{ maxWidth: '640px', fontSize: '1.05rem', lineHeight: 1.7 }}>
            {t('events.sub')}
          </p>
          <div className="cta-actions" style={{ marginTop: '2rem' }}>
            <Link to="/contact" className="btn btn-accent">
              {t('events.contactUs')}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
