import { useState } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, ChevronUp, Circle, Clock } from "lucide-react";
import { FOUNDATION_LESSONS } from "../data/foundations";
import { MODULES, getUnitsByModule } from "../data/syllabus";
import { AppState } from "../types";
import { getUnitStatus } from "../lib/storage";

interface LearningPathViewProps {
  state: AppState;
  onOpenUnit: (unitNumber: number) => void;
  onStartDiagnostic: () => void;
  onToggleFoundationDone: (id: string) => void;
}

export function LearningPathView({
  state,
  onOpenUnit,
  onStartDiagnostic,
  onToggleFoundationDone,
}: LearningPathViewProps) {
  const [openFoundation, setOpenFoundation] = useState<string | null>(
    state.diagnostic?.needsFoundations ? FOUNDATION_LESSONS[0].id : null
  );
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  return (
    <div className="space-y-8">
      {/* Banner */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Individual o‘quv yo‘li · A1 dan C2 gacha
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {state.diagnostic
                ? `Sizning darajangiz: ${state.diagnostic.estimatedLevel} (${state.diagnostic.percentage}%)`
                : "O‘quv yo‘lingizni aniqlang"}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {state.diagnostic
                ? state.diagnostic.needsFoundations
                  ? "Boshlang‘ich bilimlarni mustahkamlash uchun quyidagi A1–A2 tayyorlov darslaridan boshlang, so‘ngra Unit 1 ga o‘ting."
                  : `Tavsiya etilgan asosiy nuqta: Unit ${state.diagnostic.recommendedStartUnit}. Barcha 145 ta mavzu ketma-ketlikda ochiq.`
                : "30 savollik diagnostik testni yeching va tizim sizga eng mos boshlanish nuqtasi hamda tayyorlov darslarini belgilab bersin."}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onStartDiagnostic}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium whitespace-nowrap"
            >
              <span>
                {state.diagnostic ? "Testni qayta topshirish" : "Diagnostik testni boshlash"}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            {state.diagnostic && (
              <button
                onClick={() => onOpenUnit(state.diagnostic!.recommendedStartUnit)}
                className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Unit {state.diagnostic.recommendedStartUnit} ga o‘tish
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 min-h-[180px]">
          <img
            src="/src/assets/images/diagnostic_pathway_1798653046171.jpg"
            alt="Architectural staircase representing progressive grammar mastery"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* A1/A2 Foundation Prep */}
      <section className="space-y-4">
        <div>
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            A1–A2 Boshlang‘ich tayyorlov darslari
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Intermediate darajadagi 145 ta Unitni oson tushunish uchun zarur bo‘lgan asosiy poydevor.
          </p>
        </div>

        <div className="space-y-3">
          {FOUNDATION_LESSONS.map((lesson) => {
            const done = state.foundationCompleted.includes(lesson.id);
            const isOpen = openFoundation === lesson.id;
            return (
              <div
                key={lesson.id}
                className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFoundation(isOpen ? null : lesson.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                      <span>{lesson.level}</span>
                      <span className="mx-2">·</span>
                      <span>{lesson.titleEn}</span>
                      <span className="mx-2">·</span>
                      <span className={done ? "text-emerald-700 dark:text-emerald-400 font-medium" : ""}>
                        {done ? "O‘rganildi" : "Tayyorlov"}
                      </span>
                    </div>
                    <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {lesson.titleUz}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    {done && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 pt-2 border-t border-slate-200 dark:border-slate-800 space-y-5">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {lesson.summaryUz}
                    </p>

                    <div className="space-y-2">
                      {lesson.explanationUz.map((line, i) => (
                        <p key={i} className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                          {line}
                        </p>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {lesson.formulas.map((f, i) => (
                        <div
                          key={i}
                          className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                        >
                          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
                            {f.label}
                          </div>
                          <div className="font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100">
                            {f.pattern}
                          </div>
                          <div className="text-sm font-medium text-slate-800 dark:text-slate-200 pt-1">
                            {f.example}
                          </div>
                          <div className="text-xs text-slate-500 dark:text-slate-400">
                            {f.translation}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quick Check */}
                    <div className="space-y-3 pt-2">
                      <div className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Tezkor tekshiruv
                      </div>
                      {lesson.quickCheck.map((qc, idx) => {
                        const key = `${lesson.id}-${idx}`;
                        const picked = quizAnswers[key];
                        const isRight = picked === qc.answer;
                        return (
                          <div
                            key={key}
                            className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 space-y-2.5"
                          >
                            <div className="text-sm font-medium text-slate-900 dark:text-slate-100">
                              {qc.question}
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {qc.options.map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => setQuizAnswers((p) => ({ ...p, [key]: opt }))}
                                  className={`px-3 py-1.5 rounded-md border text-xs font-medium transition-colors ${
                                    picked === opt
                                      ? isRight
                                        ? "bg-emerald-50 border-emerald-600 text-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-300"
                                        : "bg-red-50 border-red-600 text-red-800 dark:bg-red-950/50 dark:text-red-300"
                                      : "border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800"
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                            {picked && (
                              <p
                                className={`text-xs ${
                                  isRight
                                    ? "text-emerald-700 dark:text-emerald-400"
                                    : "text-red-700 dark:text-red-400"
                                }`}
                              >
                                {isRight ? "To‘g‘ri! " : "Noto‘g‘ri. "}
                                {qc.explanationUz}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={() => onToggleFoundationDone(lesson.id)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          done
                            ? "border border-emerald-600 text-emerald-700 dark:text-emerald-400"
                            : "bg-emerald-700 hover:bg-emerald-800 text-white"
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        <span>{done ? "O‘rganildi deb belgilangan" : "Darsni tugatdim"}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 16-Module Roadmap */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
          Asosiy kurs yo‘l xaritasi (145 ta Unit)
        </h2>

        <div className="space-y-3">
          {MODULES.map((mod) => {
            const units = getUnitsByModule(mod.id);
            const doneCount = units.filter((u) => state.unitProgress[u.number]?.mastered).length;
            const diagMod = state.diagnostic?.moduleScores[mod.id];
            return (
              <div
                key={mod.id}
                className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums">
                      Module {mod.id} · Units {mod.startUnit}–{mod.endUnit}
                      {diagMod ? ` · Diagnostika: ${diagMod.correct}/${diagMod.total}` : ""}
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {mod.titleEn} — {mod.titleUz}
                    </h3>
                  </div>
                  <div className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-400 shrink-0">
                    {doneCount}/{units.length} o‘zlashtirildi
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                  {units.map((u) => {
                    const status = getUnitStatus(state.unitProgress[u.number]);
                    return (
                      <button
                        key={u.number}
                        onClick={() => onOpenUnit(u.number)}
                        className="flex items-center gap-2.5 text-left px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-500 transition-colors"
                      >
                        {status === "mastered" ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        ) : status === "in_progress" ? (
                          <Clock className="w-4 h-4 text-blue-600 shrink-0" />
                        ) : (
                          <Circle className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" />
                        )}
                        <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 truncate">
                          <span className="font-mono tabular-nums text-slate-500 mr-1">
                            {u.number}.
                          </span>
                          {u.titleEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
