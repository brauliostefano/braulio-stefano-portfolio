import { useState, useRef, useEffect, type TouchEvent } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import ReviewCard from './ReviewCard';

const ArrowLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 -960 960 960"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M560-240 320-480l240-240 56 56-184 184 184 184-56 56Z" />
  </svg>
);

const ArrowRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 -960 960 960"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M504-480 320-664l56-56 240 240-240 240-56-56 184-184Z" />
  </svg>
);

interface ReviewItem {
  content: string;
  name: string;
  imgSrc: string;
  company: string;
}

const reviews: ReviewItem[] = [
  {
    content:
      'Managing this project meant dealing with some very outdated infrastructure that was holding the client back. Stefano took charge of the entire migration and moved everything to a modern setup that is fast and stable. He implemented the new content system and translation features perfectly and the client was extremely happy with the upgrade.',
    name: 'Eva Mireles',
    imgSrc: '/images/reviews/agaveazul2.svg',
    company: 'Marketing Lead',
  },
  {
    content:
      'Leading the innovation team at Sanfer meant we had to modernize everything while keeping over ten applications running perfectly. Stefano was fundamental in helping us make that happen. He understood that we needed speed and stability and he delivered code that made our entire ecosystem faster. It is rare to find an engineer who understands the architecture as well as the details and Braulio has that balance perfectly.',
    name: 'Fernando Gamallo',
    imgSrc: '/images/reviews/sanfer2.svg',
    company: 'IT Director',
  },
  {
    content:
      "Navigating the technical depths of Web3 is a journey I'm still on, so having Braulio translate raw code into a seamless user experience was invaluable. He brought stability where we needed it most. His structured approach didn't just fix bugs; it gave the whole team the peace of mind to keep pushing forward.",
    name: 'Lid Protocol Team',
    imgSrc: '/images/reviews/lid2.svg',
    company: 'DeFi Platform',
  },
  {
    content:
      "When Martjin and the whole team launch a project, the response from fans is immediate and overwhelming. Normally, such volume would overwhelm an entire team, but Stefano and the team made sure that everything was under control. I don't know what technical magic he used, or how they managed to keep the site from crashing, I just know that everything went perfectly while fans browsed calmly. This man is completely unflappable.",
    name: 'Confidential Project',
    imgSrc: '/images/reviews/martingarrix.svg',
    company: 'STMPD RCRDS',
  },
];

interface Layout {
  targetX: number;
  maxIndex: number;
}

