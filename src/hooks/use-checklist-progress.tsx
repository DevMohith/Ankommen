import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

import { checklistData } from '@/data/checklist-data';

const STORAGE_KEY = '@ankommen/checked-items-v1';

export interface CategoryStats {
  done: number;
  total: number;
  pct: number;
}

interface ChecklistProgressContextValue {
  isChecked: (itemId: string) => boolean;
  toggleItem: (itemId: string) => void;
  resetProgress: () => void;
  isLoaded: boolean;
  overall: CategoryStats;
  categoryStats: Record<string, CategoryStats>;
}

const ChecklistProgressContext = createContext<ChecklistProgressContextValue | null>(null);

export function ChecklistProgressProvider({ children }: { children: ReactNode }) {
  const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!isMounted || !raw) return;
        const ids: string[] = JSON.parse(raw);
        setCheckedIds(new Set(ids));
      })
      .catch(() => {
        // Corrupt or missing storage — start from an empty checklist.
      })
      .finally(() => {
        if (isMounted) setIsLoaded(true);
      });
    return () => {
      isMounted = false;
    };
  }, []);

  function persist(next: Set<string>) {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(next))).catch(() => {});
  }

  function toggleItem(itemId: string) {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(itemId)) next.delete(itemId);
      else next.add(itemId);
      persist(next);
      return next;
    });
  }

  function resetProgress() {
    setCheckedIds(new Set());
    persist(new Set());
  }

  function isChecked(itemId: string) {
    return checkedIds.has(itemId);
  }

  const { overall, categoryStats } = useMemo(() => {
    const stats: Record<string, CategoryStats> = {};
    let totalDone = 0;
    let totalAll = 0;

    for (const category of checklistData) {
      const total = category.items.length;
      const done = category.items.filter((item) => checkedIds.has(item.id)).length;
      stats[category.id] = { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
      totalDone += done;
      totalAll += total;
    }

    return {
      overall: { done: totalDone, total: totalAll, pct: totalAll ? Math.round((totalDone / totalAll) * 100) : 0 },
      categoryStats: stats,
    };
  }, [checkedIds]);

  const value: ChecklistProgressContextValue = {
    isChecked,
    toggleItem,
    resetProgress,
    isLoaded,
    overall,
    categoryStats,
  };

  return <ChecklistProgressContext.Provider value={value}>{children}</ChecklistProgressContext.Provider>;
}

export function useChecklistProgress() {
  const ctx = useContext(ChecklistProgressContext);
  if (!ctx) throw new Error('useChecklistProgress must be used within a ChecklistProgressProvider');
  return ctx;
}
