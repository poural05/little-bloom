export function Natural({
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
          <linearGradient id="wn-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E8DCC8" />
            <stop offset="60%" stopColor="#D8C8AE" />
            <stop offset="100%" stopColor="#C4B193" />
          </linearGradient>
        </defs>
        {/* Organic kraft paper back */}
        <path
          d="M58 236 C42 190, 54 138, 90 112 C120 142, 162 156, 200 156 C238 156, 280 142, 310 112 C346 138, 358 190, 342 236 L298 404 C236 426, 164 426, 102 404 Z"
          fill="url(#wn-back)"
          stroke="#B7A384"
          strokeWidth="1.2"
        />
        {/* Subtle paper fiber lines */}
        <path d="M104 168 C148 186, 252 186, 296 168" fill="none" stroke="#B7A384" strokeWidth="0.8" opacity="0.45" />
        <path d="M92 214 C142 230, 258 230, 308 214" fill="none" stroke="#B7A384" strokeWidth="0.8" opacity="0.35" />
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
        <linearGradient id="wn-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E9DDC8" />
          <stop offset="100%" stopColor="#CAB89B" />
        </linearGradient>
        <linearGradient id="wn-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E4D6BF" />
          <stop offset="100%" stopColor="#BFA982" />
        </linearGradient>
        <linearGradient id="wn-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFE4D0" />
          <stop offset="100%" stopColor="#D0BD9E" />
        </linearGradient>
        <linearGradient id="wn-twine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8F9E82" />
          <stop offset="50%" stopColor="#B4C2A7" />
          <stop offset="100%" stopColor="#7E8F71" />
        </linearGradient>
      </defs>

      {/* Left wing with soft organic curve */}
      <path
        d="M52 240 C44 290, 76 350, 146 392 L198 408 L196 362 C144 328, 108 278, 94 222 C76 228, 62 232, 52 240 Z"
        fill="url(#wn-left)"
        stroke="#B29C7C"
        strokeWidth="1.2"
      />
      {/* Right wing */}
      <path
        d="M348 240 C356 290, 324 350, 254 392 L202 408 L204 362 C256 328, 292 278, 306 222 C324 228, 338 232, 348 240 Z"
        fill="url(#wn-right)"
        stroke="#B29C7C"
        strokeWidth="1.2"
      />
      {/* Center fold */}
      <path
        d="M106 254 C142 294, 170 346, 184 400 L216 400 C230 346, 258 294, 294 254 C250 286, 150 286, 106 254 Z"
        fill="url(#wn-center)"
        stroke="#B59F7E"
        strokeWidth="1"
      />
      {/* Botanical sprig tucked on left */}
      <g opacity="0.85">
        <path d="M74 286 C62 266, 56 246, 64 228" fill="none" stroke="#859678" strokeWidth="1.5" strokeLinecap="round" />
        {[
          [66, 252, -30],
          [70, 240, 25],
          [62, 264, 35],
          [64, 228, -15],
        ].map(([x, y, rot], i) => (
          <ellipse key={i} cx={x} cy={y} rx="8" ry="3.2" fill="#99AB8C" transform={`rotate(${rot} ${x} ${y})`} />
        ))}
      </g>
      {/* Botanical sprig tucked on right */}
      <g opacity="0.85">
        <path d="M328 292 C340 272, 344 252, 336 234" fill="none" stroke="#859678" strokeWidth="1.5" strokeLinecap="round" />
        {[
          [336, 258, 30],
          [332, 246, -25],
          [338, 272, -35],
          [336, 234, 15],
        ].map(([x, y, rot], i) => (
          <ellipse key={i} cx={x} cy={y} rx="8" ry="3.2" fill="#A3B495" transform={`rotate(${rot} ${x} ${y})`} />
        ))}
      </g>

      {/* Twine band */}
      <path
        d="M144 374 C180 388, 220 388, 256 374 L260 388 C220 402, 180 402, 140 388 Z"
        fill="url(#wn-twine)"
        stroke="#728366"
        strokeWidth="0.8"
      />
      {/* Twine crossing lines */}
      <path d="M150 378 L250 384 M148 384 L248 390" stroke="#D8E0CE" strokeWidth="0.8" opacity="0.55" />
      {/* Twine bow */}
      <path
        d="M200 392 C174 378, 148 384, 152 398 C156 412, 182 406, 200 394 Z"
        fill="url(#wn-twine)"
        stroke="#6E7F62"
        strokeWidth="0.9"
      />
      <path
        d="M200 392 C226 378, 252 384, 248 398 C244 412, 218 406, 200 394 Z"
        fill="url(#wn-twine)"
        stroke="#6E7F62"
        strokeWidth="0.9"
      />
      <circle cx="200" cy="392" r="5" fill="#9EAE91" stroke="#6E7F62" strokeWidth="0.8" />
      <path d="M195 396 C188 412, 180 424, 172 434 C182 430, 192 420, 198 404 Z" fill="#A6B69A" stroke="#6E7F62" strokeWidth="0.6" />
      <path d="M205 396 C212 412, 220 424, 228 434 C218 430, 208 420, 202 404 Z" fill="#A6B69A" stroke="#6E7F62" strokeWidth="0.6" />
    </svg>
  );
}