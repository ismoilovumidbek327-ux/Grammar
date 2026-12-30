import { MODULES, UNIT_MAP } from "../data/syllabus";
import { getStrongUnits, getWeakUnits } from "../lib/storage";
import { AppState } from "../types";

interface ProgressViewProps {
  state: AppState;
  onOpenUnit: (unitNumber: number) => void;
}

export function ProgressView({ state, onOpenUnit }: ProgressViewProps) {
  const allProgress = Object.values(state.unitProgress);
  const masteredCount = allProgress.filter((p) => p.mastered).length;
  const inProgressCount = allProgress.filter(
    (p) => !p.mastered && (p.sectionsRead.length > 0 || Object.keys(p.exerciseResults).length > 0)
  ).length;
  const overallPct = Math.round((masteredCount / 145) * 100);

  const totalExercisesSolved = allProgress.reduce(
    (sum, p) => sum + Object.keys(p.exerciseResults).length,
    0
  );
  const totalExercisesCorrect = allProgress.reduce(
    (sum, p) => sum + Object.values(p.exerciseResults).filter((r) => r.correct).length,
    0
  );
  const accuracyPct =
    totalExercisesSolved > 0
      ? Math.round((totalExercisesCorrect / totalExercisesSolved) * 100)
      : null;

  // Last 7 days study time bar chart (100% real tracked data)
  const last7Days: { label: string; minutes: number }[] = [];
  const dayNames = ["Yak", "Du", "Se", "Cho", "Pa", "Ju", "Sha"];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
      d.getDate()
    ).padStart(2, "0")}`;
    last7Days.push({
      label: dayNames[d.getDay()],
      minutes: state.studyLogs[key]?.minutes || 0,
    });
  }
  const maxMinutes = Math.max(state.settings.dailyGoalMinutes, ...last7Days.map((d) => d.minutes), 10);

  const weakUnits = getWeakUnits(state);
  const strongUnits = getStrongUnits(state);

  // SVG Ring Math
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (overallPct / 100) * circumference;

  return (
    <div className="space-y-8">
      <div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Faqat haqiqiy natijalar · Soxta statistika yo‘q
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
          O‘qish statistikasi va tahlil
        </h1>
      </div>

      {/* Top Row: Ring + 7-day SVG Bar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col items-center justify-center gap-4">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 140 140">
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                strokeWidth="12"
                className="stroke-slate-200 dark:stroke-slate-800"
              />
              <circle
                cx="70"
                cy="70"
                r={radius}
                fill="none"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                className="stroke-blue-700 dark:stroke-blue-500 transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono tabular-nums text-2xl font-semibold text-slate-900 dark:text-slate-100">
                {overallPct}%
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                {masteredCount}/145 Unit
              </span>
            </div>
          </div>

          <div className="w-full grid grid-cols-3 gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-center text-xs">
            <div>
              <div className="font-mono tabular-nums text-base font-semibold text-emerald-700 dark:text-emerald-400">
                {masteredCount}
              </div>
              <div className="text-slate-500">Tugatilgan</div>
            </div>
            <div>
              <div className="font-mono tabular-nums text-base font-semibold text-blue-700 dark:text-blue-400">
                {inProgressCount}
              </div>
              <div className="text-slate-500">Jarayonda</div>
            </div>
            <div>
              <div className="font-mono tabular-nums text-base font-semibold text-slate-900 dark:text-slate-100">
                {accuracyPct !== null ? `${accuracyPct}%` : "—"}
              </div>
              <div className="text-slate-500">Aniqlik</div>
            </div>
          </div>
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                So‘nggi 7 kunlik o‘qish vaqti
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Kunlik maqsad: {state.settings.dailyGoalMinutes} daqiqa
              </p>
            </div>
            <div className="font-mono tabular-nums text-sm font-semibold text-slate-900 dark:text-slate-100">
              {last7Days.reduce((s, d) => s + d.minutes, 0)} daq
            </div>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-4">
            {last7Days.map((day, idx) => {
              const heightPct = Math.round((day.minutes / maxMinutes) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="font-mono tabular-nums text-[11px] text-slate-500 dark:text-slate-400">
                    {day.minutes > 0 ? `${day.minutes}` : "0"}
                  </span>
                  <div className="w-full max-w-[44px] flex-1 bg-slate-100 dark:bg-slate-800/70 rounded-t-md flex items-end overflow-hidden">
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        day.minutes >= state.settings.dailyGoalMinutes
                          ? "bg-emerald-600"
                          : "bg-blue-600"
                      }`}
                      style={{ height: `${Math.max(heightPct, day.minutes > 0 ? 6 : 0)}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {day.label}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* All 16 Modules Bar Breakdown */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
          Modullar kesimida natijalar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {MODULES.map((mod) => {
            const total = mod.endUnit - mod.startUnit + 1;
            let done = 0;
            for (let n = mod.startUnit; n <= mod.endUnit; n++) {
              if (state.unitProgress[n]?.mastered) done += 1;
            }
            const pct = Math.round((done / total) * 100);
            return (
              <div key={mod.id} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-800 dark:text-slate-200 truncate pr-2">
                    {String(mod.id).padStart(2, "0")}. {mod.titleEn}
                  </span>
                  <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                    {done}/{total} ({pct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      pct === 100 ? "bg-emerald-600" : "bg-blue-700"
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weak/Strong & Mistake Journal */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-5 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Takrorlash testlari tarixi
          </h2>
          {state.revisionHistory.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Hali aralash takrorlash testlari bajarilmagan.
            </p>
          ) : (
            <div className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
              {state.revisionHistory.slice(0, 8).map((r) => (
                <div key={r.id} className="py-2.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-medium text-slate-900 dark:text-slate-100 truncate">
                      {r.title}
                    </div>
                    <div className="text-xs text-slate-500 tabular-nums">
                      {new Date(r.completedAt).toLocaleDateString()}
                    </div>
                  </div>
                  <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200 shrink-0">
                    {r.score}/{r.total} ({r.percentage}%)
                  </span>
                </div>
              ))}
            </div>
          )}

          {(weakUnits.length > 0 || strongUnits.length > 0) && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
              <div className="font-semibold text-slate-700 dark:text-slate-300">
                Tez havola:
              </div>
              <div className="flex flex-wrap gap-2">
                {weakUnits.slice(0, 4).map((u) => (
                  <button
                    key={`w-${u}`}
                    onClick={() => onOpenUnit(u)}
                    className="px-2.5 py-1 rounded-md border border-amber-300 text-amber-800 dark:border-amber-800 dark:text-amber-300"
                  >
                    U{u} ({UNIT_MAP[u]?.titleUz})
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="lg:col-span-7 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
            Xatolar daftari ({state.mistakes.length} ta)
          </h2>
          {state.mistakes.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Mashqlarda xato qilgan savollaringiz avtomatik ravishda shu yerda yig‘ilib boradi.
            </p>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
              {state.mistakes.slice(0, 15).map((m) => (
                <div
                  key={m.id}
                  className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1 text-xs"
                >
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <button
                      onClick={() => onOpenUnit(m.unitNumber)}
                      className="font-mono font-medium text-blue-700 dark:text-blue-400 hover:underline"
                    >
                      Unit {m.unitNumber}
                    </button>
                    <span>{new Date(m.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div className="font-medium text-slate-900 dark:text-slate-100">{m.sentence}</div>
                  <div className="text-red-700 dark:text-red-400">Sizning javob: {m.userAnswer}</div>
                  <div className="text-emerald-700 dark:text-emerald-400">
                    To‘g‘ri javob: {m.correctAnswer}
                  </div>
                  <div className="text-slate-500 dark:text-slate-400">Qoida: {m.ruleUz}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
