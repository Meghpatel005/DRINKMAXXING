import React from 'react';
import { SHELF_INGREDIENTS } from '../config/ingredients';
import type { Ingredient } from '../types/game';

interface BottleShelfProps {
  selectedBottleId: string | null;
  disabled: boolean;
  onSelectBottle: (id: string) => void;
}

const BottleGraphic: React.FC<{ item: Ingredient }> = ({ item }) => {
  const { shape, bottleColor, accentColor } = item;

  if (shape === 'soda-siphon') {
    return (
      <svg viewBox="0 0 64 128" className="h-full w-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
        {/* Siphon trigger & nozzle */}
        <path
          d="M24,18 L38,18 L48,30 L43,34 L34,26 L24,26 Z"
          fill="#E6BE42"
          stroke="#150C08"
          strokeWidth="2.5"
        />
        <rect x="23" y="25" width="16" height="12" rx="3" fill="#E6BE42" stroke="#150C08" strokeWidth="2.5" />
        {/* Siphon body */}
        <path
          d="M17,44 C17,36 45,36 45,44 L48,116 C48,121 14,121 14,116 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
        <rect x="15.5" y="76" width="31" height="14" fill={accentColor} stroke="#150C08" strokeWidth="2" />
        <path d="M21,50 L21,110" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
      </svg>
    );
  }

  if (shape === 'juice-cone') {
    return (
      <svg viewBox="0 0 64 128" className="h-full w-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
        {/* Speed pourer */}
        <rect x="29" y="4" width="6" height="22" rx="2" fill="#D5DEE6" stroke="#150C08" strokeWidth="2.2" />
        <rect x="25" y="24" width="14" height="8" rx="2" fill="#2A2220" stroke="#150C08" strokeWidth="2" />
        {/* Conical gold bottle */}
        <path
          d="M25,32 L39,32 L51,116 C51,121 13,121 13,116 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
        {/* Neck color band */}
        <rect x="25" y="40" width="14" height="14" rx="2" fill={accentColor} stroke="#150C08" strokeWidth="2" />
        {/* Round fruit emblem */}
        <circle cx="32" cy="86" r="15" fill="#F8F3DF" stroke="#150C08" strokeWidth="2.2" />
        <circle cx="29" cy="85" r="6" fill={accentColor} />
        <circle cx="36" cy="88" r="5" fill={accentColor} opacity="0.85" />
        <circle cx="32" cy="79" r="3" fill="#2E8B3C" />
        <path d="M22,58 L19,108" stroke="#FFF9D6" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
      </svg>
    );
  }

  if (shape === 'champagne') {
    return (
      <svg viewBox="0 0 64 128" className="h-full w-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
        <rect x="29" y="5" width="6" height="20" rx="2" fill="#D5DEE6" stroke="#150C08" strokeWidth="2.2" />
        {/* Gold foil neck */}
        <path d="M26,24 L38,24 L40,56 L24,56 Z" fill={accentColor} stroke="#150C08" strokeWidth="2.5" />
        {/* Bottle body */}
        <path
          d="M24,54 C14,64 13,78 13,116 C13,121 51,121 51,116 C51,78 50,64 40,54 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
        <rect x="17" y="78" width="30" height="22" rx="3" fill="#F7F1D6" stroke="#150C08" strokeWidth="2" />
        <line x1="22" y1="87" x2="42" y2="87" stroke="#28211A" strokeWidth="2.2" />
        <line x1="25" y1="93" x2="39" y2="93" stroke="#8C6E2B" strokeWidth="2" />
        <path d="M20,66 L20,110" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.25" />
      </svg>
    );
  }

  if (shape === 'blue-rect' || shape === 'gold-rect' || shape === 'square-amber' || shape === 'tall-amber') {
    return (
      <svg viewBox="0 0 64 128" className="h-full w-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
        <rect x="29" y="5" width="6" height="21" rx="2" fill="#D5DEE6" stroke="#150C08" strokeWidth="2.2" />
        <rect x="25" y="25" width="14" height="19" fill={bottleColor} stroke="#150C08" strokeWidth="2.4" />
        <rect x="24" y="34" width="16" height="6" fill={accentColor} stroke="#150C08" strokeWidth="1.8" />
        <rect x="14" y="43" width="36" height="75" rx="6" fill={bottleColor} stroke="#150C08" strokeWidth="2.8" />
        <rect x="19" y="62" width="26" height="34" rx="3" fill={accentColor} stroke="#150C08" strokeWidth="2" />
        <line x1="23" y1="74" x2="41" y2="74" stroke="#150C08" strokeWidth="2" />
        <line x1="25" y1="82" x2="39" y2="82" stroke="#150C08" strokeWidth="2" />
        <path d="M20,50 L20,111" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.3" />
      </svg>
    );
  }

  // Classic curvy / tall / clear spirits (Vodka, Sambuca, Cognac, Absinthe, Kahlua, etc.)
  return (
    <svg viewBox="0 0 64 128" className="h-full w-full drop-shadow-[0_3px_2px_rgba(0,0,0,0.45)]">
      {/* Speed pour spout */}
      <rect x="29" y="4" width="6" height="22" rx="2" fill="#D9E4EC" stroke="#150C08" strokeWidth="2.2" />
      <rect x="25" y="25" width="14" height="7" rx="2" fill="#2A201D" stroke="#150C08" strokeWidth="2" />
      {/* Neck */}
      <rect x="26" y="31" width="12" height="21" fill={bottleColor} stroke="#150C08" strokeWidth="2.4" />
      {/* Body */}
      {shape === 'pear-green' || shape === 'curvy-amber' || shape === 'curvy-tall' ? (
        <path
          d="M26,51 C20,62 12,72 13,108 C14,119 50,119 51,108 C52,72 44,62 38,51 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
      ) : shape === 'flared-green' ? (
        <path
          d="M26,50 L14,66 L19,116 L45,116 L50,66 L38,50 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
      ) : (
        <path
          d="M26,50 C17,55 15,63 15,74 L15,115 C15,120 49,120 49,115 L49,74 C49,63 47,55 38,50 Z"
          fill={bottleColor}
          stroke="#150C08"
          strokeWidth="2.8"
        />
      )}

      {/* Label */}
      <rect x="19" y="68" width="26" height="32" rx="4" fill={accentColor} stroke="#150C08" strokeWidth="2" />
      <circle cx="32" cy="81" r="6" fill="#FFF7DC" opacity="0.85" />
      <line x1="23" y1="92" x2="41" y2="92" stroke="#FFF7DC" strokeWidth="2" />
      {/* Specular shine */}
      <path d="M21,62 L20,108" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.34" />
    </svg>
  );
};

