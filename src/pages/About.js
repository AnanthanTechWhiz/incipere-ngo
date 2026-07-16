import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

const teamImages = [
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
];

export default function About() {
  const { t } = useLanguage();

  const team = [
    { name: 'Ananthan P', role: t('about.roleFounder'), img: teamImages[0] },
    { name: 'Sathish Kumar', role: t('about.roleOperations'), img: teamImages[1] },
    { name: 'Santhiya', role: t('about.rolePrograms'), img: teamImages[2] },
    { name: 'Mithra A', role: t('about.roleOutreach'), img: teamImages[3] },
  ];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('about.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('about.title')}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=900&q=80"
                alt="Community work"
              />
            </div>
            <div className="about-text">
              <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 2, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t('about.whoWeAre')}
              </span>
              <h2>{t('about.heading')}</h2>
              <p>{t('about.p1')}</p>
              <p>{t('about.p2')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="two-col">
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 2, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t('about.missionEyebrow')}
              </span>
              <h2>{t('about.missionHeading')}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{t('about.missionText')}</p>
              <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 2, fontSize: '0.8rem', textTransform: 'uppercase', display: 'inline-block', marginTop: '1.5rem' }}>
                {t('about.visionEyebrow')}
              </span>
              <h2>{t('about.visionHeading')}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{t('about.visionText')}</p>
            </div>
            <img
              src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80"
              alt="Classroom"
            />
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('about.valuesEyebrow')}</span>
            <h2>{t('about.valuesHeading')}</h2>
          </div>
          <div className="involve-grid">
            <div className="involve-card">
              <div className="involve-emoji">🤝</div>
              <h3>{t('about.empathy')}</h3>
              <p>{t('about.empathyText')}</p>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🌟</div>
              <h3>{t('about.integrity')}</h3>
              <p>{t('about.integrityText')}</p>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">♾️</div>
              <h3>{t('about.sustainability')}</h3>
              <p>{t('about.sustainabilityText')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('about.teamEyebrow')}</span>
            <h2>{t('about.teamHeading')}</h2>
            <p>{t('about.teamSub')}</p>
          </div>
          <div className="programs-grid">
            {team.map((tm) => (
              <div className="program-card" key={tm.name} style={{ textAlign: 'center' }}>
                <div
                  className="program-thumb"
                  style={{ backgroundImage: `url(${tm.img})`, height: 240 }}
                />
                <div className="program-body" style={{ alignItems: 'center' }}>
                  <h3 style={{ marginBottom: '0.25rem' }}>{tm.name}</h3>
                  <p style={{ color: 'var(--primary)', fontWeight: 600 }}>{tm.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>{t('about.ctaHeading')}</h2>
          <p>{t('about.ctaSub')}</p>
          <div className="cta-actions">
            <Link to="/get-involved" className="btn btn-accent">{t('common.getInvolved')}</Link>
            <Link to="/contact" className="btn btn-outline-white">{t('about.talkToUs')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