const Review = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(reviews.length - 1);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const currentIndexRef = useRef(currentIndex);

  // Mantener disponible el índice actual para el evento resize.
  currentIndexRef.current = currentIndex;

  /*
   * Calcula cuánto puede desplazarse el carrusel según
   * el ancho real del contenedor y las tarjetas.
   */
  const getLayoutForIndex = (index: number): Layout | null => {
    const viewport = viewportRef.current;
    const track = trackRef.current;

    if (!viewport || !track || !track.children.length) {
      return null;
    }

    const cards = Array.from(track.children) as HTMLElement[];

    const maxX = Math.max(0, track.scrollWidth - viewport.clientWidth);

    /*
     * Identifica la última posición útil.
     * Así evitamos avanzar varias veces cuando todo el
     * contenido restante ya cabe dentro del viewport.
     */
    const firstCardAtEnd = cards.findIndex(
      (card) => card.offsetLeft >= maxX - 1,
    );

    const calculatedMaxIndex =
      maxX <= 1 ? 0 : firstCardAtEnd === -1 ? cards.length - 1 : firstCardAtEnd;

    setMaxIndex((previous) =>
      previous === calculatedMaxIndex ? previous : calculatedMaxIndex,
    );

    const safeIndex = Math.min(index, calculatedMaxIndex);
    const targetX = Math.min(cards[safeIndex].offsetLeft, maxX);

    return {
      targetX,
      maxIndex: calculatedMaxIndex,
    };
  };

  /*
   * Animación del carrusel.
   * No depende de un ancho fijo como 420 px.
   */
  useGSAP(() => {
    const track = trackRef.current;
    const layout = getLayoutForIndex(currentIndex);

    if (!track || !layout) return;

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    gsap.to(track, {
      x: -layout.targetX,
      duration: reduceMotion ? 0 : 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  }, [currentIndex]);

  /*
   * Recalcular las posiciones cuando cambia el ancho
   * de la ventana o se modifica la orientación móvil.
   */
  useEffect(() => {
    const handleResize = () => {
      const layout = getLayoutForIndex(currentIndexRef.current);

      if (!layout || !trackRef.current) return;

      if (currentIndexRef.current > layout.maxIndex) {
        setCurrentIndex(layout.maxIndex);
      }

      gsap.set(trackRef.current, {
        x: -layout.targetX,
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const nextSlide = () => {
    setCurrentIndex((previous) => Math.min(previous + 1, maxIndex));
  };

  const prevSlide = () => {
    setCurrentIndex((previous) => Math.max(previous - 1, 0));
  };

  /*
   * Navegación por gesto horizontal en móviles.
   * El desplazamiento vertical de la página se conserva.
   */
  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;

    if (startX === null) return;

    const endX = event.changedTouches[0]?.clientX;

    if (typeof endX !== 'number') return;

    const deltaX = endX - startX;
    const threshold = 45;

    if (deltaX < -threshold) {
      nextSlide();
    } else if (deltaX > threshold) {
      prevSlide();
    }
  };

  return (
    <section
      id="reviews"
      className="section overflow-hidden"
      aria-labelledby="reviews-heading"
    >
      {/* Encabezado y controles */}
      <div className="container mb-8">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h2 id="reviews-heading" className="headline-2 reveal-up">
            What people say
          </h2>

          {maxIndex > 0 && (
            <div className="flex items-center gap-3">
              <span
                className="mr-1 whitespace-nowrap text-sm font-medium tabular-nums text-zinc-400"
                aria-live="polite"
                aria-atomic="true"
              >
                {String(currentIndex + 1).padStart(2, '0')}
                <span className="mx-1.5 text-zinc-600">/</span>
                {String(maxIndex + 1).padStart(2, '0')}
              </span>

              <button
                type="button"
                onClick={prevSlide}
                disabled={currentIndex === 0}
                aria-label="Previous reviews"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-700/60 bg-zinc-800 text-zinc-100 transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                disabled={currentIndex >= maxIndex}
                aria-label="Next reviews"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-zinc-700/60 bg-zinc-800 text-zinc-100 transition-colors hover:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowRight />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Carrusel */}
      <div className="pl-4 sm:pl-6 lg:pl-8">
        <div
          ref={viewportRef}
          className="overflow-hidden touch-pan-y"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={() => {
            touchStartX.current = null;
          }}
        >
          <div
            ref={trackRef}
            className="relative flex w-max items-stretch gap-6 sm:gap-8 lg:gap-28 will-change-transform"
          >
            {reviews.map(({ content, name, imgSrc, company }) => (
              <div
                key={name}
                className="w-[85vw] max-w-[320px] shrink-0 md:w-[400px]"
              >
                <ReviewCard
                  name={name}
                  imgSrc={imgSrc}
                  company={company}
                  content={content}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Indicadores de navegación */}
      {maxIndex > 0 && (
        <div className="mt-5 pl-4 sm:pl-6 lg:pl-8">
          <div
            className="flex items-center gap-1"
            aria-label="Review carousel positions"
          >
            {Array.from({ length: maxIndex + 1 }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentIndex(index)}
                aria-label={`Go to review position ${index + 1}`}
                aria-current={currentIndex === index ? 'true' : undefined}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-300"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    currentIndex === index
                      ? 'w-6 bg-zinc-100'
                      : 'w-1.5 bg-zinc-600 hover:bg-zinc-400'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Review;
