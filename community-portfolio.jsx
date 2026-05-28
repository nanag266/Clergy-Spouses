import { useState } from "react";

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "spouses", label: "Meet Our Members" },
  { id: "programs", label: "Programs" },
  { id: "contact", label: "Support Us" },
];

const SPOUSES = [
  { name: "Abena Mensah", role: "Founding Member", initials: "AM", color: "#C8956C" },
  { name: "Kwame Asante", role: "Community Lead", initials: "KA", color: "#7A9E7E" },
  { name: "Efua Boateng", role: "Outreach Director", initials: "EB", color: "#D4847A" },
  { name: "Kofi Darko", role: "Programs Coordinator", initials: "KD", color: "#8B7BAB" },
  { name: "Ama Ofori", role: "Treasurer", initials: "AO", color: "#C8956C" },
  { name: "Yaw Frimpong", role: "Media & Communications", initials: "YF", color: "#5B8FA8" },
  { name: "Akosua Nkrumah", role: "Youth Liaison", initials: "AN", color: "#7A9E7E" },
  { name: "Kwabena Appiah", role: "Welfare Officer", initials: "KA", color: "#D4847A" },
];

const PROGRAMS = [
  {
    id: 1,
    title: "Annual Community Harvest Gala",
    date: "December 14, 2024",
    status: "done",
    category: "Celebration",
    description:
      "A night of gratitude, music, and togetherness as we celebrated another year of community growth. Over 200 members attended the grand banquet at the Community Centre.",
    highlight: "200+ attendees",
  },
  {
    id: 2,
    title: "Youth Leadership Summit",
    date: "March 8, 2025",
    status: "done",
    category: "Education",
    description:
      "A two-day immersive summit empowering the next generation of community leaders with workshops in public speaking, financial literacy, and civic engagement.",
    highlight: "48 youth graduates",
  },
  {
    id: 3,
    title: "Community Health & Wellness Fair",
    date: "May 17, 2025",
    status: "done",
    category: "Health",
    description:
      "Free health screenings, mental wellness talks, and nutritional guidance provided by volunteer healthcare professionals from within our community.",
    highlight: "Free screenings",
  },
  {
    id: 4,
    title: "Mid-Year Cultural Exchange",
    date: "August 2, 2025",
    status: "upcoming",
    category: "Culture",
    description:
      "Celebrating our diverse roots through food, dance, art, and storytelling. All families welcome to showcase their heritage and traditions.",
    highlight: "All families welcome",
  },
  {
    id: 5,
    title: "Back-to-School Drive",
    date: "September 6, 2025",
    status: "upcoming",
    category: "Education",
    description:
      "A community-wide effort to equip children with school supplies, uniforms, and mentorship as they begin the new academic year strong.",
    highlight: "Supplies & mentorship",
  },
  {
    id: 6,
    title: "End of Year Thanksgiving Dinner",
    date: "December 20, 2025",
    status: "upcoming",
    category: "Celebration",
    description:
      "Join us as we close out the year in gratitude and fellowship. A grand family dinner for all community members, free of charge.",
    highlight: "Open to all",
  },
];

