export function Daisy({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 14 });
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="daisy-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#9CAF8E" />
          <stop offset="100%" stopColor="#6E8263" />
        </linearGradient>
        <radialGradient id="daisy-center" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#F4CC5C" />
          <stop offset="65%" stopColor="#DFA53B" />
          <stop offset="100%" stopColor="#B8812A" />
        </radialGradient>
        <linearGradient id="daisy-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="80%" stopColor="#FBF7EC" />
          <stop offset="100%" stopColor="#EFE6D2" />
        </linearGradient>
      </defs>

      {/* Stem */}
      <path
        d="M100 190 C 98 150, 102 118, 100 88"
        fill="none"
        stroke="url(#daisy-stem)"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Leaves */}
      <path
        d="M100 148 C 76 138, 64 148, 60 162 C 76 164, 92 158, 100 148 Z"
        fill="#8FA283"
      />
      <path
        d="M100 125 C 122 116, 136 124, 142 138 C 126 140, 110 135, 100 125 Z"
        fill="#A3B496"
      />
      <path d="M100 148 C 84 146, 70 152, 60 162" fill="none" stroke="#768A6A" strokeWidth="1" opacity="0.5" />
      <path d="M100 125 C 116 124, 130 130, 142 138" fill="none" stroke="#7E9172" strokeWidth="1" opacity="0.5" />

      {/* Petals */}
      <g transform="translate(100 76)">
        {petals.map((_, i) => {
          const angle = (360 / petals.length) * i;
          return (
            <g key={i} transform={`rotate(${angle})`}>
              <ellipse
                cx="0"
                cy="-34"
                rx="10.5"
                ry="25"
                fill="url(#daisy-petal)"
                stroke="#E7DFCE"
                strokeWidth="1"
              />
              <path d="M0 -18 L0 -48" stroke="#EAE1CF" strokeWidth="0.8" opacity="0.7" />
            </g>
          );
        })}
        {/* Center */}
        <circle cx="0" cy="0" r="16" fill="url(#daisy-center)" stroke="#B07C27" strokeWidth="1" />
        {Array.from({ length: 12 }).map((_, i) => {
          const a = (Math.PI * 2 * i) / 12;
          const r = i % 2 === 0 ? 9 : 6;
          return (
            <circle
              key={i}
              cx={Math.cos(a) * r}
              cy={Math.sin(a) * r}
              r="1.4"
              fill="#9E6C1E"
              opacity="0.65"
            />
          );
        })}
      </g>
    </svg>
  );
}