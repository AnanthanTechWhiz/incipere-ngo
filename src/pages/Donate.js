import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

const presets = [500, 1000, 2500, 5000, 10000];

export default function Donate() {
  const { t } = useLanguage();
  const [amount, setAmount] = useState(1000);
  const [custom, setCustom] = useState('');

  const finalAmount = (custom || amount).toLocaleString('en-IN');
  const donateBtnLabel = t('donate.donateBtn').replace('{amount}', finalAmount);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <h1>{t('donate.title')}</h1>
          <div className="breadcrumb">
            <Link to="/">{t('common.home')}</Link> / {t('common.donate')}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('donate.eyebrow')}</span>
            <h2>{t('donate.heading')}</h2>
            <p>{t('donate.sub')}</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>{t('donate.yourImpact')}</h3>
              <p>{t('donate.impactSub')}</p>
              <div className="info-item">
                <div className="icon">📘</div>
                <div>{t('donate.impact500')}</div>
              </div>
              <div className="info-item">
                <div className="icon">🩺</div>
                <div>{t('donate.impact1000')}</div>
              </div>
              <div className="info-item">
                <div className="icon">🎒</div>
                <div>{t('donate.impact2500')}</div>
              </div>
              <div className="info-item">
                <div className="icon">🎓</div>
                <div>{t('donate.impact10000')}</div>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                const amt = (custom || amount).toLocaleString('en-IN');
                alert(t('donate.thanks').replace('{amount}', amt));
              }}
            >
              <h3 style={{ marginBottom: '1rem' }}>{t('donate.chooseAmount')}</h3>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))',
                  gap: '0.6rem',
                  marginBottom: '1rem',
                }}
              >
                {presets.map((p) => (
                  <button
                    type="button"
                    key={p}
                    onClick={() => { setAmount(p); setCustom(''); }}
                    className="btn"
                    style={{
                      padding: '0.7rem 0.5rem',
                      background: amount === p && !custom ? 'var(--primary)' : '#f3f4f6',
                      color: amount === p && !custom ? '#fff' : 'var(--text-dark)',
                      borderColor: 'transparent',
                    }}
                  >
                    ₹{p.toLocaleString('en-IN')}
                  </button>
                ))}
              </div>

              <div className="form-group">
                <label>{t('donate.customAmount')}</label>
                <input
                  type="number"
                  min="1"
                  placeholder={t('donate.enterAmount')}
                  value={custom}
                  onChange={(e) => setCustom(e.target.value)}
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>{t('donate.fullName')}</label>
                  <input type="text" required placeholder="Your name" />
                </div>
                <div className="form-group">
                  <label>{t('donate.email')}</label>
                  <input type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>{t('donate.phone')}</label>
                  <input type="tel" placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>{t('donate.pan')}</label>
                  <input type="text" placeholder="ABCDE1234F" />
                </div>
              </div>

              <div className="form-group">
                <label>{t('donate.donateTowards')}</label>
                <select>
                  <option>{t('donate.whereNeeded')}</option>
                  <option>{t('footer.programEducation')}</option>
                  <option>{t('footer.programHealth')}</option>
                  <option>{t('footer.programFarming')}</option>
                  <option>{t('footer.programEnv')}</option>
                </select>
              </div>

              <button type="submit" className="btn btn-accent" style={{ width: '100%' }}>
                {donateBtnLabel}
              </button>

              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>
                {t('donate.secure')}
              </p>
            </form>
          </div>
        </div>
      </section>

      <section className="section-light">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">{t('donate.otherEyebrow')}</span>
            <h2>{t('donate.otherHeading')}</h2>
          </div>
          <div className="involve-grid">
            <div className="involve-card">
              <div className="involve-emoji">🏦</div>
              <h3>{t('donate.bank')}</h3>
              <p style={{ whiteSpace: 'pre-line' }}>{t('donate.bankDetails')}</p>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">📱</div>
              <h3>{t('donate.upi')}</h3>
              <p>
                {t('donate.upiText')}<br />
                <strong>{t('donate.upiId')}</strong><br />
                {t('donate.upiNote')}
              </p>
            </div>
            <div className="involve-card">
              <div className="involve-emoji">🏢</div>
              <h3>{t('donate.csrTitle')}</h3>
              <p>
                {t('donate.csrText')} <strong>{t('donate.csrEmail')}</strong> {t('donate.csrTail')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
