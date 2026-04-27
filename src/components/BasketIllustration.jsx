export default function BasketIllustration() {
  return (
    <svg viewBox="0 0 600 480" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-2xl mx-auto drop-shadow-xl rounded-xl">
      <defs>
        <pattern id="checker" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="#CC1515"/>
          <rect x="20" width="20" height="20" fill="#F8E8E8"/>
          <rect y="20" width="20" height="20" fill="#F8E8E8"/>
          <rect x="20" y="20" width="20" height="20" fill="#CC1515"/>
        </pattern>
        <linearGradient id="boardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#A8782E"/>
          <stop offset="50%" stopColor="#8B5E20"/>
          <stop offset="100%" stopColor="#6B4510"/>
        </linearGradient>
        <radialGradient id="appleGrad" cx="35%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#F07070"/>
          <stop offset="55%" stopColor="#C02828"/>
          <stop offset="100%" stopColor="#7A1212"/>
        </radialGradient>
        <linearGradient id="honeyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8D040"/>
          <stop offset="100%" stopColor="#C88A10"/>
        </linearGradient>
        <radialGradient id="greenGrapeGrad" cx="28%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#CCF060"/>
          <stop offset="55%" stopColor="#80B020"/>
          <stop offset="100%" stopColor="#507010"/>
        </radialGradient>
        <radialGradient id="purpleGrapeGrad" cx="28%" cy="28%" r="65%">
          <stop offset="0%" stopColor="#9868D0"/>
          <stop offset="55%" stopColor="#5C2890"/>
          <stop offset="100%" stopColor="#3A1860"/>
        </radialGradient>
        <linearGradient id="wineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#183810"/>
          <stop offset="40%" stopColor="#2E6828"/>
          <stop offset="70%" stopColor="#245A20"/>
          <stop offset="100%" stopColor="#183810"/>
        </linearGradient>
        <radialGradient id="walnutGrad" cx="38%" cy="32%" r="68%">
          <stop offset="0%" stopColor="#D0A060"/>
          <stop offset="100%" stopColor="#7A4818"/>
        </radialGradient>
        <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8E050"/>
          <stop offset="100%" stopColor="#D4A818"/>
        </linearGradient>
        <filter id="oilPaint">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <clipPath id="boardClip">
          <ellipse cx="285" cy="245" rx="228" ry="183"/>
        </clipPath>
      </defs>

      {/* Red checkered cloth */}
      <rect width="600" height="480" fill="url(#checker)"/>
      <rect width="600" height="480" fill="rgba(20,0,0,0.07)"/>

      {/* Board shadow */}
      <ellipse cx="290" cy="256" rx="235" ry="190" fill="rgba(0,0,0,0.38)"/>

      {/* Charcuterie board */}
      <ellipse cx="285" cy="245" rx="228" ry="183" fill="url(#boardGrad)" stroke="#4A2800" strokeWidth="5"/>
      <g clipPath="url(#boardClip)">
        <path d="M 90 190 Q 285 172 480 190" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 68 220 Q 285 202 502 220" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 60 248 Q 285 230 510 248" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 64 276 Q 285 258 506 276" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 76 303 Q 285 286 494 303" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 96 328 Q 285 312 474 328" stroke="#7A4C10" strokeWidth="1.8" fill="none" opacity="0.4"/>
        <path d="M 140 118 Q 260 98 360 112" stroke="#C09840" strokeWidth="8" fill="none" strokeLinecap="round" opacity="0.3"/>
      </g>
      {/* Board handle */}
      <rect x="510" y="226" width="56" height="40" rx="18" fill="#7A5018" stroke="#4A2800" strokeWidth="4"/>
      <rect x="513" y="230" width="50" height="32" rx="15" fill="#9A6828"/>
      <rect x="520" y="236" width="36" height="4" rx="2" fill="#B88040" opacity="0.6"/>
      <circle cx="536" cy="246" r="4" fill="#C09040" stroke="#7A5018" strokeWidth="1.5"/>

      {/* BAGUETTE */}
      <g filter="url(#oilPaint)">
        <g transform="rotate(-28, 215, 268)">
          <rect x="82" y="254" width="265" height="46" rx="23" fill="rgba(0,0,0,0.22)" transform="translate(4,6)"/>
          <rect x="82" y="248" width="265" height="46" rx="23" fill="#C88828" stroke="#7A5010" strokeWidth="3.5"/>
          <line x1="128" y1="251" x2="116" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="156" y1="251" x2="144" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="184" y1="251" x2="172" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="212" y1="251" x2="200" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="240" y1="251" x2="228" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="268" y1="251" x2="256" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <line x1="296" y1="252" x2="284" y2="292" stroke="#7A5010" strokeWidth="2.5" strokeLinecap="round" opacity="0.7"/>
          <ellipse cx="90" cy="271" rx="14" ry="22" fill="#9A6810" stroke="#7A5010" strokeWidth="3"/>
          <rect x="108" y="252" width="226" height="14" rx="7" fill="#E8B050" opacity="0.5"/>
        </g>
      </g>

      {/* WINE BOTTLE */}
      <g filter="url(#oilPaint)">
        <rect x="125" y="78" width="52" height="170" rx="12" fill="url(#wineGrad)" stroke="#102808" strokeWidth="3.5"/>
        <ellipse cx="151" cy="246" rx="26" ry="9" fill="#183A10" stroke="#102808" strokeWidth="3"/>
        <rect x="137" y="38" width="28" height="48" rx="8" fill="url(#wineGrad)" stroke="#102808" strokeWidth="3.5"/>
        <rect x="133" y="35" width="36" height="16" rx="6" fill="#8B0000" stroke="#5A0000" strokeWidth="2.5"/>
        <rect x="135" y="49" width="32" height="10" rx="3" fill="#700000" stroke="#5A0000" strokeWidth="2"/>
        <rect x="129" y="130" width="44" height="70" rx="5" fill="#FFFDF0" stroke="#C4A040" strokeWidth="2.5"/>
        <rect x="132" y="133" width="38" height="14" rx="3" fill="#8B0000"/>
        <ellipse cx="151" cy="172" rx="14" ry="12" fill="none" stroke="#8B7030" strokeWidth="1.5"/>
        <line x1="133" y1="167" x2="169" y2="167" stroke="#6B5020" strokeWidth="1.5"/>
        <line x1="133" y1="177" x2="169" y2="177" stroke="#6B5020" strokeWidth="1.5"/>
        <line x1="133" y1="187" x2="169" y2="187" stroke="#6B5020" strokeWidth="1.5"/>
        <rect x="133" y="82" rx="4" width="9" height="118" fill="#3A8030" opacity="0.4"/>
      </g>

      {/* PURPLE GRAPES */}
      <g filter="url(#oilPaint)">
        <path d="M 300 120 Q 295 98 313 80 Q 326 68 340 70" stroke="#3A6C10" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <path d="M 332 73 Q 358 56 364 83 Q 346 90 331 82 Z" fill="#58A020" stroke="#3A6C10" strokeWidth="2.5"/>
        <path d="M 333 80 Q 350 66 362 80" stroke="#3A6C10" strokeWidth="1.5" fill="none"/>
        <circle cx="290" cy="200" r="18" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="326" cy="200" r="18" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="308" cy="184" r="18" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="276" cy="184" r="17" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="342" cy="184" r="17" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="292" cy="167" r="17" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="325" cy="167" r="17" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="308" cy="150" r="17" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="291" cy="150" r="16" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="326" cy="150" r="16" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="308" cy="133" r="16" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="292" cy="133" r="15" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="325" cy="133" r="15" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="308" cy="117" r="14" fill="url(#purpleGrapeGrad)" stroke="#2E1050" strokeWidth="2.5"/>
        <circle cx="283" cy="175" r="5" fill="#B878E8" opacity="0.75"/>
        <circle cx="302" cy="125" r="4" fill="#B878E8" opacity="0.75"/>
        <circle cx="320" cy="160" r="5" fill="#B878E8" opacity="0.75"/>
        <circle cx="270" cy="178" r="4" fill="#B878E8" opacity="0.75"/>
        <circle cx="345" cy="178" r="4" fill="#B878E8" opacity="0.75"/>
      </g>

      {/* CHEESE round block */}
      <g filter="url(#oilPaint)">
        <ellipse cx="398" cy="175" rx="42" ry="20" fill="#F0C828" stroke="#A07010" strokeWidth="3"/>
        <rect x="356" y="160" width="84" height="36" rx="5" fill="#E8C020" stroke="#A07010" strokeWidth="3"/>
        <ellipse cx="398" cy="196" rx="42" ry="20" fill="#D4A818" stroke="#A07010" strokeWidth="3"/>
        <rect x="356" y="160" width="84" height="8" rx="4" fill="#B87820"/>
        <ellipse cx="398" cy="175" rx="42" ry="20" fill="none" stroke="#B87820" strokeWidth="5"/>
      </g>

      {/* CHEESE wedge */}
      <g filter="url(#oilPaint)">
        <polygon points="368,350 476,350 430,268" fill="url(#cheeseGrad)" stroke="#A07010" strokeWidth="3.5" strokeLinejoin="round"/>
        <polygon points="476,350 430,268 458,268 498,350" fill="#D4A818" stroke="#A07010" strokeWidth="3.5" strokeLinejoin="round"/>
        <circle cx="413" cy="326" r="10" fill="#C89010" stroke="#A07010" strokeWidth="2"/>
        <circle cx="438" cy="304" r="8"  fill="#C89010" stroke="#A07010" strokeWidth="2"/>
        <circle cx="398" cy="308" r="7"  fill="#C89010" stroke="#A07010" strokeWidth="2"/>
        <circle cx="458" cy="330" r="6"  fill="#C89010" stroke="#A07010" strokeWidth="2"/>
        <line x1="376" y1="345" x2="426" y2="275" stroke="#FCE870" strokeWidth="5" strokeLinecap="round" opacity="0.6"/>
      </g>

      {/* PARMA HAM */}
      <g filter="url(#oilPaint)">
        <ellipse cx="358" cy="366" rx="72" ry="30" fill="#B85048" stroke="#7A2828" strokeWidth="3" transform="rotate(-10, 358, 366)"/>
        <ellipse cx="348" cy="353" rx="62" ry="26" fill="#CC5C55" stroke="#7A2828" strokeWidth="3" transform="rotate(-10, 348, 353)"/>
        <ellipse cx="354" cy="341" rx="54" ry="22" fill="#DE6E66" stroke="#7A2828" strokeWidth="2.5" transform="rotate(-5, 354, 341)"/>
        <ellipse cx="360" cy="329" rx="46" ry="19" fill="#EC8880" stroke="#7A2828" strokeWidth="2.5"/>
        <path d="M 326 333 Q 350 325 372 337" stroke="#FDE0D8" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <path d="M 323 345 Q 348 338 370 348" stroke="#FDE0D8" strokeWidth="3.5" fill="none" strokeLinecap="round"/>
        <path d="M 325 357 Q 350 350 372 360" stroke="#FDE0D8" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <ellipse cx="338" cy="326" rx="18" ry="8" fill="#F5A898" opacity="0.6"/>
      </g>

      {/* GREEN GRAPES */}
      <g filter="url(#oilPaint)">
        <path d="M 192 308 Q 189 290 203 278 Q 213 269 222 272" stroke="#3A7010" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <circle cx="180" cy="342" r="16" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="213" cy="342" r="16" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="197" cy="327" r="16" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="170" cy="327" r="15" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="227" cy="327" r="15" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="184" cy="312" r="15" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="212" cy="312" r="15" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="197" cy="297" r="14" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="183" cy="297" r="14" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="212" cy="297" r="14" fill="url(#greenGrapeGrad)" stroke="#3A6010" strokeWidth="2.5"/>
        <circle cx="174" cy="320" r="5" fill="#D8F870" opacity="0.7"/>
        <circle cx="191" cy="289" r="4" fill="#D8F870" opacity="0.7"/>
        <circle cx="209" cy="305" r="4" fill="#D8F870" opacity="0.7"/>
      </g>

      {/* APPLE */}
      <g filter="url(#oilPaint)">
        <ellipse cx="468" cy="400" rx="32" ry="14" fill="rgba(0,0,0,0.3)"/>
        <circle cx="464" cy="373" r="34" fill="url(#appleGrad)" stroke="#7A1010" strokeWidth="3.5"/>
        <path d="M 464 340 Q 457 349 464 358" stroke="#8B1818" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.7"/>
        <rect x="461" y="333" width="6" height="14" rx="3" fill="#5A3010" stroke="#3A1A08" strokeWidth="1.5"/>
        <path d="M 464 339 Q 484 325 487 344 Q 475 347 465 340 Z" fill="#4A9020" stroke="#2A6010" strokeWidth="2"/>
        <ellipse cx="449" cy="356" rx="12" ry="9" fill="#F89090" opacity="0.6" transform="rotate(-20, 449, 356)"/>
      </g>

      {/* HONEY JAR */}
      <g filter="url(#oilPaint)">
        <ellipse cx="450" cy="170" rx="30" ry="12" fill="rgba(0,0,0,0.25)"/>
        <rect x="420" y="108" width="60" height="64" rx="13" fill="url(#honeyGrad)" stroke="#A06808" strokeWidth="3.5"/>
        <rect x="425" y="100" width="50" height="15" rx="6" fill="#D4A828" stroke="#A06808" strokeWidth="3"/>
        <rect x="421" y="92" width="58" height="14" rx="6" fill="#EEE8C0" stroke="#A09060" strokeWidth="2.5"/>
        <ellipse cx="450" cy="170" rx="30" ry="10" fill="#C08008" stroke="#A06808" strokeWidth="3"/>
        <rect x="422" y="111" width="58" height="14" rx="5" fill="#F8D040" opacity="0.55"/>
        <rect x="424" y="133" width="52" height="28" rx="5" fill="#FFFBF0" stroke="#D4B030" strokeWidth="2"/>
        <text x="450" y="151" textAnchor="middle" fontSize="10" fill="#8B6010" fontFamily="serif" fontStyle="italic">Honey</text>
        <path d="M 440 172 Q 437 184 440 192 Q 442 197 444 192 Q 446 184 444 172" fill="#E8A808" stroke="#C08008" strokeWidth="1.5"/>
        <path d="M 454 172 Q 451 181 454 188 Q 456 192 458 188 Q 460 181 458 172" fill="#E8A808" stroke="#C08008" strokeWidth="1.5"/>
        <rect x="425" y="111" rx="4" width="10" height="52" fill="#F8E080" opacity="0.38"/>
      </g>

      {/* WALNUTS */}
      <g filter="url(#oilPaint)">
        <ellipse cx="238" cy="400" rx="23" ry="19" fill="url(#walnutGrad)" stroke="#5A2C10" strokeWidth="3"/>
        <path d="M 215 400 Q 238 392 261 400" stroke="#5A2C10" strokeWidth="2" fill="none"/>
        <path d="M 222 390 Q 238 384 254 390" stroke="#8B5A28" strokeWidth="1.5" fill="none"/>
        <path d="M 218 408 Q 238 415 258 408" stroke="#5A2C10" strokeWidth="2" fill="none"/>
        <ellipse cx="230" cy="392" rx="7" ry="4" fill="#C89050" opacity="0.5"/>

        <ellipse cx="278" cy="410" rx="21" ry="17" fill="url(#walnutGrad)" stroke="#5A2C10" strokeWidth="3" transform="rotate(18, 278, 410)"/>
        <path d="M 258 410 Q 278 402 298 410" stroke="#5A2C10" strokeWidth="2" fill="none" transform="rotate(18, 278, 410)"/>
        <path d="M 264 402 Q 278 395 292 402" stroke="#8B5A28" strokeWidth="1.5" fill="none" transform="rotate(18, 278, 410)"/>

        <ellipse cx="315" cy="402" rx="19" ry="15" fill="url(#walnutGrad)" stroke="#5A2C10" strokeWidth="2.5" transform="rotate(-12, 315, 402)"/>
        <path d="M 297 400 Q 315 393 333 400" stroke="#5A2C10" strokeWidth="2" fill="none" transform="rotate(-12, 315, 402)"/>
        <ellipse cx="309" cy="396" rx="5" ry="3.5" fill="#C89050" opacity="0.55"/>
      </g>

    </svg>
  );
}
