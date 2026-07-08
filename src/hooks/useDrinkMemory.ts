import { useCallback, useEffect, useState } from 'react';
import { MAX_MEMORY_ITEMS, STORAGE_KEYS } from '../config/aiConfig';
import type { DrinkMemoryEntry } from '../types/game';

function loadInitialMemory(): DrinkMemoryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEYS.memory);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as DrinkMemoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function useDrinkMemory() {
  const [history, setHistory] = useState<DrinkMemoryEntry[]>(loadInitialMemory);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.memory, JSON.stringify(history));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [history]);

  const recordDrink = useCallback((entry: Omit<DrinkMemoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: DrinkMemoryEntry = {
      ...entry,
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: Date.now(),
    };
    setHistory((prev) => [newEntry, ...prev].slice(0, MAX_MEMORY_ITEMS));
    return newEntry;
  }, []);

  const updateLatestCommentary = useCallback((id: string, commentary: string) => {
    setHistory((prev) =>
      prev.map((item) => (item.id === id ? { ...item, aiCommentary: commentary } : item))
    );
  }, []);

  const clearMemory = useCallback(() => {
    setHistory([]);
  }, []);

  return {
    history,
    recordDrink,
    updateLatestCommentary,
    clearMemory,
  };
}
