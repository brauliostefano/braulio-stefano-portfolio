import { useEffect, useRef, useState } from 'react';
import { useLenis } from 'lenis/react';
import type { CSSProperties, ReactNode, Ref } from 'react';

type Lane = 'left' | 'right';

interface ServiceItem {
  id: string;
  offsetX: number;
  offsetY: number;
  lane: Lane;
  firstWord: string;
  lastWord?: string;
  desc: string;
  rotate: number;
  descOffsetX?: number;
  descOffsetY?: number;
  icon: ReactNode;
  iconGap?: number;
  iconSize?: number;
  iconSizeMobile?: number;
  iconGapMobile?: number;
  offsetXMobile?: number;
  offsetYMobile?: number;
}

const services: ServiceItem[] = [
  {
    id: 'fullstack',
    offsetX: 25,
    offsetY: -284,
    lane: 'right',
    firstWord: 'FULL',
    lastWord: 'STACK',
    desc: 'End to end builds database to pixel, no hand offs lost in translation.',
    rotate: -4,
    descOffsetX: 50,
    descOffsetY: 40,
    icon: <img src="/images/services/fullstack.svg" loading="lazy" alt="" />,
    iconGap: 8,
    iconSize: 90,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 30,
  },
  {
    id: 'web3',
    offsetX: -11,
    offsetY: -200,
    lane: 'left',
    firstWord: 'WEB3',
    lastWord: 'INTEGRATION',
    desc: 'Wallets and smart contracts, wrapped in an experience people actually trust.',
    rotate: -5,
    descOffsetX: 14,
    descOffsetY: 28,
    icon: <img src="/images/services/web3.svg" loading="lazy" alt="" />,
    iconGap: 8,
    iconSize: 130,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 50,
  },
  {
    id: 'vitals',
    offsetX: 0,
    offsetY: -85,
    lane: 'right',
    firstWord: 'CORE WEB',
    lastWord: 'VITALS',
    desc: 'Sub second loads, 95+ scores speed baked in, not bolted on.',
    rotate: -4.5,
    descOffsetX: 46,
    descOffsetY: 35,
    icon: (
      <img src="/images/services/core-web-vitals.svg" loading="lazy" alt="" />
    ),
    iconGap: 0,
    iconSize: 150,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 80,
  },
  {
    id: 'motion',
    offsetX: 28,
    offsetY: -20,
    lane: 'left',
    firstWord: 'INTERACTION',
    desc: 'Motion with intent — GSAP and WebGL built for brands, not demos.',
    rotate: -5.5,
    descOffsetX: 0,
    descOffsetY: -10,
    icon: <img src="/images/services/interaction.svg" loading="lazy" alt="" />,
    iconGap: 15,
    iconSize: 120,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 100,
  },
  {
    id: 'data',
    offsetX: -1.5,
    offsetY: 120,
    lane: 'left',
    firstWord: 'DATA',
    lastWord: 'ARCHITECTURE',
    desc: 'Clean schemas that age well, built to outlast the next pivot.',
    rotate: -6,
    descOffsetX: 14,
    descOffsetY: 38,
    icon: (
      <img src="/images/services/data-architecture.svg" loading="lazy" alt="" />
    ),
    iconGap: 10,
    iconSize: 120,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 90,
  },
  {
    id: 'cloud',
    offsetX: 23,
    offsetY: 210,
    lane: 'right',
    firstWord: 'CLOUD',
    lastWord: 'DEVOPS',
    desc: 'Infrastructure that scales quietly, with CI/CD doing the worrying for you.',
    rotate: -3.5,
    descOffsetX: 34,
    descOffsetY: 38,
    icon: <img src="/images/services/cloud-devops.svg" loading="lazy" alt="" />,
    iconGap: 0,
    iconSize: 120,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 120,
  },
  {
    id: 'webDesign',
    offsetX: -25,
    offsetY: 330,
    lane: 'left',
    firstWord: 'WEB',
    lastWord: 'DESIGN',
    desc: 'Interfaces designed with intent, from first sketch to final pixel.',
    rotate: -4,
    descOffsetX: 30,
    descOffsetY: 40,
    icon: <img src="/images/services/web-design.svg" loading="lazy" alt="" />,
    iconGap: 10,
    iconSize: 120,
    iconSizeMobile: 55,
    iconGapMobile: 0,
    offsetXMobile: 0,
    offsetYMobile: 120,
  },
];

