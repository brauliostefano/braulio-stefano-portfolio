import ScribbleFill from './ScribbleFill';

const skillItem = [
  {
    imgSrc: '/images/skills/next.svg',
    label: 'Next.js',
    desc: 'App Architecture',
  },
  { imgSrc: '/images/skills/react.svg', label: 'React', desc: 'UI Library' },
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

const StudioSkills = () => {
  return (
    <section
      id="studio-skills"
      className="relative w-full text-ink py-20 sm:py-24 px-6 sm:px-10 mb-52"
    >
      <div className="max-w-[1180px] mx-auto flex flex-col items-center">
        <h2 className="font-display font-black uppercase text-ink text-[14vw] sm:text-[6.25rem] leading-[0.86] w-fit reveal-up">
          <span className="block">Essential</span>
          <span className="block">Tools I use</span>
        </h2>

        <ul className="mt-12 sm:mt-16 flex flex-wrap justify-center gap-3 sm:gap-4 reveal-up">
          {skillItem.map(({ imgSrc, label }) => (
            <li
              key={label}
              className="skillTag scribble inline-flex items-center gap-2.5 rounded-full border border-brand px-5 py-2.5 sm:px-8 sm:py-3.5 font-display font-semibold text-base sm:text-xl text-brand"
            >
              <ScribbleFill from="left" />
              <img
                src={imgSrc}
                loading="lazy"
                alt=""
                width={22}
                height={22}
                className="w-[1.1em] h-[1.1em] object-contain"
              />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default StudioSkills;
