import './About.css';

const team = [
  {
    initials: 'HI',
    name: 'Health-Integrated Services',
    role: 'Programme Developer & Accrediting Body',
    description:
      'Home Delivery arm of Health-Integrated Services, developing accredited programmes that reach communities across South Africa.',
  },
];

const objectives = [
  'Build a national cohort of qualified GBV and SUD prevention facilitators.',
  'Standardise trauma-informed, rights-based facilitation practice.',
  'Reduce GBV and substance use in schools and families through prevention education.',
  'Dismantle harmful cultural myths that normalise violence and substance misuse.',
  'Strengthen community protective factors for vulnerable populations.',
  "Provide a replicable, evidence-based response to South Africa's national safety priorities.",
];

const partners = [
  { icon: '🏫', name: 'Schools & Education Departments' },
  { icon: '🏥', name: 'Healthcare & Social Services' },
  { icon: '⚖️', name: 'Legal & Justice Organisations' },
  { icon: '🤝', name: 'Community-Based Organisations' },
  { icon: '🎓', name: 'SETA & Skills Development Bodies' },
  { icon: '🌍', name: 'International NGO Partners' },
];

export default function About() {
  return (
    <div className="about-page">
      <div className="page-header">
        <h1>About the Programme</h1>
        <p>
          A standardised, accredited NQF Level 5 programme equipping South African communities to
          prevent GBV and Substance Use Disorders.
        </p>
      </div>

      {/* Mission */}
      <section className="about-section">
        <div className="section-card mission-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To equip facilitators with the knowledge, skills and values to lead trauma-informed,
            rights-based prevention workshops that reduce Gender-Based Violence and Substance Use
            Disorders across South African schools and families.
          </p>
          <p>
            By combining evidence-based content with a strong human-rights framework, we create
            a standardised, replicable response to two of South Africa's most pressing national
            safety priorities.
          </p>
        </div>
      </section>

      {/* Objectives */}
      <section className="about-section">
        <h2 className="section-title">Programme Objectives</h2>
        <ul className="objectives-list">
          {objectives.map((obj) => (
            <li key={obj}>
              <span className="obj-check" aria-hidden="true">✅</span>
              {obj}
            </li>
          ))}
        </ul>
      </section>

      {/* Qualification details */}
      <section className="about-section">
        <h2 className="section-title">Qualification Details</h2>
        <div className="detail-grid">
          {[
            { label: 'Qualification Title', value: 'GBV & SUD Prevention Facilitator' },
            { label: 'NQF Level', value: '5' },
            { label: 'Total Credits', value: '42' },
            { label: 'Total Notional Hours', value: '420' },
            { label: 'Contact Hours', value: '126' },
            { label: 'Assessment Mode', value: 'Portfolio of Evidence (PoE)' },
            { label: 'Target Audience', value: 'Facilitators, Educators, Social Workers' },
            { label: 'Delivery Modes', value: 'Face-to-Face & Online Blended' },
          ].map((d) => (
            <div key={d.label} className="detail-item">
              <span className="detail-label">{d.label}</span>
              <span className="detail-value">{d.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="about-section">
        <h2 className="section-title">Our Partners</h2>
        <div className="partners-grid">
          {partners.map((p) => (
            <div key={p.name} className="partner-card">
              <span className="partner-icon" aria-hidden="true">{p.icon}</span>
              <span>{p.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="about-section">
        <h2 className="section-title">Who We Are</h2>
        {team.map((t) => (
          <div key={t.name} className="team-card">
            <div className="team-avatar">{t.initials}</div>
            <div>
              <h3>{t.name}</h3>
              <p className="team-role">{t.role}</p>
              <p className="team-desc">{t.description}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Contact */}
      <section className="about-section">
        <div className="contact-card">
          <h2>📬 Get in Touch</h2>
          <p>
            Interested in enrolling, partnering or learning more about the GBV-SUD-PREV programme?
            Reach out to the Health-Integrated Services Home Delivery team.
          </p>
          <div className="contact-links">
            <span>✉️ info@healthintegrated.co.za</span>
            <span>📞 +27 (0)11 000 0000</span>
            <span>🌐 healthintegrated.co.za</span>
          </div>
        </div>
      </section>
    </div>
  );
}
