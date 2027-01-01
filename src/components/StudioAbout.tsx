import {
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react';

interface Badge {
  label: string;
  rotate: string;
  threshold: number;
  top: string;
  left: string;
}

interface Segment {
  text: string;
  badge?: Badge;
  href?: string;
}

const ABOUT_SEGMENTS: Segment[] = [
  {
    text: 'Specialized in building scalable ecosystems, high performance UIs, and decentralized applications for global brands like ',
  },
  {
    text: 'Sanfer',
    href: 'https://sanfer.com.mx/',
    badge: {
      label: 'Azure DevOps',
      rotate: '-4deg',
      threshold: 0.8,
      top: '-30px',
      left: '-14px',
    },
  },
  { text: ', ' },
  {
    text: 'Lid',
    href: 'https://app.lid.pro/',
    badge: {
      label: 'Web3',
      rotate: '3.5deg',
      threshold: 0.87,
      top: '-30px',
      left: '0px',
    },
  },
  { text: ', and ' },
  {
    text: 'Martin Garrix',
    href: 'https://martingarrix.com/',
    badge: {
      label: 'High Traffic',
      rotate: '-3deg',
      threshold: 0.93,
      top: '-30px',
      left: '-10px',
    },
  },
  { text: '.' },
];

const ABOUT_BLACK: [number, number, number] = [0, 0, 0];
const ABOUT_ORANGE: [number, number, number] = [255, 98, 0];
const ABOUT_PEACH: [number, number, number] = [255, 185, 0];
const HALF_BAND = 8;

function lerp3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}

