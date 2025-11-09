// src/pages/Marketplace.jsx
import React, { useEffect, useState, useRef } from "react";
import SimpleToast from "../components/SimpleToast";
import "../styles/marketplace.css";

const STORAGE_KEY = "vaultara_credit";
const DEFAULT_CREDIT = 1000;

function readCredit() {
  const raw = localStorage.getItem(STORAGE_KEY);
  const n = raw ? Number(raw) : NaN;
  return Number.isFinite(n) ? n : DEFAULT_CREDIT;
}
function writeCredit(v) {
  localStorage.setItem(STORAGE_KEY, String(v));
}

const makeFakeRows = () => {
  const types = ["Loan", "Lend"];
  const users = [
    "javicodes",
    "minak",
    "arifhk",
    "sofiag",
    "tabib",
    "omar",
    "lina",
    "ravi",
  ];
  const rows = [];
  for (let i = 0; i < 20; i++) {
    const date = new Date(Date.now() - i * 1000 * 60 * 60 * 24)
      .toISOString()
      .slice(0, 10);
    const user = users[i % users.length];
    const tx = `TX${Math.random().toString(36).slice(2, 10).toUpperCase()}`;
    const type = types[i % 2];
    const amount = (Math.floor(Math.random() * 900) + 50).toString();
    rows.push({ date, user, tx, type, amount });
  }
  return rows;
};
const FAKE_ROWS = makeFakeRows();

export default function Marketplace() {
  const [credit, setCredit] = useState(readCredit());
  const [toastId, setToastId] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const marketRef = useRef(null);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY) setCredit(readCredit());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const goTo = (path) => {
    if (navigate) navigate(path);
    else window.location.href = path;
  };

  const onLend = () => goTo("/lend");
  const onLoan = () => goTo("/loan");

  const enterMarket = () => {
    marketRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastId(Date.now());
    setTimeout(() => {
      setToastId(null);
    }, 2200 + 50);
  };

  return (
    <main className="mp-root">
      <header className="mp-header">
        <div className="mp-header-left">
          <h1>P2P Marketplace</h1>
          <p className="mp-sub">Lend, borrow and interact with the community</p>
        </div>

        <div className="mp-header-right">
          <div className="mp-credit">
            Your credit: <span className="mp-credit-value">{credit}</span>
          </div>
        </div>
      </header>

      <section className="mp-actions">
        <div className="mp-actions-inner">
          <button
            type="button"
            className="mp-btn mp-btn-primary"
            onClick={() => {
              console.log("Lend pressed, navigate=", navigate);
              if (navigate) navigate("/lend");
              else window.location.href = "/lend";
            }}
          >
            Lend
          </button>

          <button
            type="button"
            className="mp-btn mp-btn-secondary"
            onClick={() => {
              console.log("Loan pressed, navigate=", navigate);
              if (navigate) navigate("/loan");
              else window.location.href = "/loan";
            }}
          >
            Loan
          </button>
        </div>

        <div className="mp-enter">
          <button
            type="button"
            className="mp-btn mp-btn-ghost"
            onClick={enterMarket}
          >
            Enter Market
          </button>
        </div>
      </section>

      <section className="mp-market" ref={marketRef}>
        <h2 className="mp-section-title">Market Listings (static)</h2>
        <div className="mp-table-wrap">
          <table className="mp-table">
            <thead>
              <tr>
                <th>Date posted</th>
                <th>User</th>
                <th>Transaction ID</th>
                <th>Type</th>
                <th>Credit Amount</th>
              </tr>
            </thead>
            <tbody>
              {FAKE_ROWS.map((r, i) => (
                <tr key={i}>
                  <td>{r.date}</td>
                  <td>{r.user}</td>
                  <td>{r.tx}</td>
                  <td className={r.type === "Loan" ? "tag-loan" : "tag-lend"}>
                    {r.type}
                  </td>
                  <td>{r.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* simple toast */}
      <SimpleToast
        id={toastId}
        message={toastMsg}
        onClose={() => {
          setToastId(null);
        }}
      />
    </main>
  );
}
