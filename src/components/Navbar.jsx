// src/components/Navbar.jsx
import React from "react";
import "../components/Component.css";
import GooeyNav from "./GooeyNav";

export default function Navbar({ navigate }) {
  const gooeyItems2 = [
    { label: "BNPL", to: "/bnpl" },
    { label: "Marketplace", to: "/marketplace" },
    { label: "Login", to: "/login" },
    { label: "Signup", to: "/signup" },
    { label: "Profile", to: "/profile" },


  ];
  const gooeyItems1 = [
    { label: "About", to: "/about" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header className="vaultara-navbar" role="banner">
      <div className="nav-left">
        <div className="nav-gooey">
          <GooeyNav
            items={gooeyItems1}
            navigate={navigate}
            initialActiveIndex={1}
          />
        </div>
      </div>
      <div className="nav-center" onClick={() => navigate("/")}>
        <div className="vaultara-logo" aria-hidden>
          Vaultara
        </div>
      </div>
      <div className="nav-right">
        <div className="nav-gooey">
          <GooeyNav
            items={gooeyItems2}
            navigate={navigate}
            initialActiveIndex={1}
          />
        </div>

        {/* keep only the ones you want as plain buttons (remove BNPL/Marketplace duplicates) */}
      </div>
    </header>
  );
}
