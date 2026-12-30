import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Loader2,
  MessageSquare,
  RefreshCw,
  Sparkles,
  Target,
} from "lucide-react";
import { BUILTIN_LESSONS } from "../data/lessons";
import { MODULES, UNIT_MAP } from "../data/syllabus";
import { generateExercisesApi, generateUnitLessonApi } from "../lib/api";
import { checkSimpleAnswer } from "../lib/grading";
import { AppState, Difficulty, Exercise, UnitLessonData } from "../types";
import { ExerciseCard } from "./ExerciseCard";

interface UnitLessonViewProps {
  unitNumber: number;
  state: AppState;
  cachedLessons: Record<number, UnitLessonData>;
  onSaveCachedLesson: (lesson: UnitLessonData) => void;
  onMarkSectionRead: (unitNumber: number, sectionId: string) => void;
  onCompleteLesson: (unitNumber: number) => void;
  onRecordExercise: (unitNumber: number, exercise: Exercise, userAnswer: string, correct: boolean) => void;
  onCompleteTest: (unitNumber: number, scorePct: number, missedRules: string[]) => void;
  onOpenUnit: (unitNumber: number) => void;
  onAskAITeacher: (unitNumber: number, prompt?: string) => void;
  onBackToCatalog: () => void;
}

const SECTION_KEYS = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

