interface IllustrationProps {
  className?: string;
  animated?: boolean;
}

export function CafeCoffeeCroissantSvg({
  className = 'w-24 h-16',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 124 80" fill="none" className={className} aria-hidden="true">
      {/* Gentle rising steam curls */}
      <path
        d="M35 20C33 15 38 12 36 7"
        stroke="#FF6B35"
        strokeWidth="2.4"
        strokeLinecap="round"
        className={animated ? 'bl-anim-steam-1' : undefined}
      />
      <path
        d="M46 18C44 13 49 10 47 5"
        stroke="#FF6B35"
        strokeWidth="2.4"
        strokeLinecap="round"
        className={animated ? 'bl-anim-steam-2' : undefined}
      />
      <path
        d="M55 21C54 17 57 15 56 11"
        stroke="#FFE45C"
        strokeWidth="2"
        strokeLinecap="round"
        className={animated ? 'bl-anim-steam-1' : undefined}
      />

      {/* Bouncing Coffee Cup Group */}
      <g className={animated ? 'bl-anim-cup-bounce' : undefined}>
        <path
          d="M22 27H60V48C60 57 52 64 41 64C30 64 22 57 22 48V27Z"
          fill="#FFE45C"
          stroke="#181818"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M60 33H66C70.5 33 73 36 73 40.5C73 45 70.5 48 66 48H60"
          stroke="#181818"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Cute coffee smile */}
        <circle cx="35" cy="42" r="2" fill="#181818" />
        <circle cx="47" cy="42" r="2" fill="#181818" />
        <circle cx="31" cy="46" r="2.2" fill="#FF8FAB" opacity="0.7" />
        <circle cx="51" cy="46" r="2.2" fill="#FF8FAB" opacity="0.7" />
        <path
          d="M37 48C39.5 50.8 42.5 50.8 45 48"
          stroke="#181818"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </g>

      {/* Saucer */}
      <ellipse cx="41" cy="67" rx="25" ry="4.5" fill="#FFFFFF" stroke="#181818" strokeWidth="2.3" />

      {/* Croissant */}
      <path
        d="M75 58C74 48 83 39 94 40C104 41 112 49 111 58C107 62 100 63 93 63C86 63 79 62 75 58Z"
        fill="#F4B266"
        stroke="#181818"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M85 43C86 50 85 57 84 61" stroke="#181818" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M99 43C98 50 99 57 100 61" stroke="#181818" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function WeddingRingsFlowersSvg({
  className = 'w-28 h-18',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 148 86" fill="none" className={className} aria-hidden="true">
      {/* Falling Confetti */}
      <circle
        cx="22"
        cy="16"
        r="2.8"
        fill="#FF6B35"
        className={animated ? 'bl-anim-confetti-1' : undefined}
      />
      <circle
        cx="126"
        cy="18"
        r="2.8"
        fill="#68B984"
        className={animated ? 'bl-anim-confetti-2' : undefined}
      />
      <rect
        x="38"
        y="9"
        width="5.5"
        height="5.5"
        rx="1"
        transform="rotate(20 38 9)"
        fill="#FFE45C"
        stroke="#181818"
        strokeWidth="1"
        className={animated ? 'bl-anim-confetti-3' : undefined}
      />
      <rect
        x="104"
        y="10"
        width="5.5"
        height="5.5"
        rx="1"
        transform="rotate(-18 104 10)"
        fill="#FF8FAB"
        stroke="#181818"
        strokeWidth="1"
        className={animated ? 'bl-anim-confetti-1' : undefined}
      />

      {/* Swaying Left Floral Sprig */}
      <g className={animated ? 'bl-anim-flower-left' : undefined}>
        <path d="M18 64C24 54 32 50 40 49" stroke="#3F8061" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="25" cy="52" r="5.5" fill="#FF8FAB" stroke="#181818" strokeWidth="1.7" />
        <circle cx="25" cy="52" r="2" fill="#FFE45C" />
        <circle cx="33" cy="59" r="3.6" fill="#FFE1D2" stroke="#181818" strokeWidth="1.4" />
      </g>

      {/* Swaying Right Floral Sprig */}
      <g className={animated ? 'bl-anim-flower-right' : undefined}>
        <path d="M130 64C124 54 116 50 108 49" stroke="#3F8061" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="123" cy="52" r="5.5" fill="#FF8FAB" stroke="#181818" strokeWidth="1.7" />
        <circle cx="123" cy="52" r="2" fill="#FFE45C" />
        <circle cx="115" cy="59" r="3.6" fill="#FFE1D2" stroke="#181818" strokeWidth="1.4" />
      </g>

      {/* Intertwined Wedding Rings */}
      <circle cx="62" cy="50" r="17" stroke="#E2A44D" strokeWidth="4.5" />
      <circle cx="62" cy="50" r="17" stroke="#181818" strokeWidth="1.6" />
      <circle cx="86" cy="50" r="17" stroke="#E2A44D" strokeWidth="4.5" />
      <circle cx="86" cy="50" r="17" stroke="#181818" strokeWidth="1.6" />

      {/* Sparkling Diamond & Glint Stars */}
      <g className={animated ? 'bl-anim-ring-sparkle' : undefined}>
        <polygon points="74,17 80,24 74,31 68,24" fill="#8BD3F5" stroke="#181818" strokeWidth="1.8" />
        <path d="M54 27L55.5 30.5L59 32L55.5 33.5L54 37L52.5 33.5L49 32L52.5 30.5L54 27Z" fill="#FFE45C" stroke="#181818" strokeWidth="0.8" />
        <path d="M94 25L95.2 28L98 29.2L95.2 30.4L94 33.2L92.8 30.4L90 29.2L92.8 28L94 25Z" fill="#FFE45C" stroke="#181818" strokeWidth="0.8" />
      </g>

      {/* Floating Hearts */}
      <path
        d="M74 72C74 72 67 67.5 67 63.5C67 61.2 68.8 59.5 71 59.5C72.5 59.5 73.5 60.3 74 61.3C74.5 60.3 75.5 59.5 77 59.5C79.2 59.5 81 61.2 81 63.5C81 67.5 74 72 74 72Z"
        fill="#FF8FAB"
        stroke="#181818"
        strokeWidth="1.6"
        className={animated ? 'bl-anim-heart-1' : undefined}
      />
      <path
        d="M44 26C44 26 40 23.2 40 20.8C40 19.4 41.1 18.4 42.4 18.4C43.2 18.4 43.7 18.9 44 19.5C44.3 18.9 44.8 18.4 45.6 18.4C46.9 18.4 48 19.4 48 20.8C48 23.2 44 26 44 26Z"
        fill="#FF6B35"
        stroke="#181818"
        strokeWidth="1.2"
        className={animated ? 'bl-anim-heart-2' : undefined}
      />
    </svg>
  );
}

