// src/pages/About.jsx
import React from 'react';
import ProfileCard from '../components/ProfileCard';
import '../styles/about.css';
import tabib from '../assets/images/tabib.jpg'; 
import Sieam from '../assets/images/sieam.jpg'; 
import Nafis from '../assets/images/nafis.jpg'; 
import Sayma from '../assets/images/sayma.jpg'; 

import background from '../assets/images/about.avif';
const teammates = [
  {
    name: "Tabib Hassan",
    title: "Frontend Developer",
    handle: "Otaku_Zoldyck",
    status: "Online",
    contactText: "Contact Me",
    avatarUrl: tabib
  },
  {
    name: "Sieam Shahriare",
    title: "AI Developer",
    handle: "Sieam",
    status: "Busy",
    contactText: "Reach Out",
    avatarUrl: Sieam
  },
  {
    name: "Nafis Ahnaf Jamil",
    title: "Backend Developer",
    handle: "Nafis",
    status: "Online",
    contactText: "Contact",
    avatarUrl: Nafis
  },
  {
    name: "Sayma Tasnim",
    title: "UI/UX Designer",
    handle: "Sayma",
    status: "Busy",
    contactText: "Reach Out",
    avatarUrl: Sayma
  }
];

export default function About() {
  // mottos cycle handled inside the hero component below
  return (
    <div className="about-root">
      <section className="about-hero">
        <img
          className="about-hero-image"
          src={background}
          alt="Vaultara team"
        />
        <div className="about-hero-overlay">
          <MottoRotator
            mottos={[
              "Secure Solutions, Seamless Service",
              "Trust. Transparency. Technology.",
              "Your security is our priority"
            ]}
            interval={3000}
          />
        </div>
      </section>

      <section className="team-section">
        <h2 className="team-heading">Meet the team</h2>

        <div className="team-grid">
          {teammates.map((t, i) => (
            <ProfileCard
              key={i}
              name={t.name}
              title={t.title}
              handle={t.handle}
              status={t.status}
              contactText={t.contactText}
              avatarUrl={t.avatarUrl}
              showUserInfo={true}
              enableTilt={true}
              enableMobileTilt={false}
              onContactClick={() => console.log('Contact clicked for', t.name)}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

/* MottoRotator component (local to this file) */
function MottoRotator({ mottos = [], interval = 3000 }) {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => {
      setIndex((p) => (p + 1) % mottos.length);
    }, interval);
    return () => clearInterval(id);
  }, [mottos.length, interval]);

  return (
    <div className="motto-rotator" aria-live="polite">
      {mottos.map((m, i) => (
        <div
          key={i}
          className={`motto-item ${i === index ? 'is-visible' : ''}`}
          aria-hidden={i === index ? "false" : "true"}
        >
          {m}
        </div>
      ))}
    </div>
  );
}
