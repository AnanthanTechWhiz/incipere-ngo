import React from 'react';
import { Link } from 'react-router-dom';
import LogoMark from './LogoMark';
import { useLanguage } from '../i18n/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand-row">
              <LogoMark size="56px" />
              <div className="footer-brand">
                {t('common.brandName')}
                <span className="footer-brand-sub">{t('common.brandTag')}</span>
              </div>
            </div>
            <p>{t('footer.desc')}</p>
            <div className="footer-socials">
              <a href="#facebook" aria-label="Facebook">f</a>
              <a href="#twitter" aria-label="Twitter">𝕏</a>
              <a href="#instagram" aria-label="Instagram">ig</a>
              <a href="#linkedin" aria-label="LinkedIn">in</a>
              <a href="#youtube" aria-label="YouTube">▶</a>
            </div>
          </div>

          <div>
            <h4>{t('footer.quickLinks')}</h4>
            <ul>
              <li><Link to="/about">{t('common.aboutUs')}</Link></li>
              <li><Link to="/programs">{t('common.ourPrograms')}</Link></li>
              <li><Link to="/get-involved">{t('common.getInvolved')}</Link></li>
              <li><Link to="/events">{t('footer.eventsNews')}</Link></li>
              <li><Link to="/contact">{t('common.contact')}</Link></li>
              <li><Link to="/donate">{t('common.donate')}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.ourPrograms')}</h4>
            <ul>
              <li><Link to="/programs">{t('footer.programEducation')}</Link></li>
              <li><Link to="/programs">{t('footer.programHealth')}</Link></li>
              <li><Link to="/programs">{t('footer.programFarming')}</Link></li>
              <li><Link to="/programs">{t('footer.programSkill')}</Link></li>
              <li><Link to="/programs">{t('footer.programEnv')}</Link></li>
            </ul>
          </div>

          <div>
            <h4>{t('footer.reachUs')}</h4>
            <p>{t('footer.address')}</p>
            <p style={{ marginTop: '0.75rem' }}>
              📞 {t('header.phone')}<br />
              ✉️ {t('header.email')}
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} {t('common.brandName')} NGO. {t('footer.rights')} |
          {' '}<a href="#privacy">{t('footer.privacy')}</a> |{' '}
          <a href="#terms">{t('footer.terms')}</a>
        </div>
      </div>
    </footer>
  );
}