export function DoctorCartoonSvg({
  className = 'w-20 h-18',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 118 98" fill="none" className={className} aria-hidden="true">
      {/* Waving Cartoon Arm */}
      <g className={animated ? 'bl-anim-doctor-wave' : undefined}>
        <path
          d="M84 74C93 66 99 56 102 46"
          stroke="#FFFFFF"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M84 74C93 66 99 56 102 46"
          stroke="#181818"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="104" cy="43" r="6" fill="#FFE1D2" stroke="#181818" strokeWidth="2.2" />
      </g>

      {/* Lab coat shoulders */}
      <path
        d="M18 90C18 72 32 64 51 64C70 64 84 72 84 90H18Z"
        fill="#FFFFFF"
        stroke="#181818"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Collar & Tie */}
      <path d="M42 64L51 77L60 64" stroke="#2A628F" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Gently Swinging Stethoscope */}
      <g className={animated ? 'bl-anim-stethoscope' : undefined}>
        <path
          d="M35 67C35 78 43 83 51 83C59 83 67 78 67 67"
          stroke="#181818"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="67" cy="80" r="5.2" fill="#FF6B35" stroke="#181818" strokeWidth="2" />
        <circle cx="67" cy="80" r="1.8" fill="#FFE45C" />
      </g>

      {/* Head */}
      <circle cx="51" cy="41" r="19" fill="#FFE1D2" stroke="#181818" strokeWidth="2.4" />
      {/* Hair */}
      <path
        d="M32 39C32 27 41 20 51 20C61 20 70 27 70 39C64 33 57 31 51 31C45 31 38 33 32 39Z"
        fill="#181818"
      />
      {/* Head mirror band */}
      <path d="M32 33H70" stroke="#2A628F" strokeWidth="3" />
      <circle cx="51" cy="32" r="6.5" fill="#8BD3F5" stroke="#181818" strokeWidth="2" />
      <circle cx="51" cy="32" r="2.2" fill="#2A628F" />
      {/* Cute glasses & smile */}
      <circle cx="44" cy="44" r="4.2" fill="#FFFFFF" stroke="#181818" strokeWidth="1.8" />
      <circle cx="58" cy="44" r="4.2" fill="#FFFFFF" stroke="#181818" strokeWidth="1.8" />
      <line x1="48.2" y1="44" x2="53.8" y2="44" stroke="#181818" strokeWidth="1.8" />
      <circle cx="44" cy="44" r="1.4" fill="#181818" />
      <circle cx="58" cy="44" r="1.4" fill="#181818" />
      <path d="M46 52C48.5 54.5 53.5 54.5 56 52" stroke="#181818" strokeWidth="2" strokeLinecap="round" />

      {/* Mini Medical Cross Badge */}
      <rect x="78" y="14" width="16" height="16" rx="4" fill="#FF6B35" stroke="#181818" strokeWidth="1.9" />
      <path d="M86 18V26M82 22H90" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function MoviePopcornReelSvg({
  className = 'w-24 h-16',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 134 82" fill="none" className={className} aria-hidden="true">
      {/* Film Reel */}
      <circle cx="38" cy="43" r="24" fill="#3B302C" stroke="#FFE45C" strokeWidth="2.5" />
      <circle cx="38" cy="43" r="6" fill="#FF6B35" stroke="#FFF9EF" strokeWidth="1.8" />
      <circle cx="38" cy="27" r="4.5" fill="#FFF9EF" />
      <circle cx="38" cy="59" r="4.5" fill="#FFF9EF" />
      <circle cx="22" cy="43" r="4.5" fill="#FFF9EF" />
      <circle cx="54" cy="43" r="4.5" fill="#FFF9EF" />

      {/* Bouncing Popcorn Puffs */}
      <circle
        cx="84"
        cy="28"
        r="7"
        fill="#FFF9EF"
        stroke="#181818"
        strokeWidth="1.9"
        className={animated ? 'bl-anim-popcorn-1' : undefined}
      />
      <circle
        cx="96"
        cy="22"
        r="8.2"
        fill="#FFE45C"
        stroke="#181818"
        strokeWidth="1.9"
        className={animated ? 'bl-anim-popcorn-2' : undefined}
      />
      <circle
        cx="108"
        cy="28"
        r="7"
        fill="#FFF9EF"
        stroke="#181818"
        strokeWidth="1.9"
        className={animated ? 'bl-anim-popcorn-3' : undefined}
      />
      <circle
        cx="90"
        cy="32"
        r="6"
        fill="#FFF9EF"
        stroke="#181818"
        strokeWidth="1.7"
        className={animated ? 'bl-anim-popcorn-3' : undefined}
      />
      <circle
        cx="102"
        cy="32"
        r="6"
        fill="#FFE45C"
        stroke="#181818"
        strokeWidth="1.7"
        className={animated ? 'bl-anim-popcorn-1' : undefined}
      />

      {/* Popcorn Striped Bucket */}
      <path
        d="M78 34H114L109 71H83L78 34Z"
        fill="#FFFFFF"
        stroke="#181818"
        strokeWidth="2.3"
        strokeLinejoin="round"
      />
      <path d="M86 34L89 71" stroke="#F07167" strokeWidth="4.8" />
      <path d="M96 34V71" stroke="#FF6B35" strokeWidth="4.8" />
      <path d="M106 34L103 71" stroke="#F07167" strokeWidth="4.8" />
      <path d="M78 34H114L109 71H83L78 34Z" stroke="#181818" strokeWidth="2.3" strokeLinejoin="round" />
    </svg>
  );
}

