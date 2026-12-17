export function Peony({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="peony-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#96A98A" />
          <stop offset="100%" stopColor="#6A7D5F" />
        </linearGradient>
        <radialGradient id="peony-base" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stopColor="#FCE3E7" />
          <stop offset="55%" stopColor="#F5C2CA" />
          <stop offset="100%" stopColor="#E499A7" />
        </radialGradient>
        <radialGradient id="peony-mid" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFF0F2" />
          <stop offset="65%" stopColor="#F6C7D0" />
          <stop offset="100%" stopColor="#E79FAD" />
        </radialGradient>
      </defs>

      {/* Stem */}
      <path
        d="M100 192 C 98 150, 102 118, 100 92"
        fill="none"
        stroke="url(#peony-stem)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Lush leaves */}
      <path d="M99 156 C 72 142, 58 152, 54 166 C 70 168, 86 164, 99 156 Z" fill="#879B7C" />
      <path d="M101 140 C 126 128, 142 136, 148 150 C 132 152, 114 148, 101 140 Z" fill="#A2B496" />
      <path d="M99 168 C 80 168, 68 172, 60 178 C 74 180, 88 178, 99 168 Z" fill="#9BAF8F" />

      {/* Peony Bloom */}
      <g transform="translate(100 76)">
        {/* Back ruffled ring */}
        <path
          d="M-44 0 C -48 -22, -30 -44, -8 -44 C -2 -50, 10 -50, 18 -42 C 36 -40, 48 -20, 44 2 C 46 22, 28 40, 6 42 C -4 46, -18 44, -26 36 C -40 30, -46 16, -44 0 Z"
          fill="url(#peony-base)"
        />
        {/* Outer ruffles */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
          <ellipse
            key={i}
            cx="0"
            cy="-28"
            rx="17"
            ry="22"
            fill={i % 2 === 0 ? "#FBE2E6" : "#F4BEC7"}
            opacity="0.92"
            transform={`rotate(${deg}) translate(0 -6)`}
          />
        ))}
        {/* Mid ruffles */}
        {[22, 82, 142, 202, 262, 322].map((deg, i) => (
          <ellipse
            key={`m-${i}`}
            cx="0"
            cy="-17"
            rx="14"
            ry="18"
            fill={i % 2 === 0 ? "#FFF2F4" : "#F7CBD3"}
            opacity="0.95"
            transform={`rotate(${deg})`}
          />
        ))}
        {/* Inner petals */}
        {[0, 60, 120, 180, 240, 300].map((deg, i) => (
          <ellipse
            key={`in-${i}`}
            cx="0"
            cy="-9"
            rx="9"
            ry="12"
            fill="#FDE9EC"
            opacity="0.98"
            transform={`rotate(${deg + 30})`}
          />
        ))}
        {/* Center */}
        <circle cx="0" cy="0" r="7" fill="#F2B6C1" />
        <circle cx="0" cy="-1" r="3.2" fill="#E595A4" />
        {/* Tiny center dots */}
        {Array.from({ length: 6 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 6;
          return (
            <circle
              key={i}
              cx={Math.cos(a) * 4.5}
              cy={Math.sin(a) * 4.5}
              r="1"
              fill="#D17F90"
            />
          );
        })}
      </g>
    </svg>
  );
}