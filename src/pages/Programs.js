import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function Programs() {
  const { t } = useLanguage();

  const programs = [
    {
      icon: '📚',
      title: t('programs.educationTitle'),
      desc: t('programs.educationDesc'),
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=80',
      features: [
        t('programs.educationF1'),
        t('programs.educationF2'),
        t('programs.educationF3'),
        t('programs.educationF4'),
      ],
    },
    {
      icon: '🩺',
      title: t('programs.healthTitle'),
      desc: t('programs.healthDesc'),
      img: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=900&q=80',
      features: [
        t('programs.healthF1'),
        t('programs.healthF2'),
        t('programs.healthF3'),
        t('programs.healthF4'),
      ],
    },
    {
      icon: '🌾',
      title: t('programs.farmingTitle'),
      desc: t('programs.farmingDesc'),
      img: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=900&q=80',
      features: [
        t('programs.farmingF1'),
        t('programs.farmingF2'),
        t('programs.farmingF3'),
        t('programs.farmingF4'),
      ],
    },
    {
      icon: '🛠️',
      title: t('programs.skillTitle'),
      desc: t('programs.skillDesc'),
      img: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80',
      features: [
        t('programs.skillF1'),
        t('programs.skillF2'),
        t('programs.skillF3'),
        t('programs.skillF4'),
      ],
    },
    {
      icon: '🌱',
      title: t('programs.envTitle'),
      desc: t('programs.envDesc'),
      img: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=900&q=80',
      features: [
        t('programs.envF1'),
        t('programs.envF2'),
        t('programs.envF3'),
        t('programs.envF4'),
      ],
    },
  ];

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('programs.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('programs.title')}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('programs.whatWeDo')}</span>
            <h2>{t('programs.heading')}</h2>
            <p>{t('programs.sub')}</p>
          </div>
          <div className="programs-grid">
            {programs.map((p) => (
              <div className="program-card" key={p.title}>
                <div className="program-thumb" style={{ backgroundImage: `url(${p.img})` }} />
                <div className="program-body">
                  <div className="program-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <ul style={{ paddingLeft: '1.1rem', margin: '0.75rem 0 0', color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {p.features.map((f) => (<li key={f}>{f}</li>))}
                  </ul>
                  <Link to="/get-involved" className="link" style={{ marginTop: '1rem' }}>
                    {t('programs.supportThis')}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-strip">
        <div className="container">
          <h2>{t('programs.ctaHeading')}</h2>
          <p>{t('programs.ctaSub')}</p>
          <div className="cta-actions">
            <Link to="/donate" className="btn btn-accent">{t('common.donateNow')}</Link>
            <Link to="/get-involved" className="btn btn-outline-white">{t('programs.partnerWithUs')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
