// src/pages/Login.jsx
import React from 'react';
import '../styles/auth.css';

export default function Login() {
  return (
    <section className="auth-page">
      <div className="auth-split auth-split--left">
        {/* LEFT: Form area (50%) */}
        <div className="auth-panel auth-panel--left">
          <div className="auth-brand">
            <div className="brand-logo">Vaultara</div>
            <p className="brand-sub">Welcome back — sign in to continue</p>
          </div>

          <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
            <label className="field">
              <span className="field-label">Email</span>
              <input className="field-input" type="email" placeholder="you@domain.com" required />
            </label>

            <label className="field">
              <span className="field-label">Password</span>
              <input className="field-input" type="password" placeholder="••••••••" required />
            </label>

            <div className="auth-actions">
              <label className="checkbox-inline">
                <input type="checkbox" />
                <span>Remember me</span>
              </label>

              <button className="link-btn" type="button">Forgot password?</button>
            </div>

            <div className="auth-cta-row">
              <button className="btn btn-primary" type="submit">Sign in</button>
              <button className="btn btn-ghost" type="button">Continue as guest</button>
            </div>

            <div className="auth-divider">or sign in with</div>

            <div className="social-row">
              <button className="social-btn">Google</button>
              <button className="social-btn">GitHub</button>
            </div>

            <p className="auth-footer">
              Don’t have an account? <button className="link-btn" onClick={() => (window.location.href = '/signup')}>Create one</button>
            </p>
          </form>
        </div>

        {/* RIGHT: Lottie / animation area (50%) */}
        <div className="auth-visual auth-visual--right">
          {/* Placeholder: add your lottie-player (or canvas/iframe) here */}
          {/* Example usage (add the lottie-player script in public/index.html):
              <lottie-player src="YOUR_LOTTIE_JSON_URL" background="transparent" speed="1" loop autoplay></lottie-player>
          */}
          <div className="visual-placeholder">
            <div className="visual-text">Lottie / Animation (Right)</div>
            <div className="visual-note">Paste your lottie here</div>
          </div>
        </div>
      </div>
    </section>
  );
}
