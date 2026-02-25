import { Link } from 'react-router-dom';
import './Home.css';

const stats = [
  { value: '10', label: 'Training Modules' },
  { value: 'NQF 5', label: 'Qualification Level' },
  { value: '120+', label: 'Facilitation Hours' },
  { value: '2', label: 'Focus Areas' },
];

const highlights = [
  {
    icon: '🤝',
    title: 'Trauma-Informed Approach',
    description:
      'Learn to facilitate workshops using trauma-informed, rights-based methods that respect survivors and promote healing.',
  },
  {
    icon: '📚',
    title: 'Accredited Curriculum',
    description:
      'NQF Level 5 standardised content that meets South Africa\'s national safety and skills development priorities.',
  },
  {
    icon: '🏫',
    title: 'Schools & Families',
    description:
      'Equip yourself to deliver effective sessions in school and family settings, building community resilience.',
  },
  {
    icon: '⚖️',
    title: 'Rights-Based Framework',
    description:
      'Dismantle harmful cultural myths and strengthen protective factors through a human-rights lens.',
  },
];

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-badge">NQF Level 5 Accredited</span>
          <h1>GBV &amp; SUD Prevention Facilitator Training</h1>
          <p className="hero-description">
            Equipping facilitators to lead trauma-informed, rights-based workshops that combat
            Gender-Based Violence and Substance Use Disorders across South Africa.
          </p>
          <div className="hero-actions">
            <Link to="/modules" className="btn btn-primary">Start Training</Link>
            <Link to="/about" className="btn btn-secondary">Learn More</Link>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-circle">🛡️</div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        {stats.map((s) => (
          <div key={s.label} className="stat-item">
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Highlights */}
      <section className="highlights">
        <h2>Why This Programme?</h2>
        <div className="highlight-grid">
          {highlights.map((h) => (
            <div key={h.title} className="highlight-card">
              <span className="highlight-icon" aria-hidden="true">{h.icon}</span>
              <h3>{h.title}</h3>
              <p>{h.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Make a Difference?</h2>
        <p>
          Join a growing community of facilitators working to create safer schools and families
          across South Africa.
        </p>
        <Link to="/modules" className="btn btn-primary btn-large">
          View Training Modules →
        </Link>
      </section>
    </div>
  );
}
