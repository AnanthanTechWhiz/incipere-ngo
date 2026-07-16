import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Contact() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('contact.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('common.contact')}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('contact.eyebrow')}</span>
            <h2>{t('contact.heading')}</h2>
            <p>{t('contact.sub')}</p>
          </div>
          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>{t('contact.getInTouch')}</h3>
              <p>{t('contact.hours')}</p>

              <div className="info-item">
                <div className="icon">📍</div>
                <div>
                  <strong>{t('contact.office')}</strong><br />
                  {t('footer.address')}
                </div>
              </div>

              <div className="info-item">
                <div className="icon">📞</div>
                <div>
                  <strong>{t('contact.phone')}</strong><br />
                  {t('header.phone')}<br />
                </div>
              </div>

              <div className="info-item">
                <div className="icon">✉️</div>
                <div>
                  <strong>{t('contact.email')}</strong><br />
                  info@inciperengo.org<br />
                  volunteer@inciperengo.org
                </div>
              </div>

              <div className="info-item">
                <div className="icon">🌐</div>
                <div>
                  <strong>{t('contact.followUs')}</strong><br />
                  Facebook · Instagram · LinkedIn · YouTube
                </div>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                alert(t('contact.thanks'));
              }}
            >
              <div className="form-row">
                <div className="form-group">
                  <label>{t('contact.yourName')}</label>
                  <input type="text" required placeholder="Full name" />
                </div>
                <div className="form-group">
                  <label>{t('contact.yourEmail')}</label>
                  <input type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>{t('contact.phoneLabel')}</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>{t('contact.subject')}</label>
                  <input type="text" placeholder={t('contact.subjectPh')} />
                </div>
              </div>
              <div className="form-group">
                <label>{t('contact.reachAbout')}</label>
                <select>
                  <option>{t('contact.general')}</option>
                  <option>{t('contact.volunteering')}</option>
                  <option>{t('contact.donations')}</option>
                  <option>{t('contact.csr')}</option>
                  <option>{t('contact.media')}</option>
                </select>
              </div>
              <div className="form-group">
                <label>{t('contact.message')}</label>
                <textarea required placeholder={t('contact.messagePh')} />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                {t('contact.send')}
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="section-light" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            style={{
              borderRadius: 12,
              overflow: 'hidden',
              boxShadow: 'var(--shadow-md)',
              height: 400,
            }}
          >
            <iframe
              title="Incipere NGO Location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.58%2C12.96%2C77.62%2C12.99&layer=mapnik"
              style={{ width: '100%', height: '100%', border: 0 }}
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}
