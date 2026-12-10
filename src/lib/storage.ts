export interface BinaNusaProgress {
  userName: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedActivities: Record<string, string[]>; // roomSlug -> array of componentId / regionId
  quizScores: Record<string, number>;
  unlockedBadges: string[];
}

const STORAGE_KEY = 'bina_nusa_visual_progress_v1';

const DEFAULT_PROGRESS: BinaNusaProgress = {
  userName: 'Pelajar Nusantara',
  xp: 50,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  completedActivities: {},
  quizScores: {},
  unlockedBadges: ['perintis-nusantara'],
};

export function getProgress(): BinaNusaProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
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
  activityId: string,
  xpReward = 30
): BinaNusaProgress {
  const current = getProgress();
  const existing = current.completedActivities[roomSlug] || [];
  if (existing.includes(activityId)) return current;

  const updated: BinaNusaProgress = {
    ...current,
    xp: current.xp + xpReward,
    completedActivities: {
      ...current.completedActivities,
      [roomSlug]: [...existing, activityId],
    },
  };
  saveProgress(updated);
  return updated;
}

export function setUserName(name: string): BinaNusaProgress {
  const current = getProgress();
  const updated = { ...current, userName: name.trim() || 'Pelajar Nusantara' };
  saveProgress(updated);
  return updated;
}
