import { useEffect, useRef, useState, type CSSProperties } from 'react';
import ScribbleFill from './ScribbleFill';

const HEADLINE = ['Engineering', 'that holds', 'under pressure'];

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
      className="relative w-full overflow-hidden px-6 sm:px-10 pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none hero-lines"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M -60 120 C 180 20, 220 260, 420 220 C 620 180, 520 40, 380 120 C 240 200, 300 420, 560 400 C 820 380, 860 120, 740 40 C 620 -40, 580 160, 860 220 C 1140 280, 1220 60, 1080 160 C 940 260, 1040 500, 1340 420 C 1500 380, 1520 220, 1500 140"
          stroke="rgb(var(--brand) / 0.1)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          d="M -40 560 C 200 440, 320 680, 560 600 C 800 520, 760 280, 960 320 C 1160 360, 1060 600, 1280 580 C 1420 568, 1480 480, 1520 420"
          stroke="rgb(var(--brand) / 0.07)"
          strokeWidth={20}
          strokeLinecap="round"
        />
      </svg>

      <div className="relative max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 lg:items-center">
        <div>
          <div className="reveal-up">
            <div
              className="hero-rise flex items-center gap-3 mb-8 sm:mb-10"
              style={order(0)}
            >
              <figure className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                <img
                  src="/images/kittie.jpg"
                  width={36}
                  height={36}
                  alt="Braulio Stefano"
                  className="w-full h-full object-cover"
                />
              </figure>
              <span className="relative w-2 h-2 rounded-full bg-emerald-500">
                <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping motion-reduce:animate-none" />
              </span>
              <p className="font-display font-semibold text-sm text-ink/70">
                Available for work
              </p>
            </div>
          </div>

          <div className="relative w-fit">
            <h1 className="font-display font-bold text-brand text-5xl sm:text-7xl md:text-8xl lg:text-7xl xl:text-[5.5rem] leading-[0.95] tracking-tight reveal-up">
              {HEADLINE.map((line, i) => (
                <span
                  key={line}
                  className="hero-rise block"
                  style={order(i + 1)}
                >
                  {line}{' '}
                </span>
              ))}
            </h1>

            <span
              className="hidden sm:block absolute z-10"
              style={{ top: '-18px', right: '4%', transform: 'rotate(-4deg)' }}
            >
              <span className="hero-rise hero-demo-badge" style={order(6)}>
                Full Stack
              </span>
            </span>

            <span
              className="hidden sm:block absolute z-10"
              style={{ bottom: '-22px', left: '2%', transform: 'rotate(3deg)' }}
            >
              <span
                className="hero-rise hero-demo-badge !bg-ink"
                style={order(7)}
              >
                Available now
              </span>
            </span>
          </div>

          <div className="flex sm:hidden flex-wrap items-center gap-2.5 mt-6">
            <span className="hero-demo-badge">Full Stack</span>
            <span className="hero-demo-badge !bg-ink">Available now</span>
          </div>

          <div className="mt-10 sm:mt-14 reveal-up">
            <div className="hero-rise" style={order(4)}>
              <p className="font-display font-medium text-base sm:text-lg leading-relaxed text-brand max-w-[46ch] text-pretty">
                Senior engineer building scalable ecosystems, high-performance
                UIs, and decentralized applications for teams like{' '}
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
                </a>
                , and{' '}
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
            </div>

            <div
              className="hero-rise mt-8 flex flex-wrap items-center gap-3"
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

              <div ref={cvRef} className="relative">
                <button
                  ref={cvButtonRef}
                  type="button"
                  onClick={() => setCvOpen((open) => !open)}
                  aria-expanded={cvOpen}
                  aria-controls="hero-cv-card"
                  className="scribble inline-flex items-center gap-2 h-12 border-[1.5px] border-brand text-brand hover:text-white focus-visible:text-white font-display font-semibold text-sm rounded-full px-5"
                >
                  <ScribbleFill from="right" />
                  <span
                    className="material-symbols-rounded text-[18px]"
                    aria-hidden="true"
                  >
                    download
                  </span>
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
                      <span
                        className="material-symbols-rounded text-[16px]"
                        aria-hidden="true"
                      >
                        arrow_downward
                      </span>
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

        <div className="hidden lg:block reveal-up">
          <figure
            className="hero-rise rounded-[2rem] overflow-hidden bg-gradient-to-t from-brand via-orange to-yellow"
            style={order(3)}
          >
            <img
              src="/images/Portfolio.png"
              width={656}
              height={800}
              alt="Braulio Stefano"
              className="w-full h-auto"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default StudioHero;
