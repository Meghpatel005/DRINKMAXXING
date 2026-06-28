import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  EXPLOSION_SHAKE_THRESHOLD,
  MAX_ICE_CUBES,
  MAX_SHAKER_ML,
  POUR_RATE_ML_PER_SEC,
  SHAKE_RATE_PER_SEC,
} from '../config/aiConfig';
import { INGREDIENT_BY_ID } from '../config/ingredients';
import { generateMiguelAIReview } from '../engine/openRouterService';
import { blendLiquidColor, evaluateCocktail } from '../engine/scoring';
import { barAudio } from '../engine/soundEffects';
import type {
  AIReviewResult,
  CocktailEvaluation,
  DrinkMemoryEntry,
  GamePhase,
  PourEntry,
} from '../types/game';

interface UseBartenderGameOptions {
  history: DrinkMemoryEntry[];
  recordDrink: (entry: Omit<DrinkMemoryEntry, 'id' | 'timestamp'>) => DrinkMemoryEntry;
  updateLatestCommentary: (id: string, commentary: string) => void;
}

export function useBartenderGame({
  history,
  recordDrink,
  updateLatestCommentary,
}: UseBartenderGameOptions) {
  const [phase, setPhase] = useState<GamePhase>('idle');
  const [selectedBottleId, setSelectedBottleId] = useState<string | null>(null);
  const [pours, setPours] = useState<PourEntry[]>([]);
  const [iceCubes, setIceCubes] = useState(0);
  const [lemonTiming, setLemonTiming] = useState<'none' | 'in_shaker' | 'garnish'>('none');
  const [shakeProgress, setShakeProgress] = useState(0);
  const [evaluation, setEvaluation] = useState<CocktailEvaluation | null>(null);
  const [aiReview, setAiReview] = useState<AIReviewResult | null>(null);
  const [isLoadingAI, setIsLoadingAI] = useState(false);

  const pourRafRef = useRef<number | null>(null);
  const shakeRafRef = useRef<number | null>(null);
  const lastPourFrameRef = useRef<number>(0);
  const lastShakeFrameRef = useRef<number>(0);
  const sequenceTimersRef = useRef<number[]>([]);

  const poursRef = useRef(pours);
  const iceRef = useRef(iceCubes);
  const lemonRef = useRef(lemonTiming);
  const shakeRef = useRef(shakeProgress);
  const historyRef = useRef(history);

  poursRef.current = pours;
  iceRef.current = iceCubes;
  lemonRef.current = lemonTiming;
  shakeRef.current = shakeProgress;
  historyRef.current = history;

  const totalMl = useMemo(
    () => pours.reduce((sum, entry) => sum + entry.amountMl, 0),
    [pours]
  );

  const blendedColor = useMemo(() => blendLiquidColor(pours), [pours]);

  const clearTimers = useCallback(() => {
    for (const id of sequenceTimersRef.current) {
      window.clearTimeout(id);
    }
    sequenceTimersRef.current = [];
  }, []);

  const stopPouring = useCallback(() => {
    if (pourRafRef.current !== null) {
      cancelAnimationFrame(pourRafRef.current);
      pourRafRef.current = null;
    }
    barAudio.stopPourSound();
    setPhase((prev) => {
      if (prev !== 'pouring') return prev;
      return shakeRef.current > 0 ? 'ready_to_serve' : 'idle';
    });
  }, []);

  const stopShaking = useCallback(() => {
    if (shakeRafRef.current !== null) {
      cancelAnimationFrame(shakeRafRef.current);
      shakeRafRef.current = null;
    }
    barAudio.stopShakeLoop();
    setPhase((prev) => (prev === 'shaking' ? 'ready_to_serve' : prev));
  }, []);

  // Guarantee instant release whenever pointer lifts anywhere on screen
  useEffect(() => {
    const handleGlobalRelease = () => {
      stopPouring();
      stopShaking();
    };
    window.addEventListener('pointerup', handleGlobalRelease);
    window.addEventListener('pointercancel', handleGlobalRelease);
    window.addEventListener('blur', handleGlobalRelease);
    return () => {
      window.removeEventListener('pointerup', handleGlobalRelease);
      window.removeEventListener('pointercancel', handleGlobalRelease);
      window.removeEventListener('blur', handleGlobalRelease);
    };
  }, [stopPouring, stopShaking]);

  useEffect(() => {
    return () => {
      stopPouring();
      stopShaking();
      clearTimers();
    };
  }, [stopPouring, stopShaking, clearTimers]);

  const finalizeReaction = useCallback(
    (exploded: boolean) => {
      const evalResult = evaluateCocktail(
        poursRef.current,
        iceRef.current,
        lemonRef.current,
        shakeRef.current,
        exploded
      );
      setEvaluation(evalResult);
      setPhase('reaction');
      barAudio.playReaction(evalResult.reaction);

      const snapshotPours = poursRef.current;
      const snapshotIce = iceRef.current;
      const snapshotLemon = lemonRef.current;
      const snapshotShake = shakeRef.current;
      const priorHistory = historyRef.current;

      const memoryItem = recordDrink({
        pours: snapshotPours,
        iceCubes: snapshotIce,
        lemonTiming: snapshotLemon,
        shakeProgress: snapshotShake,
        score: evalResult.score,
        reaction: evalResult.reaction,
        cocktailTitle: evalResult.cocktailTitle,
        aiCommentary: 'Miguel is tasting...',
      });

      setIsLoadingAI(true);
      void generateMiguelAIReview({
        pours: snapshotPours,
        iceCubes: snapshotIce,
        lemonTiming: snapshotLemon,
        shakeProgress: snapshotShake,
        evaluation: evalResult,
        history: priorHistory,
      }).then((review) => {
        setAiReview(review);
        setIsLoadingAI(false);
        updateLatestCommentary(memoryItem.id, review.commentary);
      });
    },
    [recordDrink, updateLatestCommentary]
  );

  const selectBottle = useCallback(
    (bottleId: string) => {
      if (phase !== 'idle' && phase !== 'ready_to_serve') return;
      barAudio.playClick();
      setSelectedBottleId((prev) => (prev === bottleId ? null : bottleId));
    },
    [phase]
  );

  const startPouring = useCallback(() => {
    if (!selectedBottleId) return;
    if (phase !== 'idle' && phase !== 'ready_to_serve') return;
    if (pourRafRef.current !== null) return;

    const ing = INGREDIENT_BY_ID[selectedBottleId];
    if (!ing) return;

    const currentTotal = poursRef.current.reduce((s, p) => s + p.amountMl, 0);
    if (currentTotal >= MAX_SHAKER_ML - 0.5) return;

    setPhase('pouring');
    barAudio.startPourSound();
    lastPourFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.06, Math.max(0.001, (now - lastPourFrameRef.current) / 1000));
      lastPourFrameRef.current = now;

      let reachedFull = false;
      setPours((prev) => {
        const used = prev.reduce((s, item) => s + item.amountMl, 0);
        const remaining = MAX_SHAKER_ML - used;
        if (remaining <= 0.15) {
          reachedFull = true;
          return prev;
        }
        const delta = Math.min(remaining, POUR_RATE_ML_PER_SEC * dt);
        const idx = prev.findIndex((p) => p.ingredientId === ing.id);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], amountMl: updated[idx].amountMl + delta };
          return updated;
        }
        return [
          ...prev,
          {
            ingredientId: ing.id,
            name: ing.name,
            amountMl: delta,
            liquidColor: ing.liquidColor,
          },
        ];
      });

      if (reachedFull) {
        stopPouring();
        return;
      }
      pourRafRef.current = requestAnimationFrame(step);
    };

    pourRafRef.current = requestAnimationFrame(step);
  }, [phase, selectedBottleId, stopPouring]);

  const startShaking = useCallback(() => {
    if (phase !== 'idle' && phase !== 'ready_to_serve') return;
    if (poursRef.current.length === 0 && iceRef.current === 0) return;
    if (shakeRafRef.current !== null) return;

    setSelectedBottleId(null);
    setPhase('shaking');
    barAudio.startShakeLoop();
    lastShakeFrameRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min(0.06, Math.max(0.001, (now - lastShakeFrameRef.current) / 1000));
      lastShakeFrameRef.current = now;

      const nextShake = shakeRef.current + SHAKE_RATE_PER_SEC * dt;
      shakeRef.current = nextShake;
      setShakeProgress(nextShake);

      if (nextShake >= EXPLOSION_SHAKE_THRESHOLD) {
        if (shakeRafRef.current !== null) {
          cancelAnimationFrame(shakeRafRef.current);
          shakeRafRef.current = null;
        }
        barAudio.stopShakeLoop();
        finalizeReaction(true);
        return;
      }

      shakeRafRef.current = requestAnimationFrame(step);
    };

    shakeRafRef.current = requestAnimationFrame(step);
  }, [finalizeReaction, phase]);

  const addIce = useCallback(() => {
    if (phase !== 'idle' && phase !== 'ready_to_serve') return;
    if (iceRef.current >= MAX_ICE_CUBES) return;
    barAudio.playIceClink();
    setIceCubes((c) => Math.min(MAX_ICE_CUBES, c + 1));
  }, [phase]);

  const addLemon = useCallback(() => {
    if (phase !== 'idle' && phase !== 'ready_to_serve') return;
    barAudio.playClick();
    setLemonTiming((prev) => {
      if (prev === 'garnish') return prev;
      return shakeRef.current > 0.2 ? 'garnish' : 'in_shaker';
    });
  }, [phase]);

  const serveDrink = useCallback(() => {
    if (phase !== 'idle' && phase !== 'ready_to_serve') return;
    if (poursRef.current.length === 0 && iceRef.current === 0) return;

    setSelectedBottleId(null);
    clearTimers();
    setPhase('serving_pour');
    barAudio.startPourSound();

    // 1. Pour from shaker into martini glass (1.6s)
    const t1 = window.setTimeout(() => {
      barAudio.stopPourSound();
      setPhase('tasting_suspense');
    }, 1600);

    // 2. Miguel looks slowly left & right, then takes a sip from the martini glass (2.6s)
    const t2 = window.setTimeout(() => {
      setPhase('tasting_gulp');
      barAudio.playGulp();
    }, 4200);

    // 3. Dramatic reaction / death triggers after sip (1.3s)
    const t3 = window.setTimeout(() => {
      finalizeReaction(false);
    }, 5500);

    sequenceTimersRef.current.push(t1, t2, t3);
  }, [clearTimers, finalizeReaction, phase]);

  const resetRound = useCallback(() => {
    stopPouring();
    stopShaking();
    clearTimers();
    barAudio.playClick();
    setPhase('idle');
    setSelectedBottleId(null);
    setPours([]);
    setIceCubes(0);
    setLemonTiming('none');
    shakeRef.current = 0;
    setShakeProgress(0);
    setEvaluation(null);
    setAiReview(null);
    setIsLoadingAI(false);
  }, [clearTimers, stopPouring, stopShaking]);

  return {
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
    selectBottle,
    startPouring,
    stopPouring,
    startShaking,
    stopShaking,
    addIce,
    addLemon,
    serveDrink,
    resetRound,
  };
}
