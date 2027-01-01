import { useEffect, useRef, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

const WorkXReveal = ({ children }: { children: ReactNode }) => {
  const spacerRef = useRef<HTMLDivElement | null>(null);
  const xGroupRef = useRef<SVGGElement | null>(null);

  useGSAP(
    () => {
      const spacer = spacerRef.current;
      if (!spacer || !xGroupRef.current) return;

      gsap.fromTo(
        xGroupRef.current,
        { scale: 1, transformOrigin: '50% 50%' },
        {
          scale: 90,
          ease: 'none',
          transformOrigin: '50% 50%',
          scrollTrigger: {
            trigger: spacer,
            start: () => {
              const pause = parseFloat(
                getComputedStyle(spacer).getPropertyValue('--xPause'),
              );
              return `top+=${(window.innerHeight * pause) / 100} top`;
            },
            end: 'bottom bottom',
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );
    },
    { scope: spacerRef, dependencies: [] },
  );

  useEffect(() => {
    let timer = 0;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    ro.observe(document.getElementById('root') ?? document.body);
    return () => {
      window.clearTimeout(timer);
      ro.disconnect();
    };
  }, []);

  return (
    <div className="x-overlay-wrap">
      {children}

      <div className="x-overlay-spacer" ref={spacerRef}>
        <div className="x-sticky">
          <svg
            className="x-reveal-svg"
            viewBox="0 0 4519 3213"
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            <g className="x-mask-group" ref={xGroupRef}>
              <path
                fillRule="evenodd"
                fill="rgb(var(--brand))"
                d="M4519,0 L4519,3213 L0,3213 L0,0 L4519,0 Z M2322,1587.74993 L2278.24999,1587.74999 L2278.25006,1544 L2240.75003,1544 L2240.74994,1587.75003 L2197,1587.75011 L2197,1625.24989 L2240.74991,1625.25007 L2240.75008,1669 L2278.24992,1669 L2278.24996,1625.25003 L2322,1625.24999 L2322,1587.74993 Z"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default WorkXReveal;
