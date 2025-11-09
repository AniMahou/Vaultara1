// src/pages/BNPL.jsx
import React from 'react';
import '../styles/bnpl.css';

export default function BNPL() {
  const amount = 150.0; // dummy amount — change if needed

  return (
    <div className="bnpl-root">
      <header className="bnpl-topbar">
        <button className="bnpl-back" aria-label="Back">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h1 className="bnpl-title">Pay with Vaultara</h1>
        <div style={{ width: 40 }} /> {/* spacer for symmetry */}
      </header>

      <main className="bnpl-body">
        <section className="bnpl-amount-card">
          <div className="bnpl-amount">${amount.toFixed(2)}</div>
          <div className="bnpl-merchant">Checkout at Merchant Name</div>
        </section>

        <section className="bnpl-options">
          <RadioOption
            title="Pay in 4"
            subtitle="4 interest-free payments of $37.50"
            badge="0% interest"
            checked={true}
          />

          <RadioOption
            title="Pay in 30 Days"
            subtitle="Pay the full amount in 30 days, no fees"
            badge=""
            checked={false}
          />

          <RadioOption
            title="12-month Financing"
            subtitle="Pay over 12 months with interest"
            badge=""
            checked={false}
          />
        </section>

        <footer className="bnpl-footer-spacer" />
      </main>

      <div className="bnpl-confirm-bar">
        <button className="bnpl-confirm-btn" type="button">
          <svg className="lock-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M6 10V8a6 6 0 1112 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <rect x="3" y="10" width="18" height="11" rx="2" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Confirm Payment
        </button>

        <div className="bnpl-terms">
          By continuing, you agree to the <a href="#" onClick={(e)=>e.preventDefault()}>Payment Terms</a>.
        </div>
      </div>
    </div>
  );
}

/* Small presentational subcomponent used in page */
function RadioOption({ title, subtitle, badge, checked }) {
  return (
    <div className={`bnpl-option ${checked ? 'active' : ''}`} role="button" tabIndex={0}>
      <div className="bnpl-option-left">
        <div className="bnpl-option-title">{title}</div>
        <div className="bnpl-option-sub">{subtitle}</div>
      </div>

      <div className="bnpl-option-right">
        {badge ? <span className="bnpl-badge">{badge}</span> : null}
        <div className={`bnpl-radio ${checked ? 'checked' : ''}`} aria-hidden>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
            {checked ? <circle cx="12" cy="12" r="4.2" fill="currentColor" /> : null}
          </svg>
        </div>
      </div>
    </div>
  );
}
