import './Resources.css';

interface Resource {
  id: number;
  title: string;
  type: 'Guide' | 'Toolkit' | 'Hotline' | 'Policy' | 'Research';
  description: string;
  link?: string;
  icon: string;
}

const resources: Resource[] = [
  {
    id: 1,
    icon: '📖',
    type: 'Guide',
    title: 'Facilitator Handbook: Trauma-Informed Workshops',
    description:
      'Step-by-step guide for planning and delivering trauma-informed prevention workshops in school and community settings.',
  },
  {
    id: 2,
    icon: '🛠️',
    type: 'Toolkit',
    title: 'GBV Awareness Toolkit',
    description:
      'Printable activities, discussion prompts and visual aids for GBV prevention sessions in diverse South African contexts.',
  },
  {
    id: 3,
    icon: '🛠️',
    type: 'Toolkit',
    title: 'SUD Prevention Activity Pack',
    description:
      'Interactive activities targeting adolescents: refusal skills, myth-busting cards and peer-influence scenarios.',
  },
  {
    id: 4,
    icon: '📋',
    type: 'Policy',
    title: 'Domestic Violence Act 116 of 1998',
    description:
      'Full text of South Africa\'s Domestic Violence Act — essential reference for facilitators on legal obligations.',
    link: 'https://www.gov.za/documents/domestic-violence-act',
  },
  {
    id: 5,
    icon: '📋',
    type: 'Policy',
    title: 'National Strategic Plan on GBV & Femicide 2020–2030',
    description:
      'Government\'s ten-year roadmap providing strategic context for GBV prevention programming in South Africa.',
    link: 'https://www.gov.za/sites/default/files/gcis_document/202010/national-strategic-plan-gender-based-violence-femicide.pdf',
  },
  {
    id: 6,
    icon: '☎️',
    type: 'Hotline',
    title: 'GBV Command Centre — 0800 428 428',
    description:
      'Free 24/7 GBV helpline for survivors and those at risk. Refer participants here in crisis situations.',
    link: 'tel:0800428428',
  },
  {
    id: 7,
    icon: '☎️',
    type: 'Hotline',
    title: 'SADAG Substance Abuse Line — 0800 12 13 14',
    description:
      'South African Depression and Anxiety Group 24-hour substance abuse counselling and referral line.',
    link: 'tel:0800121314',
  },
  {
    id: 8,
    icon: '🔬',
    type: 'Research',
    title: 'MRC Evidence Brief: GBV–SUD Co-occurrence in SA',
    description:
      'South African Medical Research Council synthesis of local evidence on the intersection of GBV and substance use.',
  },
  {
    id: 9,
    icon: '🔬',
    type: 'Research',
    title: 'WHO INSPIRE Framework',
    description:
      'Seven evidence-based strategies for ending violence against children — applicable across facilitation contexts.',
    link: 'https://www.who.int/publications/i/item/inspire-seven-strategies-for-ending-violence-against-children',
  },
];

const typeColors: Record<Resource['type'], string> = {
  Guide: 'type-guide',
  Toolkit: 'type-toolkit',
  Hotline: 'type-hotline',
  Policy: 'type-policy',
  Research: 'type-research',
};

export default function Resources() {
  return (
    <div className="resources-page">
      <div className="page-header">
        <h1>Facilitator Resources</h1>
        <p>
          Guides, toolkits, policies and support services to enhance your facilitation practice.
        </p>
      </div>

      <div className="resources-grid">
        {resources.map((r) => (
          <div key={r.id} className="resource-card">
            <span className="resource-icon" aria-hidden="true">{r.icon}</span>
            <span className={`resource-type ${typeColors[r.type]}`}>{r.type}</span>
            <h2 className="resource-title">{r.title}</h2>
            <p className="resource-description">{r.description}</p>
            {r.link && (
              <a
                href={r.link}
                className="resource-link"
                target={r.link.startsWith('tel') ? '_self' : '_blank'}
                rel="noreferrer"
              >
                {r.type === 'Hotline' ? 'Call Now' : 'View Resource'} →
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="crisis-banner">
        <span className="crisis-icon">🆘</span>
        <div>
          <strong>In an emergency:</strong> Contact SAPS on <strong>10111</strong> or the GBV
          Command Centre on <strong>0800 428 428</strong> (free, 24/7).
        </div>
      </div>
    </div>
  );
}