const STYLE = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body, #root {
    font-family: 'DM Sans', sans-serif;
    background: #FAF8F4;
    color: #1C1A17;
    min-height: 100vh;
  }

  :root {
    --cream: #FAF8F4;
    --warm-white: #F5F1EA;
    --brown: #6B4B2A;
    --gold: #C8924A;
    --gold-light: #F0D9B5;
    --text: #1C1A17;
    --text-muted: #6B6459;
    --border: #E2DAD0;
    --green: #3D6B4A;
    --rose: #C45C5C;
  }

  .serif { font-family: 'Playfair Display', serif; }

  nav {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(250,248,244,0.95);
    backdrop-filter: blur(8px);
    border-bottom: 1px solid var(--border);
    padding: 0 2rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
  }

  .nav-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--brown);
    letter-spacing: -0.01em;
  }

  .nav-links {
    display: flex;
    gap: 0.25rem;
    list-style: none;
  }

  .nav-links button {
    background: none;
    border: none;
    padding: 0.5rem 1rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    font-weight: 400;
    color: var(--text-muted);
    cursor: pointer;
    border-radius: 6px;
    transition: all 0.2s;
    letter-spacing: 0.01em;
  }

  .nav-links button:hover { background: var(--warm-white); color: var(--text); }
  .nav-links button.active { background: var(--gold-light); color: var(--brown); font-weight: 500; }

  .hero {
    min-height: 88vh;
    display: flex;
    align-items: center;
    padding: 6rem 2rem;
    position: relative;
    overflow: hidden;
    background: var(--cream);
  }

  .hero-bg {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 60% at 80% 30%, rgba(200,146,74,0.12) 0%, transparent 70%),
      radial-gradient(ellipse 40% 50% at 10% 80%, rgba(107,75,42,0.08) 0%, transparent 60%);
    pointer-events: none;
  }

  .hero-pattern {
    position: absolute;
    top: 0; right: 0;
    width: 45%;
    height: 100%;
    background-image: repeating-linear-gradient(
      45deg,
      transparent,
      transparent 20px,
      rgba(200,146,74,0.04) 20px,
      rgba(200,146,74,0.04) 21px
    );
  }

  .hero-content {
    position: relative;
    max-width: 680px;
  }

  .hero-eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.5rem;
  }

  .hero-eyebrow::before {
    content: '';
    display: block;
    width: 24px;
    height: 1px;
    background: var(--gold);
  }

  .hero h1 {
    font-family: 'Playfair Display', serif;
    font-size: clamp(3rem, 6vw, 5rem);
    line-height: 1.05;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 1.5rem;
    letter-spacing: -0.02em;
  }

  .hero h1 em {
    font-style: italic;
    color: var(--brown);
  }

  .hero-desc {
    font-size: 1.125rem;
    line-height: 1.7;
    color: var(--text-muted);
    margin-bottom: 2.5rem;
    max-width: 520px;
    font-weight: 300;
  }

  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--brown);
    color: #FAF8F4;
    border: none;
    padding: 0.875rem 2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    font-weight: 500;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    letter-spacing: 0.01em;
  }

  .btn-primary:hover { background: #5A3C20; transform: translateY(-1px); }

  .btn-outline {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: transparent;
    color: var(--brown);
    border: 1px solid var(--brown);
    padding: 0.875rem 2rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    font-weight: 500;
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-outline:hover { background: var(--warm-white); }

  .hero-stats {
    display: flex;
    gap: 3rem;
    margin-top: 4rem;
    padding-top: 2rem;
    border-top: 1px solid var(--border);
  }

  .hero-stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 600;
    color: var(--brown);
  }

  .hero-stat-label {
    font-size: 0.8125rem;
    color: var(--text-muted);
    margin-top: 0.125rem;
    font-weight: 300;
  }

  .section {
    padding: 5rem 2rem;
    max-width: 1100px;
    margin: 0 auto;
  }

  .section-eyebrow {
    font-size: 0.75rem;
    font-weight: 500;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 0.75rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .section-eyebrow::before {
    content: '';
    display: block;
    width: 18px;
    height: 1px;
    background: var(--gold);
  }

  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 600;
    color: var(--text);
    line-height: 1.15;
    margin-bottom: 1rem;
    letter-spacing: -0.01em;
  }

  .section-subtitle {
    font-size: 1.0625rem;
    color: var(--text-muted);
    line-height: 1.7;
    max-width: 560px;
    font-weight: 300;
    margin-bottom: 3rem;
  }

  .member-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 1.5rem;
  }

  .member-card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 2rem 1.5rem;
    text-align: center;
    transition: all 0.25s;
  }

  .member-card:hover { transform: translateY(-3px); box-shadow: 0 8px 32px rgba(107,75,42,0.1); }

  .member-avatar {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1rem;
    font-family: 'Playfair Display', serif;
    font-size: 1.25rem;
    font-weight: 600;
    color: #fff;
  }

  .member-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.0625rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 0.25rem;
  }

  .member-role {
    font-size: 0.8125rem;
    color: var(--text-muted);
    font-weight: 300;
  }

  .programs-filter {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 2.5rem;
    flex-wrap: wrap;
  }

  .filter-btn {
    padding: 0.5rem 1.25rem;
    border-radius: 999px;
    border: 1px solid var(--border);
    background: transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    color: var(--text-muted);
    cursor: pointer;
    transition: all 0.2s;
  }

  .filter-btn:hover { border-color: var(--brown); color: var(--brown); }
  .filter-btn.active { background: var(--brown); border-color: var(--brown); color: #fff; }

  .programs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
  }

  .program-card {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 12px;
    overflow: hidden;
    transition: all 0.25s;
    display: flex;
    flex-direction: column;
  }

  .program-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(107,75,42,0.1); }

  .program-card-top {
    padding: 1.5rem;
    border-bottom: 1px solid var(--border);
    flex: 1;
  }

  .program-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1rem;
  }

  .program-status {
    display: inline-flex;
    align-items: center;
    gap: 0.375rem;
    font-size: 0.75rem;
    font-weight: 500;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
  }

  .status-done {
    background: #EAF3DE;
    color: #3B6D11;
  }

  .status-upcoming {
    background: #FFF3E0;
    color: #B45D0A;
  }

  .program-category {
    font-size: 0.75rem;
    color: var(--text-muted);
    letter-spacing: 0.06em;
    text-transform: uppercase;
    font-weight: 500;
  }

  .program-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.125rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 0.625rem;
    line-height: 1.3;
  }

  .program-desc {
    font-size: 0.875rem;
    color: var(--text-muted);
    line-height: 1.65;
    font-weight: 300;
  }

  .program-card-footer {
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .program-date {
    font-size: 0.8125rem;
    color: var(--text-muted);
    display: flex;
    align-items: center;
    gap: 0.375rem;
  }

  .program-highlight {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--gold);
    background: var(--gold-light);
    padding: 0.25rem 0.625rem;
    border-radius: 4px;
  }

  .donate-section {
    background: var(--brown);
    border-radius: 16px;
    padding: 4rem 3rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: center;
    margin-bottom: 4rem;
    position: relative;
    overflow: hidden;
  }

  .donate-section::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 240px; height: 240px;
    border: 1px solid rgba(200,146,74,0.3);
    border-radius: 50%;
  }

  .donate-section::after {
    content: '';
    position: absolute;
    bottom: -60px; right: 20px;
    width: 180px; height: 180px;
    border: 1px solid rgba(200,146,74,0.2);
    border-radius: 50%;
  }

  .donate-text .section-eyebrow { color: var(--gold); }
  .donate-text .section-eyebrow::before { background: var(--gold); }

  .donate-text .section-title { color: #FAF8F4; margin-bottom: 1rem; }
  .donate-text .section-subtitle { color: rgba(250,248,244,0.7); margin-bottom: 0; }

  .donate-amounts {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.75rem;
    margin-bottom: 1rem;
  }

  .amount-btn {
    padding: 0.75rem;
    border: 1px solid rgba(200,146,74,0.4);
    border-radius: 8px;
    background: rgba(200,146,74,0.1);
    color: #FAF8F4;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.2s;
    text-align: center;
  }

  .amount-btn:hover, .amount-btn.selected {
    background: var(--gold);
    border-color: var(--gold);
    color: #1C1A17;
  }

  .donate-input {
    width: 100%;
    padding: 0.75rem 1rem;
    border: 1px solid rgba(200,146,74,0.4);
    border-radius: 8px;
    background: rgba(255,255,255,0.08);
    color: #FAF8F4;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    margin-bottom: 1rem;
    outline: none;
  }

  .donate-input::placeholder { color: rgba(250,248,244,0.4); }
  .donate-input:focus { border-color: var(--gold); }

  .btn-gold {
    width: 100%;
    background: var(--gold);
    color: #1C1A17;
    border: none;
    padding: 0.9375rem;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    font-weight: 500;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
  }

  .btn-gold:hover { background: #D9A55A; }

  .contact-form-section {
    background: #fff;
    border: 1px solid var(--border);
    border-radius: 16px;
    padding: 3rem;
  }

  .form-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  .form-field {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .form-field.full { grid-column: 1 / -1; }

  .form-field label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text);
  }

  .form-field input,
  .form-field select,
  .form-field textarea {
    padding: 0.75rem 1rem;
    border: 1px solid var(--border);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 0.9375rem;
    color: var(--text);
    background: var(--cream);
    outline: none;
    transition: border-color 0.2s;
    resize: none;
  }

  .form-field input:focus,
  .form-field select:focus,
  .form-field textarea:focus { border-color: var(--brown); }

  .form-submit {
    grid-column: 1 / -1;
  }

  .success-banner {
    background: #EAF3DE;
    border: 1px solid #C0DD97;
    border-radius: 8px;
    padding: 1rem 1.5rem;
    color: #3B6D11;
    font-size: 0.9375rem;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  footer {
    background: var(--text);
    color: rgba(250,248,244,0.7);
    padding: 4rem 2rem 2rem;
    margin-top: 6rem;
  }

  .footer-inner {
    max-width: 1100px;
    margin: 0 auto;
  }

  .footer-top {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr;
    gap: 3rem;
    padding-bottom: 3rem;
    border-bottom: 1px solid rgba(250,248,244,0.1);
    margin-bottom: 2rem;
  }

  .footer-logo {
    font-family: 'Playfair Display', serif;
    font-size: 1.375rem;
    font-weight: 600;
    color: #FAF8F4;
    margin-bottom: 0.75rem;
  }

  .footer-desc {
    font-size: 0.875rem;
    line-height: 1.7;
    font-weight: 300;
    max-width: 260px;
  }

  .footer-col-title {
    font-size: 0.8125rem;
    font-weight: 500;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #FAF8F4;
    margin-bottom: 1rem;
  }

  .footer-links {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .footer-links button {
    background: none;
    border: none;
    color: rgba(250,248,244,0.6);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.875rem;
    cursor: pointer;
    padding: 0;
    font-weight: 300;
    transition: color 0.2s;
    text-align: left;
  }

  .footer-links button:hover { color: var(--gold); }

  .footer-bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.8125rem;
  }

  .home-values {
    background: var(--warm-white);
    border-top: 1px solid var(--border);
    border-bottom: 1px solid var(--border);
    padding: 5rem 2rem;
  }

  .values-grid {
    max-width: 1100px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 3rem;
  }

  .value-item {
    position: relative;
    padding-left: 1.5rem;
    border-left: 2px solid var(--gold-light);
  }

  .value-num {
    font-family: 'Playfair Display', serif;
    font-size: 0.75rem;
    color: var(--gold);
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  .value-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.1875rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 0.5rem;
  }

  .value-desc {
    font-size: 0.875rem;
    color: var(--text-muted);
    line-height: 1.7;
    font-weight: 300;
  }

  .tier-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
    margin-bottom: 4rem;
  }

  .tier-card {
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 2rem;
    background: #fff;
    transition: all 0.25s;
    position: relative;
    overflow: hidden;
  }

  .tier-card:hover { transform: translateY(-2px); box-shadow: 0 8px 32px rgba(107,75,42,0.1); }

  .tier-card.featured {
    border-color: var(--gold);
    border-width: 2px;
  }

  .tier-badge {
    position: absolute;
    top: 0; right: 0;
    background: var(--gold);
    color: #1C1A17;
    font-size: 0.6875rem;
    font-weight: 500;
    padding: 0.25rem 0.75rem;
    border-bottom-left-radius: 8px;
    letter-spacing: 0.04em;
  }

  .tier-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.1875rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 0.25rem;
  }

  .tier-amount {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 600;
    color: var(--brown);
    margin-bottom: 1rem;
  }

  .tier-amount span { font-size: 1rem; color: var(--text-muted); font-family: 'DM Sans'; font-weight: 300; }

  .tier-perks {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .tier-perks li {
    font-size: 0.875rem;
    color: var(--text-muted);
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-weight: 300;
  }

  .tier-perks li::before {
    content: '—';
    color: var(--gold);
    flex-shrink: 0;
    font-size: 0.75rem;
    margin-top: 0.1rem;
  }

  @media (max-width: 768px) {
    .donate-section { grid-template-columns: 1fr; gap: 2rem; padding: 2.5rem 1.5rem; }
    .footer-top { grid-template-columns: 1fr 1fr; gap: 2rem; }
    .footer-bottom { flex-direction: column; gap: 0.5rem; text-align: center; }
    .values-grid { grid-template-columns: 1fr; gap: 2rem; }
    .tier-grid { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr; }
    .form-field.full { grid-column: 1; }
    nav { padding: 0 1rem; }
    .nav-links button { padding: 0.5rem 0.625rem; font-size: 0.8125rem; }
    .hero { padding: 4rem 1.5rem; min-height: auto; }
  }
`;

function Hero({ setPage }) {
  return (
    <div className="hero">
      <div className="hero-bg" />
      <div className="hero-pattern" />
      <div className="hero-content">
        <div className="hero-eyebrow">Est. 2018 · Community of Excellence</div>
        <h1>
          Building <em>stronger</em> communities, together.
        </h1>
        <p className="hero-desc">
          We are a family-centered community dedicated to uplifting one another through
          fellowship, education, and shared purpose. Every member, every story, every
          contribution matters here.
        </p>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <button className="btn-primary" onClick={() => setPage("spouses")}>
            Meet Our Members →
          </button>
          <button className="btn-outline" onClick={() => setPage("programs")}>
            Our Programs
          </button>
        </div>
        <div className="hero-stats">
          {[
            { num: "340+", label: "Community members" },
            { num: "12", label: "Programs this year" },
            { num: "6 yrs", label: "Of service" },
          ].map((s) => (
            <div key={s.label}>
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function HomeValues() {
  return (
    <div className="home-values">
      <div className="values-grid">
        {[
          { n: "01", t: "Unity & Belonging", d: "We foster an inclusive environment where every family feels seen, valued, and connected to something larger than themselves." },
          { n: "02", t: "Service & Impact", d: "From health fairs to youth summits, our programs create measurable change within our community and beyond." },
          { n: "03", t: "Legacy & Growth", d: "We invest in the next generation — equipping youth with tools, mentors, and a community that believes in their potential." },
        ].map((v) => (
          <div className="value-item" key={v.n}>
            <div className="value-num">{v.n}</div>
            <div className="value-title">{v.t}</div>
            <p className="value-desc">{v.d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SpousesPage() {
  return (
    <div>
      <div style={{ background: "var(--warm-white)", borderBottom: "1px solid var(--border)", padding: "4rem 2rem 3rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-eyebrow">Our Community</div>
          <h1 className="section-title serif">Meet Our Members</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            The heart of our community is its people. Each member brings unique gifts,
            stories, and dedication to our shared vision of growth and togetherness.
          </p>
        </div>
      </div>
      <div className="section">
        <div className="member-grid">
          {SPOUSES.map((m) => (
            <div className="member-card" key={m.name}>
              <div className="member-avatar" style={{ background: m.color }}>
                {m.initials}
              </div>
              <div className="member-name">{m.name}</div>
              <div className="member-role">{m.role}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProgramsPage() {
  const [filter, setFilter] = useState("all");
  const filtered = PROGRAMS.filter((p) => filter === "all" || p.status === filter);
  return (
    <div>
      <div style={{ background: "var(--warm-white)", borderBottom: "1px solid var(--border)", padding: "4rem 2rem 3rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-eyebrow">Events & Initiatives</div>
          <h1 className="section-title serif">Our Programs</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            From celebrations to educational drives, our programs reflect the values
            that bind us — service, joy, and mutual upliftment.
          </p>
        </div>
      </div>
      <div className="section">
        <div className="programs-filter">
          {[
            { key: "all", label: "All Programs" },
            { key: "upcoming", label: "Upcoming" },
            { key: "done", label: "Completed" },
          ].map((f) => (
            <button
              key={f.key}
              className={`filter-btn${filter === f.key ? " active" : ""}`}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="programs-grid">
          {filtered.map((p) => (
            <div className="program-card" key={p.id}>
              <div className="program-card-top">
                <div className="program-meta">
                  <span className={`program-status status-${p.status}`}>
                    {p.status === "done" ? "✓ Completed" : "● Upcoming"}
                  </span>
                  <span className="program-category">{p.category}</span>
                </div>
                <div className="program-title">{p.title}</div>
                <p className="program-desc">{p.description}</p>
              </div>
              <div className="program-card-footer">
                <span className="program-date">📅 {p.date}</span>
                <span className="program-highlight">{p.highlight}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [amount, setAmount] = useState("GHS 50");
  const [custom, setCustom] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", type: "donation", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", phone: "", type: "donation", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      <div style={{ background: "var(--warm-white)", borderBottom: "1px solid var(--border)", padding: "4rem 2rem 3rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div className="section-eyebrow">Give & Partner</div>
          <h1 className="section-title serif">Support Our Mission</h1>
          <p className="section-subtitle" style={{ marginBottom: 0 }}>
            Your generosity powers everything we do. Whether you donate, sponsor a
            program, or lend your expertise — every contribution shapes our community.
          </p>
        </div>
      </div>

      <div className="section">
        <div className="tier-grid">
          {[
            { name: "Friend", amount: "GHS 50", span: "/month", perks: ["Monthly newsletter", "Community events access", "Member recognition"], featured: false },
            { name: "Patron", amount: "GHS 200", span: "/month", perks: ["All Friend benefits", "Name on programs", "Priority event seating", "Sponsor a youth slot"], featured: true },
            { name: "Champion", amount: "GHS 500", span: "/month", perks: ["All Patron benefits", "Logo on event banners", "Dedicated shout-out", "Board briefings"], featured: false },
          ].map((t) => (
            <div className={`tier-card${t.featured ? " featured" : ""}`} key={t.name}>
              {t.featured && <div className="tier-badge">MOST POPULAR</div>}
              <div className="tier-name">{t.name}</div>
              <div className="tier-amount">{t.amount}<span> {t.span}</span></div>
              <ul className="tier-perks">
                {t.perks.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="donate-section">
          <div className="donate-text">
            <div className="section-eyebrow">One-time Donation</div>
            <h2 className="section-title serif" style={{ fontSize: "2rem" }}>Give What You Can</h2>
            <p className="section-subtitle">
              Every amount, big or small, goes directly toward community programs,
              youth initiatives, and events that bring us all together.
            </p>
          </div>
          <div>
            <div className="donate-amounts">
              {["GHS 20", "GHS 50", "GHS 100", "GHS 200"].map((a) => (
                <button
                  key={a}
                  className={`amount-btn${amount === a ? " selected" : ""}`}
                  onClick={() => { setAmount(a); setCustom(""); }}
                >
                  {a}
                </button>
              ))}
            </div>
            <input
              className="donate-input"
              placeholder="Or enter a custom amount..."
              value={custom}
              onChange={(e) => { setCustom(e.target.value); setAmount(""); }}
            />
            <button className="btn-gold">Donate Now →</button>
          </div>
        </div>

        <div className="contact-form-section">
          <div className="section-eyebrow" style={{ marginBottom: "1rem" }}>Get in Touch</div>
          <h2 className="section-title serif" style={{ fontSize: "1.75rem", marginBottom: "0.5rem" }}>Sponsor or Partner with Us</h2>
          <p style={{ fontSize: "0.9375rem", color: "var(--text-muted)", marginBottom: "2rem", fontWeight: 300 }}>
            Interested in sponsoring a program or becoming a community partner? Fill out the form below and we'll be in touch within 48 hours.
          </p>
          {submitted && (
            <div className="success-banner">
              ✓ Thank you! Your message has been received. We'll be in touch soon.
            </div>
          )}
          <div className="form-grid">
            <div className="form-field">
              <label>Full Name</label>
              <input
                placeholder="e.g. Kwame Mensah"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>Phone Number</label>
              <input
                placeholder="+233 XX XXX XXXX"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
              />
            </div>
            <div className="form-field">
              <label>I am interested in</label>
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
                <option value="donation">Making a donation</option>
                <option value="sponsorship">Sponsoring a program</option>
                <option value="partnership">Community partnership</option>
                <option value="volunteer">Volunteering</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-field full">
              <label>Message</label>
              <textarea
                rows={4}
                placeholder="Tell us how you'd like to get involved or support our community..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </div>
            <div className="form-submit">
              <button className="btn-primary" style={{ padding: "0.9375rem 2.5rem" }} onClick={handleSubmit}>
                Send Message →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Footer({ setPage }) {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <div className="footer-logo">Ɔkwa Community</div>
            <p className="footer-desc">
              A family-centered community of excellence, growing together through
              fellowship, service, and shared purpose since 2018.
            </p>
          </div>
          <div>
            <div className="footer-col-title">Pages</div>
            <ul className="footer-links">
              {NAV_LINKS.map((l) => (
                <li key={l.id}><button onClick={() => setPage(l.id)}>{l.label}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Programs</div>
            <ul className="footer-links">
              <li><button onClick={() => setPage("programs")}>Upcoming Events</button></li>
              <li><button onClick={() => setPage("programs")}>Past Programs</button></li>
              <li><button onClick={() => setPage("contact")}>Sponsor a Program</button></li>
            </ul>
          </div>
          <div>
            <div className="footer-col-title">Connect</div>
            <ul className="footer-links">
              <li><button>Facebook</button></li>
              <li><button>Instagram</button></li>
              <li><button>WhatsApp Group</button></li>
              <li><button onClick={() => setPage("contact")}>Contact Us</button></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2025 Ɔkwa Community. All rights reserved.</span>
          <span>Built with love for our community.</span>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [page, setPage] = useState("home");

  const scrollTop = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <style>{STYLE}</style>
      <nav>
        <div className="nav-logo" style={{ cursor: "pointer" }} onClick={() => scrollTop("home")}>
          Ɔkwa Community
        </div>
        <ul className="nav-links">
          {NAV_LINKS.map((l) => (
            <li key={l.id}>
              <button
                className={page === l.id ? "active" : ""}
                onClick={() => scrollTop(l.id)}
              >
                {l.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main>
        {page === "home" && (
          <>
            <Hero setPage={scrollTop} />
            <HomeValues />
          </>
        )}
        {page === "spouses" && <SpousesPage />}
        {page === "programs" && <ProgramsPage />}
        {page === "contact" && <ContactPage />}
      </main>

      <Footer setPage={scrollTop} />
    </>
  );
}