export function AirplaneCloudsSvg({
  className = 'w-32 h-16',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 166 74" fill="none" className={className} aria-hidden="true">
      {/* Drifting Clouds */}
      <path
        d="M14 52C10 52 7 49 7 45C7 41.5 9.8 38.5 13.5 38.5C15 34 19.5 31 24.5 31C30.5 31 35.5 35.5 36 41.5C39.5 42 42 44.8 42 48C42 50.5 40 52 37.5 52H14Z"
        fill="#8BD3F5"
        stroke="#181818"
        strokeWidth="1.9"
        className={animated ? 'bl-anim-cloud-1' : undefined}
      />
      <path
        d="M122 58C119 58 117 56 117 53.5C117 51 119 49 121.5 49C122.8 45.5 126 43.5 130 43.5C134.5 43.5 138 46.8 138.5 51C141 51.4 143 53.4 143 55.5C143 57 141.5 58 140 58H122Z"
        fill="#FFFFFF"
        stroke="#181818"
        strokeWidth="1.9"
        className={animated ? 'bl-anim-cloud-2' : undefined}
      />

      {/* Dashed flight trail */}
      <path
        d="M44 43C58 41 66 37 74 34"
        stroke="#FF6B35"
        strokeWidth="2.4"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Gliding Cartoon Airplane */}
      <g className={animated ? 'bl-anim-plane' : undefined}>
        <g transform="translate(68, 12) rotate(-8)">
          <path
            d="M4 22L44 12C50 10.5 56 13 57 17C58 21 53 24 46 25L12 31L4 22Z"
            fill="#FFFFFF"
            stroke="#181818"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <path d="M22 17L10 4L18 3L33 15" fill="#FF6B35" stroke="#181818" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M26 28L18 40L26 39L37 26" fill="#FFE45C" stroke="#181818" strokeWidth="2.1" strokeLinejoin="round" />
          <path d="M6 21L0 13L7 12L12 20" fill="#181818" />
          <circle cx="44" cy="18" r="2.2" fill="#181818" />
          <circle cx="36" cy="20" r="2" fill="#181818" />
          <circle cx="28" cy="22" r="2" fill="#181818" />
        </g>
      </g>
    </svg>
  );
}

