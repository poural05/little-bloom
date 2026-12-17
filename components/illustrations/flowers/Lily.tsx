export function Lily({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="lily-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9BAE8F" />
          <stop offset="100%" stopColor="#6D8062" />
        </linearGradient>
        <linearGradient id="lily-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDF9EE" />
          <stop offset="65%" stopColor="#F3E6C8" />
          <stop offset="100%" stopColor="#E2CDA3" />
        </linearGradient>
        <linearGradient id="lily-inner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F7E8BF" />
          <stop offset="100%" stopColor="#D9BC82" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M100 192 C 97 150, 102 116, 100 86"
        fill="none"
        stroke="url(#lily-stem)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M99 162 C 72 144, 58 118, 62 88 C 76 112, 88 138, 99 162 Z"
        fill="#8A9D7F"
      />
      <path d="M99 162 C 78 136, 66 112, 62 88" fill="none" stroke="#6E8263" strokeWidth="1" opacity="0.45" />
      <path
        d="M101 148 C 126 134, 142 110, 138 82 C 124 106, 112 128, 101 148 Z"
        fill="#A4B598"
      />
      <path d="M101 148 C 120 126, 134 104, 138 82" fill="none" stroke="#7F9273" strokeWidth="1" opacity="0.45" />

      {/* Lily petals */}
      <g transform="translate(100 74)">
        {/* Back petal top */}
        <path
          d="M0 -12 C -16 -34, -10 -58, 0 -66 C 10 -58, 16 -34, 0 -12 Z"
          fill="url(#lily-petal)"
          stroke="#E0CDA3"
          strokeWidth="0.8"
        />
        {/* Upper left */}
        <path
          d="M-4 -8 C -28 -26, -44 -22, -50 -12 C -38 -2, -18 4, -4 -8 Z"
          fill="url(#lily-petal)"
          stroke="#E0CDA3"
          strokeWidth="0.8"
        />
        {/* Upper right */}
        <path
          d="M4 -8 C 28 -26, 44 -22, 50 -12 C 38 -2, 18 4, 4 -8 Z"
          fill="url(#lily-petal)"
          stroke="#E0CDA3"
          strokeWidth="0.8"
        />
        {/* Lower left */}
        <path
          d="M-4 0 C -26 8, -44 2, -46 -8 C -30 8, -14 14, -4 0 Z"
          fill="url(#lily-inner)"
          opacity="0.85"
        />
        {/* Lower right */}
        <path
          d="M4 0 C 26 8, 44 2, 46 -8 C 30 8, 14 14, 4 0 Z"
          fill="url(#lily-inner)"
          opacity="0.85"
        />
        {/* Front lip */}
        <path
          d="M0 -4 C -14 6, -10 22, 0 26 C 10 22, 14 6, 0 -4 Z"
          fill="url(#lily-petal)"
          stroke="#DEC89B"
          strokeWidth="0.8"
        />
        {/* Throat & stamens */}
        <path d="M-3 -2 L0 18 L3 -2 Z" fill="#B68B49" opacity="0.65" />
        <g stroke="#9E7437" strokeWidth="1.2" strokeLinecap="round">
          <line x1="0" y1="0" x2="-12" y2="-18" />
          <line x1="0" y1="0" x2="0" y2="-22" />
          <line x1="0" y1="0" x2="12" y2="-18" />
          <line x1="0" y1="0" x2="-7" y2="-14" />
          <line x1="0" y1="0" x2="7" y2="-14" />
        </g>
        {[
          [-12, -18],
          [0, -22],
          [12, -18],
          [-7, -14],
          [7, -14],
        ].map(([cx, cy], i) => (
          <ellipse key={i} cx={cx} cy={cy} rx="2.3" ry="3.2" fill="#8C5424" transform={`rotate(${i * 20 - 20} ${cx} ${cy})`} />
        ))}
      </g>
    </svg>
  );
}