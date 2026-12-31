import type { CSSProperties } from 'react';

interface ScribbleFillProps {
  from?: 'left' | 'right';
  color?: 'brand' | 'blue' | 'paper' | 'ink';
}

const SCRIBBLES = {
  left: {
    viewBox: '0 0 385 152',
    d: 'M35 90 C52 52 74 16 100 17 C128 18 112 52 98 78 C82 108 82 132 104 132 C132 132 150 70 172 36 C188 8 210 0 226 6 C246 16 232 50 218 76 C204 104 198 140 222 140 C250 140 262 84 284 48 C300 20 324 10 334 26 C342 44 326 74 318 100 C312 124 318 142 334 136 C350 130 360 100 374 66',
    width: 110,
  },
  right: {
    viewBox: '0 0 363 101',
    d: 'M319 85 C336 68 354 44 349 30 C343 12 318 14 292 30 C262 48 232 72 206 88 C190 98 186 84 200 66 C222 40 232 14 206 10 C176 8 138 56 104 78 C78 94 54 96 62 72 C70 48 62 22 30 24',
    width: 150,
  },
};

const ScribbleFill = ({
  from = 'left',
  color = 'brand',
}: ScribbleFillProps) => {
  const { viewBox, d, width } = SCRIBBLES[from];

  return (
    <svg
      className="absolute inset-0 -z-10 w-full h-full pointer-events-none"
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={d}
        pathLength={1}
        stroke={`rgb(var(--${color}))`}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="scribble-path"
        style={{ '--scribble-width': `${width}px` } as CSSProperties}
      />
    </svg>
  );
};

export default ScribbleFill;
