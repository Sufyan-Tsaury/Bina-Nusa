export interface BinaNusaProgress {
  completedActivities: Record<string, string[]>; // roomSlug -> array of componentId / regionId
  quizScores: Record<string, number>;
}

const STORAGE_KEY = 'bina_nusa_visual_progress_v1';

const DEFAULT_PROGRESS: BinaNusaProgress = {
  completedActivities: {},
  quizScores: {},
};

export function getProgress(): BinaNusaProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<BinaNusaProgress>;
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PROGRESS;
    return {
      completedActivities: parsed.completedActivities ?? {},
      quizScores: parsed.quizScores ?? {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(next: BinaNusaProgress): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event('bina-nusa-storage'));
}

export function completeRoomActivity(
  roomSlug: string,
  activityId: string
): BinaNusaProgress {
  const current = getProgress();
  const existing = current.completedActivities[roomSlug] || [];
  if (existing.includes(activityId)) return current;

  const updated: BinaNusaProgress = {
    ...current,
    completedActivities: {
      ...current.completedActivities,
      [roomSlug]: [...existing, activityId],
    },
  };
  saveProgress(updated);
  return updated;
}

export function resetProgress(): BinaNusaProgress {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event('bina-nusa-storage'));
  }
  return DEFAULT_PROGRESS;
}