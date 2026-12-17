export function Classic({
  part,
  className = "",
}: {
  part: "back" | "front";
  className?: string;
}) {
  if (part === "back") {
    return (
      <svg
        viewBox="0 0 400 440"
        className={className}
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="wc-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F6F1E7" />
            <stop offset="55%" stopColor="#ECE4D6" />
            <stop offset="100%" stopColor="#DDD2C0" />
          </linearGradient>
          <linearGradient id="wc-back-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCF9F2" />
            <stop offset="100%" stopColor="#EFE7D9" />
          </linearGradient>
        </defs>
        {/* Back paper cone */}
        <path
          d="M62 232 C48 186, 56 140, 88 116 C132 150, 268 150, 312 116 C344 140, 352 186, 338 232 L294 402 C232 424, 168 424, 106 402 Z"
          fill="url(#wc-back)"
          stroke="#D8CCBA"
          strokeWidth="1.2"
        />
        {/* Inner lining fold */}
        <path
          d="M92 148 C140 174, 260 174, 308 148 C318 182, 312 214, 296 238 L256 388 C214 402, 186 402, 144 388 L104 238 C88 214, 82 182, 92 148 Z"
          fill="url(#wc-back-inner)"
          opacity="0.65"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 440"
      className={className}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="wc-front-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F8F3EA" />
          <stop offset="100%" stopColor="#E2D7C6" />
        </linearGradient>
        <linearGradient id="wc-front-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4EDE1" />
          <stop offset="100%" stopColor="#D9CDB9" />
        </linearGradient>
        <linearGradient id="wc-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FAF5EC" />
          <stop offset="100%" stopColor="#E1D5C2" />
        </linearGradient>
        <linearGradient id="wc-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#D9CEBC" />
          <stop offset="50%" stopColor="#EDE5D7" />
          <stop offset="100%" stopColor="#CFC2AE" />
        </linearGradient>
      </defs>

      {/* Left wrap wing */}
      <path
        d="M54 238 C48 286, 76 348, 144 390 L198 406 L196 362 C142 328, 108 278, 96 224 C78 228, 64 230, 54 238 Z"
        fill="url(#wc-front-left)"
        stroke="#D5C9B6"
        strokeWidth="1.2"
      />
      {/* Right wrap wing */}
      <path
        d="M346 238 C352 286, 324 348, 256 390 L202 406 L204 362 C258 328, 292 278, 304 224 C322 228, 336 230, 346 238 Z"
        fill="url(#wc-front-right)"
        stroke="#D5C9B6"
        strokeWidth="1.2"
      />
      {/* Center overlap fold */}
      <path
        d="M108 252 C142 292, 170 344, 184 398 L216 398 C230 344, 258 292, 292 252 C250 284, 150 284, 108 252 Z"
        fill="url(#wc-center)"
        stroke="#D2C5B1"
        strokeWidth="1"
      />
      {/* Subtle crease lines */}
      <path d="M138 288 C162 322, 178 358, 186 392" fill="none" stroke="#C9BBA6" strokeWidth="0.9" opacity="0.55" />
      <path d="M262 288 C238 322, 222 358, 214 392" fill="none" stroke="#C9BBA6" strokeWidth="0.9" opacity="0.55" />
      <path d="M96 248 C128 282, 152 326, 166 378" fill="none" stroke="#C9BBA6" strokeWidth="0.8" opacity="0.4" />
      <path d="M304 248 C272 282, 248 326, 234 378" fill="none" stroke="#C9BBA6" strokeWidth="0.8" opacity="0.4" />

      {/* Ribbon band */}
      <path
        d="M142 374 C178 388, 222 388, 258 374 L262 390 C222 404, 178 404, 138 390 Z"
        fill="url(#wc-ribbon)"
        stroke="#C8BAA5"
        strokeWidth="0.8"
      />
      {/* Bow loops */}
      <path
        d="M200 392 C172 376, 146 382, 150 398 C154 412, 182 406, 200 394 Z"
        fill="url(#wc-ribbon)"
        stroke="#C4B59F"
        strokeWidth="0.9"
      />
      <path
        d="M200 392 C228 376, 254 382, 250 398 C246 412, 218 406, 200 394 Z"
        fill="url(#wc-ribbon)"
        stroke="#C4B59F"
        strokeWidth="0.9"
      />
      {/* Bow center knot */}
      <rect x="192" y="387" width="16" height="12" rx="5" fill="#E7DEC8" stroke="#C4B59F" strokeWidth="0.8" />
      {/* Bow tails */}
      <path d="M194 396 C186 412, 178 424, 170 432 C180 430, 190 420, 196 404 Z" fill="#E2D7C4" stroke="#C4B59F" strokeWidth="0.7" />
      <path d="M206 396 C214 412, 222 424, 230 432 C220 430, 210 420, 204 404 Z" fill="#E2D7C4" stroke="#C4B59F" strokeWidth="0.7" />
    </svg>
  );
}