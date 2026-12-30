import { useMemo, useState } from "react";
import { ArrowLeft, CheckCircle2, Loader2, RefreshCw, Search, Sparkles } from "lucide-react";
import { APPENDICES, IRREGULAR_VERBS } from "../data/appendices";
import { REVISION_SUITES, RevisionSuite } from "../data/revisions";
import { UNIT_MAP } from "../data/syllabus";
import { generateExercisesApi, generateRevisionApi } from "../lib/api";
import { checkExerciseAnswer } from "../lib/grading";
import { SR_INTERVALS_DAYS, isReviewDue } from "../lib/storage";
import { AppState, Exercise } from "../types";
import { ExerciseCard } from "./ExerciseCard";

interface RevisionViewProps {
  state: AppState;
  onCompleteSpacedReview: (unitNumber: number, passed: boolean) => void;
  onRecordRevisionResult: (title: string, score: number, total: number) => void;
  onOpenUnit: (unitNumber: number) => void;
}

export function RevisionView({
  state,
  onCompleteSpacedReview,
  onRecordRevisionResult,
  onOpenUnit,
}: RevisionViewProps) {
  const [subTab, setSubTab] = useState<"sr" | "suites" | "appendices">("sr");
  const [loadingKey, setLoadingKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Active quiz session (for either SR or Revision Suite)
  const [activeQuiz, setActiveQuiz] = useState<{
    mode: "sr" | "suite";
    unitNumber?: number;
    title: string;
    exercises: Exercise[];
  } | null>(null);
  const [quizResults, setQuizResults] = useState<Record<string, boolean>>({});
  const [quizSaved, setQuizSaved] = useState(false);

  // Appendices state
  const [selectedAppendixId, setSelectedAppendixId] = useState<number>(1);
  const [verbQuery, setVerbQuery] = useState("");
  const [appQuizAnswers, setAppQuizAnswers] = useState<Record<string, string>>({});

  const masteredWithSr = useMemo(() => {
    return Object.values(state.unitProgress)
      .filter((p) => p.mastered)
      .sort((a, b) => {
        const at = a.nextReviewAt ? new Date(a.nextReviewAt).getTime() : Infinity;
        const bt = b.nextReviewAt ? new Date(b.nextReviewAt).getTime() : Infinity;
        return at - bt;
      });
  }, [state.unitProgress]);

  const dueCount = masteredWithSr.filter((p) => isReviewDue(p)).length;

  const filteredVerbs = useMemo(() => {
    const q = verbQuery.trim().toLowerCase();
    if (!q) return IRREGULAR_VERBS;
    return IRREGULAR_VERBS.filter(
      (v) =>
        v.v1.includes(q) ||
        v.v2.includes(q) ||
        v.v3.includes(q) ||
        v.uz.toLowerCase().includes(q)
    );
  }, [verbQuery]);

  const startSpacedReview = async (unitNumber: number) => {
    const unit = UNIT_MAP[unitNumber];
    if (!unit) return;
    setLoadingKey(`sr-${unitNumber}`);
    setError(null);
    try {
      const fresh = await generateExercisesApi({
        unitNumber,
        titleEn: unit.titleEn,
        titleUz: unit.titleUz,
        count: 6,
        focusNote: "Generate fresh Spaced Repetition questions without reusing basic textbook examples.",
      });
      setQuizResults({});
      setQuizSaved(false);
      setActiveQuiz({
        mode: "sr",
        unitNumber,
        title: `Takrorlash: Unit ${unitNumber} — ${unit.titleEn}`,
        exercises: fresh,
      });
    } catch (err) {
      setError((err as Error).message || "Takrorlash savollarini yaratishda xatolik.");
    } finally {
      setLoadingKey(null);
    }
  };

  const startRevisionSuite = async (suite: RevisionSuite, useAI: boolean) => {
    setError(null);
    if (!useAI && suite.staticQuestions && suite.staticQuestions.length > 0) {
      setQuizResults({});
      setQuizSaved(false);
      setActiveQuiz({
        mode: "suite",
        title: suite.titleUz,
        exercises: suite.staticQuestions,
      });
      return;
    }

    setLoadingKey(suite.id);
    try {
      const fresh = await generateRevisionApi({
        title: suite.titleEn,
        unitList: suite.unitList,
        count: 10,
      });
      setQuizResults({});
      setQuizSaved(false);
      setActiveQuiz({
        mode: "suite",
        title: `${suite.titleUz} (yangi AI test)`,
        exercises: fresh,
      });
    } catch (err) {
      setError((err as Error).message || "Aralash test yaratishda xatolik.");
    } finally {
      setLoadingKey(null);
    }
  };

  const handleFinishActiveQuiz = () => {
    if (!activeQuiz) return;
    const total = activeQuiz.exercises.length;
    const score = Object.values(quizResults).filter(Boolean).length;
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;

    if (activeQuiz.mode === "sr" && activeQuiz.unitNumber) {
      onCompleteSpacedReview(activeQuiz.unitNumber, pct >= 80);
    } else {
      onRecordRevisionResult(activeQuiz.title, score, total);
    }
    setQuizSaved(true);
  };

  const selectedAppendix =
    APPENDICES.find((a) => a.id === selectedAppendixId) || APPENDICES[0];

  if (activeQuiz) {
    const solved = Object.keys(quizResults).length;
    const right = Object.values(quizResults).filter(Boolean).length;
    return (
      <div className="space-y-6">
        <button
          onClick={() => setActiveQuiz(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Takrorlash bo‘limiga qaytish</span>
        </button>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
              {activeQuiz.title}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
              Yechilgan: {solved} / {activeQuiz.exercises.length} · To‘g‘ri: {right}
            </p>
          </div>

          {!quizSaved ? (
            <button
              onClick={handleFinishActiveQuiz}
              disabled={solved < activeQuiz.exercises.length}
              className="px-4 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-40 text-white text-sm font-medium"
            >
              Natijani saqlash
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>Saqlandi! ({Math.round((right / activeQuiz.exercises.length) * 100)}%)</span>
            </span>
          )}
        </div>

        <div className="space-y-4">
          {activeQuiz.exercises.map((ex, i) => (
            <ExerciseCard
              key={ex.id}
              exercise={ex}
              index={i}
              onSubmitResult={(e, ans) => {
                const ok = checkExerciseAnswer(e, ans);
                setQuizResults((prev) => ({ ...prev, [e.id]: ok }));
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Spaced Repetition · Aralash testlar · 7 ta Ilova
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
          Takrorlash va qo‘llanmalar
        </h1>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-px">
        {[
          { id: "sr", label: `Takrorlash jadvali (${dueCount} navbatda)` },
          { id: "suites", label: "Aralash testlar" },
          { id: "appendices", label: "7 ta Ilova (Appendices)" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setSubTab(t.id as typeof subTab)}
            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 ${
              subTab === t.id
                ? "border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-400"
                : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {error && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
          {error}
        </div>
      )}

      {/* SPACED REPETITION TAB */}
      {subTab === "sr" && (
        <div className="space-y-4">
          <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Intervalli takrorlash tizimi: <strong>1 kun → 3 kun → 7 kun → 14 kun → 30 kun</strong>.
            Har safar avvalgi savollar aynan takrorlanmaydi — xuddi shu qoida bo‘yicha yangi AI
            savollar tuziladi. Xato qilsangiz, takrorlash oralig‘i qisqartiriladi.
          </div>

          {masteredWithSr.length === 0 ? (
            <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-10 text-center space-y-3">
              <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
                Hali takrorlash jadvalida mavzu yo‘q
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Biror Unitning yakuniy testidan 85%+ natija olganingizda u avtomatik ravishda 1, 3,
                7, 14 va 30 kunlik takrorlash jadvaliga qo‘shiladi.
              </p>
              <button
                onClick={() => onOpenUnit(1)}
                className="px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium"
              >
                Unit 1 dan boshlash
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {masteredWithSr.map((prog) => {
                const unit = UNIT_MAP[prog.unitNumber];
                const due = isReviewDue(prog);
                const nextDays = SR_INTERVALS_DAYS[Math.min(prog.srStep, SR_INTERVALS_DAYS.length - 1)];
                return (
                  <div
                    key={prog.unitNumber}
                    className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        <span className="font-mono tabular-nums">Unit {prog.unitNumber}</span>
                        <span className="mx-2">·</span>
                        <span className={due ? "text-amber-700 dark:text-amber-400 font-medium" : "text-emerald-700 dark:text-emerald-400"}>
                          {due ? "Takrorlash vaqti keldi" : `Keyingi interval: ${nextDays} kun`}
                        </span>
                        <span className="mx-2">·</span>
                        <span className="tabular-nums">Takrorlangan: {prog.reviewCount} marta</span>
                      </div>
                      <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
                        {unit?.titleEn}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {unit?.titleUz}
                      </div>
                    </div>

                    <button
                      onClick={() => startSpacedReview(prog.unitNumber)}
                      disabled={loadingKey === `sr-${prog.unitNumber}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-xs font-medium whitespace-nowrap shrink-0 self-start sm:self-center"
                    >
                      {loadingKey === `sr-${prog.unitNumber}` ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <RefreshCw className="w-3.5 h-3.5" />
                      )}
                      <span>Yangi savollar bilan takrorlash</span>
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ADDITIONAL REVISION SUITES */}
      {subTab === "suites" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {REVISION_SUITES.map((suite) => (
            <div
              key={suite.id}
              className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                  {suite.titleEn} · {suite.unitList.length} ta Unit
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  {suite.titleUz}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {suite.descriptionUz}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {suite.staticQuestions && (
                  <button
                    onClick={() => startRevisionSuite(suite, false)}
                    className="px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-medium whitespace-nowrap"
                  >
                    Tayyor testni boshlash
                  </button>
                )}
                <button
                  onClick={() => startRevisionSuite(suite, true)}
                  disabled={loadingKey === suite.id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 whitespace-nowrap"
                >
                  {loadingKey === suite.id ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                  )}
                  <span>Yangi AI test yaratish</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 7 APPENDICES */}
      {subTab === "appendices" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4 space-y-2">
            {APPENDICES.map((app) => (
              <button
                key={app.id}
                onClick={() => setSelectedAppendixId(app.id)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors ${
                  selectedAppendixId === app.id
                    ? "border-blue-600 bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/30"
                    : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800 hover:border-blue-400"
                }`}
              >
                <div className="text-[11px] font-mono tabular-nums text-slate-500 dark:text-slate-400">
                  Appendix {app.id}
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {app.titleEn}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">{app.titleUz}</div>
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
            <div className="space-y-1.5">
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                Appendix {selectedAppendix.id} · {selectedAppendix.titleEn}
              </div>
              <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {selectedAppendix.titleUz}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedAppendix.descriptionUz}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-left text-xs text-slate-500 dark:text-slate-400">
                    {selectedAppendix.headers.map((h) => (
                      <th key={h} className="py-2.5 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {selectedAppendix.rows.map((r, i) => (
                    <tr key={i}>
                      <td className="py-2.5 pr-4 font-medium text-slate-900 dark:text-slate-100">
                        {r.col1}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-700 dark:text-slate-300 font-mono text-xs">
                        {r.col2}
                      </td>
                      <td className="py-2.5 text-slate-600 dark:text-slate-400">{r.col3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-blue-700 dark:text-blue-400 bg-blue-50/60 dark:bg-blue-950/30 p-3 rounded-lg border border-blue-200/70 dark:border-blue-900/70">
              {selectedAppendix.noteUz}
            </p>

            {/* Full searchable irregular verbs table for Appendix 1 */}
            {selectedAppendix.id === 1 && (
              <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Noto‘g‘ri fe'llar lug‘ati ({filteredVerbs.length} ta)
                  </h3>
                  <div className="relative w-full sm:w-64">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={verbQuery}
                      onChange={(e) => setVerbQuery(e.target.value)}
                      placeholder="Fe'l yoki tarjima..."
                      className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="max-h-72 overflow-y-auto border border-slate-200 dark:border-slate-800 rounded-lg">
                  <table className="w-full text-xs border-collapse">
                    <thead className="sticky top-0 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 text-left text-slate-500 dark:text-slate-400">
                      <tr>
                        <th className="py-2 px-3">V1</th>
                        <th className="py-2 px-3">V2</th>
                        <th className="py-2 px-3">V3</th>
                        <th className="py-2 px-3">O‘zbekcha</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredVerbs.map((v) => (
                        <tr key={v.v1}>
                          <td className="py-2 px-3 font-mono font-medium text-slate-900 dark:text-slate-100">
                            {v.v1}
                          </td>
                          <td className="py-2 px-3 font-mono text-slate-700 dark:text-slate-300">
                            {v.v2}
                          </td>
                          <td className="py-2 px-3 font-mono text-blue-700 dark:text-blue-400">
                            {v.v3}
                          </td>
                          <td className="py-2 px-3 text-slate-600 dark:text-slate-400">{v.uz}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Mini Practice */}
            <div className="space-y-3 pt-2 border-t border-slate-200 dark:border-slate-800">
              <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Qisqa mashq
              </div>
              {selectedAppendix.practice.map((pq, i) => {
                const key = `${selectedAppendix.id}-${i}`;
                const picked = appQuizAnswers[key];
                const ok = picked === pq.answer;
                return (
                  <div
                    key={key}
                    className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-700 space-y-2"
                  >
                    <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                      {pq.question}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {pq.options.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => setAppQuizAnswers((p) => ({ ...p, [key]: opt }))}
                          className={`px-3 py-1.5 rounded-md border text-xs font-medium ${
                            picked === opt
                              ? ok
                                ? "border-emerald-600 bg-emerald-50 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                                : "border-red-600 bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-red-300"
                              : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    {picked && (
                      <div
                        className={`text-xs ${
                          ok ? "text-emerald-700 dark:text-emerald-400" : "text-red-700 dark:text-red-400"
                        }`}
                      >
                        {ok ? "To‘g‘ri! " : "Noto‘g‘ri. "}
                        {pq.explanationUz}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
