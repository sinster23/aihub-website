"use client";

import { Suspense, lazy } from "react";

const Spline = lazy(() => import("@splinetool/react-spline"));

export default function HeroSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes rayPulse {
          0%, 100% { opacity: 0.55; }
          50%       { opacity: 0.8; }
        }

        .hero-section {
          position: relative;
          width: 100%;
          height: 92svh;
          background: #0e0e12;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          font-family: 'DM Sans', sans-serif;
          border-bottom-left-radius: 36px;
          border-bottom-right-radius: 36px;
        }

        .hero-ray {
          position: absolute;
          top: -5%; left: 50%;
          transform: translateX(-50%);
          width: 140%;
          height: 115%;
          background: conic-gradient(
            from 270deg at 50% 0%,
            transparent 36deg,
            rgba(255,255,255,0.05) 43deg,
            rgba(255,255,255,0.13) 48deg,
            rgba(255,255,255,0.05) 53deg,
            transparent 60deg
          );
          pointer-events: none;
          z-index: 0;
          animation: rayPulse 5s ease-in-out infinite;
        }

        .hero-ray-2 {
          position: absolute;
          top: -5%; left: 44%;
          transform: translateX(-50%);
          width: 120%;
          height: 110%;
          background: conic-gradient(
            from 270deg at 50% 0%,
            transparent 38deg,
            rgba(255,255,255,0.03) 46deg,
            rgba(255,255,255,0.07) 50deg,
            rgba(255,255,255,0.03) 54deg,
            transparent 62deg
          );
          pointer-events: none;
          z-index: 0;
          animation: rayPulse 7s ease-in-out infinite reverse;
        }

        .hero-glow {
          position: absolute;
          top: -80px; left: 50%;
          transform: translateX(-50%);
          width: 900px; height: 500px;
          background: radial-gradient(
            ellipse at 50% 0%,
            rgba(255,255,255,0.08) 0%,
            rgba(255,255,255,0.02) 45%,
            transparent 70%
          );
          pointer-events: none;
          z-index: 0;
        }

        /* ── NAVBAR ── */
        .hero-nav {
          position: absolute;
          top: 0; left: 0; right: 0;
          z-index: 50;
          height: 68px; padding: 0 52px;
          display: flex; align-items: center; justify-content: space-between;
          animation: fadeIn 0.5s ease both;
        }

        .nav-logo {
          display: flex; align-items: center; gap: 10px;
          font-family: 'Instrument Serif', serif;
          font-size: 21px; color: #fff;
          letter-spacing: -0.02em; text-decoration: none;
        }

        .nav-logo-mark {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #6c63ff, #a78bfa);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-size: 15px;
        }

        .nav-links {
          display: flex; align-items: center;
          gap: 36px; list-style: none; margin: 0; padding: 0;
        }

        .nav-links a {
          font-size: 14px; font-weight: 400;
          color: rgba(255,255,255,0.42);
          text-decoration: none; transition: color 0.2s;
        }
        .nav-links a:hover { color: #fff; }

        .nav-btn {
          background: rgba(255,255,255,0.07);
          color: rgba(255,255,255,0.8);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 100px; padding: 9px 22px;
          font-size: 13.5px; font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer; transition: background 0.2s, border-color 0.2s;
        }
        .nav-btn:hover {
          background: rgba(255,255,255,0.13);
          border-color: rgba(255,255,255,0.26);
        }

        /* ── BODY ── */
        .hero-body {
          position: relative; z-index: 1;
          flex: 1;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          min-height: 100svh;
          padding-top: 68px;
        }

        /* ── LEFT — shifted slightly right ── */
        .hero-left {
          padding: 0 48px 0 96px;
          display: flex; flex-direction: column; justify-content: center;
        }

        .hero-institution {
          display: inline-flex; align-items: center;
          gap: 8px; margin-bottom: 22px;
          animation: fadeUp 0.5s ease 0.05s both;
        }
        .hero-institution-line {
          width: 20px; height: 1.5px;
          background: #a78bfa; border-radius: 2px; flex-shrink: 0;
        }
        .hero-institution span {
          font-size: 11px; font-weight: 500;
          letter-spacing: 0.1em; text-transform: uppercase; color: #a78bfa;
        }

        .hero-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-weight: 400;
          font-size: clamp(34px, 3.8vw, 54px);
          line-height: 1.1; color: #f0eeea;
          letter-spacing: -0.02em;
          margin: 0 0 12px 0;
          animation: fadeUp 0.6s ease 0.12s both;
        }

        .hero-credibility {
          font-size: 13px; color: rgba(255,255,255,0.28);
          margin: 0 0 26px 0;
          animation: fadeUp 0.6s ease 0.18s both;
        }

        .hero-rule {
          width: 32px; height: 1px;
          background: rgba(255,255,255,0.1);
          margin-bottom: 22px;
          animation: fadeUp 0.6s ease 0.2s both;
        }

        .hero-subtext {
          font-size: 14px; line-height: 1.75;
          color: rgba(255,255,255,0.35);
          font-weight: 300; max-width: 380px;
          margin: 0 0 34px 0;
          animation: fadeUp 0.6s ease 0.25s both;
        }

        .hero-cta-row {
          display: flex; align-items: center;
          gap: 12px; margin-bottom: 44px;
          animation: fadeUp 0.6s ease 0.3s both;
        }

        .btn-primary {
          background: #fff; color: #0e0e12;
          border: none; border-radius: 100px;
          padding: 12px 26px;
          font-size: 13.5px; font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer; transition: opacity 0.2s, transform 0.15s;
        }
        .btn-primary:hover { opacity: 0.88; transform: translateY(-1px); }

        .btn-ghost {
          background: transparent;
          color: rgba(255,255,255,0.42);
          border: 1px solid rgba(255,255,255,0.1);
          border-radius: 100px; padding: 11px 22px;
          font-size: 13.5px; font-weight: 400;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer; transition: border-color 0.2s, color 0.2s;
        }
        .btn-ghost:hover {
          border-color: rgba(255,255,255,0.26);
          color: rgba(255,255,255,0.78);
        }

        .hero-trust {
          display: flex; align-items: center;
          animation: fadeUp 0.6s ease 0.36s both;
        }
        .trust-item {
          padding-right: 22px; margin-right: 22px;
          border-right: 1px solid rgba(255,255,255,0.07);
        }
        .trust-item:last-child { border-right: none; padding-right: 0; margin-right: 0; }
        .trust-num {
          font-family: 'Instrument Serif', serif;
          font-size: 22px; color: #f0eeea;
          line-height: 1; margin-bottom: 3px;
        }
        .trust-label {
          font-size: 10.5px; color: rgba(255,255,255,0.25);
          letter-spacing: 0.06em; text-transform: uppercase;
        }

        /* ── RIGHT — Spline ── */
        .hero-right {
          position: relative;
          height: 100%; min-height: 600px;
        }

        .spline-wrapper {
          position: absolute; inset: 0; z-index: 1;
        }

        .spline-wrapper canvas {
          background: transparent !important;
        }

        .spline-wrapper > div {
          background: transparent !important;
        }

        .spline-loader {
          position: absolute; inset: 0;
          display: flex; align-items: center; justify-content: center;
          z-index: 2;
        }

        .spline-spinner {
          width: 36px; height: 36px;
          border-radius: 50%;
          border: 2px solid rgba(255,255,255,0.08);
          border-top-color: rgba(255,255,255,0.4);
          animation: spin 0.8s linear infinite;
        }

        @keyframes spin { to { transform: rotate(360deg); } }

        /* ── MOBILE ── */
        @media (max-width: 768px) {
          .hero-section {
            height: auto;
            min-height: 92svh;
            border-bottom-left-radius: 24px;
            border-bottom-right-radius: 24px;
          }

          /* single column, left content fills full width */
          .hero-body {
            grid-template-columns: 1fr;
            min-height: unset;
            padding-bottom: 56px;
          }

          /* shift left content slightly right on mobile too */
          .hero-left {
            padding: 52px 32px 0 48px;
          }

          /* completely hide the 3D bot on small screens */
          .hero-right {
            display: none;
          }

          .nav-links { display: none; }
          .hero-nav  { padding: 0 20px; }
        }
      `}</style>

      <section className="hero-section">

        <div className="hero-ray" />
        <div className="hero-ray-2" />
        <div className="hero-glow" />

        {/* ── NAVBAR ── */}
        <nav className="hero-nav">
          <a href="/" className="nav-logo">
            <div className="nav-logo-mark">E</div>
            EduAI
          </a>
          <ul className="nav-links">
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
          <button className="nav-btn">Student Access</button>
        </nav>

        {/* ── BODY ── */}
        <div className="hero-body">

          <div className="hero-left">
            <h1 className="hero-heading">
              Advancing AI Education,<br />
              Research &amp; Innovation
            </h1>

            <p className="hero-credibility">
              An initiative by KIIT Deemed to be University
            </p>

            <p className="hero-subtext">
              Empowering students, faculty, and industry through adaptive
              AI programs, sponsored research, and world-class computing
              infrastructure.
            </p>

            <div className="hero-cta-row">
              <button className="btn-primary">Explore Programs</button>
              <button className="btn-ghost">Learn More</button>
            </div>

            <div className="hero-trust">
              <div className="trust-item">
                <div className="trust-num">10,000+</div>
                <div className="trust-label">Students</div>
              </div>
              <div className="trust-item">
                <div className="trust-num">50+</div>
                <div className="trust-label">AI Programs</div>
              </div>
              <div className="trust-item">
                <div className="trust-num">Global</div>
                <div className="trust-label">Collaborations</div>
              </div>
            </div>
          </div>

          {/* RIGHT — hidden on mobile via CSS */}
          <div className="hero-right">
            <div className="spline-wrapper">
              <Suspense fallback={
                <div className="spline-loader">
                  <div className="spline-spinner" />
                </div>
              }>
                <Spline
                  scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                  style={{ width: "100%", height: "100%", background: "transparent" }}
                  onLoad={(splineApp) => {
                    try {
                      const bg = splineApp.findObjectByName("Background");
                      if (bg) bg.visible = false;
                    } catch (_) {}
                  }}
                />
              </Suspense>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}