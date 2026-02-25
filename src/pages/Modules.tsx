import { useState } from 'react';
import './Modules.css';

interface Module {
  id: number;
  unit: string;
  title: string;
  category: 'GBV' | 'SUD' | 'Core';
  duration: string;
  credits: number;
  description: string;
  topics: string[];
}

const modules: Module[] = [
  {
    id: 1,
    unit: 'Unit 1',
    title: 'Introduction to Trauma-Informed Care',
    category: 'Core',
    duration: '12 hours',
    credits: 4,
    description:
      'Understand the foundations of trauma-informed practice and how adverse experiences affect individuals, families and communities.',
    topics: [
      'Defining trauma and its types',
      'Neurobiological impact of trauma',
      'Principles of trauma-informed care',
      'Secondary traumatic stress & self-care',
    ],
  },
  {
    id: 2,
    unit: 'Unit 2',
    title: 'Human Rights and the Law',
    category: 'Core',
    duration: '10 hours',
    credits: 4,
    description:
      'Explore South Africa\'s legal and constitutional framework protecting individuals from GBV and drug-related harm.',
    topics: [
      'Constitution and Bill of Rights (SA)',
      'Domestic Violence Act 116 of 1998',
      'Sexual Offences Act',
      'Drug and Drug Trafficking Act',
    ],
  },
  {
    id: 3,
    unit: 'Unit 3',
    title: 'Understanding Gender-Based Violence',
    category: 'GBV',
    duration: '14 hours',
    credits: 5,
    description:
      'Examine the forms, causes and consequences of GBV, dismantling harmful myths and stereotypes that perpetuate violence.',
    topics: [
      'Forms of GBV: physical, emotional, sexual, economic',
      'Power and gender dynamics',
      'Cultural myths vs evidence-based facts',
      'Cycle of violence model',
    ],
  },
  {
    id: 4,
    unit: 'Unit 4',
    title: 'Responding to GBV Survivors',
    category: 'GBV',
    duration: '12 hours',
    credits: 4,
    description:
      'Develop skills to provide safe, empathetic and rights-based first-response support to survivors of GBV.',
    topics: [
      'Disclosure handling and belief statements',
      'Safety planning with survivors',
      'Referral pathways and community resources',
      'Mandatory reporting obligations',
    ],
  },
  {
    id: 5,
    unit: 'Unit 5',
    title: 'Understanding Substance Use Disorders',
    category: 'SUD',
    duration: '12 hours',
    credits: 4,
    description:
      'Build knowledge of the nature, causes and impact of SUDs to reduce stigma and facilitate effective prevention.',
    topics: [
      'Defining SUD: abuse vs dependence',
      'Common substances in SA communities',
      'Risk and protective factors',
      'Stigma reduction and person-first language',
    ],
  },
  {
    id: 6,
    unit: 'Unit 6',
    title: 'SUD Prevention in Schools',
    category: 'SUD',
    duration: '10 hours',
    credits: 4,
    description:
      'Apply prevention strategies tailored to school environments, engaging learners, educators and parents.',
    topics: [
      'Age-appropriate prevention messaging',
      'Refusal skills and peer influence',
      'Life-skills integration',
      'Partnering with school management',
    ],
  },
  {
    id: 7,
    unit: 'Unit 7',
    title: 'The GBV–SUD Intersection',
    category: 'Core',
    duration: '10 hours',
    credits: 4,
    description:
      'Explore the complex relationship between GBV and substance use, and integrated intervention approaches.',
    topics: [
      'Co-occurrence statistics in SA',
      'Substances as a GBV risk factor',
      'Integrated vs siloed service models',
      'Trauma bonding and addiction',
    ],
  },
  {
    id: 8,
    unit: 'Unit 8',
    title: 'Facilitation Skills for Sensitive Topics',
    category: 'Core',
    duration: '14 hours',
    credits: 5,
    description:
      'Master facilitation techniques for delivering emotionally challenging workshops safely and effectively.',
    topics: [
      'Creating psychologically safe spaces',
      'Active listening and de-escalation',
      'Managing disclosures in group settings',
      'Cultural competence and humility',
    ],
  },
  {
    id: 9,
    unit: 'Unit 9',
    title: 'Family Systems and Protective Factors',
    category: 'Core',
    duration: '10 hours',
    credits: 4,
    description:
      'Understand family dynamics and strengthen the protective factors that buffer against GBV and SUD.',
    topics: [
      'Attachment theory basics',
      'Healthy vs unhealthy family roles',
      'Building resilience in families',
      'Community protective ecosystems',
    ],
  },
  {
    id: 10,
    unit: 'Unit 10',
    title: 'Planning & Evaluating Workshops',
    category: 'Core',
    duration: '12 hours',
    credits: 4,
    description:
      'Design, deliver and evaluate prevention workshops using evidence-based methods and participant feedback.',
    topics: [
      'Needs assessment and planning',
      'Session design and learning outcomes',
      'Participatory evaluation tools',
      'Reporting and continuous improvement',
    ],
  },
];

const categories: Array<'All' | 'Core' | 'GBV' | 'SUD'> = ['All', 'Core', 'GBV', 'SUD'];

export default function Modules() {
  const [filter, setFilter] = useState<'All' | 'Core' | 'GBV' | 'SUD'>('All');
  const [expanded, setExpanded] = useState<number | null>(null);

  const visible = filter === 'All' ? modules : modules.filter((m) => m.category === filter);

  return (
    <div className="modules-page">
      <div className="page-header">
        <h1>Training Modules</h1>
        <p>
          Ten accredited units comprising the NQF Level 5 GBV &amp; SUD Prevention Facilitator
          qualification.
        </p>
      </div>

      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? 'active' : ''} cat-${cat.toLowerCase()}`}
            onClick={() => setFilter(cat)}
          >
            {cat === 'All' ? '📋 All' : cat === 'Core' ? '🔵 Core' : cat === 'GBV' ? '🔴 GBV' : '🟠 SUD'}
            &nbsp;{cat !== 'All' ? '' : ''}
          </button>
        ))}
      </div>

      <div className="modules-list">
        {visible.map((mod) => (
          <div key={mod.id} className={`module-card cat-border-${mod.category.toLowerCase()}`}>
            <div
              className="module-header"
              onClick={() => setExpanded(expanded === mod.id ? null : mod.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && setExpanded(expanded === mod.id ? null : mod.id)}
              aria-expanded={expanded === mod.id}
            >
              <div className="module-meta">
                <span className={`category-badge cat-${mod.category.toLowerCase()}`}>
                  {mod.category}
                </span>
                <span className="unit-label">{mod.unit}</span>
              </div>
              <h2 className="module-title">{mod.title}</h2>
              <div className="module-stats">
                <span>⏱ {mod.duration}</span>
                <span>🎓 {mod.credits} Credits</span>
                <span className="expand-icon">{expanded === mod.id ? '▲' : '▼'}</span>
              </div>
            </div>

            {expanded === mod.id && (
              <div className="module-body">
                <p className="module-description">{mod.description}</p>
                <h3>Topics Covered</h3>
                <ul className="topics-list">
                  {mod.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="credits-summary">
        <p>
          Total Credits: <strong>42</strong> &nbsp;|&nbsp; Total Hours: <strong>126</strong>
          &nbsp;|&nbsp; Qualification: <strong>NQF Level 5</strong>
        </p>
      </div>
    </div>
  );
}
