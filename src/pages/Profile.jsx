// src/pages/Profile.jsx
import React from "react";
import "../styles/profile.css";
import avatar from "../assets/images/tabib.jpg"; // replace if different location

export default function Profile() {
  // static demo values
  const score = 680;
  const outOf = 850;

  const factors = [
    { name: "Repayment History", color: "#F59E0B", percent: 35 },
    { name: "Transaction Diversity", color: "#2563EB", percent: 25 },
    { name: "Balance Stability", color: "#16A34A", percent: 40 }
  ];

  return (
    <div className="profile-root">
      <header className="profile-header">
        <div className="brand">
          <div className="brand-mark" aria-hidden />
          <div className="brand-name">Vaultara</div>
        </div>

        <div className="profile-icon">
          <img src={avatar} alt="Profile avatar" />
        </div>
      </header>

      <main className="profile-main">
        <section className="score-card" aria-labelledby="score-title">
          <div className="score-card-inner">
            <div id="score-title" className="score-label">Your Credit Score</div>
            <div className="score-value">
              <span className="score-number">{score}</span>
              <span className="score-out">out of {outOf}</span>
            </div>

            <hr className="divider" />

            <div className="score-factors" aria-hidden={false}>
              <h4 className="factors-title">Score Factors</h4>

              <div className="factors-visual">
                <DonutChart factors={factors} size={160} />
                <div className="factors-center">
                  <div className="factors-rating">Good</div>
                  <div className="factors-sub">Rating</div>
                </div>
              </div>

              <ul className="factors-list">
                {factors.map((f, i) => (
                  <li key={i} className="factor-row">
                    <span className="factor-dot" style={{ background: f.color }} />
                    <div className="factor-name">{f.name}</div>
                    <div className="factor-percent">{f.percent}%</div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="profile-cta">
          <button className="btn btn-primary">Improve Score</button>
          <button className="btn btn-secondary">Get Loan</button>
        </div>
      </main>
    </div>
  );
}

/* DonutChart: draws segments around a circle using multiple SVG circles.
   props.factors = [{ name, color, percent }, ...]
   size = diameter in px.
*/
function DonutChart({ factors = [], size = 160 }) {
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  // cumulative offset (starts at 0 at top; we'll rotate -90deg so start is top)
  let cumulative = 0;

  // generate arcs
  const arcs = factors.map((f) => {
    const len = (f.percent / 100) * circumference;
    const offset = - (cumulative / 100) * circumference;
    cumulative += f.percent;
    return {
      color: f.color,
      dashArray: `${len} ${circumference}`,
      dashOffset: offset
    };
  });

  return (
    <svg
      className="donut"
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      aria-hidden
    >
      <g transform={`translate(${size / 2} ${size / 2}) rotate(-90)`}>
        {/* background ring (transparent) */}
        <circle
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth={strokeWidth}
        />
        {/* segments */}
        {arcs.map((a, i) => (
          <circle
            key={i}
            r={radius}
            fill="none"
            stroke={a.color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={a.dashArray}
            strokeDashoffset={a.dashOffset}
            style={{ transition: "stroke-dasharray 600ms ease, stroke-dashoffset 600ms ease" }}
          />
        ))}
      </g>
    </svg>
  );
}
