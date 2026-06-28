import React from 'react';
import { EXPLOSION_SHAKE_THRESHOLD, MAX_SHAKER_ML } from '../config/aiConfig';
import { INGREDIENT_BY_ID } from '../config/ingredients';
import type {
  AIReviewResult,
  CocktailEvaluation,
  GamePhase,
  PourEntry,
} from '../types/game';

interface ControlPanelProps {
  phase: GamePhase;
  selectedBottleId: string | null;
  pours: PourEntry[];
  totalMl: number;
  blendedColor: string;
  iceCubes: number;
  lemonTiming: 'none' | 'in_shaker' | 'garnish';
  shakeProgress: number;
  evaluation: CocktailEvaluation | null;
  aiReview: AIReviewResult | null;
  isLoadingAI: boolean;
  onStartPour: () => void;
  onStopPour: () => void;
  onStartShake: () => void;
  onStopShake: () => void;
  onServe: () => void;
  onReset: () => void;
}

const OrnateButton: React.FC<{
  label: string;
  enabled: boolean;
  danger?: boolean;
  highlight?: boolean;
  onPointerDown?: () => void;
  onPointerUp?: () => void;
  onClick?: () => void;
}> = ({
  label,
  enabled,
  danger,
  highlight,
  onPointerDown,
  onPointerUp,
  onClick,
}) => (
  <div className="flex flex-col items-center">
    <div className="relative -mb-1.5 z-10 rounded-md border-[2.5px] border-[#1E1104] bg-gradient-to-b from-[#FFF5C0] via-[#F2CA52] to-[#C98E1A] px-4 py-0.5 shadow-md">
      <span
        className="text-[19px] sm:text-[22px] tracking-wider text-[#1C0E03]"
        style={{ fontFamily: 'Bangers, cursive' }}
      >
        {label}
      </span>
    </div>

    <button
      type="button"
      disabled={!enabled}
      onPointerDown={(e) => {
        if (!enabled || !onPointerDown) return;
        e.preventDefault();
        onPointerDown();
      }}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={onClick}
      className={`group relative flex h-[62px] w-[142px] sm:h-[68px] sm:w-[162px] touch-none items-center justify-center rounded-full border-[3px] border-[#1C1003] shadow-[0_5px_0_#1a0709] transition-transform ${
        enabled
          ? 'cursor-pointer active:translate-y-0.5'
          : 'cursor-not-allowed opacity-55 grayscale-[35%]'
      }`}
      style={{
        background: danger
          ? 'radial-gradient(circle, #ff7959 0%, #c93b1e 70%, #6e1508 100%)'
          : 'radial-gradient(circle, #FFF1A6 0%, #D99B26 68%, #85520A 100%)',
      }}
    >
      <span className="pointer-events-none absolute left-3 h-3.5 w-3.5 rounded-full border border-[#2C1A04] bg-[#DFB44B] shadow-inner" />
      <span className="pointer-events-none absolute right-3 h-3.5 w-3.5 rounded-full border border-[#2C1A04] bg-[#DFB44B] shadow-inner" />
      <span
        className={`pointer-events-none h-[44px] w-[44px] sm:h-[48px] sm:w-[48px] rounded-full border-[2.5px] border-[#261603] transition-all ${
          highlight ? 'ring-4 ring-yellow-300/80 scale-105' : ''
        }`}
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #FFFFFF 0%, #F7EBBE 42%, #B58833 88%, #734E0F 100%)',
        }}
      />
    </button>
  </div>
);

