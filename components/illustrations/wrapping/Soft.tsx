export function Soft({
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
          <linearGradient id="ws-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FDF9F5" stopOpacity="0.88" />
            <stop offset="60%" stopColor="#F6ECE6" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#EBDCD4" stopOpacity="0.72" />
          </linearGradient>
        </defs>
        <path
          d="M64 230 C50 184, 58 142, 88 118 C132 150, 268 150, 312 118 C342 142, 350 184, 336 230 L292 400 C232 422, 168 422, 108 400 Z"
          fill="url(#ws-back)"
          stroke="#E3D2C9"
          strokeWidth="1"
        />
        {/* Inner translucent sheet */}
        <path
          d="M96 150 C142 174, 258 174, 304 150 C314 184, 308 214, 292 238 L254 386 C212 400, 188 400, 146 386 L108 238 C92 214, 86 184, 96 150 Z"
          fill="#FFFBF8"
          opacity="0.45"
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
        <linearGradient id="ws-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFDFB" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F1E3DC" stopOpacity="0.78" />
        </linearGradient>
        <linearGradient id="ws-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FCF7F3" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#EBD9D1" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="ws-center" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#F2E4DD" stopOpacity="0.68" />
        </linearGradient>
        <linearGradient id="ws-ribbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E9D6CF" />
          <stop offset="50%" stopColor="#F7EAE4" />
          <stop offset="100%" stopColor="#E2CCC4" />
        </linearGradient>
      </defs>

      {/* Left veil wing */}
      <path
        d="M56 238 C50 286, 78 346, 146 388 L198 404 L196 362 C144 328, 110 278, 98 224 C80 228, 66 230, 56 238 Z"
        fill="url(#ws-left)"
        stroke="#E1CEC5"
        strokeWidth="1"
      />
      {/* Right veil wing */}
      <path
        d="M344 238 C350 286, 322 346, 254 388 L202 404 L204 362 C256 328, 290 278, 302 224 C320 228, 334 230, 344 238 Z"
        fill="url(#ws-right)"
        stroke="#E1CEC5"
        strokeWidth="1"
      />
      {/* Center sheer fold */}
      <path
        d="M110 254 C144 292, 170 344, 184 398 L216 398 C230 344, 256 292, 290 254 C248 284, 152 284, 110 254 Z"
        fill="url(#ws-center)"
        stroke="#DEC9C0"
        strokeWidth="0.9"
      />
      {/* Delicate inner sheen lines */}
      <path d="M136 286 C160 320, 176 356, 184 390" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.75" />
      <path d="M264 286 C240 320, 224 356, 216 390" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.75" />

      {/* Soft thin ribbon band */}
      <path
        d="M146 374 C180 386, 220 386, 254 374 L257 385 C220 397, 180 397, 143 385 Z"
        fill="url(#ws-ribbon)"
        stroke="#D9C3BA"
        strokeWidth="0.7"
      />
      {/* Delicate bow */}
      <path
        d="M200 390 C176 378, 154 383, 158 395 C162 407, 184 402, 200 392 Z"
        fill="url(#ws-ribbon)"
        stroke="#D5BEB5"
        strokeWidth="0.8"
      />
      <path
        d="M200 390 C224 378, 246 383, 242 395 C238 407, 216 402, 200 392 Z"
        fill="url(#ws-ribbon)"
        stroke="#D5BEB5"
        strokeWidth="0.8"
      />
      <circle cx="200" cy="390" r="4.5" fill="#F6E8E2" stroke="#D5BEB5" strokeWidth="0.8" />
      <path d="M196 394 C190 408, 184 418, 178 426 C186 422, 194 414, 199 401 Z" fill="#EAD7D0" stroke="#D5BEB5" strokeWidth="0.6" />
      <path d="M204 394 C210 408, 216 418, 222 426 C214 422, 206 414, 201 401 Z" fill="#EAD7D0" stroke="#D5BEB5" strokeWidth="0.6" />
    </svg>
  );
}