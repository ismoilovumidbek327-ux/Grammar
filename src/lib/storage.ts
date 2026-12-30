import { AppState, UnitLessonData, UnitProgress } from "../types";

const STATE_KEY = "ega_state_v1";
const LESSON_CACHE_KEY = "ega_lesson_cache_v1";

export const SR_INTERVALS_DAYS = [1, 3, 7, 14, 30];

export function getTodayKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function createDefaultState(): AppState {
  return {
    settings: {
      theme: "light",
      learnerName: "O‘quvchi",
      dailyGoalMinutes: 25,
      autoAdvanceHint: true,
    },
    diagnostic: null,
    unitProgress: {},
    foundationCompleted: [],
    mistakes: [],
    studyLogs: {},
    tutorHistory: [],
    activeUnitNumber: 1,
    revisionHistory: [],
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STATE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const defaults = createDefaultState();
    return {
      ...defaults,
      ...parsed,
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
      unitProgress: parsed.unitProgress || {},
      foundationCompleted: parsed.foundationCompleted || [],
      mistakes: parsed.mistakes || [],
      studyLogs: parsed.studyLogs || {},
      tutorHistory: parsed.tutorHistory || [],
      revisionHistory: parsed.revisionHistory || [],
    };
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STATE_KEY, JSON.stringify(state));
  } catch {
    // Storage quota guard
  }
}

export function loadLessonCache(): Record<number, UnitLessonData> {
  try {
    const raw = localStorage.getItem(LESSON_CACHE_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, UnitLessonData>;
  } catch {
    return {};
  }
}

export function saveLessonToCache(lesson: UnitLessonData): void {
  try {
    const existing = loadLessonCache();
    existing[lesson.unitNumber] = { ...lesson, source: "ai-cached" };
    localStorage.setItem(LESSON_CACHE_KEY, JSON.stringify(existing));
  } catch {
    // Ignore storage quota overflow
  }
}

export function removeLessonCache(): void {
  try {
    localStorage.removeItem(LESSON_CACHE_KEY);
  } catch {
    // ignore
  }
}

export function getOrCreateUnitProgress(
  map: Record<number, UnitProgress>,
  unitNumber: number
): UnitProgress {
  if (map[unitNumber]) return map[unitNumber];
  return {
    unitNumber,
    sectionsRead: [],
    lessonCompleted: false,
    basicCompleted: false,
    intermediateCompleted: false,
    advancedCompleted: false,
    bestTestScore: null,
    lastTestScore: null,
    testAttempts: 0,
    exerciseResults: {},
    mastered: false,
    masteredAt: null,
    lastStudiedAt: new Date().toISOString(),
    srStep: 0,
    nextReviewAt: null,
    reviewCount: 0,
  };
}

export function computeNextReviewIso(srStep: number): string {
  const days = SR_INTERVALS_DAYS[Math.min(Math.max(srStep, 0), SR_INTERVALS_DAYS.length - 1)];
  const next = new Date();
  next.setDate(next.getDate() + days);
  return next.toISOString();
}

export function isReviewDue(progress: UnitProgress): boolean {
  if (!progress.nextReviewAt) return false;
  return new Date(progress.nextReviewAt).getTime() <= Date.now();
}

export function getUnitStatus(progress?: UnitProgress): "mastered" | "in_progress" | "not_started" {
  if (!progress) return "not_started";
  if (progress.mastered) return "mastered";
  if (
    progress.sectionsRead.length > 0 ||
    progress.lessonCompleted ||
    Object.keys(progress.exerciseResults).length > 0 ||
    progress.testAttempts > 0
  ) {
    return "in_progress";
  }
  return "not_started";
}

export function getWeakUnits(state: AppState): number[] {
  const unitMistakeCounts: Record<number, number> = {};
  for (const m of state.mistakes) {
    unitMistakeCounts[m.unitNumber] = (unitMistakeCounts[m.unitNumber] || 0) + 1;
  }
  const scored: { unit: number; score: number }[] = [];
  for (const [key, prog] of Object.entries(state.unitProgress)) {
    const num = Number(key);
    if (prog.lastTestScore !== null && prog.lastTestScore < 85) {
      scored.push({ unit: num, score: 100 - prog.lastTestScore + (unitMistakeCounts[num] || 0) * 5 });
    } else if ((unitMistakeCounts[num] || 0) >= 2 && !prog.mastered) {
      scored.push({ unit: num, score: (unitMistakeCounts[num] || 0) * 10 });
    }
  }
  scored.sort((a, b) => b.score - a.score);
  return scored.map((s) => s.unit);
}

export function getStrongUnits(state: AppState): number[] {
  return Object.values(state.unitProgress)
    .filter((p) => p.mastered || (p.bestTestScore !== null && p.bestTestScore >= 85))
    .sort((a, b) => (b.bestTestScore || 0) - (a.bestTestScore || 0))
    .map((p) => p.unitNumber);
}

export function exportProgressJson(state: AppState): string {
  return JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      version: 1,
      state,
    },
    null,
    2
  );
}
