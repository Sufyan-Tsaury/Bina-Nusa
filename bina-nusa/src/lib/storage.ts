export interface BinaNusaProgress {
  userName: string;
  xp: number;
  streakDays: number;
  lastActiveDate: string;
  completedLessons: Record<string, string[]>;
  quizScores: Record<string, number>;
  unlockedBadges: string[];
}

const STORAGE_KEY = 'bina_nusa_progress_v1';

const DEFAULT_PROGRESS: BinaNusaProgress = {
  userName: 'Pelajar Nusantara',
  xp: 0,
  streakDays: 1,
  lastActiveDate: new Date().toISOString().slice(0, 10),
  completedLessons: {
    'dasar-ai-pemula': ['l1', 'l2', 'l3'],
    'coding-python-pertama': ['l1'],
    'aman-di-dunia-maya': ['l1', 'l2', 'l3', 'l4', 'l5'],
    'bercerita-video-pendek': ['l1', 'l2', 'l3', 'l4'],
  },
  quizScores: {
    'aman-di-dunia-maya': 100,
    'bercerita-video-pendek': 90,
  },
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

export function completeLesson(courseSlug: string, lessonId: string, xpReward = 25): BinaNusaProgress {
  const current = getProgress();
  const existing = current.completedLessons[courseSlug] || [];
  if (existing.includes(lessonId)) return current;

  const updated: BinaNusaProgress = {
    ...current,
    xp: current.xp + xpReward,
    completedLessons: {
      ...current.completedLessons,
      [courseSlug]: [...existing, lessonId],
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
