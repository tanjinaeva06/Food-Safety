import React from 'react';

/**
 * Custom vector food biotechnology laboratory illustration depicting scientists
 * screening milk, spice, and water samples in a modern clinical environment.
 */
export const LabIllustration: React.FC = () => {
  return (
    <div className="relative w-full h-full min-h-[360px] lg:min-h-[460px] rounded-2xl bg-[#002318] border border-[#1b4d3c] overflow-hidden p-5 sm:p-7 flex flex-col justify-between">
      {/* Subtle architectural laboratory grid */}
      <svg
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="lab-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#6cf8bb" strokeWidth="0.6" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lab-grid)" />
      </svg>

      {/* Top instrumentation strip */}
      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-3">
        <div className="font-mono text-[11px] tracking-wider text-[#a5d0bc] uppercase">
          Biotechnology Screening Lab · Visual Concept
        </div>
        <div className="font-mono text-[11px] text-[#6cf8bb] tabular-nums">
          Spectrometry &amp; Assay Bench
        </div>
      </div>

      {/* Main custom SVG scene: Two food scientists testing food samples */}
      <div className="relative z-10 my-auto py-3">
        <svg
          viewBox="0 0 640 360"
          className="w-full h-auto"
          role="img"
          aria-label="Illustration of two food scientists in a biotechnology laboratory analyzing milk, spice, and water samples"
        >
          <defs>
            <linearGradient id="benchGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e8f5ee" />
              <stop offset="100%" stopColor="#c0ecd7" />
            </linearGradient>
            <linearGradient id="screenGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#003554" />
              <stop offset="100%" stopColor="#0284c7" stopOpacity="0.45" />
            </linearGradient>
            <linearGradient id="glassShine" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Background cleanroom cabinet & diagnostic monitor */}
          <rect x="28" y="22" width="584" height="228" rx="14" fill="#0f392b" stroke="#264e3f" strokeWidth="1.5" />
          <rect x="46" y="40" width="150" height="110" rx="8" fill="#08281e" stroke="#3e6656" strokeWidth="1" />
          {/* Reagent shelves */}
          <line x1="56" y1="92" x2="186" y2="92" stroke="#3e6656" strokeWidth="1.5" />
          <rect x="64" y="64" width="16" height="28" rx="3" fill="#6cf8bb" fillOpacity="0.75" />
          <rect x="86" y="58" width="18" height="34" rx="3" fill="#93ccff" fillOpacity="0.75" />
          <rect x="110" y="68" width="16" height="24" rx="3" fill="#e8f5ee" fillOpacity="0.85" />
          <rect x="134" y="60" width="20" height="32" rx="3" fill="#10b981" fillOpacity="0.65" />
          <rect x="68" y="108" width="22" height="30" rx="3" fill="#0284c7" fillOpacity="0.6" />
          <rect x="98" y="114" width="18" height="24" rx="3" fill="#a5d0bc" fillOpacity="0.7" />
          <rect x="124" y="106" width="22" height="32" rx="3" fill="#6cf8bb" fillOpacity="0.55" />

          {/* Analytical spectrometry screen */}
          <rect x="216" y="38" width="218" height="122" rx="10" fill="url(#screenGlow)" stroke="#3fa1e6" strokeWidth="1.5" />
          <line x1="232" y1="60" x2="340" y2="60" stroke="#93ccff" strokeWidth="2" strokeOpacity="0.6" />
          <line x1="232" y1="136" x2="418" y2="136" stroke="#3fa1e6" strokeWidth="1" strokeOpacity="0.5" />
          {/* Chromatogram peak waveform */}
          <path
            d="M 234 134 L 258 134 L 272 96 L 284 134 L 308 134 L 324 72 L 340 134 L 362 134 L 376 108 L 392 134 L 416 134"
            fill="none"
            stroke="#6cf8bb"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="324" cy="72" r="4" fill="#6cf8bb" />
          <rect x="356" y="52" width="60" height="16" rx="4" fill="#0f392b" stroke="#6cf8bb" strokeWidth="0.8" />
          <text x="386" y="63" textAnchor="middle" fill="#6cf8bb" fontSize="8" fontFamily="monospace">
            ASSAY OK
          </text>

          {/* Right storage & incubator unit */}
          <rect x="454" y="40" width="140" height="110" rx="8" fill="#08281e" stroke="#3e6656" strokeWidth="1" />
          <rect x="470" y="56" width="108" height="44" rx="6" fill="#0d3528" stroke="#10b981" strokeOpacity="0.45" />
          <circle cx="494" cy="78" r="10" fill="none" stroke="#6cf8bb" strokeWidth="2" />
          <circle cx="524" cy="78" r="10" fill="none" stroke="#93ccff" strokeWidth="2" />
          <circle cx="554" cy="78" r="10" fill="none" stroke="#6cf8bb" strokeWidth="2" />
          <rect x="470" y="112" width="108" height="24" rx="4" fill="#134233" />
          <text x="524" y="127" textAnchor="middle" fill="#a5d0bc" fontSize="8.5" fontFamily="monospace">
            4.0°C COLD UNIT
          </text>

          {/* Scientist 1 (Left) — Holding Micropipette over Sample Vial */}
          <g transform="translate(115, 118)">
            {/* Head & Hair */}
            <circle cx="44" cy="24" r="20" fill="#d9a88f" />
            <path d="M 24 22 C 24 6, 64 6, 64 22 C 62 12, 26 12, 24 22 Z" fill="#18221e" />
            {/* Safety glasses */}
            <rect x="28" y="18" width="14" height="9" rx="3" fill="#cce5ff" fillOpacity="0.45" stroke="#ffffff" strokeWidth="1.2" />
            <rect x="46" y="18" width="14" height="9" rx="3" fill="#cce5ff" fillOpacity="0.45" stroke="#ffffff" strokeWidth="1.2" />
            <line x1="42" y1="22" x2="46" y2="22" stroke="#ffffff" strokeWidth="1.2" />
            {/* Lab coat torso */}
            <path d="M 14 52 C 14 42, 74 42, 74 52 L 82 134 L 6 134 Z" fill="#f8fafc" />
            <path d="M 44 46 L 34 78 L 44 134 L 54 78 Z" fill="#e2e8f0" />
            {/* Teal scrub collar */}
            <path d="M 32 45 L 44 58 L 56 45 Z" fill="#006c49" />
            {/* Right arm extending with micropipette */}
            <path d="M 68 62 L 106 94 L 98 106 L 60 80 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="0.8" />
            {/* Nitrile gloved hand */}
            <circle cx="106" cy="99" r="7" fill="#3fa1e6" />
            {/* Micropipette */}
            <rect x="105" y="72" width="5" height="44" rx="2" transform="rotate(14 105 72)" fill="#191c1e" />
            <polygon points="97,114 102,115 97,128" fill="#93ccff" />
            {/* Droplet */}
            <circle cx="96" cy="133" r="2.5" fill="#6cf8bb" />
          </g>

          {/* Scientist 2 (Right) — Inspecting Microscope & Food Sample */}
          <g transform="translate(415, 114)">
            {/* Head & Hijab/Hair */}
            <circle cx="48" cy="26" r="21" fill="#cfa088" />
            <path d="M 24 26 C 24 4, 72 4, 72 28 L 76 54 L 20 54 Z" fill="#0f392b" stroke="#6cf8bb" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="48" cy="28" r="14" fill="#cfa088" />
            {/* Safety glasses */}
            <rect x="35" y="22" width="11" height="8" rx="2.5" fill="#cce5ff" fillOpacity="0.45" stroke="#ffffff" strokeWidth="1.2" />
            <rect x="50" y="22" width="11" height="8" rx="2.5" fill="#cce5ff" fillOpacity="0.45" stroke="#ffffff" strokeWidth="1.2" />
            {/* Lab coat torso */}
            <path d="M 16 54 C 16 44, 80 44, 80 54 L 88 138 L 8 138 Z" fill="#ffffff" />
            <path d="M 48 50 L 38 82 L 48 138 L 58 82 Z" fill="#e2e8f0" />
            {/* Left arm adjusting microscope */}
            <path d="M 20 68 L -14 96 L -8 108 L 28 84 Z" fill="#ffffff" stroke="#cbd5e1" strokeWidth="0.8" />
            <circle cx="-13" cy="102" r="7" fill="#3fa1e6" />
          </g>

          {/* Laboratory Workbench Surface */}
          <rect x="20" y="250" width="600" height="20" rx="6" fill="url(#benchGrad)" />
          <rect x="20" y="270" width="600" height="72" rx="8" fill="#0a2b20" stroke="#1b4d3c" strokeWidth="1" />

          {/* Lab Equipment & Food Samples on Bench */}
          {/* 1. Milk sample rack (Left) */}
          <g transform="translate(178, 200)">
            <rect x="0" y="34" width="76" height="16" rx="3" fill="#003554" />
            <rect x="10" y="6" width="14" height="40" rx="5" fill="#ffffff" stroke="#93ccff" strokeWidth="1.5" />
            <rect x="12" y="20" width="10" height="24" rx="3" fill="#f8fafc" />
            <rect x="32" y="6" width="14" height="40" rx="5" fill="#ffffff" stroke="#93ccff" strokeWidth="1.5" />
            <rect x="34" y="18" width="10" height="26" rx="3" fill="#f8fafc" />
            <rect x="54" y="6" width="14" height="40" rx="5" fill="#e8f5ee" stroke="#10b981" strokeWidth="1.5" />
            <rect x="56" y="22" width="10" height="22" rx="3" fill="#6cf8bb" />
          </g>

          {/* 2. Spice petri dishes & Erlenmeyer flask (Center) */}
          <g transform="translate(274, 212)">
            {/* Turmeric petri dish */}
            <ellipse cx="26" cy="32" rx="22" ry="7" fill="#f59e0b" fillOpacity="0.85" stroke="#ffffff" strokeWidth="1.2" />
            <ellipse cx="26" cy="30" rx="18" ry="5" fill="#fbbf24" />
            {/* Erlenmeyer flask (water assay) */}
            <path d="M 64 2 L 74 2 L 74 14 L 88 38 L 50 38 L 64 14 Z" fill="#cce5ff" fillOpacity="0.35" stroke="#93ccff" strokeWidth="1.5" />
            <path d="M 55 28 L 83 28 L 86 36 L 52 36 Z" fill="#3fa1e6" fillOpacity="0.65" />
          </g>

          {/* 3. Digital Microscope (Right Center) */}
          <g transform="translate(362, 166)">
            <rect x="10" y="74" width="54" height="10" rx="3" fill="#191c1e" />
            <path d="M 46 74 C 58 58, 56 32, 36 22" fill="none" stroke="#cbd5e1" strokeWidth="7" strokeLinecap="round" />
            <rect x="24" y="10" width="12" height="26" rx="2" transform="rotate(-22 24 10)" fill="#0f392b" stroke="#6cf8bb" strokeWidth="1" />
            <rect x="14" y="54" width="32" height="5" rx="1.5" fill="#64748b" />
            <circle cx="30" cy="52" r="3" fill="#6cf8bb" />
          </g>

          {/* Bench label plates */}
          <rect x="52" y="286" width="164" height="38" rx="6" fill="#0f392b" stroke="#264e3f" />
          <text x="64" y="302" fill="#6cf8bb" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            MILK &amp; DAIRY ASSAY
          </text>
          <text x="64" y="316" fill="#c0ecd7" fontSize="9" fontFamily="sans-serif">
            SNF, urea &amp; formalin screen
          </text>

          <rect x="236" y="286" width="168" height="38" rx="6" fill="#0f392b" stroke="#264e3f" />
          <text x="248" y="302" fill="#93ccff" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            SPICE &amp; WATER PANEL
          </text>
          <text x="248" y="316" fill="#c0ecd7" fontSize="9" fontFamily="sans-serif">
            Dye partition &amp; microbiology
          </text>

          <rect x="424" y="286" width="164" height="38" rx="6" fill="#0f392b" stroke="#264e3f" />
          <text x="436" y="302" fill="#6cf8bb" fontSize="9.5" fontFamily="monospace" fontWeight="600">
            DIGITAL REPORT OUTPUT
          </text>
          <text x="436" y="316" fill="#c0ecd7" fontSize="9" fontFamily="sans-serif">
            Chain-of-custody verified
          </text>
        </svg>
      </div>

      {/* Bottom caption */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs text-[#c0ecd7]">
        <span>Illustrative FoodSafe BD laboratory workflow concept</span>
        <span className="font-mono text-[11px] text-[#7aa391]">Prototype Visual</span>
      </div>
    </div>
  );
};
