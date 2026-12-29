export function BrandMark({
  className = 'w-12 h-8',
  variant = 'auto', // 'brand' | 'light' | 'dark' | 'auto'
}) {
  const roofColor =
    variant === 'light'
      ? '#F5F1E8'
      : variant === 'dark'
        ? '#16261E'
        : '#18864B';

  const leafColor =
    variant === 'light'
      ? '#C07358'
      : variant === 'dark'
        ? '#2E6F49'
        : '#6FB55A';

  return (
    <svg
      viewBox="0 0 120 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top-left leaves */}
      <path
        d="M34 25C25 26 16 20 13 11C22 10 31 15 34 25Z"
        fill={leafColor}
      />
      <path
        d="M17 15C22 18 27 21 31 24"
        stroke={variant === 'light' ? '#16261E' : '#FAF7F0'}
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M37 22C34 15 36 8 42 4C45 10 43 18 37 22Z"
        fill={leafColor}
      />

      {/* Right-side leaves */}
      <path
        d="M93 48C90 41 91 34 96 29C99 35 98 43 93 48Z"
        fill={leafColor}
      />
      <path
        d="M96 50C98 43 103 38 110 37C109 44 103 49 96 50Z"
        fill={leafColor}
      />

      {/* Left peaked roofline */}
      <path
        d="M14 59L41 25L65 55"
        stroke={roofColor}
        strokeWidth="7.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Right peaked roofline */}
      <path
        d="M47 59L72 28L99 59"
        stroke={roofColor}
        strokeWidth="7.5"
        strokeLinecap="butt"
        strokeLinejoin="miter"
      />

      {/* Left 4-pane window */}
      <g fill={roofColor}>
        <rect x="36" y="42" width="4" height="4" />
        <rect x="42" y="42" width="4" height="4" />
        <rect x="36" y="48" width="4" height="4" />
        <rect x="42" y="48" width="4" height="4" />
      </g>

      {/* Right 4-pane window */}
      <g fill={roofColor}>
        <rect x="67" y="44" width="4" height="4" />
        <rect x="73" y="44" width="4" height="4" />
        <rect x="67" y="50" width="4" height="4" />
        <rect x="73" y="50" width="4" height="4" />
      </g>
    </svg>
  );
}

export function TopographicContours({ className = '' }) {
  return (
    <svg
      viewBox="0 0 1200 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M-60 440C140 390 260 490 460 430C660 370 760 210 960 230C1120 246 1180 180 1260 150"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.16"
      />
      <path
        d="M-60 485C160 435 280 530 490 465C700 400 790 250 990 270C1140 285 1190 220 1260 195"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.12"
      />
      <path
        d="M-60 530C180 480 310 565 520 500C730 435 820 295 1020 315C1160 330 1200 265 1260 245"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.09"
      />
      <path
        d="M-60 220C120 180 280 250 450 180C620 110 780 90 980 130C1110 156 1190 110 1260 80"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.08"
      />
    </svg>
  );
}

export function RiverDivider({ className = 'w-full h-8 text-forest/20' }) {
  return (
    <svg
      viewBox="0 0 600 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <path
        d="M0 16C100 4 200 28 300 16C400 4 500 28 600 16"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="300" cy="16" r="2.5" fill="#A85C42" />
    </svg>
  );
}
