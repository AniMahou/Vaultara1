// src/pages/Signup.jsx
import React from 'react';
import '../styles/auth.css';

export default function Signup() {
  return (
    <section className="auth-page">
      <div className="auth-split auth-split--right">
        {/* LEFT: Lottie / animation area (50%) */}
        <div className="auth-visual auth-visual--left">
          {/* Placeholder: add your lottie-player (or canvas/iframe) here */}
          <div className="visual-placeholder">
            <div className="visual-text">Lottie / Animation (Left)</div>
            <div className="visual-note">Paste your lottie here</div>
          </div>
        </div>

        {/* RIGHT: Form area (50%) */}
        <div className="auth-panel auth-panel--right">
          <div className="auth-brand">
            <div className="brand-logo">Vaultara</div>
            <p className="brand-sub">Create your account — join Vaultara</p>
          </div>

          <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
              <span className="field-label">Full name</span>
              <input className="field-input" type="text" placeholder="Your name" required />
            </label>

            <label className="field">
              <span className="field-label">Email</span>
              <input className="field-input" type="email" placeholder="you@domain.com" required />
            </label>

            <label className="field two-col">
              <div>
                <span className="field-label">Password</span>
                <input className="field-input" type="password" placeholder="Pick a strong password" required />
              </div>
              <div>
                <span className="field-label">Confirm</span>
                <input className="field-input" type="password" placeholder="Repeat password" required />
              </div>
            </label>

            <div className="auth-cta-row">
              <button className="btn btn-primary" type="submit">Create account</button>
              <button className="btn btn-ghost" type="button">Clear</button>
            </div>

            <div className="auth-divider">or sign up with</div>

            <div className="social-row">
              <button className="social-btn">Google</button>
              <button className="social-btn">GitHub</button>
            </div>

            <p className="auth-footer">
              Already have an account? <button className="link-btn" onClick={() => (window.location.href = '/login')}>Sign in</button>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