/** Silhouette cup gauge at the bottom right showing exactly how full the mixer is */
const SilhouetteCupGauge: React.FC<{
  fillPercent: number;
  blendedColor: string;
  iceCubes: number;
  hasLemonInCup: boolean;
}> = ({ fillPercent, blendedColor, iceCubes, hasLemonInCup }) => {
  const clamped = Math.max(0, Math.min(100, fillPercent));
  const liquidTopY = 74 - (clamped / 100) * 60;

  return (
    <div className="flex flex-col items-center justify-center rounded border border-[#5A3604]/45 bg-[#2B1703]/15 px-2 py-1">
      <svg viewBox="0 0 56 84" className="h-[66px] w-[46px]">
        <defs>
          <clipPath id="silhouetteCupClip">
            <path d="M10,12 L46,12 L40,74 C39,77 17,77 16,74 Z" />
          </clipPath>
        </defs>

        {/* Dark glass silhouette background */}
        <path
          d="M10,12 L46,12 L40,74 C39,77 17,77 16,74 Z"
          fill="#241404"
          opacity="0.86"
        />

        {/* Rising liquid level */}
        <g clipPath="url(#silhouetteCupClip)">
          {clamped > 0 && (
            <>
              <rect
                x="8"
                y={liquidTopY}
                width="40"
                height={78 - liquidTopY}
                fill={blendedColor}
              />
              <ellipse
                cx="28"
                cy={liquidTopY}
                rx="17"
                ry="2.2"
                fill="#FFFFFF"
                opacity="0.35"
              />
            </>
          )}

          {/* Tiny ice cubes floating inside silhouette */}
          {iceCubes > 0 &&
            Array.from({ length: Math.min(4, iceCubes) }).map((_, i) => (
              <rect
                key={i}
                x={16 + i * 6}
                y={Math.min(62, Math.max(16, liquidTopY + 2))}
                width="6"
                height="6"
                rx="1"
                fill="#E0F4FF"
                stroke="#1E3A5F"
                strokeWidth="0.9"
              />
            ))}

          {hasLemonInCup && (
            <circle cx="33" cy={Math.min(64, Math.max(20, liquidTopY + 6))} r="4" fill="#F2EA24" />
          )}
        </g>

        {/* Horizontal fill level ruler ticks */}
        <g stroke="#FFF4B8" strokeWidth="1.2" opacity="0.65">
          <line x1="13" y1="27" x2="21" y2="27" />
          <line x1="14" y1="42" x2="24" y2="42" />
          <line x1="15" y1="57" x2="21" y2="57" />
        </g>

        {/* Silhouette outline */}
        <path
          d="M10,12 L46,12 L40,74 C39,77 17,77 16,74 Z"
          fill="none"
          stroke="#1B0E02"
          strokeWidth="2.6"
        />
      </svg>
      <span className="text-[10px] font-extrabold leading-none text-[#241303]">
        {Math.round(clamped)}%
      </span>
    </div>
  );
};

