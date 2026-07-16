import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import LogoMark from './LogoMark';
import { useLanguage } from '../i18n/LanguageContext';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { t, toggleLang } = useLanguage();


  const navItems = [
    { to: '/', label: t('common.home'), end: true },
    { to: '/about', label: t('common.aboutUs') },
    { to: '/programs', label: t('common.ourPrograms') },
    { to: '/get-involved', label: t('common.getInvolved') },
    { to: '/events', label: t('common.events') },
    { to: '/contact', label: t('common.contact') },
  ];

  return (
    <header className="header">
      {/* Top utility bar */}
      <div className="top-bar">
        <div className="container top-bar-inner">
          <div className="top-bar-info">
            <span>📞 {t('header.phone')}</span>
            <span>✉️ {t('header.email')}</span>
            <span>📍 {t('header.location')}</span>
          </div>
          <div className="top-bar-social">
            <a href="#facebook" aria-label="Facebook">f</a>
            <a href="#twitter" aria-label="Twitter">𝕏</a>
            <a href="#instagram" aria-label="Instagram">ig</a>
            <a href="#linkedin" aria-label="LinkedIn">in</a>
            <button
              type="button"
              className="lang-toggle"
              onClick={toggleLang}
              aria-label={t('common.langSwitchAria')}
              title={t('common.langSwitchAria')}
            >
              🌐 {t('common.langSwitch')}
            </button>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container" style={{ position: 'relative' }}>
        <div className="nav-bar">
          <Link to="/" className="brand" onClick={() => setOpen(false)}>
            <LogoMark size="52px" className="brand-logo-svg" />
            <div className="brand-text">
              <span className="brand-name">{t('common.brandName')}</span>
              <span className="brand-tag">{t('common.brandTag')}</span>
            </div>
          </Link>

          <button
            className="menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>

          <ul className={`nav-links ${open ? 'open' : ''}`}>
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) => (isActive ? 'active' : '')}
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="lang-toggle lang-toggle-mobile"
                onClick={() => { toggleLang(); setOpen(false); }}
                aria-label={t('common.langSwitchAria')}
              >
                🌐 {t('common.langSwitch')}
              </button>
            </li>
            <li>
              <Link
                to="/donate"
                className="btn btn-accent"
                onClick={() => setOpen(false)}
                style={{ padding: '0.55rem 1.2rem' }}
              >
                {t('common.donateNow')}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
