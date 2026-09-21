/**
 * @copyright 2024 Braulio Stefano
 * @license Apache-2.0
 */

/**
 * Components
 */

import SkillsCard from './SkillsCard';

const skillItem = [
  // --- Frontend & Design ---
  {
    imgSrc: '/images/skills/next.svg',
    label: 'Next.js',
    desc: 'App Architecture',
  },
  {
    imgSrc: '/images/skills/react.svg',
    label: 'React',
    desc: 'UI Library',
  },
  {
    imgSrc: '/images/skills/Typescript.svg',
    label: 'TypeScript',
    desc: 'Type Safety',
  },
  {
    imgSrc: '/images/skills/tailwindcss.svg',
    label: 'TailwindCSS',
    desc: 'Design System',
  },
  {
    imgSrc: '/images/skills/figma.svg',
    label: 'Figma',
    desc: 'UI/UX & Design Systems',
  },

  // --- Backend & Data ---
  {
    imgSrc: '/images/skills/nodejs.svg',
    label: 'Node.js',
    desc: 'Backend Runtime',
  },
  {
    imgSrc: '/images/skills/sql.svg',
    label: 'SQL',
    desc: 'Relational Architecture',
  },
  {
    imgSrc: '/images/skills/mongodb.svg',
    label: 'MongoDB',
    desc: 'Scalable Database',
  },
  {
    imgSrc: '/images/skills/Ethereum.svg',
    label: 'Solidity',
    desc: 'EVM Architecture',
  },
  {
    imgSrc: '/images/skills/aws.svg',
    label: 'AWS',
    desc: 'Cloud Infrastructure',
  },
  {
    imgSrc: '/images/skills/cloudflare.svg',
    label: 'Cloudflare',
    desc: 'Edge & Security',
  },
  {
    imgSrc: '/images/skills/AIEcosystem.svg',
    label: 'AI Ecosystem',
    desc: 'LLM Integration',
  },
  {
    imgSrc: '/images/skills/adobe.svg',
    label: 'Adobe CC',
    desc: 'Multimedia Creation',
  },
  {
    imgSrc: '/images/skills/docker.svg',
    label: 'Docker',
    desc: 'Containerization',
  },
  {
    imgSrc: '/images/skills/learning.svg',
    label: 'Always Learning',
    desc: 'Currently: CS50, AWS Data Analytics',
  },
];

const Skills = () => {
  return (
    <section className="section">
      <div className="container">
        <h2 className="headline-2 reveal-up">Essential Tools I use</h2>

        <p className="text-zinc-400 mt-3 mb-8 max-w-[50ch] reveal-up">
          Discover the powerful tools and technologies I use to create
          exceptional, high-performing websites & applications.
        </p>

        <div className="grid gap-3 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
          {skillItem.map(({ imgSrc, label, desc }, key) => (
            <SkillsCard
              key={key}
              imgSrc={imgSrc}
              label={label}
              desc={desc}
              classes="reveal-up"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
