import { useEffect, useRef, useState } from 'react';
import { works } from '../data/works';
import type {
  FocusEvent as ReactFocusEvent,
  MouseEvent as ReactMouseEvent,
} from 'react';

const StudioWork = () => {
  const listRef = useRef<HTMLDivElement | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const currentX = useRef(0);
  const currentY = useRef(0);
  const targetOpacity = useRef(0);
  const currentOpacity = useRef(0);
  const reduceMotion = useRef(false);
  const wakeRef = useRef<() => void>(() => {});
  const pointerClientX = useRef(0);
  const pointerClientY = useRef(0);

  useEffect(() => {
    reduceMotion.current =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    let rafId = 0;

    function tick() {
      let distance = 0;
      const ease = reduceMotion.current ? 1 : 0.45;
      const list = listRef.current;
      const preview = previewRef.current;
      if (list && preview) {
        const rect = list.getBoundingClientRect();
        const previewWidth = preview.offsetWidth || 320;

        const targetY = pointerClientY.current - rect.top - 95;
        const rawX = pointerClientX.current - rect.left - previewWidth / 2;
        const targetX = Math.min(
          Math.max(rawX, 0),
          Math.max(rect.width - previewWidth, 0),
        );

        currentX.current += (targetX - currentX.current) * ease;
        currentY.current += (targetY - currentY.current) * ease;
        distance =
          Math.abs(targetX - currentX.current) +
          Math.abs(targetY - currentY.current);
      }

      currentOpacity.current +=
        (targetOpacity.current - currentOpacity.current) * ease;

      if (preview) {
        preview.style.transform = `translate3d(${currentX.current}px, ${currentY.current}px, 0)`;
        preview.style.opacity = String(currentOpacity.current);
      }
      const fading = Math.abs(targetOpacity.current - currentOpacity.current);
      const moving =
        targetOpacity.current === 1 || currentOpacity.current > 0.01;
      rafId =
        fading > 0.01 || (moving && distance > 0.5)
          ? requestAnimationFrame(tick)
          : 0;
    }

    wakeRef.current = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (targetOpacity.current === 1) wakeRef.current();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  function handleMouseMove(event: ReactMouseEvent<HTMLDivElement>) {
    pointerClientX.current = event.clientX;
    pointerClientY.current = event.clientY;
    wakeRef.current();
  }

  function showPreview(
    index: number,
    event?: ReactMouseEvent | ReactFocusEvent,
  ) {
    setActiveIndex(index);
    targetOpacity.current = 1;
    if (event && 'clientX' in event) {
      pointerClientX.current = event.clientX;
      pointerClientY.current = event.clientY;
    }
    wakeRef.current();
  }

  function hidePreview() {
    setActiveIndex(null);
    targetOpacity.current = 0;
    wakeRef.current();
  }

  const activeProject = activeIndex !== null ? works[activeIndex] : null;

  return (
    <section
      id="studio-work"
      className="relative w-full text-ink py-20 sm:py-28 px-6 sm:px-10"
      aria-labelledby="studio-work-heading"
    >
      <div className="max-w-5xl mx-auto">
        <h2
          id="studio-work-heading"
          className="font-display font-bold uppercase text-5xl sm:text-6xl xl:text-[4.25rem] leading-[0.94] tracking-tight mb-10 sm:mb-14 reveal-up"
        >
          Explore the work
        </h2>

        <div
          ref={listRef}
          className="studio-work-list relative hidden md:block"
          onMouseMove={handleMouseMove}
          onMouseLeave={hidePreview}
        >
          {works.map((work, index) => (
            <a
              key={work.title}
              href={work.projectLink}
              target="_blank"
              rel="noreferrer"
              className="studio-work-row reveal-up"
              data-active={activeIndex === index}
              onMouseEnter={(event) => showPreview(index, event)}
              onFocus={(event) => showPreview(index, event)}
              onBlur={hidePreview}
            >
              <span className="studio-work-row-index">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="studio-work-row-title-wrap">
                {work.kind && (
                  <span className="studio-work-row-kind">{work.kind}</span>
                )}
                <span className="studio-work-row-title">{work.title}</span>
              </span>
              <span className="studio-work-row-tags">
                {work.tags.map((tag) => (
                  <span key={tag} className="studio-work-row-tag">
                    {tag}
                  </span>
                ))}
              </span>
            </a>
          ))}

          <div
            ref={previewRef}
            className="studio-work-preview"
            aria-hidden="true"
          >
            {activeProject && (
              <>
                <div className="studio-work-preview-img-wrap">
                  <img
                    src={activeProject.imgSrc}
                    alt=""
                    className="studio-work-preview-img"
                  />
                  <span className="studio-work-preview-cta">View</span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="studio-work-list-mobile md:hidden">
          {works.map((work) => (
            <a
              key={work.title}
              href={work.projectLink}
              target="_blank"
              rel="noreferrer"
              className="studio-work-row-mobile reveal-up"
            >
              <img
                src={work.imgSrc}
                alt={work.title}
                loading="lazy"
                className="studio-work-row-mobile-img"
              />
              <span className="studio-work-row-mobile-text">
                {work.kind && (
                  <span className="studio-work-row-mobile-kind">
                    {work.kind}
                  </span>
                )}
                <span className="studio-work-row-mobile-title">
                  {work.title}
                </span>
                <span className="studio-work-row-mobile-tags">
                  {work.tags.map((tag) => (
                    <span key={tag} className="studio-work-row-mobile-tag">
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
              <span className="studio-work-row-mobile-cta">View</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StudioWork;
