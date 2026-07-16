import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

export default function GetInvolved() {
  const { t } = useLanguage();
  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('getInvolved.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('getInvolved.title')}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('getInvolved.joinEyebrow')}</span>
            <h2>{t('getInvolved.heading')}</h2>
            <p>{t('getInvolved.sub')}</p>
          </div>
          <div className="involve-grid">
            <div className="involve-card">
              <div className="involve-emoji">💚</div>
              <h3>{t('getInvolved.beDonor')}</h3>
              <p>{t('getInvolved.beDonorDesc')}</p>
              <Link to="/donate" className="btn btn-primary">{t('getInvolved.donate')}</Link>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🙌</div>
              <h3>{t('getInvolved.beVolunteer')}</h3>
              <p>{t('getInvolved.beVolunteerDesc')}</p>
              <a href="#volunteer-form" className="btn btn-accent">{t('getInvolved.applyNow')}</a>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🎓</div>
              <h3>{t('getInvolved.beMentor')}</h3>
              <p>{t('getInvolved.beMentorDesc')}</p>
              <a href="#volunteer-form" className="btn btn-outline">{t('getInvolved.mentor')}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="two-col">
            <img
              src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=900&q=80"
              alt="Internship"
            />
            <div>
              <span style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 2, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t('getInvolved.internshipsEyebrow')}
              </span>
              <h2>{t('getInvolved.internshipsHeading')}</h2>
              <p style={{ color: 'var(--text-muted)' }}>{t('getInvolved.internshipsText')}</p>
              <ul style={{ paddingLeft: '1.25rem', color: 'var(--text-muted)' }}>
                <li>{t('getInvolved.intF1')}</li>
                <li>{t('getInvolved.intF2')}</li>
                <li>{t('getInvolved.intF3')}</li>
                <li>{t('getInvolved.intF4')}</li>
              </ul>
              <Link to="/contact" className="btn btn-primary" style={{ marginTop: '1rem' }}>
                {t('getInvolved.applyInternship')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="volunteer-form">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('getInvolved.signUpEyebrow')}</span>
            <h2>{t('getInvolved.formHeading')}</h2>
            <p>{t('getInvolved.formSub')}</p>
          </div>
          <form
            className="contact-form"
            style={{ maxWidth: 720, margin: '0 auto' }}
            onSubmit={(e) => {
              e.preventDefault();
              alert(t('getInvolved.thanks'));
            }}
          >
            <div className="form-row">
              <div className="form-group">
                <label>{t('getInvolved.fullName')}</label>
                <input type="text" required placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>{t('getInvolved.email')}</label>
                <input type="email" required placeholder="you@example.com" />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>{t('getInvolved.phone')}</label>
                <input type="tel" placeholder="+91 XXXXX XXXXX" />
              </div>
              <div className="form-group">
                <label>{t('getInvolved.city')}</label>
                <input type="text" placeholder="Bengaluru" />
              </div>
            </div>
            <div className="form-group">
              <label>{t('getInvolved.interest')}</label>
              <select>
                <option>{t('getInvolved.interestVol')}</option>
                <option>{t('getInvolved.interestMentor')}</option>
                <option>{t('getInvolved.interestIntern')}</option>
                <option>{t('getInvolved.interestCorp')}</option>
                <option>{t('getInvolved.interestOther')}</option>
              </select>
            </div>
            <div className="form-group">
              <label>{t('getInvolved.aboutYou')}</label>
              <textarea placeholder={t('getInvolved.aboutYouPh')} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {t('getInvolved.submit')}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
