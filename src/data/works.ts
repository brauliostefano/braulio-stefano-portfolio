export interface WorkItem {
  imgSrc: string;
  title: string;
  kind?: string;
  tags: string[];
  status?: string;
  projectLink: string;
}

export const works: WorkItem[] = [
  {
    imgSrc: '/images/projects/LaCotorrisa.webp',
    title: 'La Cotorrisa',
    kind: 'UX/UI · Prototype',
    tags: ['🎨 View UX/UI Workflow'],
    status: 'Under Construction',
    projectLink:
      'https://www.figma.com/proto/Q4SiXbrRUkgnMX0H7OUKgB/figmaaa?node-id=155-431&p=f&t=p3iTd6BjGgVH4gPW-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=155%3A431',
  },
  {
    imgSrc: '/images/projects/twice.webp',
    title: 'TWICE Media House',
    kind: 'Agency website',
    tags: ['Vue.js', 'GSAP', 'WebGL', 'Cloudflare'],
    projectLink: 'https://twicemediahouse.com/',
  },
  {
    imgSrc: '/images/projects/martingarrix.webp',
    title: 'Martin Garrix Official Site',
    kind: 'Artist website',
    tags: ['High Traffic', 'React', 'AWS', 'Multimedia', 'GSAP'],
    projectLink: 'https://martingarrix.com/',
  },
  {
    imgSrc: '/images/projects/AgaveAzul.webp',
    title: 'Destilería Agave Azul',
    kind: 'Brand website',
    tags: ['Vercel', 'Vue.js', 'Cloudflare', 'Multilingual', 'Headless CMS'],
    projectLink: 'https://destiladoraagaveazul.mx/en/',
  },
  {
    imgSrc: '/images/projects/STMPDRCRDS.webp',
    title: 'STMPD RCRDS Studios',
    kind: 'Record label website',
    tags: ['React', 'Headless CMS', 'AWS', 'Framer Motion'],
    projectLink: 'https://www.stmpdstudios.com/',
  },
  {
    imgSrc: '/images/projects/LidApp.webp',
    title: 'Lid dApp',
    kind: 'Web3 SaaS',
    tags: ['Web3', 'Base L2', 'Next.js', 'Privy Auth', 'Wagmi'],
    projectLink: 'https://lid.pro/',
  },
  {
    imgSrc: '/images/projects/nexxus.webp',
    title: 'Nexxus Protocol',
    kind: 'Streaming platform',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
    projectLink: 'https://nexxusprotocol.netlify.app/',
  },
  {
    imgSrc: '/images/projects/LogoSanfer.webp',
    title: 'Sanfer Labs Ecosystem',
    kind: 'Corporate platform',
    tags: ['React', 'Azure DevOps', 'Docker'],
    projectLink: 'https://sanfer.com.mx/',
  },
  {
    imgSrc: '/images/projects/TecnologicoDeMonterrey.webp',
    title: 'Tecnológico de Monterrey',
    kind: 'Education platform',
    tags: ['Refactoring', 'Performance', 'Technical Debt', 'EdTech'],
    projectLink: 'https://tec.mx/',
  },
  {
    imgSrc: '/images/projects/Ting.webp',
    title: 'Ting',
    kind: 'Brand website',
    tags: ['Vue.js', 'Interactive UI', 'Azure', 'Motion'],
    projectLink: 'https://tingmexico.netlify.app/',
  },
  {
    imgSrc: '/images/projects/Irix.webp',
    title: 'Irix Gotas',
    kind: 'Brand website',
    tags: ['Cloudflare', 'Vue.js', 'Azure', 'SEO'],
    projectLink: 'https://irixgotas.com.ar/',
  },
];