const PATH_D =
  'M1601 15C1241.24 56.6913 1025.14 308.977 1139.71 377.393C1191.45 408.29 1240.74 339.444 1181.39 282.059C1075.45 179.627 937.582 215.243 741.458 298.287C701.638 315.147 622.383 350.59 552.298 410.201C487.298 465.486 487.725 549.018 534.765 563.77C581.804 578.523 632.714 579.634 681.058 587.392C729.731 595.202 767.011 617.17 797.836 657.756C833.766 705.065 838.864 772.034 862.127 825.767C890.491 891.283 966.341 911.2 1033.5 915.638C1130.56 922.052 1195.74 891.215 1286.16 899.069C1347.7 904.414 1457.75 932.208 1466.92 1059.42C1477.81 1210.68 1340.4 1252.99 1221.76 1286.05C1118.2 1314.91 997.775 1397.54 862.127 1334.5C757.468 1285.86 666.411 1293.34 650.401 1384.21C634.391 1475.07 710.968 1532.13 837.283 1542.81C963.598 1553.5 1146.44 1534.93 1181.39 1676C1226.53 1858.21 954.075 1839.5 797.836 1839.5C661.891 1839.5 422.283 1807.72 385.5 1700C340.427 1568 635.939 1584.37 465.5 1917C414.516 2016.5 310 2165.31 15 2165.31';

const MOBILE_PATH_D =
  'M542.705 10C465.727 48.981 92.8237 79.5116 92.8237 185.592C92.8237 291.673 352.712 336 346.322 440.868C339.933 545.736 104.278 543.251 92.8237 652.131C79.6013 777.82 353.287 765.564 346.322 898.5C339.358 1031.44 63.9084 911.5 68 1046C72.0916 1180.5 335.245 1170.41 328.309 1279.59C320.5 1402.5 -37.4522 1513.46 -135.704 1545.09';

const MOBILE_QUERY = '(max-width: 640px)';
const DESIGN_WIDTH = 1512;
const PILL_HALF_WIDTH = 126;

function fluidOffset(px: number) {
  const vw = ((px / DESIGN_WIDTH) * 100).toFixed(3);
  return `${px < 0 ? 'max' : 'min'}(${px}px, ${vw}vw)`;
}

function keepInside(centerX: number) {
  const limit = document.documentElement.clientWidth - PILL_HALF_WIDTH;
  return Math.min(0, limit - centerX);
}

const APPROACH_LEAD = 0.07;
const FOCUS_WINDOW = 0.045;

const PILL_NUDGE_X = 14;

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}
function easeOutPower(t: number, p: number) {
  return 1 - Math.pow(clamp01(1 - t), p);
}
function easeInPower(t: number, p: number) {
  return Math.pow(clamp01(t), p);
}
function computeApproachT(progress: number, arriveAt: number) {
  const diff = progress - arriveAt;
  if (diff <= -APPROACH_LEAD) return 0;
  if (diff < 0) return easeInPower(1 - diff / -APPROACH_LEAD, 2);
  return 1;
}
function computeIconReveal(progress: number, arriveAt: number) {
  const diff = progress - arriveAt;
  if (diff <= -APPROACH_LEAD) return 0.001;
  if (diff < 0) return Math.max(0.001, computeApproachT(progress, arriveAt));
  return 1;
}
function computeIconPopScale(progress: number, arriveAt: number) {
  const diff = progress - arriveAt;
  if (diff <= -APPROACH_LEAD) return 0.001;
  if (diff < 0) return Math.max(0.001, computeApproachT(progress, arriveAt));
  return 1.0;
}
function computePillScale(progress: number, arriveAt: number) {
  return progress >= arriveAt ? 1 : 0.001;
}

function renderPathCap(
  cx: number,
  cy: number,
  dir: 1 | -1,
  ref: Ref<SVGGElement>,
) {
  return (
    <g ref={ref} style={{ transformOrigin: `${cx}px ${cy}px` }}>
      <ellipse
        cx={cx + dir * 9}
        cy={cy + 19}
        rx={25}
        ry={7}
        fill="#000"
        opacity={0.26}
      />
      <circle cx={cx + dir * 7} cy={cy} r={15} fill="#000" />
      <circle
        cx={cx + dir * 3}
        cy={cy}
        r={14.5}
        fill="none"
        stroke="#fff"
        strokeWidth={3}
      />
      <circle
        cx={cx}
        cy={cy}
        r={14}
        fill="rgb(var(--brand))"
        stroke="#000"
        strokeWidth={4}
      />
    </g>
  );
}

