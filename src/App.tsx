import { useEffect, useState } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { AITeacherView } from "./components/AITeacherView";
import { DashboardView } from "./components/DashboardView";
import { DiagnosticModal } from "./components/DiagnosticModal";
import { LearningPathView } from "./components/LearningPathView";
import { PracticeView } from "./components/PracticeView";
import { ProgressView } from "./components/ProgressView";
import { RevisionView } from "./components/RevisionView";
import { SettingsView } from "./components/SettingsView";
import { Sidebar } from "./components/Sidebar";
import { UnitLessonView } from "./components/UnitLessonView";
import { UnitsCatalogView } from "./components/UnitsCatalogView";
import {
  computeNextReviewIso,
  createDefaultState,
  getOrCreateUnitProgress,
  getTodayKey,
  isReviewDue,
  loadAppState,
  loadLessonCache,
  removeLessonCache,
  saveAppState,
  saveLessonToCache,
} from "./lib/storage";
import { BUILTIN_LESSONS } from "./data/lessons";
import {
  AppSettings,
  AppState,
  ChatMessage,
  DiagnosticResult,
  Exercise,
  NavSection,
  UnitLessonData,
} from "./types";

export default function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [cachedLessons, setCachedLessons] = useState<Record<number, UnitLessonData>>(() =>
    loadLessonCache()
  );

  const [section, setSection] = useState<NavSection>("dashboard");
  const [viewingUnitNumber, setViewingUnitNumber] = useState<number | null>(null);
  const [diagnosticOpen, setDiagnosticOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aiInitialPrompt, setAiInitialPrompt] = useState<string | null>(null);

  // Persist app state
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sync Tailwind v4 .dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.settings.theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [state.settings.theme]);

  // Real study time tracker (increments 1 minute every 60 seconds while tab is visible)
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === "visible") {
        const key = getTodayKey();
        setState((prev) => {
          const existing = prev.studyLogs[key] || {
            date: key,
            minutes: 0,
            exercisesSolved: 0,
            testsTaken: 0,
          };
          return {
            ...prev,
            studyLogs: {
              ...prev.studyLogs,
              [key]: { ...existing, minutes: existing.minutes + 1 },
            },
          };
        });
      }
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const masteredCount = Object.values(state.unitProgress).filter((p) => p.mastered).length;
  const dueReviewCount = Object.values(state.unitProgress).filter((p) => isReviewDue(p)).length;

  const handleNavigate = (next: NavSection) => {
    setViewingUnitNumber(null);
    setSection(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenUnit = (unitNumber: number) => {
    const clamped = Math.min(Math.max(unitNumber, 1), 145);
    setViewingUnitNumber(clamped);
    setSection("units");
    setState((prev) => ({
      ...prev,
      activeUnitNumber: clamped,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === "dark" ? "light" : "dark",
      },
    }));
  };

  const handleUpdateSettings = (partial: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...partial },
    }));
  };

  const handleSaveCachedLesson = (lesson: UnitLessonData) => {
    saveLessonToCache(lesson);
    setCachedLessons((prev) => ({ ...prev, [lesson.unitNumber]: lesson }));
  };

  const handleCompleteDiagnostic = (result: DiagnosticResult) => {
    setState((prev) => ({
      ...prev,
      diagnostic: result,
      activeUnitNumber: result.recommendedStartUnit,
    }));
    setDiagnosticOpen(false);
    setViewingUnitNumber(null);
    setSection("learning-path");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleFoundationDone = (id: string) => {
    setState((prev) => {
      const exists = prev.foundationCompleted.includes(id);
      return {
        ...prev,
        foundationCompleted: exists
          ? prev.foundationCompleted.filter((x) => x !== id)
          : [...prev.foundationCompleted, id],
      };
    });
  };

  const handleMarkSectionRead = (unitNumber: number, sectionId: string) => {
    setState((prev) => {
      const prog = getOrCreateUnitProgress(prev.unitProgress, unitNumber);
      const nextRead = prog.sectionsRead.includes(sectionId)
        ? prog.sectionsRead
        : [...prog.sectionsRead, sectionId];
      const allRead = nextRead.length >= 8;
      return {
        ...prev,
        unitProgress: {
          ...prev.unitProgress,
          [unitNumber]: {
            ...prog,
            sectionsRead: nextRead,
            lessonCompleted: prog.lessonCompleted || allRead,
            lastStudiedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleCompleteLesson = (unitNumber: number) => {
    setState((prev) => {
      const prog = getOrCreateUnitProgress(prev.unitProgress, unitNumber);
      return {
        ...prev,
        unitProgress: {
          ...prev.unitProgress,
          [unitNumber]: {
            ...prog,
            sectionsRead: ["A", "B", "C", "D", "E", "F", "G", "H"],
            lessonCompleted: true,
            lastStudiedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleRecordExercise = (
    unitNumber: number,
    exercise: Exercise,
    userAnswer: string,
    correct: boolean
  ) => {
    const lesson = BUILTIN_LESSONS[unitNumber] || cachedLessons[unitNumber];
    const today = getTodayKey();

    setState((prev) => {
      const prog = getOrCreateUnitProgress(prev.unitProgress, unitNumber);
      const existingResult = prog.exerciseResults[exercise.id];
      const nextExerciseResults = {
        ...prog.exerciseResults,
        [exercise.id]: {
          correct,
          userAnswer,
          attempts: (existingResult?.attempts || 0) + 1,
        },
      };

      // Check completion of Easy/Medium/Hard exercise tiers
      let basicCompleted = prog.basicCompleted;
      let intermediateCompleted = prog.intermediateCompleted;
      let advancedCompleted = prog.advancedCompleted;
      if (lesson) {
        const easyIds = lesson.exercises.filter((e) => e.difficulty === "easy").map((e) => e.id);
        const medIds = lesson.exercises.filter((e) => e.difficulty === "medium").map((e) => e.id);
        const hardIds = lesson.exercises.filter((e) => e.difficulty === "hard").map((e) => e.id);
        if (easyIds.length > 0 && easyIds.every((id) => nextExerciseResults[id])) basicCompleted = true;
        if (medIds.length > 0 && medIds.every((id) => nextExerciseResults[id])) intermediateCompleted = true;
        if (hardIds.length > 0 && hardIds.every((id) => nextExerciseResults[id])) advancedCompleted = true;
      }

      const nextMistakes = !correct
        ? [
            {
              id: `err-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
              unitNumber,
              exerciseId: exercise.id,
              promptUz: exercise.promptUz,
              sentence: exercise.sentence,
              userAnswer,
              correctAnswer: exercise.correctAnswer,
              ruleUz: exercise.ruleUz,
              timestamp: new Date().toISOString(),
            },
            ...prev.mistakes.slice(0, 99),
          ]
        : prev.mistakes;

      const todayLog = prev.studyLogs[today] || {
        date: today,
        minutes: 0,
        exercisesSolved: 0,
        testsTaken: 0,
      };

      return {
        ...prev,
        unitProgress: {
          ...prev.unitProgress,
          [unitNumber]: {
            ...prog,
            exerciseResults: nextExerciseResults,
            basicCompleted,
            intermediateCompleted,
            advancedCompleted,
            lastStudiedAt: new Date().toISOString(),
          },
        },
        mistakes: nextMistakes,
        studyLogs: {
          ...prev.studyLogs,
          [today]: { ...todayLog, exercisesSolved: todayLog.exercisesSolved + 1 },
        },
      };
    });
  };

  const handleCompleteTest = (unitNumber: number, scorePct: number) => {
    const today = getTodayKey();
    setState((prev) => {
      const prog = getOrCreateUnitProgress(prev.unitProgress, unitNumber);
      const passed = scorePct >= 85;
      const best = prog.bestTestScore === null ? scorePct : Math.max(prog.bestTestScore, scorePct);
      const newlyMastered = passed && !prog.mastered;

      const todayLog = prev.studyLogs[today] || {
        date: today,
        minutes: 0,
        exercisesSolved: 0,
        testsTaken: 0,
      };

      return {
        ...prev,
        unitProgress: {
          ...prev.unitProgress,
          [unitNumber]: {
            ...prog,
            lastTestScore: scorePct,
            bestTestScore: best,
            testAttempts: prog.testAttempts + 1,
            mastered: prog.mastered || passed,
            masteredAt: newlyMastered ? new Date().toISOString() : prog.masteredAt,
            srStep: newlyMastered ? 0 : prog.srStep,
            nextReviewAt: newlyMastered
              ? computeNextReviewIso(0)
              : !passed && prog.mastered
              ? computeNextReviewIso(0)
              : prog.nextReviewAt,
            lastStudiedAt: new Date().toISOString(),
          },
        },
        studyLogs: {
          ...prev.studyLogs,
          [today]: { ...todayLog, testsTaken: todayLog.testsTaken + 1 },
        },
      };
    });
  };

  const handleCompleteSpacedReview = (unitNumber: number, passed: boolean) => {
    setState((prev) => {
      const prog = getOrCreateUnitProgress(prev.unitProgress, unitNumber);
      // If passed -> advance interval (0->1->2->3->4); if mistakes -> shorten back to 0 (1 day)
      const nextStep = passed ? Math.min(prog.srStep + 1, 4) : 0;
      return {
        ...prev,
        unitProgress: {
          ...prev.unitProgress,
          [unitNumber]: {
            ...prog,
            srStep: nextStep,
            nextReviewAt: computeNextReviewIso(nextStep),
            reviewCount: prog.reviewCount + 1,
            lastStudiedAt: new Date().toISOString(),
          },
        },
      };
    });
  };

  const handleRecordRevisionResult = (title: string, score: number, total: number) => {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    setState((prev) => ({
      ...prev,
      revisionHistory: [
        {
          id: `rev-${Date.now()}`,
          title,
          score,
          total,
          percentage: pct,
          completedAt: new Date().toISOString(),
        },
        ...prev.revisionHistory.slice(0, 49),
      ],
    }));
  };

  const handleAskAITeacher = (unitNumber: number, prompt?: string) => {
    setState((prev) => ({ ...prev, activeUnitNumber: unitNumber }));
    if (prompt) setAiInitialPrompt(prompt);
    setViewingUnitNumber(null);
    setSection("ai-teacher");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAppendTutorMessages = (msgs: ChatMessage[]) => {
    setState((prev) => ({
      ...prev,
      tutorHistory: [...prev.tutorHistory, ...msgs],
    }));
  };

  const handleLogPracticeMinute = () => {
    const key = getTodayKey();
    setState((prev) => {
      const existing = prev.studyLogs[key] || {
        date: key,
        minutes: 0,
        exercisesSolved: 0,
        testsTaken: 0,
      };
      return {
        ...prev,
        studyLogs: {
          ...prev.studyLogs,
          [key]: { ...existing, exercisesSolved: existing.exercisesSolved + 1 },
        },
      };
    });
  };

  const handleClearLessonCache = () => {
    removeLessonCache();
    setCachedLessons({});
  };

  const handleResetAll = () => {
    removeLessonCache();
    setCachedLessons({});
    setState(createDefaultState());
    setViewingUnitNumber(null);
    setSection("dashboard");
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100">
      <Sidebar
        activeSection={section}
        onSelect={handleNavigate}
        masteredCount={masteredCount}
        dueReviewCount={dueReviewCount}
        theme={state.settings.theme}
        onToggleTheme={handleToggleTheme}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Compact Header */}
      <header className="lg:hidden sticky top-0 z-20 flex items-center justify-between gap-4 px-4 py-3 bg-white/95 dark:bg-[#0F172A]/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <button
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open menu"
          className="p-2 -ml-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        <button
          onClick={() => handleNavigate("dashboard")}
          className="font-display text-base font-semibold text-slate-900 dark:text-slate-100 whitespace-nowrap"
        >
          Grammar Academy
        </button>

        <button
          onClick={handleToggleTheme}
          aria-label="Toggle color theme"
          className="p-2 -mr-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          {state.settings.theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>
      </header>

      {/* Main Content */}
      <main className="lg:pl-64 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {viewingUnitNumber !== null ? (
            <UnitLessonView
              unitNumber={viewingUnitNumber}
              state={state}
              cachedLessons={cachedLessons}
              onSaveCachedLesson={handleSaveCachedLesson}
              onMarkSectionRead={handleMarkSectionRead}
              onCompleteLesson={handleCompleteLesson}
              onRecordExercise={handleRecordExercise}
              onCompleteTest={handleCompleteTest}
              onOpenUnit={handleOpenUnit}
              onAskAITeacher={handleAskAITeacher}
              onBackToCatalog={() => {
                setViewingUnitNumber(null);
                setSection("units");
              }}
            />
          ) : section === "dashboard" ? (
            <DashboardView
              state={state}
              onOpenUnit={handleOpenUnit}
              onStartDiagnostic={() => setDiagnosticOpen(true)}
              onNavigate={handleNavigate}
            />
          ) : section === "learning-path" ? (
            <LearningPathView
              state={state}
              onOpenUnit={handleOpenUnit}
              onStartDiagnostic={() => setDiagnosticOpen(true)}
              onToggleFoundationDone={handleToggleFoundationDone}
            />
          ) : section === "units" ? (
            <UnitsCatalogView
              state={state}
              cachedLessons={cachedLessons}
              onOpenUnit={handleOpenUnit}
            />
          ) : section === "practice" ? (
            <PracticeView
              activeUnitNumber={state.activeUnitNumber}
              onLogPracticeMinute={handleLogPracticeMinute}
            />
          ) : section === "revision" ? (
            <RevisionView
              state={state}
              onCompleteSpacedReview={handleCompleteSpacedReview}
              onRecordRevisionResult={handleRecordRevisionResult}
              onOpenUnit={handleOpenUnit}
            />
          ) : section === "ai-teacher" ? (
            <AITeacherView
              state={state}
              initialPrompt={aiInitialPrompt}
              onClearInitialPrompt={() => setAiInitialPrompt(null)}
              onAppendMessages={handleAppendTutorMessages}
              onClearHistory={() => setState((p) => ({ ...p, tutorHistory: [] }))}
            />
          ) : section === "progress" ? (
            <ProgressView state={state} onOpenUnit={handleOpenUnit} />
          ) : (
            <SettingsView
              state={state}
              cachedLessonCount={Object.keys(cachedLessons).length}
              onUpdateSettings={handleUpdateSettings}
              onImportState={(imported) => setState(imported)}
              onClearLessonCache={handleClearLessonCache}
              onResetAll={handleResetAll}
            />
          )}
        </div>
      </main>

      {diagnosticOpen && (
        <DiagnosticModal
          onComplete={handleCompleteDiagnostic}
          onClose={() => setDiagnosticOpen(false)}
        />
      )}
    </div>
  );
}
