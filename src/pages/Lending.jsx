// src/pages/Lending.jsx
import React, { useState, useEffect } from 'react';
import SimpleToast from '../components/SimpleToast';
import '../styles/marketplace.css';

const STORAGE_KEY = 'vaultara_credit';
function readCredit() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const n = raw ? Number(raw) : NaN;
  return Number.isFinite(n) ? n : 1000;
}
function writeCredit(v) {
  localStorage.setItem(STORAGE_KEY, String(v));
}

export default function Lending() {
  const [credit, setCredit] = useState(readCredit());
  const [amount, setAmount] = useState('');
  const [toUser, setToUser] = useState('');
  const [toastId, setToastId] = useState(null);

  useEffect(() => {
    setCredit(readCredit());
  }, []);

  const showToast = (msg) => {
    setToastId(Date.now());
    setTimeout(() => setToastId(null), 2200 + 50);
  };

  const goBack = () => {
    if (navigate) navigate('/marketplace');
    else window.location.href = '/marketplace';
  };


  const onSubmit = (e) => {
    e.preventDefault();
    const amt = Number(amount);
    if (!amt || amt <= 0) return alert('Enter a valid amount');
    if (amt > credit) return alert('Insufficient credit to lend this amount');

    // deduct
    const newCredit = Math.max(0, credit - amt);
    writeCredit(newCredit);
    setCredit(newCredit);
    showToast('Lending done — credits transferred');
    // redirect back after short delay
    setTimeout(goBack, 900);
  };

  return (
    <main className="mp-root">
      <header className="mp-subheader">
        <div className="mp-subheader-left">
          <h2>Lending</h2>
          <p className="mp-sub">Transfer credit to other users</p>
        </div>
        <div className="mp-subheader-right">
          <div className="mp-credit">Your credit: <span className="mp-credit-value">{credit}</span></div>
        </div>
      </header>

      <section className="mp-form-wrap">
        <form className="mp-form" onSubmit={onSubmit}>
          <label className="mp-field">
            <span>Amount to lend</span>
            <input
              type="number"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="Enter credit amount"
              required
            />
          </label>

          <label className="mp-field">
            <span>Send to (username)</span>
            <input
              type="text"
              value={toUser}
              onChange={(e) => setToUser(e.target.value)}
              placeholder="recipient username"
              required
            />
          </label>

          <div className="mp-form-actions">
            <button className="mp-btn mp-btn-primary" type="submit">Send</button>
            <button type="button" className="mp-btn mp-btn-ghost" onClick={() => { if (navigate) navigate('/marketplace'); else window.location.href = '/marketplace'; }}>Cancel</button>
          </div>
        </form>
      </section>

      <SimpleToast id={toastId} message="Done" onClose={() => setToastId(null)} />
    </main>
  );
}
