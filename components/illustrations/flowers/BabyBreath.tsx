export function BabyBreath({ className = "" }: { className?: string }) {
  const blossoms: [number, number, number][] = [
    [72, 74, 5],
    [58, 92, 4.5],
    [86, 58, 5.5],
    [104, 50, 5],
    [122, 64, 5.5],
    [136, 82, 4.5],
    [128, 98, 5],
    [112, 86, 4.5],
    [90, 78, 4.5],
    [74, 108, 4],
    [138, 108, 4],
    [118, 68, 4],
    [96, 66, 4.5],
    [64, 66, 4],
    [108, 106, 4],
    [82, 96, 4],
  ];
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="bb-stem" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A2B496" />
          <stop offset="100%" stopColor="#74886A" />
        </linearGradient>
        <radialGradient id="bb-petal" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="75%" stopColor="#FCF9F0" />
          <stop offset="100%" stopColor="#EDE6D5" />
        </radialGradient>
      </defs>

      {/* Main stems */}
      <g fill="none" stroke="url(#bb-stem)" strokeLinecap="round">
        <path d="M100 192 C 98 155, 96 130, 92 108" strokeWidth="3.5" />
        <path d="M96 142 C 80 125, 68 105, 58 86" strokeWidth="2.4" />
        <path d="M98 132 C 114 114, 128 94, 138 78" strokeWidth="2.4" />
        <path d="M93 118 C 80 98, 72 80, 72 68" strokeWidth="2" />
        <path d="M94 112 C 104 92, 114 72, 122 58" strokeWidth="2" />
        <path d="M97 120 C 102 104, 108 86, 110 68" strokeWidth="1.8" />
      </g>

      {/* Small leaves */}
      <path d="M99 160 C 84 152, 76 158, 74 168 C 86 168, 94 166, 99 160 Z" fill="#93A688" />
      <path d="M100 150 C 116 142, 124 148, 126 158 C 114 158, 106 156, 100 150 Z" fill="#A6B79B" />

      {/* Blossoms */}
      {blossoms.map(([cx, cy, r], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          {[0, 90, 180, 270].map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy={-r * 0.72}
              rx={r * 0.55}
              ry={r * 0.72}
              fill="url(#bb-petal)"
              stroke="#E6DEC9"
              strokeWidth="0.6"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r={r * 0.32} fill="#E7D9B7" />
        </g>
      ))}
      {/* Tiny buds */}
      {[
        [50, 76],
        [146, 68],
        [92, 48],
        [126, 48],
        [112, 118],
        [68, 118],
      ].map(([cx, cy], i) => (
        <circle key={`b-${i}`} cx={cx} cy={cy} r="2.4" fill="#D9CFB6" stroke="#A2B496" strokeWidth="0.8" />
      ))}
    </svg>
  );
}