export function NewspaperPressSvg({
  className = 'w-24 h-16',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 132 82" fill="none" className={className} aria-hidden="true">
      {/* Cheeky Cartoon Reporter Peeking Up */}
      <g className={animated ? 'bl-anim-reporter-bob' : undefined}>
        {/* Press Hat */}
        <path
          d="M22 30C24 19 34 13 46 13C58 13 68 19 70 30H22Z"
          fill="#FF6B35"
          stroke="#181818"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <rect x="33" y="18" width="24" height="9" rx="2" fill="#FFE45C" stroke="#181818" strokeWidth="1.6" />
        <path d="M16 30H76" stroke="#181818" strokeWidth="3" strokeLinecap="round" />
        {/* Reporter Face */}
        <circle cx="46" cy="46" r="16" fill="#FFE1D2" stroke="#181818" strokeWidth="2.3" />
        <circle cx="40" cy="44" r="2.2" fill="#181818" />
        <circle cx="52" cy="44" r="2.2" fill="#181818" />
        <path d="M41 52C44 55 48 55 51 52" stroke="#181818" strokeWidth="2.2" strokeLinecap="round" />
        {/* Shoulders */}
        <path
          d="M24 76C24 65 34 61 46 61C58 61 68 65 68 76H24Z"
          fill="#8BD3F5"
          stroke="#181818"
          strokeWidth="2.3"
        />
      </g>

      {/* Magnifying Glass & Comic Emphasis Spark */}
      <g className={animated ? 'bl-anim-comic-pulse' : undefined}>
        <circle cx="94" cy="36" r="15" fill="#FFE45C" stroke="#181818" strokeWidth="2.5" />
        <circle cx="94" cy="36" r="9.5" fill="#FFFFFF" stroke="#FF6B35" strokeWidth="2" />
        <path d="M105 47L118 60" stroke="#181818" strokeWidth="5" strokeLinecap="round" />
        <path d="M112 16L116 11M118 24L124 22" stroke="#FF6B35" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function ShoppingBagsSvg({
  className = 'w-24 h-18',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 124 86" fill="none" className={className} aria-hidden="true">
      {/* Back Orange Bag */}
      <g className={animated ? 'bl-anim-bag-1' : undefined}>
        <path d="M31 29C31 19 37 14 44 14C51 14 57 19 57 29" stroke="#181818" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="20" y="28" width="48" height="45" rx="6" fill="#FF6B35" stroke="#181818" strokeWidth="2.5" />
        <circle cx="37" cy="47" r="2.3" fill="#FFF9EF" />
        <circle cx="51" cy="47" r="2.3" fill="#FFF9EF" />
        <path d="M39 55C42 58 46 58 49 55" stroke="#FFF9EF" strokeWidth="2.3" strokeLinecap="round" />
      </g>

      {/* Front Meme Yellow Bag + Price Tag */}
      <g className={animated ? 'bl-anim-bag-2' : undefined}>
        <path d="M67 36C67 28 72 23 78 23C84 23 89 28 89 36" stroke="#181818" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="57" y="35" width="42" height="40" rx="6" fill="#FFE45C" stroke="#181818" strokeWidth="2.5" />
        <circle cx="71" cy="51" r="2" fill="#181818" />
        <circle cx="83" cy="51" r="2" fill="#181818" />
        <path d="M73 57C75.5 59.5 78.5 59.5 81 57" stroke="#181818" strokeWidth="2" strokeLinecap="round" />
        <path d="M88 47L105 47L110 54L105 61L88 61Z" fill="#FF8FAB" stroke="#181818" strokeWidth="2.1" strokeLinejoin="round" />
        <circle cx="94" cy="54" r="2.2" fill="#FFFFFF" stroke="#181818" strokeWidth="1.2" />
      </g>
    </svg>
  );
}

export function FortuneCrystalBallSvg({
  className = 'w-26 h-22',
  animated = true,
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 136 98" fill="none" className={className} aria-hidden="true">
      {/* Subtle Crystal Ball Aura Glow */}
      <circle
        cx="68"
        cy="47"
        r="34"
        fill="#C8B6FF"
        opacity="0.22"
        className={animated ? 'bl-anim-crystal-glow' : undefined}
      />

      {/* Twinkling Stars & Magical Floating Particles */}
      <path
        d="M25 22C19 22 15 27 15 33C15 39 19.5 44 26 44C21.5 42 19.5 37.5 19.5 33C19.5 28.5 21.5 24 25 22Z"
        fill="#FFE45C"
        className={animated ? 'bl-anim-magic-1' : undefined}
      />
      <path
        d="M108 18L110.5 24L117 26.5L110.5 29L108 35L105.5 29L99 26.5L105.5 24L108 18Z"
        fill="#FFE45C"
        className={animated ? 'bl-anim-star-1' : undefined}
      />
      <circle
        cx="102"
        cy="54"
        r="2.6"
        fill="#FF8FAB"
        className={animated ? 'bl-anim-magic-2' : undefined}
      />
      <circle
        cx="28"
        cy="58"
        r="2.4"
        fill="#8BD3F5"
        className={animated ? 'bl-anim-magic-1' : undefined}
      />
      <path
        d="M34 15L35.2 18.2L38.4 19.4L35.2 20.6L34 23.8L32.8 20.6L29.6 19.4L32.8 18.2L34 15Z"
        fill="#8BD3F5"
        className={animated ? 'bl-anim-star-2' : undefined}
      />

      {/* Crystal Ball */}
      <circle cx="68" cy="47" r="27" fill="#3D2B5E" stroke="#FFE45C" strokeWidth="2.5" />
      <circle cx="68" cy="47" r="21" fill="#543D80" />
      {/* Shine arc */}
      <path d="M54 36C57 30 63 28 69 28" stroke="#FFF9EF" strokeWidth="2.6" strokeLinecap="round" opacity="0.88" />
      {/* Inner twinkling star */}
      <path
        d="M68 37L70.5 44L77.5 46.5L70.5 49L68 56L65.5 49L58.5 46.5L65.5 44L68 37Z"
        fill="#FFE45C"
        className={animated ? 'bl-anim-star-2' : undefined}
      />

      {/* Stand */}
      <path
        d="M47 74H89L94 86H42L47 74Z"
        fill="#FF6B35"
        stroke="#FFE45C"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <rect x="52" y="69" width="32" height="6" rx="3" fill="#FFE45C" />
    </svg>
  );
}
