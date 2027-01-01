import { useEffect, useRef, useState } from 'react';

type Point = [number, number];
type Rgb = [number, number, number];

interface LanePalette {
  colors: string[];
  track: string;
  trackAlpha: number;
}

interface HeroLaneProps {
  className: string;
  path: string;
  size: Point;
  axis: [Point, Point];
  palette: LanePalette;
  duration: number;
}

const PAD = 130;
const WIDTH = 30;
const LENGTH = 0.3;
const SEGMENTS = 64;
const SAMPLES = 240;
const INTRO_MS = 2200;
const INTRO_DELAY_MS = 300;
const VISIBLE_QUERY = '(min-width: 640px)';
const PAPER: Rgb = [248, 238, 232];
const STOPS = [0, 0.35, 0.65, 1];

const toRgb = (hex: string): Rgb => [
  parseInt(hex.slice(1, 3), 16),
  parseInt(hex.slice(3, 5), 16),
  parseInt(hex.slice(5, 7), 16),
];

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

const css = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

const colorAt = (colors: Rgb[], t: number): Rgb => {
  const i = Math.max(
    1,
    STOPS.findIndex((stop) => t <= stop),
  );
  const span = (t - STOPS[i - 1]) / (STOPS[i] - STOPS[i - 1]);
  return mix(colors[i - 1], colors[i], Math.min(1, Math.max(0, span)));
};

const HeroLane = ({
  className,
  path,
  size,
  axis,
  palette,
  duration,
}: HeroLaneProps) => {
  const trackRef = useRef<HTMLCanvasElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [w, h] = size;

  useEffect(() => {
    const query = window.matchMedia(VISIBLE_QUERY);
    const sync = () => setEnabled(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const trackCanvas = trackRef.current;
    const trackCtx = trackCanvas?.getContext('2d');
    if (!canvas || !ctx || !trackCanvas || !trackCtx) return;

    const probe = document.createElementNS(
      'http://www.w3.org/2000/svg',
      'path',
    );
    probe.setAttribute('d', path);
    const total = probe.getTotalLength();
    const shape = new Path2D(path);
    const [[ax, ay], [bx, by]] = axis;
    const points = Array.from({ length: SAMPLES + 1 }, (_, i) => {
      const { x, y } = probe.getPointAtLength((total * i) / SAMPLES);
      const along =
        ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) /
        ((bx - ax) ** 2 + (by - ay) ** 2);
      return { x, y, along: Math.min(1, Math.max(0, along)) };
    });

    const pointAt = (s: number) => {
      const exact = Math.min(1, Math.max(0, s)) * SAMPLES;
      const i = Math.min(SAMPLES - 1, Math.floor(exact));
      const t = exact - i;
      const a = points[i];
      const b = points[i + 1];
      return {
        x: a.x + (b.x - a.x) * t,
        y: a.y + (b.y - a.y) * t,
        along: a.along,
      };
    };

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const colors = palette.colors.map(toRgb);
    const trackColor = mix(PAPER, toRgb(palette.track), palette.trackAlpha);
    let frame = 0;
    let visible = false;
    let start = 0;

    let trackDrawn = 0;
    let dirty: [number, number, number, number] | null = null;

    const prepare = (target: CanvasRenderingContext2D) => {
      const scale = canvas.width / (w + PAD * 2);
      target.setTransform(scale, 0, 0, scale, PAD * scale, PAD * scale);
      target.lineWidth = WIDTH;
      target.lineCap = 'round';
    };

    const drawTrack = (elapsed: number) => {
      const intro = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (elapsed - INTRO_DELAY_MS) / INTRO_MS));
      const drawn = 1 - (1 - intro) ** 3;
      if (drawn === trackDrawn) return;
      trackDrawn = drawn;
      trackCtx.setTransform(1, 0, 0, 1, 0, 0);
      trackCtx.clearRect(0, 0, trackCanvas.width, trackCanvas.height);
      prepare(trackCtx);
      trackCtx.setLineDash(drawn < 1 ? [total * drawn, total] : []);
      trackCtx.strokeStyle = css(trackColor);
      trackCtx.stroke(shape);
    };

    const draw = (elapsed: number) => {
      drawTrack(elapsed);
      prepare(ctx);
      if (dirty) ctx.clearRect(...dirty);

      const head = reduced.matches
        ? 0.6
        : ((elapsed % duration) / duration) * (1 + LENGTH);
      let from = pointAt(head - LENGTH);
      let left = from.x;
      let right = from.x;
      let top = from.y;
      let bottom = from.y;
      for (let i = 1; i <= SEGMENTS; i += 1) {
        const s = head - LENGTH + (LENGTH * i) / SEGMENTS;
        const to = pointAt(s);
        left = Math.min(left, to.x);
        right = Math.max(right, to.x);
        top = Math.min(top, to.y);
        bottom = Math.max(bottom, to.y);
        if (s > 0 && s - LENGTH / SEGMENTS < 1) {
          const strength = (i / SEGMENTS) ** 1.4;
          ctx.strokeStyle = css(
            mix(trackColor, colorAt(colors, to.along), strength),
          );
          ctx.beginPath();
          ctx.moveTo(from.x, from.y);
          ctx.lineTo(to.x, to.y);
          ctx.stroke();
        }
        from = to;
      }
      dirty = [
        left - WIDTH,
        top - WIDTH,
        right - left + WIDTH * 2,
        bottom - top + WIDTH * 2,
      ];
    };

    const tick = (now: number) => {
      if (!start) start = now;
      draw(now - start);
      frame = visible && !reduced.matches ? requestAnimationFrame(tick) : 0;
    };

    const play = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      trackCanvas.width = canvas.width;
      trackCanvas.height = canvas.height;
      trackDrawn = 0;
      dirty = null;
      play();
    };

    const onMedia = () => {
      trackDrawn = 0;
      play();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
    });
    views.observe(canvas);
    reduced.addEventListener('change', onMedia);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
      reduced.removeEventListener('change', onMedia);
    };
  }, [enabled, path, axis, palette, duration, w, h]);

  return (
    <div
      className={className}
      style={{ aspectRatio: `${w} / ${h}` }}
      aria-hidden="true"
    >
      {[trackRef, canvasRef].map((ref, layer) => (
        <canvas
          key={layer}
          ref={ref}
          className="heroLaneCanvas"
          style={{
            left: `${(-PAD / w) * 100}%`,
            top: `${(-PAD / h) * 100}%`,
            width: `${((w + PAD * 2) / w) * 100}%`,
            height: `${((h + PAD * 2) / h) * 100}%`,
          }}
        />
      ))}
    </div>
  );
};

export default HeroLane;
