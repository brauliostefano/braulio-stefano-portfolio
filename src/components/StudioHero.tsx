import { useEffect, useRef, useState, type CSSProperties } from 'react';
import HeroLane from './HeroLane';
import ScribbleFill from './ScribbleFill';
import UiIcon from './UiIcon';

const HEADLINE = ['It works on', 'your machine too.'];

const SWIRL =
  'M-90 52C-40 40 0 33 40 30C180 20 320 80 300 180C280 280 120 270 130 180C140 100 260 120 270 240C282 390 160 440 40 470C0 480 -40 490 -90 496';

const SQUIGGLE =
  'M620 830C580 840 525 810 460 780C330 720 250 640 330 570C420 495 480 620 380 650C240 690 50 560 80 410C110 270 330 260 350 370C368 470 210 480 200 370C188 230 330 120 470 40C520 12 560 0 620 -10';

const BLUE = {
  colors: ['#00c2ff', '#0131ff', '#6a00ff', '#00c2ff'],
  track: '#0131ff',
  trackAlpha: 0.14,
};
const SUNSET = {
  colors: ['#ffb900', '#ff6200', '#ff3d00', '#ffb900'],
  track: '#ff6200',
  trackAlpha: 0.16,
};

const SQUIGGLE_SIZE: [number, number] = [500, 800];
const SWIRL_SIZE: [number, number] = [360, 500];
const SQUIGGLE_AXIS: [[number, number], [number, number]] = [
  [80, 40],
  [460, 780],
];
const SWIRL_AXIS: [[number, number], [number, number]] = [
  [40, 30],
  [320, 470],
];

const order = (i: number) => ({ '--i': i }) as CSSProperties;

const StudioHero = () => {
  const [cvOpen, setCvOpen] = useState(false);
  const cvRef = useRef<HTMLDivElement | null>(null);
  const cvButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!cvOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!cvRef.current?.contains(event.target as Node)) setCvOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setCvOpen(false);
      cvButtonRef.current?.focus();
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [cvOpen]);

  return (
    <section
      id="studio-hero"
      className="relative w-full overflow-hidden px-6 sm:px-10 pt-28 pb-20 sm:pt-32 sm:pb-24"
    >
      <HeroLane
        className="heroSquiggle max-sm:hidden"
        path={SQUIGGLE}
        size={SQUIGGLE_SIZE}
        axis={SQUIGGLE_AXIS}
        palette={BLUE}
        duration={16000}
      />

      <HeroLane
        className="heroSwirl max-sm:hidden"
        path={SWIRL}
        size={SWIRL_SIZE}
        axis={SWIRL_AXIS}
        palette={SUNSET}
        duration={20000}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        <h1 className="heroTitle font-display font-black uppercase text-brand">
          {HEADLINE.map((line, i) => (
            <span key={line} className="hero-rise block" style={order(i + 1)}>
              {line}{' '}
            </span>
          ))}
        </h1>

        <div className="mt-8 sm:mt-6 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
          <figure
            className="hero-rise heroPortrait order-2 lg:order-1"
            style={order(3)}
          >
            <img
              src="/images/retrato-braulio-animado.svg"
              {...{ fetchpriority: 'high' }}
              width={832}
              height={1248}
              alt="Braulio Stefano"
            />
          </figure>

          <div className="order-1 lg:order-2">
            <p
              className="hero-rise hidden sm:block font-display font-medium text-xl lg:text-2xl leading-snug text-brand max-w-[32ch]"
              style={order(4)}
            >
              Senior full stack engineer with 7+ years and 24+ projects,
              building React, Next.js and Web3 products for teams like{' '}
              <a
                href="https://sanfer.com.mx/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
              >
                Sanfer
              </a>
              ,{' '}
              <a
                href="https://app.lid.pro/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
              >
                Lid
              </a>{' '}
              and{' '}
              <a
                href="https://martingarrix.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 decoration-brand/40 hover:decoration-brand transition-colors"
              >
                Martin Garrix
              </a>
              .
            </p>

            <div
              className="heroActions hero-rise relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3 sm:justify-start"
              style={order(5)}
            >
              <a
                href="#contact"
                className="scribble inline-flex items-center gap-3 bg-ink text-white font-display font-semibold text-sm rounded-full pl-5 pr-2 py-2"
              >
                <ScribbleFill from="left" />
                <span>Let&rsquo;s Talk</span>
                <span className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm">
                  &#8599;
                </span>
              </a>

              <div ref={cvRef} className="sm:relative">
                <button
                  ref={cvButtonRef}
                  type="button"
                  onClick={() => setCvOpen((open) => !open)}
                  aria-expanded={cvOpen}
                  aria-controls="hero-cv-card"
                  className="scribble inline-flex items-center gap-2 h-12 border-[1.5px] border-brand text-brand hover:text-white focus-visible:text-white font-display font-semibold text-sm rounded-full px-5"
                >
                  <ScribbleFill from="right" />
                  <UiIcon name="download" />
                  Download CV
                </button>

                <div
                  id="hero-cv-card"
                  role="dialog"
                  aria-label="Download CV"
                  data-open={cvOpen}
                  className="hero-cv-card absolute bottom-full left-0 mb-4 z-30 w-[min(18rem,80vw)] bg-ink text-paper rounded-2xl p-4 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)]"
                >
                  <p className="font-display text-sm leading-relaxed">
                    Before you get my CV, let&rsquo;s talk. Send a quick note in
                    the form and I&rsquo;ll reply with it.
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <a
                      href="#contact"
                      onClick={() => setCvOpen(false)}
                      className="press inline-flex items-center gap-1.5 bg-brand text-white font-display font-semibold text-xs rounded-full px-3.5 py-2"
                    >
                      Go to the form
                      <UiIcon name="arrow_downward" size={16} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setCvOpen(false)}
                      className="font-display text-xs text-paper/70 hover:text-paper transition-colors"
                    >
                      Not now
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudioHero;
