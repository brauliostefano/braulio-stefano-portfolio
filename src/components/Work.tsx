/**
 * @copyright 2024 Braulio Stefano
 * @license Apache-2.0
 */

import ProjectCard from './ProjectCard';

interface WorkItem {
  imgSrc: string;
  title: string;
  tags: string[];
  status?: string;
  projectLink: string;
}

const works: WorkItem[] = [
  {
    imgSrc: '/images/projects/LaCotorrisa.png',
    title: 'La Cotorrisa',
    tags: ['🎨 View UX/UI Workflow'],
    status: 'Under Construction',
    projectLink:
      'https://www.figma.com/proto/Q4SiXbrRUkgnMX0H7OUKgB/figmaaa?node-id=155-431&p=f&t=p3iTd6BjGgVH4gPW-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=155%3A431',
  },
  {
    imgSrc: '/images/projects/twice.png',
    title: 'TWICE Media House',
    tags: ['Vue.js', 'GSAP', 'WebGL', 'Cloudflare'],
    projectLink: 'https://twicemediahouse.com/',
  },
  {
    imgSrc: '/images/projects/martingarrix.png',
    title: 'Martin Garrix Official Site',
    tags: ['High Traffic', 'React', 'AWS', 'Multimedia', 'GSAP'],
    projectLink: 'https://martingarrix.com/',
  },
  {
    imgSrc: '/images/projects/AgaveAzul.png',
    title: 'Destilería Agave Azul',
    tags: ['Vercel', 'Vue.js', 'Cloudflare', 'Multilingual', 'Headless CMS'],
    projectLink: 'https://destiladoraagaveazul.mx/en/',
  },
  {
    imgSrc: '/images/projects/STMPDRCRDS.png',
    title: 'STMPD RCRDS Studios',
    tags: ['React', 'Headless CMS', 'AWS', 'Framer Motion'],
    projectLink: 'https://www.stmpdstudios.com/',
  },
  {
    imgSrc: '/images/projects/LidApp.png',
    title: 'Lid dApp',
    tags: ['Web3', 'Base L2', 'Next.js', 'Privy Auth', 'Wagmi'],
    projectLink: 'https://lid.pro/',
  },
  {
    imgSrc: '/images/projects/nexxus.png',
    title: 'Nexxus Protocol',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    projectLink: 'https://nexxusprotocol.netlify.app/',
  },
  {
    imgSrc: '/images/projects/LogoSanfer.png',
    title: 'Sanfer Labs Ecosystem',
    tags: ['React', 'Azure DevOps', 'Docker'],
    projectLink: 'https://sanfer.com.mx/',
  },
  {
    imgSrc: '/images/projects/TecnologicoDeMonterrey.png',
    title: 'Tecnológico de Monterrey',
    tags: ['Refactoring', 'Performance', 'Technical Debt', 'EdTech'],
    projectLink: 'https://tec.mx/',
  },
  {
    imgSrc: '/images/projects/Ting.png',
    title: 'Ting',
    tags: ['Vue.js', 'Interactive UI', 'Azure', 'Motion'],
    projectLink: 'https://tingmexico.netlify.app/',
  },
  {
    imgSrc: '/images/projects/Irix.png',
    title: 'Irix Gotas',
    tags: ['Cloudflare', 'Vue.js', 'Azure', 'SEO'],
    projectLink: 'https://irixgotas.com.ar/',
  },
];

const Work = () => {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <h2 id="work-heading" className="headline-2 mb-8 reveal-up">
          My Portfolio Highlights
        </h2>

        <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {works.map(({ imgSrc, title, tags, projectLink, status }) => (
            <ProjectCard
              key={title}
              imgSrc={imgSrc}
              title={title}
              tags={tags}
              projectLink={projectLink}
              status={status}
              classes="reveal-up"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
