"use client";

export default function ServicesSection() {
  const services = [
    {
      id: "courses",
      title: "AI Courses & Certifications",
      description:
        "Industry-aligned micro-courses and certifications built for the next generation of AI practitioners.",
      tags: ["Micro-courses", "Skill-based learning"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 6L4 15l18 9 18-9-18-9z" stroke="#0d0d1a" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M4 15v10M22 24v14M8 17.5v9C12 30 32 30 36 26.5v-9" stroke="#0d0d1a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "research",
      title: "Research & Innovation",
      description:
        "Work on real sponsored AI projects alongside leading faculty and industry collaborators.",
      tags: ["Real AI projects", "Faculty collaboration"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="5" stroke="#0d0d1a" strokeWidth="1.5" />
          <path d="M22 8v5M22 31v5M8 22H13M31 22h5M12.1 12.1l3.5 3.5M28.4 28.4l3.5 3.5M31.9 12.1l-3.5 3.5M15.6 28.4l-3.5 3.5" stroke="#0d0d1a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "infra",
      title: "Advanced Infrastructure",
      description:
        "State-of-the-art GPU clusters and hands-on AI labs for deep experimentation and learning.",
      tags: ["GPU clusters", "Hands-on labs"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="8" width="32" height="20" rx="2" stroke="#0d0d1a" strokeWidth="1.5" />
          <path d="M14 36h16M22 28v8" stroke="#0d0d1a" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="11" y="13" width="6" height="6" rx="1" stroke="#0d0d1a" strokeWidth="1.2" />
          <rect x="19" y="13" width="6" height="6" rx="1" stroke="#0d0d1a" strokeWidth="1.2" />
          <rect x="27" y="13" width="6" height="6" rx="1" stroke="#0d0d1a" strokeWidth="1.2" />
        </svg>
      ),
    },
    {
      id: "global",
      title: "Global Collaborations",
      description:
        "International exchange programs connecting students and faculty with partner institutions worldwide.",
      tags: ["Exchange programs", "International exposure"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="22" r="14" stroke="#0d0d1a" strokeWidth="1.5" />
          <path d="M8 22h28M22 8c-4 4-6 8-6 14s2 10 6 14M22 8c4 4 6 8 6 14s-2 10-6 14" stroke="#0d0d1a" strokeWidth="1.5" />
        </svg>
      ),
    },
    {
      id: "startup",
      title: "Startup & Mentorship",
      description:
        "The K-1000 incubator provides end-to-end support to turn breakthrough ideas into real ventures.",
      tags: ["K-1000 program", "Incubation support"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 6l2.5 8H32l-6.5 4.5 2.5 8L22 22l-6 4.5 2.5-8L12 14h7.5z" stroke="#0d0d1a" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M10 34h24M14 38h16" stroke="#0d0d1a" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "faculty",
      title: "Faculty Development",
      description:
        "Dedicated AI training and curriculum design programs empowering educators for the AI era.",
      tags: ["AI training", "Curriculum design"],
      icon: (
        <svg viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="22" cy="14" r="6" stroke="#0d0d1a" strokeWidth="1.5" />
          <path d="M10 36c0-6.6 5.4-12 12-12s12 5.4 12 12" stroke="#0d0d1a" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M30 20l2 2 5-5" stroke="#6c63ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500&display=swap');

        .svc-section {
          background: #ffffff;
          padding: 50px 64px;
          box-sizing: border-box;
          width: 100%;
          font-family: 'DM Sans', sans-serif;
        }

        .svc-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 48px;
          margin-bottom: 56px;
          max-width: 1280px;
          margin-left: auto;
          margin-right: auto;
        }

        .svc-header {
          flex: 1;
          max-width: 480px;
          text-align: left;
        }

        .svc-img-group {
          flex: 0 0 auto;
          display: flex;
          gap: 12px;
          margin-left: 6%;
        }

        .svc-img {
          width: 200px;
          height: 300px;
          object-fit: cover;
          border-radius: 20px;
          display: block;
          flex-shrink: 0;
        }

        .svc-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #888;
          margin-bottom: 16px;
        }

        .svc-eyebrow-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: linear-gradient(135deg, #6c63ff, #a78bfa);
          flex-shrink: 0;
        }

        .svc-heading {
          font-family: 'Instrument Serif', Georgia, serif;
          font-weight: 400;
          font-size: clamp(28px, 3vw, 44px);
          line-height: 1.1;
          color: #0d0d1a;
          letter-spacing: -0.02em;
          margin: 0 0 16px 0;
        }

        .svc-heading em {
          font-style: italic;
          color: #6c63ff;
        }

        .svc-subtext {
          font-size: 14.5px;
          color: #999;
          font-weight: 300;
          line-height: 1.75;
          max-width: 420px;
          margin: 0;
        }

        .svc-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          border: 1px solid #e8e8e8;
          max-width: 1280px;
          margin: 0 auto;
        }

        .svc-cell {
          padding: 40px 36px;
          border-right: 1px solid #e8e8e8;
          border-bottom: 1px solid #e8e8e8;
          transition: background 0.2s ease;
        }

        .svc-cell:hover {
          background: #fafafa;
        }

        .svc-cell:nth-child(3n) {
          border-right: none;
        }

        .svc-cell:nth-child(4),
        .svc-cell:nth-child(5),
        .svc-cell:nth-child(6) {
          border-bottom: none;
        }

        .svc-icon {
          width: 44px;
          height: 44px;
          margin-bottom: 28px;
        }

        .svc-icon svg {
          width: 44px;
          height: 44px;
        }

        .svc-cell-title {
          font-family: 'Instrument Serif', Georgia, serif;
          font-size: 22px;
          font-weight: 400;
          color: #0d0d1a;
          line-height: 1.2;
          margin: 0 0 10px 0;
        }

        .svc-cell-desc {
          font-size: 13.5px;
          color: #999;
          font-weight: 300;
          line-height: 1.7;
          margin: 0;
        }

        .svc-cell-tags {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .svc-tag {
          font-size: 12px;
          color: #bbb;
          font-weight: 400;
        }

        .svc-tag::before {
          content: "·  ";
        }

        @media (max-width: 1100px) {
          .svc-img {
            width: 160px;
            height: 240px;
          }
        }

        @media (max-width: 820px) {
          .svc-section {
            padding: 64px 24px;
          }

          .svc-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 32px;
          }

          .svc-img-group {
            width: 100%;
            margin-left: 0;
          }

          .svc-img {
            flex: 1;
            width: 0;
            height: 200px;
          }

          .svc-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .svc-cell:nth-child(3n) {
            border-right: 1px solid #e8e8e8;
          }

          .svc-cell:nth-child(2n) {
            border-right: none;
          }

          .svc-cell:nth-child(4),
          .svc-cell:nth-child(5),
          .svc-cell:nth-child(6) {
            border-bottom: 1px solid #e8e8e8;
          }

          .svc-cell:nth-child(5),
          .svc-cell:nth-child(6) {
            border-bottom: none;
          }
        }

        @media (max-width: 560px) {
          .svc-grid {
            grid-template-columns: 1fr;
          }

          .svc-cell {
            border-right: none !important;
          }

          .svc-cell:last-child {
            border-bottom: none;
          }
        }
      `}</style>

      <section className="svc-section">

        {/* ── Top: Header + Two Images ── */}
        <div className="svc-top">
          <div className="svc-header">
            <div className="svc-eyebrow">
              <div className="svc-eyebrow-dot" />
              What We Offer
            </div>
            <h2 className="svc-heading">
              Everything You Need to
              <br />
              <em>Learn, Build &amp; Grow</em>
            </h2>
            <p className="svc-subtext">
              From world-class AI courses to cutting-edge infrastructure — every
              resource you need to thrive in the age of artificial intelligence.
            </p>
          </div>

          {/* Two images sitting side by side */}
          <div className="svc-img-group">
            <img
              src="/brain1.svg"
              alt="AI learning environment"
              className="svc-img"
            />
            <img
              src="/brain2.svg"
              alt="AI research lab"
              className="svc-img"
            />
          </div>
        </div>

        {/* ── Services Grid ── */}
        <div className="svc-grid">
          {services.map((service) => (
            <div key={service.id} className="svc-cell">
              <div className="svc-icon">{service.icon}</div>
              <h3 className="svc-cell-title">{service.title}</h3>
              <p className="svc-cell-desc">{service.description}</p>
              <div className="svc-cell-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="svc-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  );
}