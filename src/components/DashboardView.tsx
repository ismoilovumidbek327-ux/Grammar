import { ArrowRight, BookOpen, CheckCircle2, Clock, RefreshCw, Target, AlertTriangle } from "lucide-react";
import { MODULES, UNIT_MAP } from "../data/syllabus";
import { AppState, NavSection } from "../types";
import { getStrongUnits, getTodayKey, getWeakUnits, isReviewDue } from "../lib/storage";

interface DashboardViewProps {
  state: AppState;
  onOpenUnit: (unitNumber: number) => void;
  onStartDiagnostic: () => void;
  onNavigate: (section: NavSection) => void;
}

export function DashboardView({
  state,
  onOpenUnit,
  onStartDiagnostic,
  onNavigate,
}: DashboardViewProps) {
  const allProgress = Object.values(state.unitProgress);
  const masteredUnits = allProgress.filter((p) => p.mastered);
  const masteredCount = masteredUnits.length;
  const overallPct = Math.round((masteredCount / 145) * 100);

  const testScores = allProgress
    .map((p) => p.bestTestScore)
    .filter((s): s is number => s !== null);
  const avgScore =
    testScores.length > 0
      ? Math.round(testScores.reduce((acc, s) => acc + s, 0) / testScores.length)
      : null;

  const activeUnitNum = state.activeUnitNumber || 1;
  const activeUnit = UNIT_MAP[activeUnitNum] || UNIT_MAP[1];
  const nextUnitNum = activeUnitNum < 145 ? activeUnitNum + 1 : 145;
  const nextUnit = UNIT_MAP[nextUnitNum];

  const dueReviews = allProgress.filter((p) => isReviewDue(p));
  const weakUnits = getWeakUnits(state);
  const strongUnits = getStrongUnits(state);

  const todayKey = getTodayKey();
  const todayMinutes = state.studyLogs[todayKey]?.minutes || 0;

  // Last 7 days total minutes
  const weekDays: { date: string; minutes: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    weekDays.push({ date: key, minutes: state.studyLogs[key]?.minutes || 0 });
  }
  const weeklyMinutes = weekDays.reduce((s, d) => s + d.minutes, 0);

  return (
    <div className="space-y-8">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-4">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>English Grammar Academy</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>16 modul</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>145 ta Unit</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 leading-tight">
              {state.settings.learnerName && state.settings.learnerName !== "O‘quvchi"
                ? `Xush kelibsiz, ${state.settings.learnerName}`
                : "Ingliz tili grammatikasini tizimli va chuqur o‘rganing"}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Barcha 145 ta mavzu asl ketma-ketlikda, sodda o‘zbekcha tushuntirishlar, hayotiy
              misollar, 20+ amaliy mashq, takrorlash jadvali va AI o‘qituvchi bilan.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!state.diagnostic ? (
              <>
                <button
                  onClick={onStartDiagnostic}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>30 savollik diagnostik test</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => onOpenUnit(activeUnit.number)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>1-Unitdan boshlash</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => onOpenUnit(activeUnit.number)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Unit {activeUnit.number} ni davom ettirish</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={onStartDiagnostic}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Testni qayta topshirish</span>
                </button>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 relative overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[220px]">
          <img
            src="/src/assets/images/hero_academy_desk_1798653045594.jpg"
            alt="Quiet modern study desk prepared for English grammar study"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent flex flex-col justify-end p-5">
            <div className="text-xs text-slate-200 mb-1">
              {state.diagnostic
                ? `Taxminiy darajangiz · ${state.diagnostic.estimatedLevel}`
                : "Diagnostik daraja hali aniqlanmagan"}
            </div>
            <div className="text-base font-semibold text-white">
              {state.diagnostic
                ? `Tavsiya etilgan boshlanish: Unit ${state.diagnostic.recommendedStartUnit}`
                : "Boshlang‘ich darajangizni 30 savollik test bilan aniqlang"}
            </div>
          </div>
        </div>
      </section>

      {/* Real KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>O‘zlashtirilgan Unitlar</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {masteredCount} <span className="text-sm font-normal text-slate-500">/ 145</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            Umumiy kurs: {overallPct}%
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>O‘rtacha test natijasi</span>
            <Target className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {avgScore !== null ? `${avgScore}%` : "—"}
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {testScores.length > 0
              ? `${testScores.length} ta yakuniy test asosida`
              : "Hali test topshirilmagan"}
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>Kunlik o‘qish vaqti</span>
            <Clock className="w-4 h-4 text-slate-500 dark:text-slate-400" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {todayMinutes} <span className="text-sm font-normal text-slate-500">daq</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 tabular-nums">
            Haftalik: {weeklyMinutes} daq · Maqsad: {state.settings.dailyGoalMinutes} daq
          </div>
        </div>

        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-2">
            <span>Takrorlash navbati</span>
            <RefreshCw className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
            {dueReviews.length} <span className="text-sm font-normal text-slate-500">mavzu</span>
          </div>
          <div className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {dueReviews.length > 0 ? (
              <button
                onClick={() => onNavigate("revision")}
                className="text-amber-700 dark:text-amber-400 hover:underline font-medium"
              >
                Hozir takrorlash →
              </button>
            ) : (
              "Bugun navbatdagi mavzu yo‘q"
            )}
          </div>
        </div>
      </section>

      {/* Active & Next Unit + Strengths/Weaknesses */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Hozirgi va keyingi dars
          </h2>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            <div className="pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs text-blue-700 dark:text-blue-400 font-medium mb-1">
                  Hozirgi Unit · {activeUnit.cefr}
                </div>
                <div className="text-base font-semibold text-slate-900 dark:text-slate-100">
                  Unit {activeUnit.number}. {activeUnit.titleEn}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                  {activeUnit.titleUz}
                </div>
              </div>
              <button
                onClick={() => onOpenUnit(activeUnit.number)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium whitespace-nowrap shrink-0 self-start sm:self-center"
              >
                <BookOpen className="w-4 h-4" />
                <span>Darsni ochish</span>
              </button>
            </div>

            {nextUnit && nextUnit.number !== activeUnit.number && (
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mb-1">
                    Keyingi Unit · {nextUnit.cefr}
                  </div>
                  <div className="text-base font-medium text-slate-800 dark:text-slate-200">
                    Unit {nextUnit.number}. {nextUnit.titleEn}
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {nextUnit.titleUz}
                  </div>
                </div>
                <button
                  onClick={() => onOpenUnit(nextUnit.number)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-medium whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>Ko‘rish</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            Kuchli va zaif mavzular
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-400 mb-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Ko‘proq e'tibor talab qiladi</span>
              </div>
              {weakUnits.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Hozircha zaif mavzular aniqlanmagan. Mashqlarni bajarganingizda bu yerda real
                  tahlil paydo bo‘ladi.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {weakUnits.slice(0, 3).map((num) => (
                    <button
                      key={num}
                      onClick={() => onOpenUnit(num)}
                      className="w-full text-left flex items-center justify-between text-sm py-1.5 border-b border-slate-100 dark:border-slate-800 hover:text-blue-700 dark:hover:text-blue-400"
                    >
                      <span className="truncate pr-2">
                        Unit {num}: {UNIT_MAP[num]?.titleUz}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-slate-500 shrink-0">
                        {state.unitProgress[num]?.lastTestScore ?? "—"}%
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400 mb-2">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Eng kuchli mavzular</span>
              </div>
              {strongUnits.length === 0 ? (
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Yakuniy testdan kamida 85% natija olgan mavzularingiz shu yerda ko‘rinadi.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {strongUnits.slice(0, 3).map((num) => (
                    <button
                      key={num}
                      onClick={() => onOpenUnit(num)}
                      className="w-full text-left flex items-center justify-between text-sm py-1.5 border-b border-slate-100 dark:border-slate-800 hover:text-blue-700 dark:hover:text-blue-400"
                    >
                      <span className="truncate pr-2">
                        Unit {num}: {UNIT_MAP[num]?.titleUz}
                      </span>
                      <span className="font-mono tabular-nums text-xs text-emerald-700 dark:text-emerald-400 shrink-0">
                        {state.unitProgress[num]?.bestTestScore}%
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Module Progress Overview */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
            16 ta Modul bo‘yicha progress
          </h2>
          <button
            onClick={() => onNavigate("units")}
            className="text-sm font-medium text-blue-700 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
          >
            Barcha 145 Unit →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {MODULES.map((mod) => {
            const total = mod.endUnit - mod.startUnit + 1;
            let done = 0;
            for (let n = mod.startUnit; n <= mod.endUnit; n++) {
              if (state.unitProgress[n]?.mastered) done += 1;
            }
            const pct = Math.round((done / total) * 100);
            return (
              <button
                key={mod.id}
                onClick={() => onOpenUnit(mod.startUnit)}
                className="text-left p-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-blue-400 dark:hover:border-blue-600 transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">
                    {String(mod.id).padStart(2, "0")}. Units {mod.startUnit}–{mod.endUnit}
                  </span>
                  <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                    {done}/{total}
                  </span>
                </div>
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                  {mod.titleEn}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                  {mod.titleUz}
                </div>
                <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      pct === 100
                        ? "bg-emerald-600"
                        : pct > 0
                        ? "bg-blue-600"
                        : "bg-transparent"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
