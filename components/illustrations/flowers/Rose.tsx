export function Rose({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="rose-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#95A889" />
          <stop offset="100%" stopColor="#687B5D" />
        </linearGradient>
        <linearGradient id="rose-outer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4B0B7" />
          <stop offset="100%" stopColor="#D77A86" />
        </linearGradient>
        <linearGradient id="rose-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EC939C" />
          <stop offset="100%" stopColor="#C9606E" />
        </linearGradient>
        <linearGradient id="rose-core" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6818C" />
          <stop offset="100%" stopColor="#B34D5B" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M100 192 C 98 152, 103 118, 100 88"
        fill="none"
        stroke="url(#rose-stem)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path d="M99 150 C 74 138, 60 148, 56 162 C 72 164, 88 160, 99 150 Z" fill="#899D7E" />
      <path d="M101 130 C 124 118, 140 126, 146 140 C 130 142, 112 138, 101 130 Z" fill="#A1B395" />
      <path d="M99 150 C 80 148, 68 154, 56 162" fill="none" stroke="#708466" strokeWidth="1" opacity="0.45" />

      {/* Rose Bloom */}
      <g transform="translate(100 76)">
        {/* Outer petals */}
        <path
          d="M0 -42 C 28 -40, 44 -18, 40 8 C 36 32, 16 42, 0 40 C -16 42, -36 32, -40 8 C -44 -18, -28 -40, 0 -42 Z"
          fill="url(#rose-outer)"
        />
        {/* Outer folds */}
        <path
          d="M-40 8 C -28 -4, -20 -24, 0 -30 C -16 -10, -14 16, 0 36 C -16 38, -32 28, -40 8 Z"
          fill="#F6BDC4"
          opacity="0.55"
        />
        <path
          d="M40 8 C 28 -4, 20 -24, 0 -30 C 16 -10, 14 16, 0 36 C 16 38, 32 28, 40 8 Z"
          fill="#CC6673"
          opacity="0.35"
        />
        {/* Mid petals */}
        <path
          d="M-24 -16 C -12 -34, 14 -34, 26 -14 C 32 4, 18 22, 0 24 C -18 22, -32 4, -24 -16 Z"
          fill="url(#rose-mid)"
        />
        <path
          d="M-18 -6 C -8 -22, 12 -22, 20 -6 C 22 8, 10 18, 0 18 C -10 18, -22 8, -18 -6 Z"
          fill="url(#rose-core)"
        />
        {/* Spiral center */}
        <path
          d="M-8 -2 C -4 -12, 8 -12, 11 -2 C 12 5, 5 10, 0 8 C -5 10, -10 4, -8 -2 Z"
          fill="#A94452"
        />
        <path
          d="M-3 1 C -1 -4, 4 -4, 5 1 C 4 4, 1 4, -3 1 Z"
          fill="#F0A2AB"
        />
        {/* Vein details */}
        <path d="M0 -40 C 0 -20, 0 -10, 0 38" stroke="#C55C69" strokeWidth="0.8" opacity="0.25" fill="none" />
        {/* Calyx leaves */}
        <path d="M-16 34 C -8 44, 8 44, 16 34 C 8 38, -8 38, -16 34 Z" fill="#7D9072" />
      </g>
    </svg>
  );
}