export function Tulip({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="tulip-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#98AB8C" />
          <stop offset="100%" stopColor="#6B7E60" />
        </linearGradient>
        <linearGradient id="tulip-p1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4B2B2" />
          <stop offset="100%" stopColor="#DC7D82" />
        </linearGradient>
        <linearGradient id="tulip-p2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EE979A" />
          <stop offset="100%" stopColor="#C9616A" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M100 192 C 97 152, 103 118, 100 84"
        fill="none"
        stroke="url(#tulip-stem)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Tall blade leaves */}
      <path
        d="M99 168 C 74 146, 62 112, 68 76 C 80 104, 90 136, 99 168 Z"
        fill="#899D7E"
      />
      <path d="M99 168 C 80 140, 70 110, 68 76" fill="none" stroke="#6F8365" strokeWidth="1" opacity="0.5" />
      <path
        d="M101 160 C 124 142, 136 112, 132 82 C 120 108, 110 134, 101 160 Z"
        fill="#A1B395"
      />
      <path d="M101 160 C 118 136, 128 110, 132 82" fill="none" stroke="#7D9072" strokeWidth="1" opacity="0.5" />

      {/* Tulip Cup */}
      <g transform="translate(100 78)">
        {/* Back petal */}
        <path
          d="M0 -54 C 16 -50, 22 -22, 0 8 C -22 -22, -16 -50, 0 -54 Z"
          fill="url(#tulip-p2)"
        />
        {/* Left petal */}
        <path
          d="M0 8 C -26 -2, -34 -30, -24 -52 C -8 -44, 2 -18, 0 8 Z"
          fill="url(#tulip-p1)"
        />
        {/* Right petal */}
        <path
          d="M0 8 C 26 -2, 34 -30, 24 -52 C 8 -44, -2 -18, 0 8 Z"
          fill="url(#tulip-p1)"
        />
        {/* Center front petal */}
        <path
          d="M0 12 C -16 2, -18 -28, 0 -46 C 18 -28, 16 2, 0 12 Z"
          fill="url(#tulip-p2)"
          opacity="0.92"
        />
        <path d="M0 -40 L0 6" stroke="#F7D2D4" strokeWidth="1" opacity="0.45" />
        {/* Base calyx */}
        <path d="M-9 8 C -4 15, 4 15, 9 8 C 4 11, -4 11, -9 8 Z" fill="#7D9072" />
      </g>
    </svg>
  );
}