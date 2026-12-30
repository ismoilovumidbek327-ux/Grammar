import { useMemo, useState } from "react";
import { CheckCircle2, Circle, Clock, Search, X } from "lucide-react";
import { ALL_UNITS, MODULES, UNIT_MAP } from "../data/syllabus";
import { hasBuiltinLesson } from "../data/lessons";
import { AppState, UnitLessonData } from "../types";
import { getUnitStatus } from "../lib/storage";

interface UnitsCatalogViewProps {
  state: AppState;
  cachedLessons: Record<number, UnitLessonData>;
  onOpenUnit: (unitNumber: number) => void;
}

export function UnitsCatalogView({
  state,
  cachedLessons,
  onOpenUnit,
}: UnitsCatalogViewProps) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "mastered" | "in_progress" | "not_started" | "ready">("all");
  const [moduleFilter, setModuleFilter] = useState<number>(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_UNITS.filter((unit) => {
      if (moduleFilter !== 0 && unit.moduleId !== moduleFilter) return false;
      const st = getUnitStatus(state.unitProgress[unit.number]);
      if (statusFilter === "mastered" && st !== "mastered") return false;
      if (statusFilter === "in_progress" && st !== "in_progress") return false;
      if (statusFilter === "not_started" && st !== "not_started") return false;
      if (statusFilter === "ready" && !hasBuiltinLesson(unit.number) && !cachedLessons[unit.number]) {
        return false;
      }
      if (!q) return true;
      return (
        String(unit.number) === q ||
        unit.titleEn.toLowerCase().includes(q) ||
        unit.titleUz.toLowerCase().includes(q) ||
        unit.shortDescUz.toLowerCase().includes(q) ||
        unit.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [query, statusFilter, moduleFilter, state.unitProgress, cachedLessons]);

  const builtinOrCachedCount = ALL_UNITS.filter(
    (u) => hasBuiltinLesson(u.number) || Boolean(cachedLessons[u.number])
  ).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            <span>Barcha 145 ta Unit</span>
            <span className="mx-2">·</span>
            <span className="tabular-nums">16 modul</span>
            <span className="mx-2">·</span>
            <span className="tabular-nums">{builtinOrCachedCount} ta dars tayyor</span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
            To‘liq grammatika katalogi (1–145)
          </h1>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Qidirish: Present Perfect, predlog, 12, shart gap, phrasal..."
              className="w-full pl-10 pr-9 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <select
            value={moduleFilter}
            onChange={(e) => setModuleFilter(Number(e.target.value))}
            aria-label="Filter by module"
            className="px-3 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          >
            <option value={0}>Barcha 16 modul</option>
            {MODULES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id}. {m.titleEn} ({m.startUnit}–{m.endUnit})
              </option>
            ))}
          </select>
        </div>

        {/* Status Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { id: "all", label: "Barchasi (145)" },
            { id: "ready", label: `Oflayn/tayyor (${builtinOrCachedCount})` },
            { id: "mastered", label: "O‘zlashtirilgan" },
            { id: "in_progress", label: "O‘rganilmoqda" },
            { id: "not_started", label: "Boshlanmagan" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setStatusFilter(tab.id as typeof statusFilter)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                statusFilter === tab.id
                  ? "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
          <span className="ml-auto text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            Ko‘rsatilmoqda: {filtered.length} ta
          </span>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-12 text-center space-y-3">
          <p className="text-base font-medium text-slate-900 dark:text-slate-100">
            Hech qanday Unit topilmadi
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Qidiruv so‘zini o‘zgartiring yoki filtrlarni tozalang.
          </p>
          <button
            onClick={() => {
              setQuery("");
              setStatusFilter("all");
              setModuleFilter(0);
            }}
            className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200"
          >
            Filtrlarni tozalash
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((unit) => {
            const prog = state.unitProgress[unit.number];
            const status = getUnitStatus(prog);
            const isBuiltin = hasBuiltinLesson(unit.number);
            const isCached = Boolean(cachedLessons[unit.number]);
            const mod = MODULES.find((m) => m.id === unit.moduleId);

            return (
              <button
                key={unit.number}
                onClick={() => onOpenUnit(unit.number)}
                className="text-left bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
              >
                <div className="space-y-2">
                  {/* Quiet unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="truncate">
                      <span className="font-mono tabular-nums font-medium text-slate-700 dark:text-slate-300">
                        Unit {unit.number}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{unit.cefr}</span>
                      <span className="mx-1.5">·</span>
                      <span>{mod?.titleEn}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {unit.titleEn}
                  </h3>
                  <div className="text-sm font-medium text-blue-700 dark:text-blue-400">
                    {unit.titleUz}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                    {unit.shortDescUz}
                  </p>
                </div>

                <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {unit.related.length > 0 && query.trim().length > 0 && (
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      Bog‘liq:{" "}
                      {unit.related
                        .slice(0, 3)
                        .map((r) => `U${r} (${UNIT_MAP[r]?.titleUz})`)
                        .join(", ")}
                    </div>
                  )}
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        status === "mastered"
                          ? "text-emerald-700 dark:text-emerald-400"
                          : status === "in_progress"
                          ? "text-blue-700 dark:text-blue-400"
                          : "text-slate-500 dark:text-slate-400"
                      }`}
                    >
                      {status === "mastered" ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : status === "in_progress" ? (
                        <Clock className="w-3.5 h-3.5" />
                      ) : (
                        <Circle className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {status === "mastered"
                          ? `O‘zlashtirildi${prog?.bestTestScore ? ` (${prog.bestTestScore}%)` : ""}`
                          : status === "in_progress"
                          ? "O‘rganilmoqda"
                          : "Boshlanmagan"}
                      </span>
                    </span>

                    <span className="text-[11px] text-slate-500 dark:text-slate-400">
                      {isBuiltin ? "Tayyor dars" : isCached ? "Keshda saqlangan" : "AI orqali tayyorlanadi"}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
