import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

const PHOTO_PORTFOLIO_URL = 'https://spiky-terms-260817.framer.app/';

const PHOTOS = [
  { src: '/images/projects/LaCotorrisa.png', alt: 'Proyecto La Cotorrisa' },
  { src: '/images/projects/LidSite.png', alt: 'Proyecto Lid Protocol' },
  { src: '/images/projects/Irix.png', alt: 'Proyecto Irix' },
  { src: '/images/projects/KinCamp.png', alt: 'Proyecto KinCamp' },
  { src: '/images/projects/Ting.png', alt: 'Proyecto Ting' },
];

const StudioPhotography = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;
      gsap.registerPlugin(ScrollTrigger);

      gsap.utils.toArray<HTMLElement>('.photo-line').forEach((line) => {
        gsap.fromTo(
          line,
          { yPercent: 110 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: line,
              start: 'top 95%',
              end: 'top 60%',
              scrub: true,
            },
          },
        );
      });

      const stack = section.querySelector<HTMLElement>('.photo-stack');
      const frames = gsap.utils.toArray<HTMLElement>('.photo-frame');
      const reduce = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches;
      if (stack && frames.length > 1 && !reduce) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stack,
            start: 'top 85%',
            end: 'bottom 45%',
            scrub: true,
          },
        });
        frames.slice(1).forEach((frame, i) => {
          tl.fromTo(
            frame,
            { yPercent: 100 },
            { yPercent: 0, ease: 'none', duration: 1 },
            i,
          );
        });
      }
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="studio-photography"
      data-header-theme="dark"
      aria-labelledby="studio-photography-heading"
      className="relative w-full overflow-hidden py-24 sm:py-32 px-6 sm:px-10 text-[#f1f1f1]"
      style={{ backgroundColor: '#001fbd' }}
    >
      <div className="mx-auto max-w-6xl flex flex-col items-center">
        <h2
          id="studio-photography-heading"
          className="font-display font-black uppercase text-center text-[clamp(3.5rem,10vw,9.5rem)] leading-[0.84] tracking-[-0.01em]"
        >
          <span className="block overflow-hidden">
            <span className="photo-line block">Obsessed</span>
          </span>
          <span className="block overflow-hidden relative z-0">
            <span className="photo-line block">with light</span>
          </span>
        </h2>

        <div className="photo-stack relative z-10 -mt-[4vw] w-[min(46vw,640px)] aspect-[4/3]">
          {PHOTOS.map((photo, i) => (
            <div
              key={photo.src}
              className="photo-frame absolute inset-0 overflow-hidden rounded-[4px] bg-[#0a1f1e]"
              style={{ zIndex: i + 1 }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 w-full flex flex-wrap items-end justify-between gap-6">
          <p className="border border-[#f1f1f1]/60 rounded-sm px-4 py-2 font-display font-semibold text-sm">
            Mexican born. Argentinian based.
          </p>

          <div className="text-right">
            <p className="font-display font-black uppercase text-2xl sm:text-3xl">
              Photography
            </p>
            <p className="mt-1 text-sm text-[#f1f1f1]/60">
              Editorial, festival and outdoor
            </p>
            <p className="text-sm text-[#f1f1f1]/60">
              Based in Mexico City. Available worldwide.
            </p>
            <a
              href={PHOTO_PORTFOLIO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center h-10 px-5 rounded-full border border-[#f1f1f1] font-display font-semibold text-sm hover:bg-[#f1f1f1] hover:text-[#041514] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1f1f1]"
            >
              See my photography
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioPhotography;