function getAboutCharStyle(
  charIndex: number,
  totalChars: number,
  progress: number,
  restColor: [number, number, number],
) {
  const sweepPos =
    Math.min(1, progress / 0.76) * (totalChars + 10) - HALF_BAND - 2;
  const diff = charIndex - sweepPos;

  let rgb: [number, number, number];
  let glow: number;

  if (diff <= -HALF_BAND) {
    rgb = restColor;
    glow = 0;
  } else if (diff <= 0) {
    const t = 1 - -diff / HALF_BAND;
    rgb = lerp3(restColor, ABOUT_ORANGE, t);
    glow = t;
  } else if (diff < HALF_BAND) {
    const t = diff / HALF_BAND;
    rgb = lerp3(ABOUT_ORANGE, ABOUT_PEACH, t);
    glow = 1 - t;
  } else {
    rgb = ABOUT_PEACH;
    glow = 0;
  }

  const color = `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  const shadow =
    glow > 0.02
      ? `${(0.3 + 0.5 * glow).toFixed(2)}px ${(0.3 + 0.5 * glow).toFixed(2)}px 0 ${color}, -${(0.3 + 0.5 * glow).toFixed(2)}px -${(0.3 + 0.5 * glow).toFixed(2)}px 0 ${color}, ${(0.3 + 0.5 * glow).toFixed(2)}px -${(0.3 + 0.5 * glow).toFixed(2)}px 0 ${color}, -${(0.3 + 0.5 * glow).toFixed(2)}px ${(0.3 + 0.5 * glow).toFixed(2)}px 0 ${color}`
      : 'none';

  return { color, shadow, scale: 1 + 0.1 * glow };
}

function renderSegmentChars(
  text: string,
  nextIdx: () => number,
  charRefs: MutableRefObject<(HTMLSpanElement | null)[]>,
): ReactNode[] {
  const nodes: ReactNode[] = [];
  let word: ReactNode[] = [];

  const flushWord = () => {
    if (word.length === 0) return;
    nodes.push(
      <span key={`w-${nodes.length}`} className="about-word">
        {word}
      </span>,
    );
    word = [];
  };

  Array.from(text).forEach((ch) => {
    const idx = nextIdx();
    if (ch === ' ') {
      flushWord();
      nodes.push(' ');
    } else {
      word.push(
        <span
          key={idx}
          className="about-char"
          aria-hidden="true"
          ref={(el) => (charRefs.current[idx] = el)}
        >
          {ch}
        </span>,
      );
    }
  });
  flushWord();

  return nodes;
}

const StudioAbout = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const desktopBadgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const mobileBadgeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cueRef = useRef<HTMLDivElement | null>(null);

  const flatChars = useMemo(() => {
    const out: { ch: string; segIndex: number }[] = [];
    ABOUT_SEGMENTS.forEach((seg, segIndex) => {
      Array.from(seg.text).forEach((ch) => out.push({ ch, segIndex }));
    });
    return out;
  }, []);

  const totalChars = flatChars.length;
  const badgeSegments = useMemo(
    () =>
      ABOUT_SEGMENTS.map((seg, i) => ({ ...seg, index: i })).filter(
        (seg) => seg.badge,
      ),
    [],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    let rafId = 0;
    let lastProgress = -1;

    function update() {
      const rect = section!.getBoundingClientRect();
      const scrollable = Math.max(
        1,
        section!.offsetHeight - window.innerHeight,
      );
      const raw = -rect.top / scrollable;
      const progress = Math.max(0, Math.min(1, raw));
      if (progress === lastProgress) return;
      lastProgress = progress;

      if (cueRef.current) {
        cueRef.current.style.opacity = progress > 0.72 ? '0' : '1';
      }

      charRefs.current.forEach((el, idx) => {
        if (!el) return;
        const isLink = Boolean(ABOUT_SEGMENTS[flatChars[idx].segIndex]?.href);
        const restColor = isLink ? ABOUT_ORANGE : ABOUT_BLACK;
        const st = getAboutCharStyle(idx, totalChars, progress, restColor);
        el.style.color = st.color;
        el.style.textShadow = st.shadow;
        el.style.transform = st.scale !== 1 ? `scale(${st.scale})` : '';
      });

      badgeSegments.forEach((seg, i) => {
        const badge = seg.badge!;
        const visible = progress >= badge.threshold;

        const desktopEl = desktopBadgeRefs.current[i];
        if (desktopEl) {
          desktopEl.classList.toggle('is-visible', visible);
          desktopEl.style.transform = `rotate(${badge.rotate}) scale(${visible ? 1 : 0.72}) translateY(${visible ? 0 : 8}px)`;
        }

        const mobileEl = mobileBadgeRefs.current[i];
        if (mobileEl) {
          mobileEl.style.opacity = visible ? '1' : '0';
          mobileEl.style.transform = `rotate(${badge.rotate}) scale(${visible ? 1 : 0.8})`;
        }
      });
    }

    function onScroll() {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [badgeSegments, flatChars, totalChars]);

  let globalIdx = 0;
  let badgeCursor = 0;

  return (
    <section
      id="studio-about"
      ref={sectionRef}
      className="relative w-full h-[320vh]"
    >
      <div className="about-pinned sticky top-0 h-screen w-full flex flex-col items-center justify-center px-6 sm:px-10 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <div className="font-display font-bold text-xs uppercase tracking-[0.22em] text-ink/75 mb-7 sm:mb-9">
            A BIT ABOUT ME
          </div>

          <p className="font-display font-semibold text-[min(2.8rem,5.6vh)] sm:text-[min(3.75rem,10vh)] md:text-[min(4.2rem,10vh)] leading-[1.16] sm:leading-none tracking-normal">
            {ABOUT_SEGMENTS.map((seg, segIndex) => {
              const chars = renderSegmentChars(
                seg.text,
                () => {
                  const idx = globalIdx;
                  globalIdx += 1;
                  return idx;
                },
                charRefs,
              );

              const readable = <span className="sr-only">{seg.text}</span>;
              const content = seg.href ? (
                <a
                  href={seg.href}
                  target="_blank"
                  rel="noreferrer"
                  className="about-link-word"
                >
                  {readable}
                  {chars}
                </a>
              ) : (
                <>
                  {readable}
                  {chars}
                </>
              );

              if (!seg.badge) return <span key={segIndex}>{content}</span>;

              const badgeIdx = badgeCursor;
              badgeCursor += 1;

              return (
                <span key={segIndex} className="relative inline-block">
                  {content}
                  <span
                    className="about-badge about-badge-desktop hidden sm:inline-flex whitespace-nowrap"
                    style={{
                      top: seg.badge.top,
                      left: seg.badge.left,
                      transform: `rotate(${seg.badge.rotate}) scale(0.72) translateY(8px)`,
                    }}
                    ref={(el) => (desktopBadgeRefs.current[badgeIdx] = el)}
                  >
                    {seg.badge.label}
                  </span>
                </span>
              );
            })}
          </p>

          <div className="flex sm:hidden flex-wrap items-center justify-center gap-2.5 mt-7">
            {badgeSegments.map((seg, i) => (
              <span
                key={seg.index}
                className="about-badge about-badge-mobile"
                style={{
                  transform: `rotate(${seg.badge!.rotate}) scale(0.8)`,
                  opacity: 0,
                }}
                ref={(el) => (mobileBadgeRefs.current[i] = el)}
              >
                {seg.badge!.label}
              </span>
            ))}
          </div>
        </div>

        <div ref={cueRef} className="aboutCue lg:hidden" aria-hidden="true">
          <span className="aboutCueTrack">
            <span className="aboutCueDot" />
          </span>
          <span className="font-display font-bold text-xs text-ink">
            Swipe up
          </span>
        </div>
      </div>
    </section>
  );
};

export default StudioAbout;
