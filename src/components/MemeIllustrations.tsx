export function BrandLolLaughIcon({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="21" fill="#FFE45C" stroke="#181818" strokeWidth="3" />
      {/* Laughing squinted eyes */}
      <path d="M13 20C15 16.5 19 16.5 21 20" stroke="#181818" strokeWidth="3" strokeLinecap="round" />
      <path d="M27 20C29 16.5 33 16.5 35 20" stroke="#181818" strokeWidth="3" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <circle cx="13" cy="26" r="3" fill="#FF8FAB" />
      <circle cx="35" cy="26" r="3" fill="#FF8FAB" />
      {/* Big happy grin */}
      <path
        d="M15 27C16.5 34.5 31.5 34.5 33 27Z"
        fill="#FFFFFF"
        stroke="#181818"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <path d="M20 32.5C22.5 30.8 25.5 30.8 28 32.5" stroke="#FF6B35" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function HeroCartoonPrinterSvg({ className = 'w-full max-w-[330px] h-auto' }: { className?: string }) {
  return (
    <svg viewBox="0 0 340 360" fill="none" className={className} aria-hidden="true">
      {/* Doodle sparkles around printer */}
      <path d="M28 54L32 42L36 54L48 58L36 62L32 74L28 62L16 58L28 54Z" fill="#FFE45C" stroke="#181818" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M300 40L303 31L306 40L315 43L306 46L303 55L300 46L291 43L300 40Z" fill="#FF8FAB" stroke="#181818" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="312" cy="150" r="6" fill="#8BD3F5" stroke="#181818" strokeWidth="2.2" />
      <circle cx="24" cy="192" r="5" fill="#C8B6FF" stroke="#181818" strokeWidth="2.2" />

      {/* Printer Top Paper Roll Feed */}
      <rect x="92" y="18" width="156" height="44" rx="12" fill="#FFFFFF" stroke="#181818" strokeWidth="3.5" />
      <line x1="112" y1="34" x2="228" y2="34" stroke="#181818" strokeWidth="2.2" strokeDasharray="6 6" />

      {/* Printer Body Shadow */}
      <rect x="46" y="58" width="256" height="122" rx="26" fill="#181818" />

      {/* Main Cartoon Printer Body */}
      <rect x="38" y="50" width="256" height="122" rx="26" fill="#FF6B35" stroke="#181818" strokeWidth="3.5" />

      {/* Printer Top Highlight Strip */}
      <rect x="58" y="64" width="216" height="14" rx="7" fill="#FFE45C" stroke="#181818" strokeWidth="2.4" />

      {/* Cute Cartoon Eyes & Grin on Printer Face */}
      <circle cx="118" cy="108" r="11" fill="#FFFFFF" stroke="#181818" strokeWidth="3" />
      <circle cx="121" cy="107" r="4.5" fill="#181818" />
      <circle cx="119" cy="105" r="1.6" fill="#FFFFFF" />

      <circle cx="214" cy="108" r="11" fill="#FFFFFF" stroke="#181818" strokeWidth="3" />
      <circle cx="217" cy="107" r="4.5" fill="#181818" />
      <circle cx="215" cy="105" r="1.6" fill="#FFFFFF" />

      {/* Cheek blush */}
      <ellipse cx="95" cy="118" rx="8" ry="5" fill="#FF8FAB" />
      <ellipse cx="237" cy="118" rx="8" ry="5" fill="#FF8FAB" />

      {/* Playful smirk */}
      <path d="M150 112C157 123 175 123 182 112" stroke="#181818" strokeWidth="3.2" strokeLinecap="round" />

      {/* Indicator buttons */}
      <circle cx="70" cy="96" r="6" fill="#68B984" stroke="#181818" strokeWidth="2.2" />
      <circle cx="262" cy="96" r="6" fill="#8BD3F5" stroke="#181818" strokeWidth="2.2" />

      {/* Paper Dispenser Slot */}
      <rect x="64" y="138" width="204" height="18" rx="9" fill="#181818" />

      {/* Printing Receipt Paper Emerging Out */}
      <g>
        {/* Hard comic shadow behind paper */}
        <path
          d="M89 152H255V336L241 324L227 336L213 324L199 336L185 324L171 336L157 324L143 336L129 324L115 336L101 324L89 336V152Z"
          fill="#181818"
        />
        {/* Crisp White Receipt Slip */}
        <path
          d="M82 146H248V330L234 318L220 330L206 318L192 330L178 318L164 330L150 318L136 330L122 318L108 330L94 318L82 330V146Z"
          fill="#FFFFFF"
          stroke="#181818"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />

        {/* Receipt printed header */}
        <text
          x="165"
          y="174"
          textAnchor="middle"
          fill="#181818"
          fontFamily="'Archivo Black', sans-serif"
          fontSize="14"
        >
          BRANDLOL
        </text>
        <text
          x="165"
          y="190"
          textAnchor="middle"
          fill="#FF6B35"
          fontFamily="'Space Mono', monospace"
          fontWeight="700"
          fontSize="9.5"
        >
          REALITY CHECK #404
        </text>
        <line x1="98" y1="201" x2="232" y2="201" stroke="#181818" strokeWidth="1.8" strokeDasharray="4 4" />

        {/* Receipt items */}
        <rect x="98" y="212" width="64" height="8" rx="4" fill="#68B984" />
        <rect x="98" y="226" width="128" height="7" rx="3.5" fill="#181818" opacity="0.16" />

        <rect x="98" y="244" width="76" height="8" rx="4" fill="#F07167" />
        <rect x="98" y="258" width="118" height="7" rx="3.5" fill="#181818" opacity="0.16" />

        <rect x="98" y="276" width="134" height="22" rx="6" fill="#FFE45C" stroke="#181818" strokeWidth="2" />
        <text
          x="165"
          y="291"
          textAnchor="middle"
          fill="#181818"
          fontFamily="'Space Mono', monospace"
          fontWeight="700"
          fontSize="9"
        >
          100% EXPOSED (WITH LOVE)
        </text>
      </g>
    </svg>
  );
}

export function MemeLaptop2020Svg({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" className={className} aria-hidden="true">
      {/* Cobweb in corner */}
      <path d="M108 18L128 18L128 38" stroke="#181818" strokeWidth="1.8" />
      <path d="M114 18C114 26 120 32 128 32" stroke="#181818" strokeWidth="1.5" />
      <path d="M121 18C121 22 124 25 128 25" stroke="#181818" strokeWidth="1.5" />
      {/* Sweat drop */}
      <path d="M18 32C18 32 12 41 12 45C12 48.3 14.7 51 18 51C21.3 51 24 48.3 24 45C24 41 18 32 18 32Z" fill="#8BD3F5" stroke="#181818" strokeWidth="2.2" />
      {/* Laptop Screen */}
      <rect x="30" y="20" width="84" height="58" rx="8" fill="#FFFFFF" stroke="#181818" strokeWidth="3" />
      <rect x="38" y="28" width="68" height="42" rx="4" fill="#FFF9EF" stroke="#181818" strokeWidth="2" />
      <text x="72" y="45" textAnchor="middle" fill="#181818" fontFamily="'Space Mono', monospace" fontWeight="700" fontSize="9">
        WELCOME
      </text>
      <text x="72" y="61" textAnchor="middle" fill="#F07167" fontFamily="'Archivo Black', sans-serif" fontSize="14">
        2020!
      </text>
      {/* Laptop Base */}
      <path d="M18 78H126L118 92H26L18 78Z" fill="#FFE45C" stroke="#181818" strokeWidth="3" strokeLinejoin="round" />
      <line x1="56" y1="84" x2="88" y2="84" stroke="#181818" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function Meme15ButtonsSvg({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" className={className} aria-hidden="true">
      {/* Chaotic button cluster */}
      <rect x="12" y="14" width="38" height="16" rx="5" fill="#FF8FAB" stroke="#181818" strokeWidth="2.2" />
      <rect x="56" y="10" width="42" height="16" rx="5" fill="#FFE45C" stroke="#181818" strokeWidth="2.2" />
      <rect x="102" y="18" width="28" height="16" rx="5" fill="#8BD3F5" stroke="#181818" strokeWidth="2.2" />
      <rect x="8" y="38" width="32" height="16" rx="5" fill="#C8B6FF" stroke="#181818" strokeWidth="2.2" />
      <rect x="96" y="42" width="36" height="16" rx="5" fill="#68B984" stroke="#181818" strokeWidth="2.2" />
      <rect x="16" y="64" width="34" height="16" rx="5" fill="#FF6B35" stroke="#181818" strokeWidth="2.2" />
      <rect x="92" y="68" width="36" height="16" rx="5" fill="#FFE45C" stroke="#181818" strokeWidth="2.2" />
      {/* Confused Mascot Cursor */}
      <circle cx="70" cy="58" r="21" fill="#FFFFFF" stroke="#181818" strokeWidth="3" />
      <circle cx="62" cy="54" r="3" fill="#181818" />
      <circle cx="78" cy="54" r="3" fill="#181818" />
      {/* Wavy confused mouth */}
      <path d="M61 66C64 63 67 69 70 66C73 63 76 69 79 66" stroke="#181818" strokeWidth="2.5" strokeLinecap="round" />
      <text x="70" y="96" textAnchor="middle" fill="#181818" fontFamily="'Archivo Black', sans-serif" fontSize="13">
        ???
      </text>
    </svg>
  );
}

export function MemeHiddenTrophySvg({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" className={className} aria-hidden="true">
      {/* Golden Trophy peeking out of plain cardboard box */}
      <path d="M52 20H88V44C88 54 80 61 70 61C60 61 52 54 52 44V20Z" fill="#FFE45C" stroke="#181818" strokeWidth="3" />
      <path d="M52 26H40C40 37 44 43 52 43" stroke="#181818" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M88 26H100C100 37 96 43 88 43" stroke="#181818" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M70 29L72.5 35L79 35.5L74 39.5L75.5 46L70 42.5L64.5 46L66 39.5L61 35.5L67.5 35L70 29Z" fill="#FF6B35" stroke="#181818" strokeWidth="1.6" />
      {/* Plain Cardboard Box hiding it */}
      <rect x="28" y="48" width="84" height="48" rx="4" fill="#E8CFA8" stroke="#181818" strokeWidth="3" />
      <path d="M28 48L18 38H52L58 48" fill="#DFBE8E" stroke="#181818" strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M112 48L122 38H88L82 48" fill="#DFBE8E" stroke="#181818" strokeWidth="2.6" strokeLinejoin="round" />
      <rect x="44" y="64" width="52" height="18" rx="3" fill="#FFFFFF" stroke="#181818" strokeWidth="2" />
      <text x="70" y="76" textAnchor="middle" fill="#181818" fontFamily="'Space Mono', monospace" fontWeight="700" fontSize="9">
        &quot;BUY NOW&quot;
      </text>
    </svg>
  );
}

export function MemeCoolMascotSvg({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 140 110" fill="none" className={className} aria-hidden="true">
      {/* Main-character starburst rays */}
      <path d="M24 22L27 14L30 22L38 25L30 28L27 36L24 28L16 25L24 22Z" fill="#FFE45C" stroke="#181818" strokeWidth="2" />
      <path d="M112 20L115 12L118 20L126 23L118 26L115 34L112 26L104 23L112 20Z" fill="#FF8FAB" stroke="#181818" strokeWidth="2" />
      <circle cx="116" cy="74" r="5" fill="#8BD3F5" stroke="#181818" strokeWidth="2" />
      {/* Cool Star-Mascot Character */}
      <circle cx="70" cy="56" r="32" fill="#FF6B35" stroke="#181818" strokeWidth="3.2" />
      {/* Cool Pixel/Shades Sunglasses */}
      <rect x="44" y="44" width="22" height="14" rx="4" fill="#181818" />
      <rect x="74" y="44" width="22" height="14" rx="4" fill="#181818" />
      <line x1="66" y1="49" x2="74" y2="49" stroke="#181818" strokeWidth="4" />
      <line x1="48" y1="48" x2="55" y2="48" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="78" y1="48" x2="85" y2="48" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      {/* Confident grin */}
      <path d="M56 68C62 76 78 76 84 68" stroke="#181818" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M59 69C64 75 76 75 81 69Z" fill="#FFFFFF" stroke="#181818" strokeWidth="2" />
      {/* Mini Crown */}
      <path d="M52 25L56 12L66 20L70 10L74 20L84 12L88 25H52Z" fill="#FFE45C" stroke="#181818" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  );
}