export const BottleShelf: React.FC<BottleShelfProps> = ({
  selectedBottleId,
  disabled,
  onSelectBottle,
}) => {
  const topBottles = SHELF_INGREDIENTS.filter((b) => b.shelf === 'top');
  const bottomBottles = SHELF_INGREDIENTS.filter((b) => b.shelf === 'bottom');

  const renderRow = (items: Ingredient[], bottomClass: string) => (
    <div
      className={`absolute left-[1.5%] right-[25%] flex items-end justify-between gap-0.5 px-1 ${bottomClass}`}
    >
      {items.map((item) => {
        const isSelected = selectedBottleId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelectBottle(item.id)}
            title={`${item.name} (${item.abv}% ABV)`}
            className={`group relative h-[112px] w-[52px] sm:h-[124px] sm:w-[60px] flex-shrink cursor-pointer border-0 bg-transparent p-0 transition-transform duration-150 focus:outline-none ${
              disabled ? 'cursor-not-allowed opacity-85' : 'hover:-translate-y-2'
            } ${isSelected ? '-translate-y-4 scale-105 z-20' : 'z-10'}`}
          >
            {isSelected && (
              <span className="pointer-events-none absolute -inset-1 rounded-xl bg-yellow-300/35 blur-sm ring-2 ring-yellow-300" />
            )}

            <BottleGraphic item={item} />

            {/* Hover / Selected floating bottle label */}
            <span
              className={`pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-[#3d2504] bg-[#fff3c4] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-[#241303] shadow transition-opacity ${
                isSelected ? 'opacity-100 ring-2 ring-amber-500' : 'opacity-0 group-hover:opacity-100'
              }`}
            >
              {item.shortName}
            </span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="pointer-events-auto absolute inset-0">
      {renderRow(topBottles, 'bottom-[59.6%]')}
      {renderRow(bottomBottles, 'bottom-[27.5%]')}
    </div>
  );
};
