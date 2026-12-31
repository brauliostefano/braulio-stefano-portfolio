import ScribbleFill from './ScribbleFill';
import { useEffect, useRef, useState } from 'react';

interface Testimonial {
  headline: string;
  name: string;
  role: string;
  quote: string;
  imgSrc: string;
}

const baseTestimonials: Testimonial[] = [
  {
    headline: 'From outdated to rock solid',
    name: 'Eva Mireles',
    role: 'Marketing Lead',
    quote:
      'Managing this project meant dealing with some very outdated infrastructure that was holding the client back. Stefano took charge of the entire migration and moved everything to a modern setup that is fast and stable. He implemented the new content system and translation features perfectly and the client was extremely happy with the upgrade.',
    imgSrc: '/images/reviews/agaveazul2.svg',
  },
  {
    headline: 'Architecture and detail, in balance',
    name: 'Fernando Gamallo',
    role: 'IT Director',
    quote:
      'Leading the innovation team at Sanfer meant we had to modernize everything while keeping over ten applications running perfectly. Stefano was fundamental in helping us make that happen. He understood that we needed speed and stability and he delivered code that made our entire ecosystem faster. It is rare to find an engineer who understands the architecture as well as the details and Braulio has that balance perfectly.',
    imgSrc: '/images/reviews/sanfer2.svg',
  },
  {
    headline: 'Calm UX for a complex protocol',
    name: 'Lid Protocol Team',
    role: 'DeFi Platform',
    quote:
      "Navigating the technical depths of Web3 is a journey I'm still on, so having Braulio translate raw code into a seamless user experience was invaluable. He brought stability where we needed it most. His structured approach didn't just fix bugs; it gave the whole team the peace of mind to keep pushing forward.",
    imgSrc: '/images/reviews/lid2.svg',
  },
  {
    headline: 'Completely unflappable under load',
    name: 'Confidential Project',
    role: 'STMPD RCRDS',
    quote:
      "When Martjin and the whole team launch a project, the response from fans is immediate and overwhelming. Normally, such volume would overwhelm an entire team, but Stefano and the team made sure that everything was under control. I don't know what technical magic he used, or how they managed to keep the site from crashing, I just know that everything went perfectly while fans browsed calmly. This man is completely unflappable.",
    imgSrc: '/images/reviews/martingarrix.svg',
  },
];

const testimonials: Testimonial[] = [
  ...baseTestimonials,
  ...baseTestimonials.slice(0, 2),
];

const STACK_ROTATIONS = [0, -6, 4, -3, 5, -4];

const StudioTestimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isAnimatingRef = useRef(false);
  const [exitingIndex, setExitingIndex] = useState<number | null>(null);

  const total = testimonials.length;

  function goTo(targetIdx: number) {
    if (isAnimatingRef.current || targetIdx === activeIndex) return;
    isAnimatingRef.current = true;
    setExitingIndex(activeIndex);

    window.setTimeout(() => {
      setActiveIndex(targetIdx);
      setExitingIndex(null);
      isAnimatingRef.current = false;
    }, 300);
  }

  function goNext() {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setExitingIndex(activeIndex);

    window.setTimeout(() => {
      setActiveIndex((prev) => (prev + 1) % total);
      setExitingIndex(null);
      isAnimatingRef.current = false;
    }, 320);
  }

  function goPrev() {
    if (isAnimatingRef.current) return;
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <section id="testimonials" className="studio-testimonial-section-frame" aria-labelledby="studio-testimonials-heading">
      <div className="studio-testimonial-orange-stage">
        <div className="text-center mb-10 sm:mb-12 reveal-up">
          <p className="font-display uppercase tracking-[0.22em] text-xs sm:text-sm text-paper/85 mb-1">Kind Words</p>
          <h2 id="studio-testimonials-heading" className="font-display font-bold text-2xl sm:text-3xl text-paper">
            What our partners say
          </h2>
        </div>

        <div className="studio-card-stack" aria-live="polite">
          {testimonials.map((item, idx) => {
            const offset = (idx - activeIndex + total) % total;
            const rot = STACK_ROTATIONS[offset] || 0;
            const scale = 1 - offset * 0.032;
            const translateY = offset * 7;
            const zIndex = total - offset;

            return (
              <article
                key={`${item.name}-${idx}`}
                className={`studio-t-card${exitingIndex === idx ? ' is-exiting' : ''}`}
                style={{
                  zIndex,
                  opacity: offset > 4 ? 0 : 1,
                  transform: `translate3d(0, ${translateY}px, 0) rotate(${rot}deg) scale(${scale})`,
                }}
                onClick={() => (idx === activeIndex ? goNext() : goTo(idx))}
              >
                <h3 className="font-display font-bold text-2xl sm:text-4xl text-center text-brand tracking-tight">
                  {item.headline}
                </h3>

                <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-[170px_1fr] gap-5 sm:gap-8 items-center">
                  <div className="flex flex-col items-center text-center">
                    <figure className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-md border-2 border-brand/20 bg-paper">
                      <img
                        src={item.imgSrc}
                        alt={item.name}
                        width={96}
                        height={96}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <p className="mt-3 font-display font-bold text-sm sm:text-base text-brand">{item.name}</p>
                    <p className="text-xs text-brand/80 font-medium">{item.role}</p>
                  </div>

                  <div>
                    <p className="text-sm sm:text-[17px] leading-relaxed font-medium text-brand">&ldquo;{item.quote}&rdquo;</p>
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <span className="text-[11px] font-display uppercase tracking-widest text-brand/55">
                    0{idx + 1} / 0{total}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 flex items-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous testimonial"
            className="scribble px-5 py-2.5 rounded-full border border-paper/60 text-paper font-display font-semibold text-sm hover:text-ink focus-visible:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-paper"
          >
            <ScribbleFill from="right" color="paper" />
            &larr; Prev
          </button>

          <span className="text-xs sm:text-sm font-display font-semibold text-paper/90 min-w-[52px] text-center">
            {activeIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={goNext}
            aria-label="Next testimonial"
            className="scribble px-5 py-2.5 rounded-full bg-brand text-white font-display font-semibold text-sm hover:text-ink focus-visible:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-paper"
          >
            <ScribbleFill from="left" color="paper" />
            Next &rarr;
          </button>
        </div>

        <p className="mt-4 text-xs text-paper/75">Click the top card or the indicator lines on the right</p>

        <nav aria-label="Testimonial progress" className="hidden sm:flex flex-col items-end gap-3.5 absolute right-7 md:right-10 top-1/2 -translate-y-1/2 z-20">
          {testimonials.map((item, idx) => (
            <button
              key={`${item.name}-${idx}`}
              type="button"
              className={`studio-indicator-btn py-2 px-1 focus:outline-none${idx === activeIndex ? ' is-active' : ''}`}
              aria-label={`Go to testimonial ${idx + 1}`}
              onClick={() => goTo(idx)}
            >
              <span className="studio-indicator-line block" />
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
};

export default StudioTestimonials;
