import { useState } from 'react';
import { ApiKeyModal } from './components/ApiKeyModal';
import { BarBackdrop } from './components/BarBackdrop';
import { BottleShelf } from './components/BottleShelf';
import { ControlPanel } from './components/ControlPanel';
import { CounterProps } from './components/CounterProps';
import { MemoryDrawer } from './components/MemoryDrawer';
import { MiguelCharacter } from './components/MiguelCharacter';
import { resolveConfiguredApiKey } from './engine/openRouterService';
import { barAudio } from './engine/soundEffects';
import { useBartenderGame } from './hooks/useBartenderGame';
import { useDrinkMemory } from './hooks/useDrinkMemory';

export function App() {
  const { history, recordDrink, updateLatestCommentary, clearMemory } = useDrinkMemory();
  const game = useBartenderGame({
    history,
    recordDrink,
    updateLatestCommentary,
  });

  const [showKeyModal, setShowKeyModal] = useState(false);
  const [showMemory, setShowMemory] = useState(false);
  const [muted, setMuted] = useState(false);
  const [hasKey, setHasKey] = useState(() => Boolean(resolveConfiguredApiKey()));

  const toggleMute = () => {
    const next = !muted;
    barAudio.muted = next;
    setMuted(next);
  };

  const canInteractShelf = game.phase === 'idle' || game.phase === 'ready_to_serve';
  const isExploding =
    game.phase === 'reaction' && game.evaluation?.reaction === 'shaker_explosion';

  return (
    <div className="flex w-full max-w-[1000px] flex-col items-center">
      {/* Compact Header Strip */}
      <div className="mb-2 flex w-full flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2.5">
          <h1
            className="m-0 text-2xl sm:text-[28px] tracking-wider text-[#FFE270] drop-shadow-[0_2px_2px_#000]"
            style={{ fontFamily: 'Bangers, cursive' }}
          >
            BARTENDER: THE RIGHT MIX
          </h1>
          <span className="rounded-full border border-amber-400/40 bg-red-950/80 px-2.5 py-0.5 text-[11px] font-bold text-amber-200">
            AI Edition
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleMute}
            className="cursor-pointer rounded-lg border border-amber-400/30 bg-[#2A090D] px-2.5 py-1 text-xs font-bold text-amber-100 hover:bg-[#3E0E14]"
          >
            {muted ? '🔇 Muted' : '🔊 Sound'}
          </button>
          <button
            type="button"
            onClick={() => setShowMemory(true)}
            className="cursor-pointer rounded-lg border border-amber-400/30 bg-[#2A090D] px-2.5 py-1 text-xs font-bold text-amber-100 hover:bg-[#3E0E14]"
          >
            🧠 Memory ({history.length})
          </button>
          <button
            type="button"
            onClick={() => setShowKeyModal(true)}
            className={`cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-bold ${
              hasKey
                ? 'border-emerald-400/50 bg-emerald-950/70 text-emerald-200 hover:bg-emerald-900/70'
                : 'border-amber-400/60 bg-amber-950/70 text-amber-200 hover:bg-amber-900/70'
            }`}
          >
            {hasKey ? '🔑 OpenRouter AI Ready' : '🔑 Set Free OpenRouter Key'}
          </button>
        </div>
      </div>

      {/* Main Game Frame matching 4:3 Flash aspect ratio */}
      <div
        className={`relative w-full overflow-hidden rounded-xl border-[4px] border-[#291504] bg-[#3C050B] shadow-[0_14px_45px_rgba(0,0,0,0.75)] ${
          isExploding ? 'anim-stage-shake' : ''
        }`}
      >
        {/* Top Bar Scene Stage */}
        <div className="relative h-[470px] sm:h-[530px] w-full overflow-hidden">
          <BarBackdrop />

          <BottleShelf
            selectedBottleId={game.selectedBottleId}
            disabled={!canInteractShelf}
            onSelectBottle={game.selectBottle}
          />

          <MiguelCharacter
            phase={game.phase}
            selectedBottleId={game.selectedBottleId}
            reaction={game.evaluation?.reaction ?? null}
            totalMl={game.totalMl}
            blendedColor={game.blendedColor}
            iceCubes={game.iceCubes}
            lemonTiming={game.lemonTiming}
            shakeProgress={game.shakeProgress}
          />

          <CounterProps
            iceCubes={game.iceCubes}
            shakeProgress={game.shakeProgress}
            disabled={!canInteractShelf}
            onAddIce={game.addIce}
            onAddLemon={game.addLemon}
          />

          {/* Floating Speech Bubble during Reaction */}
          {game.phase === 'reaction' && game.evaluation && (
            <div className="pointer-events-none absolute left-4 top-4 z-40 max-w-[360px] rounded-xl border-[3px] border-[#1E1103] bg-[#FFF8DC] px-3.5 py-2.5 text-[#1E1103] shadow-xl">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#9A121C]">
                {game.evaluation.headline}
              </div>
              <p className="m-0 mt-0.5 text-[13px] font-bold leading-snug">
                {game.isLoadingAI ? 'Tasting...' : game.aiReview?.commentary}
              </p>
            </div>
          )}
        </div>

        {/* Bottom Ornate Control Panel + Silhouette Glass Gauge / Review Plaque */}
        <ControlPanel
          phase={game.phase}
          selectedBottleId={game.selectedBottleId}
          pours={game.pours}
          totalMl={game.totalMl}
          blendedColor={game.blendedColor}
          iceCubes={game.iceCubes}
          lemonTiming={game.lemonTiming}
          shakeProgress={game.shakeProgress}
          evaluation={game.evaluation}
          aiReview={game.aiReview}
          isLoadingAI={game.isLoadingAI}
          onStartPour={game.startPouring}
          onStopPour={game.stopPouring}
          onStartShake={game.startShaking}
          onStopShake={game.stopShaking}
          onServe={game.serveDrink}
          onReset={game.resetRound}
        />
      </div>

      <p className="mt-2.5 text-center text-xs text-amber-200/65">
        Pick a bottle &rarr; hold <strong>POUR</strong> (lifts away on release) &rarr; hold <strong>SHAKE</strong> (stop before it blows!) &rarr; <strong>SERVE</strong> to see 20+ wild reactions.
      </p>

      <ApiKeyModal
        open={showKeyModal}
        onClose={() => setShowKeyModal(false)}
        onSaved={() => setHasKey(Boolean(resolveConfiguredApiKey()))}
      />

      <MemoryDrawer
        open={showMemory}
        history={history}
        onClose={() => setShowMemory(false)}
        onClear={clearMemory}
      />
    </div>
  );
}

export default App;
