import React from 'react';
import { ALL_DEATH_REACTIONS } from '../engine/scoring';
import type { DrinkMemoryEntry } from '../types/game';

interface MemoryDrawerProps {
  open: boolean;
  history: DrinkMemoryEntry[];
  onClose: () => void;
  onClear: () => void;
}

export const MemoryDrawer: React.FC<MemoryDrawerProps> = ({
  open,
  history,
  onClose,
  onClear,
}) => {
  if (!open) return null;

  const deathSet = new Set(ALL_DEATH_REACTIONS);
  const discoveredDeaths = new Set(
    history.filter((h) => deathSet.has(h.reaction)).map((h) => h.reaction)
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm">
      <div className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-xl border-2 border-[#E6B84C] bg-[#21070A] p-5 text-[#FFF6DC] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E6B84C]/30 pb-3">
          <div>
            <h2 className="m-0 text-lg font-bold text-[#FFE270]">
              Miguel&apos;s Bar Memory ({history.length})
            </h2>
            <p className="m-0 text-xs text-amber-200/80">
              Unique Deaths Discovered: {discoveredDeaths.size} / {ALL_DEATH_REACTIONS.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {history.length > 0 && (
              <button
                type="button"
                onClick={onClear}
                className="cursor-pointer rounded bg-red-900/60 px-2.5 py-1 text-xs font-bold text-red-200 hover:bg-red-800"
              >
                Wipe Memory
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded bg-white/10 px-2.5 py-1 text-xs font-bold text-white hover:bg-white/20"
            >
              Close
            </button>
          </div>
        </div>

        <div className="mt-3 flex-1 space-y-2.5 overflow-y-auto pr-1">
          {history.length === 0 ? (
            <p className="py-8 text-center text-sm text-amber-100/65">
              No cocktails served yet. Mix a drink and serve Miguel!
            </p>
          ) : (
            history.map((item) => (
              <div
                key={item.id}
                className="rounded-lg border border-amber-500/25 bg-[#140406] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-[#FFE270]">{item.cocktailTitle}</span>
                  <span className="rounded bg-amber-500/20 px-2 py-0.5 text-[11px] font-bold text-amber-200">
                    {item.score.toLocaleString()} pts • {item.reaction.replace(/_/g, ' ')}
                  </span>
                </div>
                <p className="mt-1 text-xs text-amber-100/80">
                  {item.pours.length > 0
                    ? item.pours
                        .map((p) => `${Math.round((p.amountMl / 180) * 100)}% ${p.name}`)
                        .join(' + ')
                    : 'Empty glass'}
                  {item.iceCubes > 0 ? ` + ${item.iceCubes} ice` : ''}
                  {item.lemonTiming !== 'none' ? ` (${item.lemonTiming})` : ''}
                </p>
                <p className="mt-1.5 text-xs italic text-amber-50/95">
                  &ldquo;{item.aiCommentary}&rdquo;
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
