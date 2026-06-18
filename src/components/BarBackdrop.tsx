import React from 'react';

const STARS = [
  { x: 52, y: 28, s: 1 },
  { x: 108, y: 72, s: 0.75 },
  { x: 175, y: 34, s: 0.9 },
  { x: 245, y: 95, s: 0.65 },
  { x: 310, y: 26, s: 1.05 },
  { x: 392, y: 78, s: 0.7 },
  { x: 468, y: 32, s: 0.95 },
  { x: 540, y: 84, s: 0.65 },
  { x: 618, y: 28, s: 1.0 },
  { x: 688, y: 76, s: 0.8 },
  { x: 758, y: 24, s: 0.95 },
  { x: 830, y: 80, s: 0.7 },
  { x: 925, y: 36, s: 1.0 },
];

export const BarBackdrop: React.FC = () => {
  return (
    <svg
      viewBox="0 0 1000 560"
      className="absolute inset-0 h-full w-full pointer-events-none"
      preserveAspectRatio="none"
    >
      <defs>
        {/* Vertical gold/olive striped wallpaper behind the bottles */}
        <pattern id="barWallpaper" width="44" height="44" patternUnits="userSpaceOnUse">
          <rect width="22" height="44" fill="#A67A19" />
          <rect x="22" width="22" height="44" fill="#685310" />
          <line x1="22" y1="0" x2="22" y2="44" stroke="#443508" strokeWidth="1.5" />
        </pattern>

        {/* Gold counter metallic gradient */}
        <linearGradient id="goldCounterGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF7B2" />
          <stop offset="22%" stopColor="#F4CA4B" />
          <stop offset="65%" stopColor="#D3941D" />
          <stop offset="100%" stopColor="#7C4D09" />
        </linearGradient>

        {/* Red shelf trim gradient */}
        <linearGradient id="redShelfGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D61E2A" />
          <stop offset="55%" stopColor="#940B16" />
          <stop offset="100%" stopColor="#5C040B" />
        </linearGradient>

        {/* Top velvet canopy gradient */}
        <linearGradient id="canopyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D60E1F" />
          <stop offset="60%" stopColor="#9E0512" />
          <stop offset="100%" stopColor="#65020A" />
        </linearGradient>
      </defs>

      {/* Base Striped Wall */}
      <rect x="0" y="0" width="1000" height="460" fill="url(#barWallpaper)" />

      {/* Subtle warm vignette */}
      <rect x="0" y="0" width="1000" height="460" fill="#000" opacity="0.14" />

      {/* Top Swirly Red Scalloped Canopy */}
      <path
        d="M0,0 L1000,0 L1000,110
           C935,148 860,148 800,104
           C750,152 670,152 615,105
           C555,155 465,155 415,108
           C355,155 270,155 215,112
           C155,158 65,158 0,115 Z"
        fill="url(#canopyGrad)"
        stroke="#220305"
        strokeWidth="4"
      />

      {/* Decorative swirls along the canopy */}
      <g fill="none" stroke="#4D0208" strokeWidth="4" strokeLinecap="round" opacity="0.72">
        <path d="M55,68 C78,42 125,45 128,74 C130,96 105,106 90,94 C78,84 86,68 98,72" />
        <path d="M235,62 C265,30 325,35 326,70 C327,96 296,108 278,94 C264,82 276,65 292,70" />
        <path d="M445,58 C478,26 538,34 538,70 C538,98 504,110 486,92 C472,78 486,62 504,68" />
        <path d="M648,60 C680,28 738,35 738,72 C738,98 706,108 690,92 C676,78 690,62 706,68" />
        <path d="M845,62 C875,32 930,38 932,74 C934,98 906,108 890,92" />
      </g>

      {/* Gold stars scattered across the top canopy */}
      {STARS.map((star, idx) => (
        <polygon
          key={idx}
          points="0,-11 3,-3.5 11,-3.5 4.5,1.5 7,9.5 0,4.8 -7,9.5 -4.5,1.5 -11,-3.5 -3,-3.5"
          fill="#FFE869"
          stroke="#4A2E00"
          strokeWidth="1"
          transform={`translate(${star.x}, ${star.y}) scale(${star.s})`}
        />
      ))}

      {/* Top Shelf */}
      <rect
        x="0"
        y="224"
        width="1000"
        height="22"
        fill="url(#redShelfGrad)"
        stroke="#220507"
        strokeWidth="3"
      />
      <line x1="0" y1="227" x2="1000" y2="227" stroke="#F8D254" strokeWidth="2.5" />
      {/* Shelf Brass Studs */}
      {Array.from({ length: 18 }).map((_, i) => (
        <circle
          key={`top-stud-${i}`}
          cx={28 + i * 54}
          cy="236"
          r="4"
          fill="#F6D155"
          stroke="#4E3104"
          strokeWidth="1.2"
        />
      ))}

      {/* Bottom Shelf */}
      <rect
        x="0"
        y="404"
        width="1000"
        height="22"
        fill="url(#redShelfGrad)"
        stroke="#220507"
        strokeWidth="3"
      />
      <line x1="0" y1="407" x2="1000" y2="407" stroke="#F8D254" strokeWidth="2.5" />
      {Array.from({ length: 18 }).map((_, i) => (
        <circle
          key={`bot-stud-${i}`}
          cx={28 + i * 54}
          cy="416"
          r="4"
          fill="#F6D155"
          stroke="#4E3104"
          strokeWidth="1.2"
        />
      ))}

      {/* Red wainscoting below bottom shelf */}
      <rect x="0" y="426" width="1000" height="45" fill="#780710" />

      {/* Metallic Gold Bar Counter */}
      <polygon
        points="0,468 1000,452 1000,536 0,536"
        fill="url(#goldCounterGrad)"
        stroke="#2A1903"
        strokeWidth="3"
      />
      {/* Counter front lip */}
      <rect
        x="0"
        y="520"
        width="1000"
        height="40"
        fill="#B67C13"
        stroke="#261602"
        strokeWidth="3"
      />
      {/* Specular shine diagonal across counter */}
      <polygon points="180,468 420,463 360,520 120,520" fill="#FFFBE0" opacity="0.32" />
      {/* Little cartoon rivets/dings along counter edge matching screenshot */}
      <ellipse cx="185" cy="534" rx="9" ry="4" fill="#6F4607" />
      <ellipse cx="445" cy="534" rx="8" ry="3.5" fill="#6F4607" />
      <ellipse cx="672" cy="533" rx="9" ry="4" fill="#6F4607" />
      <ellipse cx="932" cy="530" rx="14" ry="5" fill="#6F4607" />
    </svg>
  );
};
