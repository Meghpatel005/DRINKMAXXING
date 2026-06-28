import React from 'react';
import { EXPLOSION_SHAKE_THRESHOLD, MAX_SHAKER_ML } from '../config/aiConfig';
import { INGREDIENT_BY_ID } from '../config/ingredients';
import type { GamePhase, ReactionType } from '../types/game';

interface MiguelCharacterProps {
  phase: GamePhase;
  selectedBottleId: string | null;
  reaction: ReactionType | null;
  totalMl: number;
  blendedColor: string;
  iceCubes: number;
  lemonTiming: 'none' | 'in_shaker' | 'garnish';
  shakeProgress: number;
}

const ConfettiBurst: React.FC = () => {
  const pieces = [
    { x: 670, color: '#FFE347', delay: '0s' },
    { x: 725, color: '#FF4B6E', delay: '0.15s' },
    { x: 780, color: '#45E6FF', delay: '0.3s' },
    { x: 835, color: '#6EFF6B', delay: '0.08s' },
    { x: 890, color: '#FFB830', delay: '0.22s' },
    { x: 945, color: '#FF4B6E', delay: '0.4s' },
  ];
  return (
    <g>
      {pieces.map((p, idx) => (
        <rect
          key={idx}
          x={p.x}
          y={20}
          width="10"
          height="14"
          rx="2"
          fill={p.color}
          style={{ animation: `confettiFall 2.1s linear ${p.delay} infinite` }}
        />
      ))}
    </g>
  );
};

const MartiniGlassVector: React.FC<{
  cx: number;
  baseY: number;
  color: string;
  hasGarnish: boolean;
  liquidMode: 'empty' | 'filling' | 'full' | 'draining';
}> = ({ cx, baseY, color, hasGarnish, liquidMode }) => {
  const topY = baseY - 94;
  const bowlBottomY = baseY - 46;

  return (
    <g transform={`translate(${cx}, ${topY})`}>
      {hasGarnish && (
        <g transform="translate(20, -10) rotate(22)">
          <path d="M0,0 A14,14 0 1,1 22,10 Z" fill="#F2E924" stroke="#1E1805" strokeWidth="2.2" />
          <path d="M3,2 A9,9 0 0,1 18,8 Z" fill="#FFF9A6" />
        </g>
      )}

      {/* Glass Bowl Outline */}
      <polygon
        points={`-36,0 36,0 0,${bowlBottomY - topY}`}
        fill="rgba(235, 248, 255, 0.34)"
        stroke="#172028"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />

      {/* Blended Cocktail Liquid */}
      {liquidMode !== 'empty' && (
        <g
          className={
            liquidMode === 'filling'
              ? 'anim-martini-fill'
              : liquidMode === 'draining'
                ? 'anim-martini-drain'
                : ''
          }
          style={{ transformOrigin: `0px ${bowlBottomY - topY}px` }}
        >
          <polygon
            points={`-29,9 29,9 0,${bowlBottomY - topY - 2}`}
            fill={color}
            opacity="0.93"
          />
          <ellipse cx="0" cy="9" rx="29" ry="3.2" fill="#ffffff" opacity="0.24" />
        </g>
      )}

      {/* Stem & Foot */}
      <line x1="0" y1={bowlBottomY - topY} x2="0" y2={baseY - topY - 4} stroke="#172028" strokeWidth="4.5" />
      <line x1="-1" y1={bowlBottomY - topY} x2="-1" y2={baseY - topY - 4} stroke="#EBF7FF" strokeWidth="2" />
      <ellipse cx="0" cy={baseY - topY - 2} rx="22" ry="5.5" fill="#DCEEF8" stroke="#172028" strokeWidth="2.4" />
    </g>
  );
};

