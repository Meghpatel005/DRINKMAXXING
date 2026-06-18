import React from 'react';
import { MAX_ICE_CUBES } from '../config/aiConfig';

interface CounterProps {
  iceCubes: number;
  shakeProgress: number;
  disabled: boolean;
  onAddIce: () => void;
  onAddLemon: () => void;
}

export const CounterProps: React.FC<CounterProps> = ({
  iceCubes,
  shakeProgress,
  disabled,
  onAddIce,
  onAddLemon,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 z-30">
      {/* Gold Ice Bucket + Gold Lemon Bowl (Front Left Counter matching screenshot) */}
      <div className="pointer-events-auto absolute bottom-[10px] left-[22px] flex items-end gap-1 sm:left-[28px]">
        {/* Ice Bucket */}
        <button
          type="button"
          disabled={disabled || iceCubes >= MAX_ICE_CUBES}
          onClick={onAddIce}
          title={`Add Ice Cube (${iceCubes}/${MAX_ICE_CUBES} in mix)`}
          className="group relative h-[112px] w-[108px] cursor-pointer border-0 bg-transparent p-0 transition-transform hover:-translate-y-1 active:scale-95 disabled:cursor-not-allowed"
        >
          <svg viewBox="0 0 110 115" className="h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.45)]">
            <g fill="#E4F2FC" stroke="#1E1815" strokeWidth="2.2">
              <rect x="20" y="20" width="22" height="20" rx="3" transform="rotate(-12 31 30)" />
              <rect x="42" y="14" width="24" height="22" rx="3" transform="rotate(8 54 25)" />
              <rect x="64" y="22" width="21" height="20" rx="3" transform="rotate(16 74 32)" />
              <rect x="26" y="34" width="23" height="21" rx="3" transform="rotate(6 37 44)" fill="#F3FAFF" />
              <rect x="49" y="33" width="24" height="21" rx="3" transform="rotate(-9 61 43)" fill="#D3E8F8" />
              <rect x="70" y="35" width="20" height="19" rx="3" transform="rotate(10 80 44)" fill="#F3FAFF" />
            </g>
            <path
              d="M15,44 L95,44 L83,108 C82,112 28,112 27,108 Z"
              fill="url(#bucketGold)"
              stroke="#1E1304"
              strokeWidth="2.8"
            />
            <defs>
              <linearGradient id="bucketGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B87E14" />
                <stop offset="35%" stopColor="#FFF099" />
                <stop offset="75%" stopColor="#D6991E" />
                <stop offset="100%" stopColor="#7C4F08" />
              </linearGradient>
            </defs>
            <ellipse cx="55" cy="44" rx="40" ry="5" fill="#FCE176" stroke="#1E1304" strokeWidth="2.2" />
          </svg>
          <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-[#3d2504] bg-[#fff3c4] px-1.5 py-0.5 text-[10px] font-bold text-[#241303] opacity-0 shadow transition-opacity group-hover:opacity-100">
            + Ice ({iceCubes})
          </span>
        </button>

        {/* Lemon Bowl */}
        <button
          type="button"
          disabled={disabled}
          onClick={onAddLemon}
          title={
            shakeProgress > 0.2
              ? 'Add Lemon Wedge Garnish (+Bonus!)'
              : 'Squeeze Raw Lemon into Shaker'
          }
          className="group relative -ml-4 h-[98px] w-[142px] cursor-pointer border-0 bg-transparent p-0 transition-transform hover:-translate-y-1 active:scale-95 disabled:cursor-not-allowed"
        >
          <svg viewBox="0 0 150 105" className="h-full w-full drop-shadow-[0_4px_4px_rgba(0,0,0,0.45)]">
            <g fill="#E5ED34" stroke="#1A1708" strokeWidth="2.3">
              <ellipse cx="44" cy="36" rx="21" ry="13" transform="rotate(-15 44 36)" />
              <ellipse cx="76" cy="24" rx="22" ry="13" transform="rotate(8 76 24)" fill="#EEF648" />
              <ellipse cx="108" cy="34" rx="20" ry="13" transform="rotate(14 108 34)" />
              <ellipse cx="56" cy="46" rx="22" ry="13" transform="rotate(6 56 46)" fill="#DDE628" />
              <ellipse cx="92" cy="46" rx="23" ry="13" transform="rotate(-8 92 46)" fill="#F3FA52" />
            </g>
            <path
              d="M14,48 C18,92 132,92 136,48 Z"
              fill="url(#bowlGold)"
              stroke="#1E1304"
              strokeWidth="2.8"
            />
            <rect x="44" y="86" width="62" height="12" rx="4" fill="#B57B14" stroke="#1E1304" strokeWidth="2.4" />
            <defs>
              <linearGradient id="bowlGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9A650C" />
                <stop offset="32%" stopColor="#FFF29E" />
                <stop offset="70%" stopColor="#CF921D" />
                <stop offset="100%" stopColor="#724607" />
              </linearGradient>
            </defs>
          </svg>
          <span className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded border border-[#3d2504] bg-[#fff3c4] px-1.5 py-0.5 text-[10px] font-bold text-[#241303] opacity-0 shadow transition-opacity group-hover:opacity-100">
            {shakeProgress > 0.2 ? '+ Lemon Garnish' : '+ Lemon Juice'}
          </span>
        </button>
      </div>
    </div>
  );
};