export function UnitLessonView({
  unitNumber,
  state,
  cachedLessons,
  onSaveCachedLesson,
  onMarkSectionRead,
  onCompleteLesson,
  onRecordExercise,
  onCompleteTest,
  onOpenUnit,
  onAskAITeacher,
  onBackToCatalog,
}: UnitLessonViewProps) {
  const unit = UNIT_MAP[unitNumber] || UNIT_MAP[1];
  const mod = MODULES.find((m) => m.id === unit.moduleId);
  const progress = state.unitProgress[unitNumber];

  const lesson = BUILTIN_LESSONS[unitNumber] || cachedLessons[unitNumber] || null;

  const [tab, setTab] = useState<"lesson" | "exercises" | "test">("lesson");
  const [diffFilter, setDiffFilter] = useState<"all" | Difficulty>("all");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [extraExercises, setExtraExercises] = useState<Exercise[]>([]);
  const [loadingExtra, setLoadingExtra] = useState(false);

  // Interactive example states
  const [ieInputs, setIeInputs] = useState<Record<string, string>>({});
  const [ieChecked, setIeChecked] = useState<Record<string, boolean>>({});

  // Final Unit Test states
  const [testAnswers, setTestAnswers] = useState<Record<string, string>>({});
  const [testSubmitted, setTestSubmitted] = useState(false);
  const [testScorePct, setTestScorePct] = useState<number | null>(null);
  const [missedList, setMissedList] = useState<Exercise[]>([]);

  useEffect(() => {
    setTab("lesson");
    setDiffFilter("all");
    setGenError(null);
    setExtraExercises([]);
    setIeInputs({});
    setIeChecked({});
    setTestAnswers({});
    setTestSubmitted(false);
    setTestScorePct(null);
    setMissedList([]);
  }, [unitNumber]);

  const handleGenerateLesson = async () => {
    setGenerating(true);
    setGenError(null);
    try {
      const relatedTitles = unit.related.map((r) => `Unit ${r}: ${UNIT_MAP[r]?.titleEn || ""}`);
      const generated = await generateUnitLessonApi(unit, mod?.titleEn || "", relatedTitles);
      onSaveCachedLesson(generated);
    } catch (err) {
      setGenError((err as Error).message || "Dars yaratishda xatolik yuz berdi.");
    } finally {
      setGenerating(false);
    }
  };

  const handleGenerateMoreExercises = async () => {
    if (!lesson) return;
    setLoadingExtra(true);
    setGenError(null);
    try {
      const fresh = await generateExercisesApi({
        unitNumber,
        titleEn: unit.titleEn,
        titleUz: unit.titleUz,
        count: 6,
      });
      setExtraExercises((prev) => [...prev, ...fresh]);
    } catch (err) {
      setGenError((err as Error).message || "Qo‘shimcha mashq yaratishda xatolik.");
    } finally {
      setLoadingExtra(false);
    }
  };

  const allExercises = useMemo(() => {
    if (!lesson) return [];
    return [...lesson.exercises, ...extraExercises];
  }, [lesson, extraExercises]);

  const visibleExercises = useMemo(() => {
    if (diffFilter === "all") return allExercises;
    return allExercises.filter((ex) => ex.difficulty === diffFilter);
  }, [allExercises, diffFilter]);

  // Pick up to 10 diverse exercises for the Final Unit Mastery Test (prioritizing MC + fill + error + trans)
  const testQuestions = useMemo(() => {
    if (!lesson) return [];
    return lesson.exercises.slice(0, 10);
  }, [lesson]);

  const handleSubmitTest = () => {
    if (!testQuestions.length) return;
    let right = 0;
    const missed: Exercise[] = [];
    for (const q of testQuestions) {
      const ans = testAnswers[q.id] || "";
      const candidates = [q.correctAnswer, ...(q.acceptedAnswers || [])];
      const ok = candidates.some((c) => checkSimpleAnswer(c, ans));
      if (ok) right += 1;
      else missed.push(q);
    }
    const pct = Math.round((right / testQuestions.length) * 100);
    setTestScorePct(pct);
    setMissedList(missed);
    setTestSubmitted(true);
    onCompleteTest(
      unitNumber,
      pct,
      missed.map((m) => m.ruleUz)
    );
  };

  const readCount = progress?.sectionsRead.length || 0;
  const isLessonReady = Boolean(progress?.lessonCompleted || readCount >= SECTION_KEYS.length);

  const formulaToneClass: Record<string, string> = {
    positive: "bg-emerald-50/70 border-emerald-200 dark:bg-emerald-950/25 dark:border-emerald-900",
    negative: "bg-red-50/70 border-red-200 dark:bg-red-950/25 dark:border-red-900",
    question: "bg-blue-50/70 border-blue-200 dark:bg-blue-950/25 dark:border-blue-900",
    special: "bg-amber-50/70 border-amber-200 dark:bg-amber-950/25 dark:border-amber-900",
  };

  const formulaLabelClass: Record<string, string> = {
    positive: "text-emerald-800 dark:text-emerald-300",
    negative: "text-red-800 dark:text-red-300",
    question: "text-blue-800 dark:text-blue-300",
    special: "text-amber-800 dark:text-amber-300",
  };

  return (
    <div className="space-y-6">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBackToCatalog}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Barcha 145 Unit</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onOpenUnit(Math.max(1, unitNumber - 1))}
            disabled={unitNumber <= 1}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap"
          >
            ← Oldingi Unit
          </button>
          <button
            onClick={() => onOpenUnit(Math.min(145, unitNumber + 1))}
            disabled={unitNumber >= 145}
            className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap"
          >
            Keyingi Unit →
          </button>
        </div>
      </div>

      {/* Unit Header */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono tabular-nums font-medium">Unit {unit.number} / 145</span>
              <span className="mx-2">·</span>
              <span>Module {unit.moduleId}: {mod?.titleEn}</span>
              <span className="mx-2">·</span>
              <span>{unit.cefr}</span>
              {lesson && (
                <>
                  <span className="mx-2">·</span>
                  <span>
                    {lesson.source === "builtin" ? "Tayyor dars" : "AI bilan yaratilgan (keshda)"}
                  </span>
                </>
              )}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {unit.titleEn}
            </h1>
            <p className="text-base font-medium text-blue-700 dark:text-blue-400">
              {unit.titleUz}
            </p>
          </div>

          <button
            onClick={() =>
              onAskAITeacher(
                unitNumber,
                `Unit ${unitNumber} (${unit.titleEn}) mavzusini menga juda sodda o‘zbek tilida, qo‘shimcha hayotiy misollar bilan qayta tushuntirib bering.`
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 self-start"
          >
            <MessageSquare className="w-4 h-4 text-blue-700 dark:text-blue-400" />
            <span>AI O‘qituvchidan so‘rash</span>
          </button>
        </div>

        {/* 5-Step Mastery Tracker */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs">
          {[
            { label: "1. Dars o‘qildi", done: isLessonReady },
            { label: "2. Oson mashqlar", done: Boolean(progress?.basicCompleted) },
            { label: "3. O‘rta mashqlar", done: Boolean(progress?.intermediateCompleted) },
            { label: "4. Qiyin mashqlar", done: Boolean(progress?.advancedCompleted) },
            {
              label: `5. Test 85%+${progress?.bestTestScore !== null && progress?.bestTestScore !== undefined ? ` (${progress.bestTestScore}%)` : ""}`,
              done: Boolean(progress?.mastered),
            },
          ].map((step) => (
            <div
              key={step.label}
              className={`px-3 py-2 rounded-lg border flex items-center gap-1.5 ${
                step.done
                  ? "border-emerald-200 bg-emerald-50/70 text-emerald-800 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-emerald-300 font-medium"
                  : "border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400"
              }`}
            >
              <CheckCircle2
                className={`w-3.5 h-3.5 shrink-0 ${
                  step.done ? "text-emerald-600" : "text-slate-300 dark:text-slate-600"
                }`}
              />
              <span className="truncate">{step.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* If lesson not yet generated */}
      {!lesson ? (
        <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-8 sm:p-10 text-center space-y-5 max-w-2xl mx-auto">
          <div className="space-y-2">
            <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
              Unit {unit.number} · {unit.cefr}
            </div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {unit.titleEn} darsini tayyorlash
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Ushbu mavzu uchun to‘liq 8 qismli o‘zbekcha nazariya, rangli formulalar, 10 ta hayotiy
              misol, qiyosiy jadval, 5 ta keng tarqalgan xato va 20 ta baholanadigan mashq AI
              professor tomonidan yaratilib, qurilmangizda saqlab qo‘yiladi.
            </p>
          </div>

          {genError && (
            <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
              {genError}
            </div>
          )}

          <button
            onClick={handleGenerateLesson}
            disabled={generating}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white text-sm font-medium"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Dars va 20 ta mashq yaratilmoqda... (10–20 soniya)</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>To‘liq darsni yaratish va boshlash</span>
              </>
            )}
          </button>
        </section>
      ) : (
        <>
          {/* Section Switcher */}
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 overflow-x-auto pb-px">
            {[
              { id: "lesson", label: "Nazariya (A–H)" },
              { id: "exercises", label: `Amaliy mashqlar (${allExercises.length})` },
              { id: "test", label: `Yakuniy test (${testQuestions.length})` },
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setTab(t.id as typeof tab)}
                className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  tab === t.id
                    ? "border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-400"
                    : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* LESSON TAB (A–H) */}
          {tab === "lesson" && (
            <div className="space-y-6">
              {/* A. Introduction */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    A. Mavzu bilan tanishtirish
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "A")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("A")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("A") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {lesson.intro.summaryUz}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Nima uchun o‘rganish kerak?
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lesson.intro.whyLearnUz}
                    </p>
                  </div>
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Kundalik hayotda qayerda ishlatiladi?
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {lesson.intro.dailyLifeUseUz}
                    </p>
                  </div>
                </div>
                {lesson.intro.connectedTopicsUz.length > 0 && (
                  <div className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      Bog‘liq mavzular:{" "}
                    </span>
                    {lesson.intro.connectedTopicsUz.join(" · ")}
                  </div>
                )}
              </article>

              {/* B. Full Uzbek Explanation */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    B. O‘zbek tilida to‘liq tushuntirish
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "B")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("B")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("B") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {lesson.explanationSections.map((sec, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0 space-y-2">
                      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {idx + 1}. {sec.questionTitleUz}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line max-w-4xl">
                        {sec.bodyUz}
                      </p>
                      {sec.keyPointUz && (
                        <p className="text-xs font-medium text-blue-700 dark:text-blue-400 bg-blue-50/70 dark:bg-blue-950/30 px-3 py-2 rounded-lg border border-blue-200/70 dark:border-blue-900/70 inline-block">
                          Muhim eslatma: {sec.keyPointUz}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </article>

              {/* C. Visual Grammar Formulas */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    C. Grammatik formulalar
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "C")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("C")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("C") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {lesson.formulas.map((f, idx) => (
                    <div
                      key={idx}
                      className={`rounded-xl border p-5 space-y-3 ${formulaToneClass[f.tone] || formulaToneClass.special}`}
                    >
                      <div className={`text-xs font-semibold ${formulaLabelClass[f.tone] || formulaLabelClass.special}`}>
                        {f.labelEn} · {f.labelUz}
                      </div>
                      <div className="font-mono text-sm font-medium text-slate-900 dark:text-slate-100 bg-white/80 dark:bg-slate-900/80 px-3 py-2 rounded-lg border border-slate-200/70 dark:border-slate-700/70">
                        {f.pattern}
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{f.noteUz}</p>
                      <div className="space-y-2 pt-1">
                        {f.examples.map((ex, i) => (
                          <div key={i} className="text-sm border-t border-slate-200/60 dark:border-slate-700/50 pt-2">
                            <div className="font-medium text-slate-900 dark:text-slate-100">{ex.en}</div>
                            <div className="text-xs text-slate-600 dark:text-slate-400">{ex.uz}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              {/* D. Real-life Examples */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    D. Hayotiy misollar ({lesson.examples.length} ta)
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "D")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("D")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("D") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {lesson.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1"
                    >
                      <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {String(idx + 1).padStart(2, "0")} · {ex.domain}
                      </div>
                      <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {ex.en}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400">{ex.uz}</div>
                    </div>
                  ))}
                </div>
              </article>

              {/* E. Grammar Comparison Table */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    E. {lesson.comparison.titleUz}
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "E")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("E")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("E") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-xs text-slate-500 dark:text-slate-400">
                        <th className="py-2.5 pr-4 font-medium">Jihat</th>
                        <th className="py-2.5 px-4 font-semibold text-blue-700 dark:text-blue-400">
                          {lesson.comparison.leftTitle}
                        </th>
                        <th className="py-2.5 pl-4 font-semibold text-slate-800 dark:text-slate-200">
                          {lesson.comparison.rightTitle}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {lesson.comparison.rows.map((r, i) => (
                        <tr key={i}>
                          <td className="py-3 pr-4 font-medium text-slate-900 dark:text-slate-100 whitespace-nowrap">
                            {r.aspectUz}
                          </td>
                          <td className="py-3 px-4 text-slate-700 dark:text-slate-300">
                            {r.leftContent}
                          </td>
                          <td className="py-3 pl-4 text-slate-700 dark:text-slate-300">
                            {r.rightContent}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
                  {lesson.comparison.wrongVsRight.map((pair, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-1.5 text-xs"
                    >
                      <div className="text-red-700 dark:text-red-400 line-through">{pair.wrong}</div>
                      <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                        {pair.right}
                      </div>
                      <div className="text-slate-500 dark:text-slate-400">{pair.noteUz}</div>
                    </div>
                  ))}
                </div>
              </article>

              {/* F. Common Mistakes */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    F. Keng tarqalgan xatolar ({lesson.commonMistakes.length} ta)
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "F")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("F")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("F") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="space-y-3">
                  {lesson.commonMistakes.map((m, i) => (
                    <div
                      key={i}
                      className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="text-xs text-red-700 dark:text-red-400 font-medium block">
                            Incorrect
                          </span>
                          <span className="text-red-800 dark:text-red-300 line-through">
                            {m.incorrect}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium block">
                            Correct
                          </span>
                          <span className="text-emerald-800 dark:text-emerald-300 font-semibold">
                            {m.correct}
                          </span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong>Nima uchun xato:</strong> {m.whyWrongUz} ·{" "}
                        <strong>Qoida:</strong> {m.ruleUz}
                      </p>
                      <p className="text-xs text-blue-700 dark:text-blue-400">
                        Eslab qolish: {m.memoryTipUz}
                      </p>
                    </div>
                  ))}
                </div>
              </article>

              {/* G. Interactive Examples */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    G. Interaktiv misollar
                  </h2>
                  <button
                    onClick={() => onMarkSectionRead(unitNumber, "G")}
                    className={`text-xs font-medium whitespace-nowrap ${
                      progress?.sectionsRead.includes("G")
                        ? "text-emerald-700 dark:text-emerald-400"
                        : "text-blue-700 dark:text-blue-400 hover:underline"
                    }`}
                  >
                    {progress?.sectionsRead.includes("G") ? "✓ O‘qildi" : "O‘qildi deb belgilash"}
                  </button>
                </div>

                <div className="space-y-4">
                  {lesson.interactiveExamples.map((ie, idx) => {
                    const val = ieInputs[ie.id] || "";
                    const checked = Boolean(ieChecked[ie.id]);
                    const ok = checked && checkSimpleAnswer(ie.answer, val);
                    return (
                      <div
                        key={ie.id}
                        className="p-4 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2.5"
                      >
                        <div className="text-xs text-slate-500 dark:text-slate-400">
                          {idx + 1}. {ie.promptUz}
                        </div>
                        <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {ie.sentence}
                        </div>

                        {ie.options && ie.options.length > 0 ? (
                          <div className="flex flex-wrap gap-2">
                            {ie.options.map((opt) => (
                              <button
                                key={opt}
                                onClick={() => {
                                  setIeInputs((p) => ({ ...p, [ie.id]: opt }));
                                  setIeChecked((p) => ({ ...p, [ie.id]: true }));
                                }}
                                className={`px-3 py-1.5 rounded-lg border text-xs font-medium ${
                                  checked && opt === ie.answer
                                    ? "bg-emerald-50 border-emerald-600 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                                    : checked && val === opt && !ok
                                    ? "bg-red-50 border-red-600 text-red-800 dark:bg-red-950/50 dark:text-red-300"
                                    : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <div className="flex flex-col sm:flex-row gap-2">
                            <input
                              type="text"
                              value={val}
                              onChange={(e) => setIeInputs((p) => ({ ...p, [ie.id]: e.target.value }))}
                              onKeyDown={(e) => {
                                if (e.key === "Enter" && val.trim()) {
                                  setIeChecked((p) => ({ ...p, [ie.id]: true }));
                                }
                              }}
                              placeholder="Javobingizni yozing..."
                              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
                            />
                            <button
                              onClick={() => setIeChecked((p) => ({ ...p, [ie.id]: true }))}
                              disabled={!val.trim()}
                              className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium disabled:opacity-40 whitespace-nowrap"
                            >
                              Tekshirish
                            </button>
                          </div>
                        )}

                        {checked && (
                          <div
                            className={`text-xs ${
                              ok
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-red-700 dark:text-red-400"
                            }`}
                          >
                            {ok ? "To‘g‘ri! " : `To‘g‘ri javob: ${ie.answer}. `}
                            {ie.explanationUz}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </article>

              {/* H. Summary & Complete Lesson */}
              <article className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  H. Dars yakuni va eslab qolish
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Eng muhim qoidalar
                    </div>
                    <ul className="space-y-1.5 text-slate-700 dark:text-slate-300 list-disc pl-4">
                      {lesson.summary.keyRulesUz.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 space-y-2">
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                      Formulalar xulosasi
                    </div>
                    <div className="space-y-1.5">
                      {lesson.summary.formulaRecap.map((f, i) => (
                        <div key={i} className="font-mono text-xs text-slate-900 dark:text-slate-100">
                          {f}
                        </div>
                      ))}
                    </div>
                    <div className="text-xs font-semibold text-slate-900 dark:text-slate-100 pt-2">
                      Eslab qolish kerak
                    </div>
                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                      {lesson.summary.rememberTipsUz.map((tip, i) => (
                        <li key={i}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    onClick={() => onCompleteLesson(unitNumber)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isLessonReady
                        ? "border border-emerald-600 text-emerald-700 dark:text-emerald-400"
                        : "bg-emerald-700 hover:bg-emerald-800 text-white"
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isLessonReady
                        ? "Nazariya to‘liq o‘qilgan"
                        : "Darsni o‘qib bo‘ldim"}
                    </span>
                  </button>

                  <button
                    onClick={() => {
                      onCompleteLesson(unitNumber);
                      setTab("exercises");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium"
                  >
                    <span>20 ta mashqqa o‘tish</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            </div>
          )}

          {/* EXERCISES TAB */}
          {tab === "exercises" && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  {[
                    { id: "all", label: `Barchasi (${allExercises.length})` },
                    { id: "easy", label: "Oson" },
                    { id: "medium", label: "O‘rta" },
                    { id: "hard", label: "Qiyin" },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setDiffFilter(f.id as typeof diffFilter)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap ${
                        diffFilter === f.id
                          ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <button
                  onClick={handleGenerateMoreExercises}
                  disabled={loadingExtra}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap self-start"
                >
                  {loadingExtra ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5" />
                  )}
                  <span>Yangi mashqlar yaratish (AI)</span>
                </button>
              </div>

              {genError && (
                <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                  {genError}
                </div>
              )}

              <div className="space-y-4">
                {visibleExercises.map((ex, i) => (
                  <ExerciseCard
                    key={ex.id}
                    exercise={ex}
                    index={i}
                    savedResult={progress?.exerciseResults[ex.id]}
                    onSubmitResult={(e, ans, ok) => onRecordExercise(unitNumber, e, ans, ok)}
                  />
                ))}
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => {
                    setTab("test");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium"
                >
                  <Target className="w-4 h-4" />
                  <span>Yakuniy Unit testiga o‘tish</span>
                </button>
              </div>
            </div>
          )}

          {/* FINAL UNIT TEST TAB */}
          {tab === "test" && (
            <div className="space-y-5">
              <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-2">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Unit {unitNumber} yakuniy o‘zlashtirish testi
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Mavzuni <strong>O‘zlashtirildi (Mastered)</strong> deb belgilash uchun kamida{" "}
                  <strong>85%</strong> natija olish kerak. 85% ga yetganingizda tizim avtomatik
                  ravishda Spaced Repetition (1 → 3 → 7 → 14 → 30 kun) jadvalini yoqadi.
                </p>
              </div>

              {testSubmitted && testScorePct !== null && (
                <div
                  className={`rounded-xl border p-6 space-y-3 ${
                    testScorePct >= 85
                      ? "bg-emerald-50/70 border-emerald-300 dark:bg-emerald-950/30 dark:border-emerald-800"
                      : "bg-amber-50/70 border-amber-300 dark:bg-amber-950/30 dark:border-amber-800"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                        {testScorePct >= 85
                          ? "Tabriklaymiz — Unit o‘zlashtirildi!"
                          : "Qayta o‘rganish tavsiya etiladi"}
                      </div>
                      <div className="font-mono tabular-nums text-3xl font-semibold text-slate-900 dark:text-slate-100">
                        {testScorePct}%
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => {
                          setTestAnswers({});
                          setTestSubmitted(false);
                          setTestScorePct(null);
                          setMissedList([]);
                        }}
                        className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium text-slate-800 dark:text-slate-200"
                      >
                        Qayta topshirish
                      </button>
                      {testScorePct >= 85 && unitNumber < 145 && (
                        <button
                          onClick={() => onOpenUnit(unitNumber + 1)}
                          className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-medium"
                        >
                          Keyingi Unit ({unitNumber + 1}) →
                        </button>
                      )}
                    </div>
                  </div>

                  {testScorePct < 85 && missedList.length > 0 && (
                    <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1 pt-2 border-t border-amber-200/70 dark:border-amber-900/70">
                      <div className="font-semibold">Quyidagi qoidalarni qayta ko‘rib chiqing:</div>
                      <ul className="list-disc pl-4 space-y-0.5">
                        {Array.from(new Set(missedList.map((m) => m.ruleUz))).map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-4">
                {testQuestions.map((q, idx) => {
                  const val = testAnswers[q.id] || "";
                  const hasOpts = Array.isArray(q.options) && q.options.length > 0;
                  const isOk =
                    testSubmitted &&
                    [q.correctAnswer, ...(q.acceptedAnswers || [])].some((c) =>
                      checkSimpleAnswer(c, val)
                    );
                  return (
                    <div
                      key={q.id}
                      className={`p-5 rounded-xl border space-y-3 ${
                        testSubmitted
                          ? isOk
                            ? "border-emerald-300 bg-emerald-50/30 dark:border-emerald-900 dark:bg-emerald-950/20"
                            : "border-red-300 bg-red-50/30 dark:border-red-900 dark:bg-red-950/20"
                          : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        Savol {idx + 1} / {testQuestions.length} · {q.promptUz}
                      </div>
                      <div className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100">
                        {q.sentence}
                      </div>

                      {hasOpts ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {q.options!.map((opt) => (
                            <button
                              key={opt}
                              disabled={testSubmitted}
                              onClick={() => setTestAnswers((p) => ({ ...p, [q.id]: opt }))}
                              className={`text-left px-3.5 py-2.5 rounded-lg border text-sm font-medium ${
                                val === opt
                                  ? "border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:text-blue-200"
                                  : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          disabled={testSubmitted}
                          value={val}
                          onChange={(e) => setTestAnswers((p) => ({ ...p, [q.id]: e.target.value }))}
                          placeholder="Javobingizni yozing..."
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
                        />
                      )}

                      {testSubmitted && !isOk && (
                        <div className="text-xs text-red-700 dark:text-red-400 space-y-0.5 pt-1">
                          <div>
                            <strong>To‘g‘ri javob:</strong> {q.correctAnswer}
                          </div>
                          <div>{q.explanationUz}</div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {!testSubmitted && (
                <div className="flex justify-end">
                  <button
                    onClick={handleSubmitTest}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Testni yakunlash va baholash</span>
                  </button>
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
