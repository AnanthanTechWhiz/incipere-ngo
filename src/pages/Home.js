import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

const programImages = {
  education: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
  health: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=800&q=80',
  farming: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80',
  env: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=800&q=80',
};

const partners = ['Acme Corp', 'BrightFund', 'CareLink', 'EduFirst', 'GreenWave', 'HopeWorks'];

export default function Home() {
  const { t } = useLanguage();

  const programs = [
    { icon: '📚', title: t('footer.programEducation'), desc: t('home.progEducationDesc'), img: programImages.education },
    { icon: '🩺', title: t('footer.programHealth'), desc: t('home.progHealthDesc'), img: programImages.health },
    { icon: '🌾', title: t('footer.programFarming'), desc: t('home.progFarmingDesc'), img: programImages.farming },
    { icon: '🌱', title: t('footer.programEnv'), desc: t('home.progEnvDesc'), img: programImages.env },
  ];

  const stats = [
    { num: '12,500+', label: t('home.statChildren') },
    { num: '85+', label: t('home.statSchools') },
    { num: '1,200+', label: t('home.statScholarships') },
    { num: '500+', label: t('home.statVolunteers') },
  ];

  const sdgs = [
    { num: '01', label: t('home.sdg1') },
    { num: '03', label: t('home.sdg3') },
    { num: '04', label: t('home.sdg4') },
    { num: '05', label: t('home.sdg5') },
    { num: '06', label: t('home.sdg6') },
    { num: '10', label: t('home.sdg10') },
    { num: '13', label: t('home.sdg13') },
    { num: '17', label: t('home.sdg17') },
  ];

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="hero">
        <div className="container">
          <h1>{t('home.heroTitle')}</h1>
          <p className="hero-sub">{t('home.heroSub')}</p>
          <div className="hero-actions">
            <Link to="/donate" className="btn btn-accent">{t('common.donateNow')}</Link>
            <Link to="/get-involved" className="btn btn-outline-white">
              {t('home.becomeVolunteer')}
            </Link>
          </div>
        </div>
      </section>

      {/* ===== About ===== */}
      <section>
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=80"
                alt="Children learning"
              />
            </div>
            <div className="about-text">
              <span className="eyebrow" style={{ color: 'var(--primary)', fontWeight: 600, letterSpacing: 2, fontSize: '0.8rem', textTransform: 'uppercase' }}>
                {t('home.aboutEyebrow')}
              </span>
              <h2>{t('home.aboutHeading')}</h2>
              <p>{t('home.aboutP1')}</p>
              <p>{t('home.aboutP2')}</p>
              <p className="signature">{t('home.signature')}</p>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
                {t('common.readMore')}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== Impact ===== */}
      <section className="section-dark">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.impactEyebrow')}</span>
            <h2>{t('home.impactHeading')}</h2>
            <p>{t('home.impactSub')}</p>
          </div>
          <div className="stats-grid">
            {stats.map((s) => (
              <div className="stat-card" key={s.label}>
                <div className="stat-number">{s.num}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Programs ===== */}
      <section className="section-light">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.progEyebrow')}</span>
            <h2>{t('home.progHeading')}</h2>
            <p>{t('home.progSub')}</p>
          </div>
          <div className="programs-grid">
            {programs.map((p) => (
              <div className="program-card" key={p.title}>
                <div className="program-thumb" style={{ backgroundImage: `url(${p.img})` }} />
                <div className="program-body">
                  <div className="program-icon">{p.icon}</div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <Link to="/programs" className="link">{t('common.learnMore')}</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Get Involved ===== */}
      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.involveEyebrow')}</span>
            <h2>{t('home.involveHeading')}</h2>
            <p>{t('home.involveSub')}</p>
          </div>
          <div className="involve-grid">
            <div className="involve-card">
              <div className="involve-emoji">💚</div>
              <h3>{t('home.beDonor')}</h3>
              <p>{t('home.beDonorDesc')}</p>
              <Link to="/donate" className="btn btn-primary">{t('common.donateNow')}</Link>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🙌</div>
              <h3>{t('home.beVolunteer')}</h3>
              <p>{t('home.beVolunteerDesc')}</p>
              <Link to="/get-involved" className="btn btn-accent">{t('home.volunteer')}</Link>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🎓</div>
              <h3>{t('home.beMentor')}</h3>
              <p>{t('home.beMentorDesc')}</p>
              <Link to="/get-involved" className="btn btn-outline">{t('home.mentor')}</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== SDG strip ===== */}
      <section className="section-cream">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.sdgEyebrow')}</span>
            <h2>{t('home.sdgHeading')}</h2>
            <p>{t('home.sdgSub')}</p>
          </div>
          <div className="sdg-grid">
            {sdgs.map((g) => (
              <div className="sdg-pill" key={g.num}>
                <span className="num">{g.num}</span>
                {g.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== Testimonial ===== */}
      <section className="section-light">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.testimonialEyebrow')}</span>
            <h2>{t('home.testimonialHeading')}</h2>
          </div>
          <div className="testimonial">
            <p>{t('home.testimonialText')}</p>
            <div className="author">{t('home.testimonialAuthor')}</div>
            <div className="role">{t('home.testimonialRole')}</div>
          </div>
        </div>
      </section>

      {/* ===== Partners ===== */}
      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('home.partnersEyebrow')}</span>
            <h2>{t('home.partnersHeading')}</h2>
            <p>{t('home.partnersSub')}</p>
          </div>
          <div className="partners-grid">
            {partners.map((p) => (
              <div className="partner-logo" key={p}>{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-strip">
        <div className="container">
          <h2>{t('home.ctaHeading')}</h2>
          <p>{t('home.ctaSub')}</p>
          <div className="cta-actions">
            <Link to="/donate" className="btn btn-accent">{t('home.donateToday')}</Link>
            <Link to="/get-involved" className="btn btn-outline-white">{t('home.volunteerWithUs')}</Link>
          </div>
        </div>
      </section>
    </>
  );
}