export const MiguelCharacter: React.FC<MiguelCharacterProps> = ({
  phase,
  selectedBottleId,
  reaction,
  totalMl,
  blendedColor,
  iceCubes,
  lemonTiming,
  shakeProgress,
}) => {
  const activeBottle = selectedBottleId ? INGREDIENT_BY_ID[selectedBottleId] : null;
  const activeReaction = phase === 'reaction' ? reaction : null;
  const fillPct = Math.min(100, (totalMl / MAX_SHAKER_ML) * 100);
  const dangerShake = shakeProgress >= EXPLOSION_SHAKE_THRESHOLD - 0.9;

  const isCharred = activeReaction === 'shaker_explosion';
  const isGreenSick = activeReaction === 'vomit' || activeReaction === 'melted_acid';
  const isCrimsonHot = activeReaction === 'fire_breath' || activeReaction === 'rocket_launch';
  const isPaleDead = activeReaction === 'angel_heaven' || activeReaction === 'lethal_collapse' || activeReaction === 'ghost_scare';
  const isFrozen = activeReaction === 'frozen_ice';
  const isStone = activeReaction === 'turned_stone';
  const isFrog = activeReaction === 'turned_frog';
  const isElectro = activeReaction === 'electrocuted';
  const isHappy =
    activeReaction === 'perfect_mix' ||
    activeReaction === 'air_guitar' ||
    activeReaction === 'surprisingly_adequate';

  const skinColor = isStone
    ? '#9CA3AF'
    : isFrog
      ? '#4CC942'
      : isCharred
        ? '#3B3635'
        : isGreenSick
          ? '#98D468'
          : isCrimsonHot
            ? '#E35B5B'
            : isPaleDead
              ? '#B9CED6'
              : isFrozen
                ? '#AEDCF2'
                : '#DFBFBB';

  const skinShadow = isStone
    ? '#6B7280'
    : isFrog
      ? '#329A2A'
      : isCharred
        ? '#252120'
        : isGreenSick
          ? '#75AD4A'
          : isCrimsonHot
            ? '#B83939'
            : isPaleDead
              ? '#96B0BA'
              : '#CCA19C';

  const bodyAnimClass =
    phase === 'idle' || phase === 'ready_to_serve'
      ? 'anim-breathe'
      : phase === 'tasting_suspense'
        ? 'anim-head-scan'
        : activeReaction === 'anvil_16_tons' || activeReaction === 'piano_crush'
          ? 'anim-squash'
          : activeReaction === 'air_guitar'
            ? 'anim-rock'
            : activeReaction === 'electrocuted'
              ? 'anim-electro'
              : activeReaction === 'melted_acid'
                ? 'anim-melt'
                : activeReaction === 'rocket_launch'
                  ? 'anim-rocket'
                  : activeReaction === 'shrunk_tiny'
                    ? 'anim-shrink'
                    : activeReaction === 'ufo_abduction'
                      ? 'anim-ufo'
                      : activeReaction === 'disco_fever_collapse'
                        ? 'anim-disco-spin'
                        : activeReaction === 'turned_frog'
                          ? 'anim-frog-hop'
                          : '';

  const showCounterShaker =
    phase === 'idle' || phase === 'pouring' || phase === 'ready_to_serve';
  const showCounterMartini = phase === 'serving_pour';

  return (
    <svg
      viewBox="0 0 1000 530"
      className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="stageShakerMetal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#7E8B98" />
          <stop offset="28%" stopColor="#F5FAFF" />
          <stop offset="65%" stopColor="#A8B5C2" />
          <stop offset="100%" stopColor="#5D6773" />
        </linearGradient>
        <clipPath id="stageShakerWindow">
          <path d="M518,392 L562,392 L555,470 L525,470 Z" />
        </clipPath>
        <linearGradient id="ufoBeamGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#72FF8F" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#72FF8F" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* ================= SILVER COCKTAIL SHAKER ON COUNTER ================= */}
      {showCounterShaker && (
        <g>
          {/* Back rim ellipse so liquid looks like it pours INSIDE the shaker */}
          <ellipse cx="540" cy="390" rx="24" ry="5" fill="#323942" stroke="#161A1E" strokeWidth="2.4" />

          {/* Pouring Liquid Stream directly into the Shaker Mouth */}
          {phase === 'pouring' && activeBottle && (
            <g>
              <path
                d="M 556,334 Q 542,358 540,392"
                fill="none"
                stroke={activeBottle.liquidColor}
                strokeWidth="8.5"
                strokeLinecap="round"
                className="anim-stream"
              />
              <ellipse cx="540" cy="391" rx="9" ry="3.5" fill={activeBottle.liquidColor} opacity="0.85" />
              <circle cx="532" cy="383" r="3" fill={activeBottle.liquidColor} opacity="0.7" />
              <circle cx="549" cy="384" r="2.6" fill={activeBottle.liquidColor} opacity="0.7" />
            </g>
          )}

          {/* Shaker Body */}
          <path
            d="M515,390 L565,390 L557,474 C556,478 524,478 523,474 Z"
            fill={dangerShake ? '#ff7d6b' : 'url(#stageShakerMetal)'}
            stroke="#161A1E"
            strokeWidth="2.8"
          />

          {/* Liquid level cutaway inside shaker */}
          <g clipPath="url(#stageShakerWindow)">
            <rect
              x="515"
              y={472 - (fillPct / 100) * 76}
              width="50"
              height={(fillPct / 100) * 80}
              fill={blendedColor}
              opacity="0.78"
            />
            {iceCubes > 0 &&
              Array.from({ length: Math.min(4, iceCubes) }).map((_, i) => (
                <rect
                  key={i}
                  x={524 + i * 7}
                  y={Math.max(400, 458 - (fillPct / 100) * 68)}
                  width="9"
                  height="9"
                  rx="2"
                  fill="#EBF8FF"
                  stroke="#2B4B66"
                  strokeWidth="1.2"
                />
              ))}
          </g>

          {/* Shaker Cap when sealed/shaken */}
          {shakeProgress > 0 && phase !== 'pouring' && (
            <g>
              <path d="M527,366 L553,366 L557,382 L523,382 Z" fill="url(#stageShakerMetal)" stroke="#161A1E" strokeWidth="2.4" />
              <path d="M517,382 L563,382 L561,390 L519,390 Z" fill="url(#stageShakerMetal)" stroke="#161A1E" strokeWidth="2.4" />
            </g>
          )}

          <path d="M523,397 L528,468" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
        </g>
      )}

      {/* ================= MARTINI GLASS ON COUNTER DURING SERVE POUR ================= */}
      {showCounterMartini && (
        <g>
          <MartiniGlassVector
            cx={540}
            baseY={478}
            color={blendedColor}
            hasGarnish={lemonTiming === 'garnish'}
            liquidMode="filling"
          />
          {/* Continuous Pour Stream from Shaker into Martini Glass */}
          <path
            d="M 556,338 Q 542,360 540,396"
            fill="none"
            stroke={blendedColor}
            strokeWidth="9"
            strokeLinecap="round"
            className="anim-stream"
          />
        </g>
      )}

      {/* ================= BACKGROUND / OVERLAY REACTION PROPS ================= */}
      {activeReaction === 'perfect_mix' && (
        <g>
          <g transform="translate(830, 230)">
            <g className="anim-spin-stars" opacity="0.52">
              {Array.from({ length: 12 }).map((_, i) => (
                <polygon
                  key={i}
                  points="0,0 -18,-185 18,-185"
                  fill="#FFE866"
                  transform={`rotate(${i * 30})`}
                />
              ))}
            </g>
          </g>
          <ConfettiBurst />
        </g>
      )}

      {activeReaction === 'ufo_abduction' && (
        <g>
          <polygon points="785,68 875,68 965,455 695,455" fill="url(#ufoBeamGrad)" />
          <ellipse cx="830" cy="64" rx="74" ry="20" fill="#6E7B8B" stroke="#14181F" strokeWidth="3" />
          <path d="M792,56 C798,26 862,26 868,56 Z" fill="#8CF7FF" stroke="#14181F" strokeWidth="2.6" />
        </g>
      )}

      {activeReaction === 'disco_fever_collapse' && (
        <g>
          <line x1="830" y1="0" x2="830" y2="62" stroke="#D1D5DB" strokeWidth="3" />
          <circle cx="830" cy="88" r="28" fill="#E5E7EB" stroke="#1F2937" strokeWidth="2.5" />
          <polygon points="830,115 690,455 755,455" fill="#F472B6" opacity="0.22" />
          <polygon points="830,115 895,455 965,455" fill="#38BDF8" opacity="0.22" />
        </g>
      )}

      {activeReaction === 'angel_heaven' && (
        <g className="anim-angel" opacity="0.9">
          <path
            d="M770,220 C715,185 700,235 745,255 C720,265 735,285 770,268 Z"
            fill="#F2FAFF"
            stroke="#6AA8C7"
            strokeWidth="2.2"
          />
          <path
            d="M885,220 C940,185 955,235 910,255 C935,265 920,285 885,268 Z"
            fill="#F2FAFF"
            stroke="#6AA8C7"
            strokeWidth="2.2"
          />
          <ellipse cx="830" cy="72" rx="34" ry="9" fill="none" stroke="#FFE44D" strokeWidth="5" />
          <path
            d="M780,230 L880,230 L892,325 Q860,310 830,325 Q800,310 768,325 Z"
            fill="#DDF4FF"
            stroke="#6BA9C7"
            strokeWidth="2.4"
          />
          <rect x="785" y="92" width="90" height="145" rx="42" fill="#E5F7FF" stroke="#6BA9C7" strokeWidth="2.5" />
          <line x1="798" y1="150" x2="822" y2="150" stroke="#366278" strokeWidth="3.5" />
          <line x1="834" y1="150" x2="858" y2="150" stroke="#366278" strokeWidth="3.5" />
          <path
            d="M784,192 C796,204 814,196 826,188 C838,196 856,204 868,192"
            fill="none"
            stroke="#366278"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* ================= MIGUEL CHARACTER LAYER ================= */}
      <g className={bodyAnimClass}>
        <g
          transform={
            activeReaction === 'lethal_collapse'
              ? 'translate(48, 165) rotate(-72 830 360)'
              : undefined
          }
        >
          {/* REALISTIC POURING ARM + TILTED BOTTLE (Directly over Shaker!) */}
          {phase === 'pouring' && activeBottle && (
            <g>
              {/* Shoulder -> Elbow -> Wrist */}
              <path
                d="M785,332 L685,342 L610,295"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M785,332 L685,342 L610,295"
                fill="none"
                stroke="#150C08"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.14"
              />
              {/* Tilted Bottle angled straight at (556, 334) */}
              <g transform="translate(612, 276) rotate(-130)">
                <rect x="-15" y="-10" width="30" height="72" rx="6" fill={activeBottle.bottleColor} stroke="#150C08" strokeWidth="2.5" />
                <rect x="-6" y="60" width="12" height="18" fill={activeBottle.bottleColor} stroke="#150C08" strokeWidth="2.2" />
                <rect x="-3" y="76" width="6" height="14" fill="#DCE5EC" stroke="#150C08" strokeWidth="1.6" />
              </g>
              {/* Hand gripping bottle */}
              <circle cx="608" cy="292" r="14" fill={skinColor} stroke="#150C08" strokeWidth="2.6" />
            </g>
          )}

          {/* REALISTIC SERVING POUR ARM + SHAKER (Tilted directly over Martini Glass!) */}
          {phase === 'serving_pour' && (
            <g>
              <path
                d="M785,332 L685,342 L608,298"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="26"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <g transform="translate(604, 286) rotate(-132)">
                <path d="M-20,-10 L20,-10 L14,68 L-14,68 Z" fill="url(#stageShakerMetal)" stroke="#161A1E" strokeWidth="2.6" />
              </g>
              <circle cx="606" cy="296" r="14" fill={skinColor} stroke="#150C08" strokeWidth="2.6" />
            </g>
          )}

          {/* REALISTIC TWO-HANDED VIGOROUS SHAKING */}
          {phase === 'shaking' && (
            <g className="anim-shake-hands">
              <path d="M778,334 L695,288" fill="none" stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
              <path d="M885,334 L735,296" fill="none" stroke="#FFFFFF" strokeWidth="24" strokeLinecap="round" />
              <g transform="translate(675, 206) rotate(-18)">
                <path d="M18,12 L44,12 L48,28 L14,28 Z" fill="#DDE7F0" stroke="#150C08" strokeWidth="2.4" />
                <path d="M6,28 L56,28 L48,112 L14,112 Z" fill="url(#stageShakerMetal)" stroke="#150C08" strokeWidth="2.8" />
                <line x1="16" y1="36" x2="20" y2="104" stroke="#ffffff" strokeWidth="3.5" opacity="0.6" />
              </g>
              <path d="M645,222 L628,204 M650,284 L632,302 M760,210 L776,192" stroke="#FFE97D" strokeWidth="4" strokeLinecap="round" />
              <circle cx="695" cy="282" r="14" fill={skinColor} stroke="#150C08" strokeWidth="2.5" />
              <circle cx="732" cy="294" r="14" fill={skinColor} stroke="#150C08" strokeWidth="2.5" />
            </g>
          )}

          {/* TORSO / WHITE SHIRT + CRIMSON VEST + SLEEVE GARTERS (cut cleanly at gold bar line y=455) */}
          <g>
            <path d="M768,318 C750,350 748,402 752,456 L792,456 L798,334 Z" fill="#F7F7F7" stroke="#150C08" strokeWidth="3" />
            <rect x="754" y="372" width="32" height="10" rx="2" fill="#181214" />
            <rect x="754" y="375" width="32" height="4" fill="#B5121B" />

            <path d="M896,318 C918,352 922,402 914,456 L872,456 L866,334 Z" fill="#F7F7F7" stroke="#150C08" strokeWidth="3" />
            <rect x="880" y="372" width="32" height="10" rx="2" fill="#181214" />
            <rect x="880" y="375" width="32" height="4" fill="#B5121B" />

            <polygon points="794,314 870,314 850,456 812,456" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.8" />
            <path d="M768,318 L806,314 L828,392 L812,456 L772,456 Z" fill="#9E0B16" stroke="#150C08" strokeWidth="3" />
            <path d="M896,318 L858,314 L834,392 L850,456 L890,456 Z" fill="#9E0B16" stroke="#150C08" strokeWidth="3" />

            <polygon points="808,298 831,322 818,332" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.4" />
            <polygon points="856,298 833,322 846,332" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.4" />
            <polygon points="813,314 832,323 813,332" fill="#151214" stroke="#000" strokeWidth="1.5" />
            <polygon points="851,314 832,323 851,332" fill="#151214" stroke="#000" strokeWidth="1.5" />
            <circle cx="832" cy="323" r="5" fill="#151214" />

            {/* Flashing X-Ray Ribs for Electrocution */}
            {isElectro && (
              <g stroke="#E0FCFF" strokeWidth="4" strokeLinecap="round" opacity="0.92">
                <line x1="831" y1="340" x2="831" y2="438" />
                <path d="M808,354 Q831,365 854,354" fill="none" />
                <path d="M805,376 Q831,388 857,376" fill="none" />
                <path d="M808,398 Q831,410 854,398" fill="none" />
              </g>
            )}
          </g>

          {/* Neck */}
          <rect x="814" y="276" width="38" height="34" fill={skinShadow} stroke="#150C08" strokeWidth="2.8" />

          {/* ================= HEAD GROUP ================= */}
          <g
            className={`${phase === 'tasting_gulp' ? 'anim-sip-head' : ''} ${
              activeReaction === 'head_inflate' ? 'anim-balloon' : ''
            }`}
          >
            <path d="M881,188 C897,184 900,212 882,214 Z" fill={skinColor} stroke="#150C08" strokeWidth="2.8" />

            {/* Head Contour (switches to Frog Head if turned_frog!) */}
            {isFrog ? (
              <g>
                <ellipse cx="828" cy="212" rx="68" ry="52" fill={skinColor} stroke="#150C08" strokeWidth="3.2" />
                <circle cx="802" cy="162" r="20" fill={skinColor} stroke="#150C08" strokeWidth="3" />
                <circle cx="854" cy="162" r="20" fill={skinColor} stroke="#150C08" strokeWidth="3" />
              </g>
            ) : (
              <path
                d="M782,110
                   C782,76 880,76 882,120
                   L884,240
                   C884,290 850,308 822,308
                   C790,308 780,282 780,238 Z"
                fill={skinColor}
                stroke="#150C08"
                strokeWidth="3.2"
              />
            )}

            {/* Stone cracks when turned_stone */}
            {isStone && (
              <path d="M800,130 L812,155 L796,178 M860,210 L842,235 L858,265" fill="none" stroke="#4B5563" strokeWidth="2.5" />
            )}

            {/* X-Ray Skull when electrocuted */}
            {isElectro && (
              <g fill="#E6FDFF" opacity="0.88">
                <circle cx="830" cy="180" r="36" />
                <rect x="814" y="210" width="32" height="26" rx="4" />
                <circle cx="814" cy="176" r="10" fill="#0B192C" />
                <circle cx="846" cy="176" r="10" fill="#0B192C" />
              </g>
            )}

            {/* Hair */}
            {!isFrog && (
              isCharred || isElectro ? (
                <path
                  d="M774,108 L786,74 L802,94 L820,62 L840,92 L860,68 L876,96 L892,80 L886,116 Q834,102 780,118 Z"
                  fill="#1D1B1A"
                  stroke="#0A0909"
                  strokeWidth="2.5"
                />
              ) : (
                <g fill={isStone ? '#6B7280' : '#120E0E'} stroke="#000" strokeWidth="2">
                  <path d="M781,122 C770,112 768,94 780,88 C784,72 809,62 832,72 C819,86 802,96 786,116 Z" />
                  <path d="M834,72 C860,62 886,76 888,98 C898,102 898,120 881,126 C879,104 862,88 834,72 Z" />
                  <path d="M780,128 L788,130 L785,160 L780,154 Z" />
                  <path d="M883,128 L875,130 L878,160 L883,154 Z" />
                </g>
              )
            )}

            {/* Eyebrows */}
            {!isFrog && (
              <>
                <path
                  d={isHappy ? 'M790,129 Q808,118 822,129' : 'M790,135 Q806,122 822,130'}
                  fill="none"
                  stroke="#120E0E"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
                <path
                  d={isHappy ? 'M838,128 Q852,117 870,129' : 'M837,130 Q852,124 868,118'}
                  fill="none"
                  stroke="#120E0E"
                  strokeWidth="6.5"
                  strokeLinecap="round"
                />
              </>
            )}

            {/* Eyes (Slowly moving left & right during tasting_suspense!) */}
            <g className={phase === 'idle' || phase === 'ready_to_serve' ? 'anim-blink' : ''}>
              {activeReaction === 'lethal_collapse' ? (
                <g stroke="#150C08" strokeWidth="4" strokeLinecap="round">
                  <line x1="798" y1="150" x2="818" y2="170" />
                  <line x1="818" y1="150" x2="798" y2="170" />
                  <line x1="838" y1="150" x2="858" y2="170" />
                  <line x1="858" y1="150" x2="838" y2="170" />
                </g>
              ) : activeReaction === 'eyes_pop_out' ? (
                <g>
                  <path d="M804,160 Q760,145 735,160" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="6 4" />
                  <path d="M844,160 Q790,145 765,160" fill="none" stroke="#94A3B8" strokeWidth="4" strokeDasharray="6 4" />
                  <g className="anim-eyes-spring">
                    <circle cx="804" cy="160" r="15" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.5" />
                    <circle cx="844" cy="160" r="15" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.5" />
                    <circle cx="798" cy="160" r="5" fill="#120E0E" />
                    <circle cx="838" cy="160" r="5" fill="#120E0E" />
                  </g>
                </g>
              ) : isCharred || activeReaction === 'perfect_mix' || activeReaction === 'ghost_scare' || isFrog ? (
                <g>
                  <ellipse cx={isFrog ? 802 : 808} cy={isFrog ? 162 : 160} rx="14" ry="12" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.6" />
                  <ellipse cx={isFrog ? 854 : 848} cy={isFrog ? 162 : 160} rx="14" ry="12" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.6" />
                  <circle cx={isFrog ? 802 : 808} cy={isFrog ? 162 : 160} r="5" fill="#120E0E" />
                  <circle cx={isFrog ? 854 : 848} cy={isFrog ? 162 : 160} r="5" fill="#120E0E" />
                </g>
              ) : (
                <g>
                  <ellipse cx="808" cy="160" rx="15" ry="11" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.5" />
                  <ellipse cx="848" cy="160" rx="15" ry="11" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.5" />
                  <g className={phase === 'tasting_suspense' ? 'anim-eyes-scan' : ''}>
                    <circle cx="805" cy="162" r="4.8" fill="#120E0E" />
                    <circle cx="845" cy="162" r="4.8" fill="#120E0E" />
                  </g>
                  <path d="M793,158 Q808,154 823,158 L823,148 Q808,144 793,148 Z" fill={skinShadow} stroke="#150C08" strokeWidth="2.2" />
                  <path d="M833,158 Q848,154 863,158 L863,148 Q848,144 833,148 Z" fill={skinShadow} stroke="#150C08" strokeWidth="2.2" />
                </g>
              )}
            </g>

            {/* Angular Nose */}
            {!isFrog && (
              <path
                d="M825,160 L811,198 L828,201"
                fill={skinShadow}
                stroke="#150C08"
                strokeWidth="2.8"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
            )}

            {/* Mouths */}
            {isHappy && (
              <path d="M800,226 Q826,250 854,226 Z" fill="#FFFFFF" stroke="#150C08" strokeWidth="2.5" />
            )}
            {activeReaction === 'fire_breath' && (
              <g>
                <ellipse cx="822" cy="232" rx="16" ry="14" fill="#520808" stroke="#150C08" strokeWidth="2.5" />
                <g className="anim-fire">
                  <path
                    d="M814,230 C759,199 640,192 500,210 C575,228 560,244 490,254 C590,267 749,262 814,236 Z"
                    fill="#FF5500"
                    stroke="#7A1300"
                    strokeWidth="2.5"
                  />
                  <path d="M812,232 C764,212 694,212 600,228 C650,238 640,246 595,250 C670,254 759,249 812,234 Z" fill="#FFBB00" />
                  <path d="M810,233 C776,222 730,224 670,233 C717,242 774,242 810,234 Z" fill="#FFF7A8" />
                </g>
              </g>
            )}
            {activeReaction === 'vomit' && (
              <g>
                <ellipse cx="822" cy="232" rx="15" ry="12" fill="#325E12" stroke="#150C08" strokeWidth="2.5" />
                <g className="anim-vomit">
                  <path
                    d="M816,232 C769,239 714,269 692,418 L742,425 C748,325 780,259 824,238 Z"
                    fill="#78E026"
                    stroke="#285906"
                    strokeWidth="2.5"
                  />
                  <circle cx="702" cy="428" r="14" fill="#8CF238" stroke="#285906" strokeWidth="2" />
                  <circle cx="736" cy="434" r="10" fill="#63C716" stroke="#285906" strokeWidth="2" />
                </g>
              </g>
            )}
            {activeReaction === 'boring_party' && (
              <g>
                <line x1="809" y1="230" x2="836" y2="230" stroke="#150C08" strokeWidth="2.8" />
                <polygon points="809,230 758,222 760,240" fill="#E3243B" stroke="#150C08" strokeWidth="2" />
                <circle cx="756" cy="232" r="7" fill="#FFE047" stroke="#150C08" strokeWidth="2" />
              </g>
            )}
            {(activeReaction === 'lethal_collapse' || activeReaction === 'eyes_pop_out') && (
              <path d="M816,229 C816,256 840,262 840,236 Z" fill="#E8648B" stroke="#150C08" strokeWidth="2.4" />
            )}
            {!isHappy &&
              activeReaction !== 'fire_breath' &&
              activeReaction !== 'vomit' &&
              activeReaction !== 'boring_party' &&
              activeReaction !== 'lethal_collapse' &&
              activeReaction !== 'eyes_pop_out' && (
                <path d="M810,230 Q820,224 832,229" fill="none" stroke="#150C08" strokeWidth="2.8" strokeLinecap="round" />
              )}

            {/* Handlebar Mustache */}
            <path
              d="M823,206
                 C808,201 794,208 786,218
                 C777,228 760,224 760,212
                 C760,204 769,202 772,208
                 C768,209 768,216 776,215
                 C784,212 796,195 823,203
                 C850,195 862,212 870,215
                 C878,216 878,209 874,208
                 C877,202 886,204 886,212
                 C886,224 869,228 860,218
                 C852,208 838,201 823,206 Z"
              fill={isStone ? '#4B5563' : isCharred ? '#262323' : '#110D0D'}
              stroke="#000"
              strokeWidth="1.8"
            />
          </g>

          {/* HOLDING MARTINI GLASS DURING TASTING SUSPENSE & SLOW SIP */}
          {(phase === 'tasting_suspense' || phase === 'tasting_gulp') && (
            <g className={phase === 'tasting_gulp' ? 'anim-sip-arm' : ''}>
              <path d="M782,332 L712,282" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
              <MartiniGlassVector
                cx={704}
                baseY={292}
                color={blendedColor}
                hasGarnish={lemonTiming === 'garnish'}
                liquidMode={phase === 'tasting_gulp' ? 'draining' : 'full'}
              />
              <circle cx="710" cy="280" r="13" fill={skinColor} stroke="#150C08" strokeWidth="2.5" />
            </g>
          )}

          {/* THUMBS UP FOR HAPPY ENDINGS */}
          {(activeReaction === 'perfect_mix' || activeReaction === 'air_guitar') && (
            <g transform="translate(715, 285)">
              <path d="M56,56 L18,18" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />
              <circle cx="14" cy="14" r="14" fill={skinColor} stroke="#150C08" strokeWidth="2.5" />
              <rect x="8" y="-12" width="10" height="22" rx="5" fill={skinColor} stroke="#150C08" strokeWidth="2.3" />
            </g>
          )}

          {/* PIRANHA BITING MIGUEL */}
          {activeReaction === 'swallowed_piranha' && (
            <g className="anim-piranha">
              <g transform="translate(730, 175)">
                <path d="M0,30 C20,-10 75,-5 88,28 C70,56 18,62 0,30 Z" fill="#E11D48" stroke="#150C08" strokeWidth="2.8" />
                <polygon points="0,30 -24,12 -20,48" fill="#BE123C" stroke="#150C08" strokeWidth="2.4" />
                <circle cx="52" cy="18" r="7" fill="#FEF08A" stroke="#000" strokeWidth="1.5" />
                <circle cx="54" cy="18" r="2.5" fill="#000" />
                <polygon points="78,20 88,12 85,26" fill="#FFFFFF" stroke="#000" strokeWidth="1" />
                <polygon points="78,34 88,42 84,28" fill="#FFFFFF" stroke="#000" strokeWidth="1" />
              </g>
            </g>
          )}
        </g>
      </g>

      {/* ================= FOREGROUND DEATH OVERLAYS ================= */}
      {activeReaction === 'frozen_ice' && (
        <g opacity="0.72">
          <rect x="732" y="66" width="196" height="390" rx="18" fill="#A5ECFF" stroke="#3B9DC9" strokeWidth="4" />
          <polygon points="750,86 796,86 750,190" fill="#FFFFFF" opacity="0.65" />
          <polygon points="895,130 915,130 875,280 855,280" fill="#FFFFFF" opacity="0.45" />
        </g>
      )}

      {activeReaction === 'electrocuted' && (
        <g className="anim-electro" stroke="#67E8F9" strokeWidth="4.5" fill="none" strokeLinecap="round">
          <polyline points="720,90 765,130 740,148 790,185" />
          <polyline points="935,105 890,145 918,165 868,205" />
        </g>
      )}

      {activeReaction === 'melted_acid' && (
        <g>
          <ellipse cx="830" cy="458" rx="95" ry="14" fill="#84CC16" stroke="#365314" strokeWidth="2.5" />
          <circle cx="790" cy="444" r="8" fill="#BEF264" />
          <circle cx="865" cy="446" r="6" fill="#BEF264" />
        </g>
      )}

      {activeReaction === 'ghost_scare' && (
        <g className="anim-ghost-jump">
          <g transform="translate(650, 145)" opacity="0.9">
            <circle cx="0" cy="0" r="32" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.6" />
            <circle cx="-11" cy="-4" r="7" fill="#0F172A" />
            <circle cx="11" cy="-4" r="7" fill="#0F172A" />
            <rect x="-14" y="16" width="28" height="16" rx="4" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.4" />
            <text x="0" y="-44" textAnchor="middle" fill="#FFE866" fontSize="22" fontFamily="Bangers, sans-serif">
              EEK!!
            </text>
          </g>
        </g>
      )}

      {activeReaction === 'anvil_16_tons' && (
        <g className="anim-anvil">
          <g transform="translate(735, 165)">
            <path d="M15,40 L175,40 L160,90 L130,90 L145,142 L45,142 L60,90 L30,90 Z" fill="#2D3138" stroke="#0B0C0F" strokeWidth="3.5" />
            <polygon points="0,42 40,42 36,68" fill="#2D3138" stroke="#0B0C0F" strokeWidth="3" />
            <text x="95" y="84" textAnchor="middle" fill="#E2E8F0" fontSize="24" fontWeight="900" fontFamily="Bangers, sans-serif">
              16 TONS
            </text>
          </g>
          <g transform="translate(830, 155)" className="anim-spin-stars">
            <polygon points="0,-16 4,-4 16,-4 6,4 10,16 0,9 -10,16 -6,4 -16,-4 -4,-4" fill="#FFE84D" stroke="#000" strokeWidth="1.5" transform="translate(-45, 0)" />
            <polygon points="0,-14 3,-3 14,-3 5,3 8,14 0,8 -8,14 -5,3 -14,-3 -3,-3" fill="#FFE84D" stroke="#000" strokeWidth="1.5" transform="translate(48, 8)" />
          </g>
        </g>
      )}

      {activeReaction === 'piano_crush' && (
        <g className="anim-anvil">
          <g transform="translate(725, 165)">
            <path d="M10,20 L185,20 C205,20 210,85 180,105 L10,105 Z" fill="#171717" stroke="#000" strokeWidth="3.5" />
            <rect x="14" y="105" width="165" height="22" fill="#FFFFFF" stroke="#000" strokeWidth="2.5" />
            {[28, 48, 68, 96, 116, 144, 162].map((kx) => (
              <rect key={kx} x={kx} y="105" width="9" height="13" fill="#000000" />
            ))}
          </g>
        </g>
      )}

      {activeReaction === 'shaker_explosion' && (
        <g>
          <g transform="translate(745, 250)" className="anim-explode">
            <polygon
              points="0,-110 28,-42 102,-65 56,-8 118,38 42,42 54,115 0,62 -56,112 -42,42 -118,38 -56,-8 -102,-65 -28,-42"
              fill="#FF8C1A"
              stroke="#FFE84D"
              strokeWidth="6"
            />
            <text x="0" y="12" textAnchor="middle" fill="#FFFFFF" fontSize="36" fontFamily="Bangers, sans-serif">
              BOOM!
            </text>
          </g>
          <g fill="#5C5855" opacity="0.68">
            <circle cx="735" cy="265" r="34" />
            <circle cx="778" cy="235" r="28" />
            <circle cx="696" cy="290" r="26" />
          </g>
        </g>
      )}

      {activeReaction === 'rocket_launch' && (
        <g>
          <ellipse cx="830" cy="40" rx="52" ry="16" fill="#090305" stroke="#451A03" strokeWidth="3" />
          <polygon points="810,455 830,310 850,455" fill="#F97316" opacity="0.82" />
        </g>
      )}
    </svg>
  );
};
