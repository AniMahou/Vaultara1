import React from "react";
import "../index.css";

import Hyperspeed from "../components/Hyperspeed";

// the component will fill the height/width of its parent container, edit the CSS to change this
// the options below are the default values

<Hyperspeed
  effectOptions={{
    onSpeedUp: () => {},
    onSlowDown: () => {},
    distortion: "turbulentDistortion",
    length: 400,
    roadWidth: 10,
    islandWidth: 2,
    lanesPerRoad: 4,
    fov: 90,
    fovSpeedUp: 150,
    speedUp: 2,
    carLightsFade: 0.4,
    totalSideLightSticks: 20,
    lightPairsPerRoadWay: 40,
    shoulderLinesWidthPercentage: 0.05,
    brokenLinesWidthPercentage: 0.1,
    brokenLinesLengthPercentage: 0.5,
    lightStickWidth: [0.12, 0.5],
    lightStickHeight: [1.3, 1.7],
    movingAwaySpeed: [60, 80],
    movingCloserSpeed: [-120, -160],
    carLightsLength: [400 * 0.03, 400 * 0.2],
    carLightsRadius: [0.05, 0.14],
    carWidthPercentage: [0.3, 0.5],
    carShiftX: [-0.8, 0.8],
    carFloorSeparation: [0, 5],
    colors: {
      roadColor: 0x080808,
      islandColor: 0x0a0a0a,
      background: 0x000000,
      shoulderLines: 0xffffff,
      brokenLines: 0xffffff,
      leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
      rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
      sticks: 0x03b3c3,
    },
  }}
/>;

//lalala
export default function Home() {
  return (
    <section className="home-hero">
      {/* background effect */}
      {Hyperspeed ? (
        <Hyperspeed className="hyperspeed-bg" speed={0.6} starCount={150} />
      ) : (
        <div className="fallback-bg" />
      )}

      <div className="hero-inner">
        <h1 className="hero-title">Welcome to Vaultara</h1>
        <p className="hero-sub">
          Smart BNPL, secure P2P marketplace and more — built with care.
        </p>

        <div className="hero-cta-row">
          <button className="cta">Explore Marketplace</button>
          <button className="cta ghost">Learn More</button>
        </div>

        <div className="floating-cards">
          <div className="card card-1">Fast</div>
          <div className="card card-2">Secure</div>
          <div className="card card-3">Reliable</div>
        </div>
      </div>
    </section>
  );
}