export const ControlPanel: React.FC<ControlPanelProps> = ({
  phase,
  selectedBottleId,
  pours,
  totalMl,
  blendedColor,
  iceCubes,
  lemonTiming,
  shakeProgress,
  evaluation,
  aiReview,
  isLoadingAI,
  onStartPour,
  onStopPour,
  onStartShake,
  onStopShake,
  onServe,
  onReset,
}) => {
  const canInteract = phase === 'idle' || phase === 'ready_to_serve';
  const hasContents = pours.length > 0 || iceCubes > 0;
  const isFull = totalMl >= MAX_SHAKER_ML - 0.5;
  const fillPercent = Math.min(100, (totalMl / MAX_SHAKER_ML) * 100);
  const selectedBottle = selectedBottleId ? INGREDIENT_BY_ID[selectedBottleId] : null;

  const canPour = (canInteract || phase === 'pouring') && Boolean(selectedBottle) && !isFull;
  const canShake = (canInteract || phase === 'shaking') && hasContents;
  const canServe = canInteract && hasContents;
  const dangerShake = shakeProgress >= EXPLOSION_SHAKE_THRESHOLD - 0.9;

  return (
    <div
      className="relative z-40 flex w-full flex-col sm:flex-row items-center justify-between gap-3 border-t-[4px] border-[#240609] px-3 py-3 sm:px-5"
      style={{
        background:
          'radial-gradient(circle at 25% 30%, #B3091B 0%, #7C0410 55%, #4A0208 100%)',
      }}
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-75">
        {[
          { left: '4%', top: '12%' },
          { left: '22%', top: '20%' },
          { left: '40%', top: '16%' },
          { left: '59%', top: '18%' },
          { left: '16%', top: '76%' },
          { left: '43%', top: '75%' },
        ].map((pos, i) => (
          <span
            key={i}
            className="absolute text-yellow-300 drop-shadow-[0_1px_1px_#240609]"
            style={{ ...pos, fontSize: i % 2 === 0 ? '18px' : '13px' }}
          >
            ★
          </span>
        ))}
      </div>

      {/* Left/Center: Hold POUR, Hold SHAKE, Click SERVE / AGAIN */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-3 sm:gap-5">
        <OrnateButton
          label="POUR"
          enabled={canPour}
          highlight={phase === 'pouring' || canPour}
          onPointerDown={onStartPour}
          onPointerUp={onStopPour}
        />

        <OrnateButton
          label="SHAKE"
          enabled={canShake}
          danger={dangerShake}
          highlight={phase === 'shaking'}
          onPointerDown={onStartShake}
          onPointerUp={onStopShake}
        />

        {phase === 'reaction' ? (
          <OrnateButton
            label="AGAIN!"
            enabled={true}
            highlight={true}
            onClick={onReset}
          />
        ) : (
          <OrnateButton
            label="SERVE"
            enabled={canServe}
            highlight={phase === 'ready_to_serve'}
            onClick={onServe}
          />
        )}
      </div>

      {/* Right Side: Ornate Gold Plaque with Silhouette Cup Gauge & AI Review */}
      <div
        className="relative z-10 w-full sm:w-[405px] min-h-[108px] rounded border-[3px] border-[#1F1203] p-1 shadow-[0_4px_12px_rgba(0,0,0,0.55)]"
        style={{
          background: 'linear-gradient(135deg, #FFF3AE 0%, #D99F26 50%, #9E680D 100%)',
        }}
      >
        <div className="flex h-full min-h-[96px] flex-col justify-between rounded-sm border-[2px] border-[#4A2E05] bg-gradient-to-br from-[#FFF7CA] via-[#F2CA58] to-[#D49724] px-3 py-2 text-[#1E1103]">
          {phase === 'reaction' && evaluation ? (
            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between gap-2 border-b border-[#8C5B0A]/40 pb-1">
                <span className="font-extrabold text-[15px] leading-tight">
                  {evaluation.headline}
                </span>
                <span className="rounded bg-[#261404] px-2 py-0.5 text-[11px] font-bold text-[#FFE270]">
                  {evaluation.score.toLocaleString()} pts
                </span>
              </div>
              <p className="m-0 text-[12.5px] font-semibold leading-snug text-[#261504]">
                {isLoadingAI ? (
                  <span className="italic opacity-80">
                    Miguel is recovering from that sip...
                  </span>
                ) : (
                  <>&ldquo;{aiReview?.commentary}&rdquo;</>
                )}
              </p>
              <div className="flex items-center justify-between text-[10px] font-bold text-[#5C3905]">
                <span>{evaluation.cocktailTitle}</span>
                <span>
                  {aiReview?.source === 'openrouter'
                    ? `AI: ${aiReview.modelUsed?.split('/').pop()}`
                    : 'Local Bartender Roast'}
                </span>
              </div>
            </div>
          ) : phase === 'serving_pour' || phase === 'tasting_suspense' || phase === 'tasting_gulp' ? (
            <div className="flex flex-1 items-center gap-3">
              <SilhouetteCupGauge
                fillPercent={fillPercent}
                blendedColor={blendedColor}
                iceCubes={iceCubes}
                hasLemonInCup={lemonTiming === 'in_shaker'}
              />
              <div className="flex flex-1 flex-col justify-center">
                <p className="m-0 text-[16px] font-extrabold leading-tight">
                  {phase === 'serving_pour' && 'Pouring into Martini glass...'}
                  {phase === 'tasting_suspense' && 'Miguel eyes the drink nervously...'}
                  {phase === 'tasting_gulp' && 'Miguel takes a slow sip...'}
                </p>
                <p className="m-0 mt-1 text-[11px] font-semibold text-[#5E3A06]">
                  {pours.map((p) => p.name).join(' + ') || 'Ice & mystery'}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              {/* Visual Cup Silhouette Level Meter */}
              <SilhouetteCupGauge
                fillPercent={fillPercent}
                blendedColor={blendedColor}
                iceCubes={iceCubes}
                hasLemonInCup={lemonTiming === 'in_shaker'}
              />

              {/* Right Column: Prompt + Ingredient Tags */}
              <div className="flex flex-1 flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[14px] font-extrabold leading-tight">
                    {phase === 'pouring' && selectedBottle
                      ? `Pouring ${selectedBottle.name}...`
                      : phase === 'shaking'
                        ? dangerShake
                          ? 'CAREFUL! About to explode!'
                          : 'Shaking mixer...'
                        : selectedBottle
                          ? `Hold POUR for ${selectedBottle.name}`
                          : hasContents
                            ? 'Add more, hold SHAKE, or SERVE!'
                            : 'What will you add?'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-1 text-[10.5px] font-bold">
                  {pours.length === 0 && iceCubes === 0 && lemonTiming === 'none' ? (
                    <span className="text-[#5C3A06]">
                      Pick a bottle above, then hold POUR to fill the cup.
                    </span>
                  ) : (
                    <>
                      {pours.map((p) => (
                        <span
                          key={p.ingredientId}
                          className="inline-flex items-center gap-1 rounded border border-[#543406]/50 bg-[#FFFBEA]/80 px-1.5 py-0.5"
                        >
                          <span
                            className="inline-block h-2.5 w-2.5 rounded-full border border-black/30"
                            style={{ backgroundColor: p.liquidColor }}
                          />
                          {p.name}
                        </span>
                      ))}
                      {iceCubes > 0 && (
                        <span className="rounded border border-[#245A7A]/50 bg-[#DFF5FF]/85 px-1.5 py-0.5 text-[#0E3F5E]">
                          Ice ×{iceCubes}
                        </span>
                      )}
                      {lemonTiming !== 'none' && (
                        <span className="rounded border border-[#6E6705]/50 bg-[#FBFFAA]/90 px-1.5 py-0.5 text-[#4A4403]">
                          {lemonTiming === 'garnish' ? 'Lemon Garnish' : 'Lemon Juice'}
                        </span>
                      )}
                      {shakeProgress > 0 && (
                        <span
                          className={`rounded px-1.5 py-0.5 ${
                            dangerShake
                              ? 'bg-red-700 text-white animate-pulse'
                              : 'bg-[#2B1703]/15 text-[#2B1703]'
                          }`}
                        >
                          Shaken
                        </span>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
