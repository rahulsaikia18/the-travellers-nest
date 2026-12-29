export function BrandMark({ className = 'w-8 h-8', strokeColor = 'currentColor', accentColor = '#A85C42' }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Woven nest arc */}
      <path
        d="M8 31C14 23 20 20.5 24 20.5C28 20.5 34 23 40 31"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M12.5 36C17.5 30 21 28.5 24 28.5C27 28.5 30.5 30 35.5 36"
        stroke={accentColor}
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      {/* Botanical twin leaves rising from the nest */}
      <path
        d="M24 8C19 13.5 18 18.5 21 22C23 19.5 24 15.5 24 8Z"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M24 8C29 13.5 30 18.5 27 22C25 19.5 24 15.5 24 8Z"
        stroke={strokeColor}
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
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
