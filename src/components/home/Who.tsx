"use client";

export default function WhoWeAreSection() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        .who-root {
          background: #ffffff;
          padding: 100px 64px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-sizing: border-box;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
        }

        .who-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #888;
          margin-bottom: 20px;
        }

        .who-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6c63ff, #a78bfa);
          flex-shrink: 0;
        }

        .who-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-weight: 400;
          font-size: clamp(32px, 3.5vw, 48px);
          line-height: 1.1;
          color: #0d0d1a;
          letter-spacing: -0.02em;
          margin: 0 0 24px 0;
        }

        .who-heading em {
          font-style: italic;
          color: #6c63ff;
        }

        .who-divider {
          width: 40px;
          height: 1px;
          background: #e0e0e0;
          margin: 0 auto 32px auto;
        }

        /* Quote block wrapping the paragraphs */
        .who-quote-block {
          position: relative;
          max-width: 680px;
          width: 100%;
          padding: 0 56px;
          box-sizing: border-box;
          margin-bottom: 40px;
        }

        .who-quote-block::before,
        .who-quote-block::after {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 100px;
          line-height: 1;
          color: #ede9ff;
          position: absolute;
        }

.who-quote-block::before {
  content: '"';
  top: -20px;
  left: 0;
}

        .who-desc {
          font-size: 15px;
          line-height: 1.8;
          color: #666;
          font-weight: 300;
          margin: 0 0 12px 0;
        }

        .who-stats {
          display: flex;
          gap: 56px;
          justify-content: center;
          margin-top: 16px;
        }

        .who-stat-num {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 32px;
          color: #0d0d1a;
          line-height: 1;
          margin-bottom: 4px;
        }

        .who-stat-label {
          font-size: 12px;
          color: #999;
          font-weight: 400;
          letter-spacing: 0.04em;
        }

        @media (max-width: 600px) {
          .who-root { padding: 64px 28px; }
          .who-quote-block { padding: 0 40px; }
          .who-stats { gap: 28px; }
        }
      `}</style>

      <section className="who-root">
        <div className="who-eyebrow">
          <div className="who-eyebrow-dot" />
          Who We Are
        </div>

        <h2 className="who-heading">
          Building the Future of<br />
          <em>AI Education</em> &amp; Research
        </h2>

        <div className="who-divider" />

        <div className="who-quote-block">
          <p className="who-desc">
            The AI Institute at KIIT DU serves as a central hub for advancing
            artificial intelligence across education, research, and industry
            collaboration.
          </p>
          <p className="who-desc">
            We empower students, faculty, and innovators through micro-courses,
            global partnerships, and cutting-edge infrastructure to drive
            real-world impact.
          </p>
        </div>

        <div className="who-stats">
          <div>
            <div className="who-stat-num">4+</div>
            <div className="who-stat-label">Global Partnerships</div>
          </div>
          <div>
            <div className="who-stat-num">GPU</div>
            <div className="who-stat-label">HPC Cluster</div>
          </div>
          <div>
            <div className="who-stat-num">K-1000</div>
            <div className="who-stat-label">Startup Incubator</div>
          </div>
        </div>
      </section>
    </>
  );
}