const Services = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackPathRef = useRef<SVGPathElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const circleStartRef = useRef<SVGGElement | null>(null);
  const circleEndRef = useRef<SVGGElement | null>(null);
  const blockRefs = useRef<(HTMLDivElement | null)[]>([]);
  const iconRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pillRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lastWordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const stateRef = useRef<{
    items: {
      arriveFrac: number;
      pillRotate: number;
      isUnderIcon: boolean;
      descOffsetX: number;
      descOffsetY: number;
    }[];
    totalLength: number;
    reduceMotion: boolean;
  } | null>(null);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const onChange = () => setIsMobile(query.matches);
    onChange();
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  function computeProgress() {
    const section = sectionRef.current;
    if (!section) return 0;
    const rect = section.getBoundingClientRect();
    const windowH = window.innerHeight;
    const scrollable = Math.max(1, rect.height - windowH);
    const scrolled = -rect.top;
    return clamp01(scrolled / scrollable);
  }

  const lastProgressRef = useRef(-1);

  function render() {
    const state = stateRef.current;
    const trackPath = trackPathRef.current;
    const activePath = activePathRef.current;
    if (!state || !trackPath || !activePath) return;
    const { items, totalLength, reduceMotion } = state;

    const currentProgress = computeProgress();
    if (currentProgress === lastProgressRef.current) return;
    lastProgressRef.current = currentProgress;
    const drawOffset = totalLength * (1 - currentProgress);
    activePath.style.strokeDashoffset = `${drawOffset}`;

    const wobble = reduceMotion
      ? 0
      : Math.sin(currentProgress * Math.PI * 6) * 1.4;
    const wobbleTransform = `translate(${wobble * 0.4}px, ${wobble}px)`;
    trackPath.style.transform = wobbleTransform;
    activePath.style.transform = wobbleTransform;

    const circleStart = circleStartRef.current;
    const circleEnd = circleEndRef.current;
    if (circleStart)
      circleStart.style.transform = `scale(${1 + Math.min(0.12, currentProgress * 0.3)})`;
    if (circleEnd)
      circleEnd.style.transform = `scale(${1 + Math.min(0.12, Math.max(0, currentProgress - 0.85) * 0.8)})`;

    let nearestIdx = -1;
    let nearestDist = Infinity;
    items.forEach((item, i) => {
      const dist = Math.abs(currentProgress - item.arriveFrac);
      if (dist < nearestDist) {
        nearestDist = dist;
        nearestIdx = i;
      }
    });

    items.forEach((item, i) => {
      const block = blockRefs.current[i];
      const icon = iconRefs.current[i];
      const pill = pillRefs.current[i];
      const word = lastWordRefs.current[i];
      const { arriveFrac, pillRotate, isUnderIcon, descOffsetX, descOffsetY } =
        item;

      if (icon) {
        const reveal = computeIconReveal(currentProgress, arriveFrac);
        const popScale = computeIconPopScale(currentProgress, arriveFrac);
        icon.style.setProperty('--servicesIconReveal', String(reveal));
        icon.style.transform = `scale(${popScale})`;
        icon.classList.toggle(
          'servicesIconPopped',
          currentProgress >= arriveFrac,
        );
      }

      if (pill) {
        const pillScale = computePillScale(currentProgress, arriveFrac);

        if (isUnderIcon) {
          const anchor = pill.parentElement!.getBoundingClientRect();
          const shiftX =
            descOffsetX +
            keepInside(anchor.left + anchor.width / 2 + descOffsetX);
          pill.style.left = '50%';
          pill.style.top = `calc(100% + ${descOffsetY}px)`;
          pill.style.transform = `translate(calc(-50% + ${shiftX}px), 0) rotate(${pillRotate}deg) scale(${pillScale})`;
        } else if (word) {
          const wrap = word.parentElement as HTMLElement | null;
          if (wrap) {
            const wordRect = word.getBoundingClientRect();
            const wrapRect = wrap.getBoundingClientRect();
            const centerX = wordRect.left - wrapRect.left + wordRect.width / 2;
            const shiftX =
              descOffsetX +
              keepInside(wordRect.left + wordRect.width / 2 + descOffsetX);
            const centerY = wordRect.top - wrapRect.top + wordRect.height / 2;
            pill.style.left = `${centerX}px`;
            pill.style.top = `${centerY}px`;
            pill.style.transform = `translate(calc(-50% + ${shiftX}px), calc(-50% + ${descOffsetY}px)) rotate(${pillRotate}deg) scale(${pillScale})`;
          }
        }
      }

      if (block) {
        const focusDist = Math.abs(currentProgress - arriveFrac);
        const focusEase = easeOutPower(
          1 - clamp01(focusDist / FOCUS_WINDOW),
          2,
        );
        const blockScale = 1 + Math.min(0.035, focusEase * 0.03);
        block.style.transform = `scale(${blockScale})`;
        block.style.zIndex = i === nearestIdx ? '20' : '10';
      }
    });
  }

  useEffect(() => {
    const activePath = activePathRef.current;
    if (!activePath) return;

    const totalLayers = services.length;
    const totalLength = activePath.getTotalLength();

    const items = services.map((item, index) => {
      const rawRotate = Math.abs(item.rotate);
      const pillRotate = item.lane === 'left' ? -rawRotate : rawRotate;
      const isUnderIcon = !item.lastWord;
      return {
        arriveFrac: totalLayers > 0 ? (index + 1) / (totalLayers + 1) : 0.5,
        pillRotate,
        isUnderIcon,
        descOffsetX: item.descOffsetX ?? (isUnderIcon ? 0 : PILL_NUDGE_X),
        descOffsetY: item.descOffsetY ?? (isUnderIcon ? 12 : 0),
      };
    });

    const reduceMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;

    activePath.style.strokeDasharray = `${totalLength}`;
    activePath.style.strokeDashoffset = `${totalLength}`;

    stateRef.current = { items, totalLength, reduceMotion };

    const redraw = () => {
      lastProgressRef.current = -1;
      render();
    };

    redraw();
    document.fonts.ready.then(redraw).catch(() => {});
    window.addEventListener('resize', redraw);
    return () => window.removeEventListener('resize', redraw);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  useLenis(() => {
    render();
  });

  return (
    <section
      id="services"
      ref={sectionRef}
      className="relative w-full max-w-[1512px] mx-auto overflow-hidden overflow-x-clip py-16 sm:-mt-32 sm:-mb-32 sm:py-[20rem]"
    >
      <div className="servicesBody">
        <div className="servicesHeading relative text-center px-4 z-20 mb-8 reveal-up">
          <div className="font-display font-bold text-xs uppercase tracking-[0.22em] text-slate-950">
            My Services
          </div>
          <h2 className="font-display font-bold sm:font-semibold text-3xl sm:text-7xl text-brand tracking-normal">
            Built to stand out.
          </h2>
        </div>

        <div className="servicesPath">
          <svg
            className="servicesPathSvg"
            viewBox={isMobile ? '0 0 407 1556' : '0 0 1616 2187'}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              ref={trackPathRef}
              d={isMobile ? MOBILE_PATH_D : PATH_D}
              stroke="rgb(var(--brand) / 0.24)"
              strokeWidth={isMobile ? 20 : 16}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={activePathRef}
              d={isMobile ? MOBILE_PATH_D : PATH_D}
              stroke="rgb(var(--brand))"
              strokeWidth={isMobile ? 20 : 16}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {!isMobile && renderPathCap(1601, 15, 1, circleStartRef)}
            {!isMobile && renderPathCap(15, 2165.31, -1, circleEndRef)}
          </svg>

          <div className="servicesLayers">
            {services.map((item, index) => (
              <div className="servicesLayer" key={item.id}>
                <div
                  className="servicesBlock"
                  data-service={item.id}
                  data-lane={item.lane}
                  style={
                    {
                      left: `${item.offsetX}%`,
                      top: fluidOffset(item.offsetY),
                      '--servicesOffsetXMobile': `${item.offsetXMobile ?? 0}%`,
                      '--servicesOffsetYMobile': `${item.offsetYMobile ?? 0}px`,
                    } as CSSProperties
                  }
                  ref={(el) => (blockRefs.current[index] = el)}
                >
                  <span className="servicesText">{item.firstWord}</span>

                  {item.lastWord ? (
                    <>
                      <span
                        className="servicesIcon"
                        style={
                          {
                            '--servicesIconGap': `${item.iconGap ?? 0}px`,
                            '--servicesIconSize': item.iconSize ?? 50,
                            '--servicesIconSizeMobile':
                              item.iconSizeMobile ?? 55,
                            '--servicesIconGapMobile': `${item.iconGapMobile ?? 0}px`,
                          } as CSSProperties
                        }
                        ref={(el) => (iconRefs.current[index] = el)}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <span className="servicesWordWrap">
                        <span
                          className="servicesText"
                          ref={(el) => (lastWordRefs.current[index] = el)}
                        >
                          {item.lastWord}
                        </span>
                        <div
                          className="servicesDesc"
                          ref={(el) => (pillRefs.current[index] = el)}
                        >
                          <p className="servicesDescText">{item.desc}</p>
                        </div>
                      </span>
                    </>
                  ) : (
                    <span className="servicesIconAnchor">
                      <span
                        className="servicesIcon"
                        style={
                          {
                            '--servicesIconGap': `${item.iconGap ?? 0}px`,
                            '--servicesIconSize': item.iconSize ?? 50,
                            '--servicesIconSizeMobile':
                              item.iconSizeMobile ?? 55,
                            '--servicesIconGapMobile': `${item.iconGapMobile ?? 0}px`,
                          } as CSSProperties
                        }
                        ref={(el) => (iconRefs.current[index] = el)}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </span>
                      <div
                        className="servicesDesc servicesDescUnderIcon"
                        ref={(el) => (pillRefs.current[index] = el)}
                      >
                        <p className="servicesDescText">{item.desc}</p>
                      </div>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
