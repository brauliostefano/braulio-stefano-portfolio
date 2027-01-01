import { useEffect, useRef } from 'react';

const CURVE_D =
  'M -43.0867 292.81 C 179.631 174.299 464.078 116.458 712.699 90.6403 C 934.59 67.5984 1166.5 74.6231 1436.89 105.117 L 5000 507';
const RIBBON_D =
  'M -43.0867 292.81 C 179.631 174.299 464.078 116.458 712.699 90.6403 C 934.59 67.5984 1166.5 74.6231 1436.89 105.117';

const PHRASE = 'BUILT TO SCALE \u2022 STYLED TO LAST \u2022 ';
const REPEATS = 6;
const SPEED_PX_PER_SEC = 70;

const StudioMarquee = () => {
  const pathRef = useRef<SVGPathElement | null>(null);
  const measureRef = useRef<SVGTextElement | null>(null);
  const textPathRef = useRef<SVGTextPathElement | null>(null);

  useEffect(() => {
    const path = pathRef.current;
    const measure = measureRef.current;
    const tp = textPathRef.current;
    if (!path || !measure || !tp) return;

    let totalLength = 0;
    let phraseLength = 0;
    let offsetPx = 0;
    let last = performance.now();
    let rafId = 0;

    function measureLengths() {
      totalLength = path!.getTotalLength();
      phraseLength = measure!.getComputedTextLength();
    }

    function tick(now: number) {
      const dt = (now - last) / 1000;
      last = now;

      if (phraseLength > 0 && totalLength > 0) {
        offsetPx = (offsetPx + SPEED_PX_PER_SEC * dt) % phraseLength;
        const offsetPercent = (offsetPx / totalLength) * 100;
        tp!.setAttribute('startOffset', `${(-offsetPercent).toFixed(4)}%`);
      }

      rafId = requestAnimationFrame(tick);
    }

    measureLengths();
    if ('fonts' in document) {
      document.fonts.ready.then(measureLengths).catch(() => {});
    }

    const views = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(rafId);
      if (!entry.isIntersecting) return;
      last = performance.now();
      rafId = requestAnimationFrame(tick);
    });
    views.observe(path.ownerSVGElement ?? path);

    return () => {
      cancelAnimationFrame(rafId);
      views.disconnect();
    };
  }, []);

  return (
    <section
      id="marquee"
      className="studio-marquee-section relative w-full pt-16 sm:pt-20 pb-0 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 370"
        className="w-full h-auto block overflow-visible reveal-up"
        aria-label="Built to scale, styled to last"
        role="img"
      >
        <defs>
          <path ref={pathRef} id="marquee-curve" d={CURVE_D} fill="none" />
          <path id="marquee-curve-ribbon" d={RIBBON_D} fill="none" />
        </defs>

        <use
          href="#marquee-curve-ribbon"
          stroke="rgb(var(--brand))"
          strokeWidth={154}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />

        <text
          ref={measureRef}
          x={-9999}
          y={-9999}
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight={800}
          fontSize={80}
          letterSpacing="0.04em"
          aria-hidden="true"
        >
          {PHRASE}
        </text>

        <text
          fill="#FFFFFF"
          fontFamily="'Space Grotesk', sans-serif"
          fontWeight={800}
          fontSize={80}
          letterSpacing="0.04em"
          dominantBaseline="central"
        >
          <textPath ref={textPathRef} href="#marquee-curve" startOffset="0%">
            {PHRASE.repeat(REPEATS)}
          </textPath>
        </text>
      </svg>
    </section>
  );
};

export default StudioMarquee;
