export function FooterDrivingCar() {
  return (
    <div
      className="footer-driving-car-layer pointer-events-none select-none absolute inset-x-0 bottom-2 sm:bottom-4 lg:bottom-5 z-[3] h-[110px] sm:h-[135px] lg:h-[155px] overflow-hidden opacity-55 md:opacity-100"
      aria-hidden="true"
    >
      {/* Subtle stone-road ground line for the S-Class */}
      <div className="absolute inset-x-0 bottom-3 sm:bottom-4 h-px bg-gradient-to-r from-transparent via-[#C9A24A]/25 to-transparent" />

      {/* Continuously Driving Mercedes-Benz S-Class (Right -> Left) */}
      <div className="animate-footer-car-drive absolute left-0 bottom-1 sm:bottom-2 w-[235px] sm:w-[300px] lg:w-[355px] aspect-[460/155]">
        {/* Forward LED Headlight Beam Cone on Road (Leftward) */}
        <div className="animate-footer-headlight-glow absolute -left-[34%] bottom-[22%] w-[48%] h-[34%] rounded-l-full blur-md opacity-75" />

        <svg
          viewBox="0 0 460 155"
          fill="none"
          className="w-full h-full overflow-visible drop-shadow-[0_10px_22px_rgba(4,16,36,0.75)]"
        >
          <defs>
            {/* Obsidian Black Metallic Body Gradient */}
            <linearGradient id="sclass-body-black" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1B2332" />
              <stop offset="28%" stopColor="#0D121B" />
              <stop offset="65%" stopColor="#05070B" />
              <stop offset="100%" stopColor="#141C2B" />
            </linearGradient>

            {/* Champagne-Gold Horizon Reflection Across Upper Flank */}
            <linearGradient id="sclass-gold-reflection" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFF4CE" stopOpacity="0.88" />
              <stop offset="24%" stopColor="#DFBA69" stopOpacity="0.62" />
              <stop offset="55%" stopColor="#C9A24A" stopOpacity="0.32" />
              <stop offset="85%" stopColor="#DFBA69" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#FFF4CE" stopOpacity="0.2" />
            </linearGradient>

            {/* Tinted Executive Cabin Glass */}
            <linearGradient id="sclass-cabin-glass" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1E2B44" stopOpacity="0.94" />
              <stop offset="52%" stopColor="#09101E" stopOpacity="0.96" />
              <stop offset="100%" stopColor="#26344E" stopOpacity="0.88" />
            </linearGradient>

            {/* Chrome Trim Accent */}
            <linearGradient id="sclass-chrome" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94A3B8" />
              <stop offset="45%" stopColor="#F8FAFC" />
              <stop offset="75%" stopColor="#DFBA69" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>

            {/* LED Headlight Core */}
            <radialGradient id="sclass-led-headlight" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#DFBA69" stopOpacity="0" />
            </radialGradient>

            {/* Ground Shadow */}
            <radialGradient id="sclass-ground-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#020611" stopOpacity="0.9" />
              <stop offset="75%" stopColor="#020611" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#020611" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Realistic Ground Shadow Beneath Chassis */}
          <ellipse cx="232" cy="133" rx="198" ry="12" fill="url(#sclass-ground-shadow)" />

          {/* Main Mercedes-Benz S-Class Silhouette (Facing Left) */}
          <path
            d="M34 114
               C25 113 21 107 22 98
               L25 84
               C27 77 33 72 47 69
               L118 59
               C148 39 182 28 228 27
               L282 27
               C324 28 360 39 396 60
               L424 64
               C434 67 439 74 440 85
               L441 104
               C441 111 436 115 426 115
               L388 115
               C387 95 373 82 354 82
               C335 82 321 95 320 115
               L142 115
               C141 95 127 82 108 82
               C89 82 75 95 74 115
               Z"
            fill="url(#sclass-body-black)"
            stroke="#334155"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Sculpted Lower Chrome Rocker Molding */}
          <path
            d="M148 111 L314 111"
            stroke="url(#sclass-chrome)"
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.88"
          />
          <path
            d="M34 108 L68 108 M394 108 L434 108"
            stroke="url(#sclass-chrome)"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.72"
          />

          {/* Executive Side Window Greenhouse */}
          <path
            d="M135 59
               C162 41 192 33 230 32
               L280 32
               C314 33 342 42 369 59
               Z"
            fill="url(#sclass-cabin-glass)"
            stroke="url(#sclass-chrome)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* B-Pillar & C-Pillar Gloss Divider */}
          <path d="M242 32 L238 59" stroke="#05070B" strokeWidth="6.5" />
          <path d="M321 37 L328 59" stroke="#05070B" strokeWidth="4.5" />

          {/* Golden Horizon Shoulder Highlight & Animated Reflection Line */}
          <path
            d="M46 72 C130 65 268 62 424 69"
            stroke="url(#sclass-gold-reflection)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M126 83 C200 79 276 79 344 82"
            stroke="#DFBA69"
            strokeOpacity="0.42"
            strokeWidth="1.15"
            strokeLinecap="round"
          />

          {/* Chrome Flush Door Handles */}
          <rect x="208" y="68" width="17" height="3.2" rx="1.6" fill="url(#sclass-chrome)" />
          <rect x="292" y="68" width="17" height="3.2" rx="1.6" fill="url(#sclass-chrome)" />

          {/* Side Mirror Housing */}
          <path
            d="M144 61 C138 56 140 50 148 51 L157 54 C159 58 156 62 149 62 Z"
            fill="#141C2B"
            stroke="#DFBA69"
            strokeOpacity="0.45"
            strokeWidth="0.9"
          />

          {/* Signature Mercedes Chrome Front Grille Tip & Hood Star Ornament */}
          <path
            d="M23 82 L31 82 L30 100 L22 99 Z"
            fill="url(#sclass-chrome)"
            opacity="0.9"
          />
          <line x1="25" y1="87" x2="30" y2="87" stroke="#0B1220" strokeWidth="1" />
          <line x1="24" y1="92" x2="30" y2="92" stroke="#0B1220" strokeWidth="1" />
          {/* Hood Star Emblem */}
          <circle cx="31" cy="71" r="2.2" fill="none" stroke="#F8FAFC" strokeWidth="0.9" />
          <line x1="31" y1="73.2" x2="31" y2="75.5" stroke="#DFBA69" strokeWidth="1" />

          {/* Multi-Beam LED Headlight Cluster (Left Front) */}
          <path
            d="M30 75 C42 72 56 72 64 76 C59 82 43 84 29 82 Z"
            fill="#0F172A"
            stroke="#94A3B8"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <path
            d="M31 78 C43 75 55 75 61 77"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="38" cy="78" r="7" fill="url(#sclass-led-headlight)" />

          {/* Sleek Rear OLED Taillight Cluster (Right Rear) */}
          <path
            d="M416 69 L436 72 C438 76 437 80 434 81 L414 78 Z"
            fill="#DC2626"
            opacity="0.92"
          />
          <path
            d="M417 73 L436 75"
            stroke="#FCA5A5"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Wheel Wells Dark Backing */}
          <circle cx="108" cy="112" r="31.5" fill="#030509" />
          <circle cx="354" cy="112" r="31.5" fill="#030509" />

          {/* FRONT WHEEL (Rotating Counter-Clockwise as Car Moves Left) */}
          <g className="animate-footer-wheel-ccw footer-wheel-front">
            {/* Tire */}
            <circle cx="108" cy="112" r="28" fill="#0C1018" stroke="#1E293B" strokeWidth="1.5" />
            {/* Metallic Outer Rim */}
            <circle cx="108" cy="112" r="20.5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.8" />
            {/* Brake Caliper / Inner Rotor Hint */}
            <circle cx="108" cy="112" r="14.5" fill="#0F172A" stroke="#64748B" strokeWidth="0.8" />
            {/* 10 Multi-Spoke Mercedes Luxury Alloy Design */}
            <g stroke="#E2E8F0" strokeWidth="1.65" strokeLinecap="round">
              <line x1="108" y1="92.5" x2="108" y2="131.5" />
              <line x1="88.5" y1="112" x2="127.5" y2="112" />
              <line x1="94.2" y1="98.2" x2="121.8" y2="125.8" />
              <line x1="121.8" y1="98.2" x2="94.2" y2="125.8" />
              <line x1="100.5" y1="94" x2="115.5" y2="130" />
              <line x1="90" y1="104.5" x2="126" y2="119.5" />
              <line x1="115.5" y1="94" x2="100.5" y2="130" />
              <line x1="126" y1="104.5" x2="90" y2="119.5" />
            </g>
            {/* Center Gold-Rimmed Hub Cap */}
            <circle cx="108" cy="112" r="4.6" fill="#071B3A" stroke="#DFBA69" strokeWidth="1.2" />
            <circle cx="108" cy="112" r="1.4" fill="#F8FAFC" />
          </g>

          {/* REAR WHEEL (Rotating Counter-Clockwise as Car Moves Left) */}
          <g className="animate-footer-wheel-ccw footer-wheel-rear">
            {/* Tire */}
            <circle cx="354" cy="112" r="28" fill="#0C1018" stroke="#1E293B" strokeWidth="1.5" />
            {/* Metallic Outer Rim */}
            <circle cx="354" cy="112" r="20.5" fill="#1E293B" stroke="#E2E8F0" strokeWidth="1.8" />
            {/* Brake Rotor */}
            <circle cx="354" cy="112" r="14.5" fill="#0F172A" stroke="#64748B" strokeWidth="0.8" />
            {/* Multi-Spoke Alloy Spokes */}
            <g stroke="#E2E8F0" strokeWidth="1.65" strokeLinecap="round">
              <line x1="354" y1="92.5" x2="354" y2="131.5" />
              <line x1="334.5" y1="112" x2="373.5" y2="112" />
              <line x1="340.2" y1="98.2" x2="367.8" y2="125.8" />
              <line x1="367.8" y1="98.2" x2="340.2" y2="125.8" />
              <line x1="346.5" y1="94" x2="361.5" y2="130" />
              <line x1="336" y1="104.5" x2="372" y2="119.5" />
              <line x1="361.5" y1="94" x2="346.5" y2="130" />
              <line x1="372" y1="104.5" x2="336" y2="119.5" />
            </g>
            {/* Center Gold-Rimmed Hub Cap */}
            <circle cx="354" cy="112" r="4.6" fill="#071B3A" stroke="#DFBA69" strokeWidth="1.2" />
            <circle cx="354" cy="112" r="1.4" fill="#F8FAFC" />
          </g>
        </svg>
      </div>
    </div>
  );
}
