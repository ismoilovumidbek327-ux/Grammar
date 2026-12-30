import { useRef, useState } from "react";
import { Download, Moon, RotateCcw, Sun, Trash2, Upload } from "lucide-react";
import { AppSettings, AppState } from "../types";
import { exportProgressJson } from "../lib/storage";

interface SettingsViewProps {
  state: AppState;
  cachedLessonCount: number;
  onUpdateSettings: (partial: Partial<AppSettings>) => void;
  onImportState: (imported: AppState) => void;
  onClearLessonCache: () => void;
  onResetAll: () => void;
}

export function SettingsView({
  state,
  cachedLessonCount,
  onUpdateSettings,
  onImportState,
  onClearLessonCache,
  onResetAll,
}: SettingsViewProps) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleExport = () => {
    const json = exportProgressJson(state);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `grammar-academy-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg("Zaxira nusxa (JSON) muvaffaqiyatli yuklab olindi.");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const nextState = parsed?.state || parsed;
        if (nextState && typeof nextState === "object" && nextState.unitProgress) {
          onImportState(nextState as AppState);
          setStatusMsg("Natijalar muvaffaqiyatli tiklandi!");
        } else {
          setStatusMsg("Fayl formati noto‘g‘ri.");
        }
      } catch {
        setStatusMsg("JSON faylni o‘qib bo‘lmadi.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Profil, ko‘rinish va ma'lumotlar zaxirasi
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
          Sozlamalar
        </h1>
      </div>

      {statusMsg && (
        <div className="p-3.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 text-xs font-medium text-emerald-800 dark:text-emerald-300">
          {statusMsg}
        </div>
      )}

      {/* Profile & Goal */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Shaxsiy profil
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="learner-name" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Ismingiz
            </label>
            <input
              id="learner-name"
              type="text"
              value={state.settings.learnerName}
              onChange={(e) => onUpdateSettings({ learnerName: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="daily-goal" className="text-xs font-medium text-slate-700 dark:text-slate-300">
              Kunlik o‘qish maqsadi (daqiqa)
            </label>
            <input
              id="daily-goal"
              type="number"
              min={10}
              max={240}
              step={5}
              value={state.settings.dailyGoalMinutes}
              onChange={(e) =>
                onUpdateSettings({ dailyGoalMinutes: Math.max(10, Number(e.target.value) || 25) })
              }
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100"
            />
          </div>
        </div>
      </section>

      {/* Theme */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Mavzu (Ko‘rinish)
        </h2>
        <div className="grid grid-cols-2 gap-3 max-w-sm">
          <button
            onClick={() => onUpdateSettings({ theme: "light" })}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium ${
              state.settings.theme === "light"
                ? "border-blue-600 bg-blue-50 text-blue-800"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            <Sun className="w-4 h-4" />
            <span>Light mode</span>
          </button>
          <button
            onClick={() => onUpdateSettings({ theme: "dark" })}
            className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium ${
              state.settings.theme === "dark"
                ? "border-blue-500 bg-blue-950/60 text-blue-200"
                : "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
            }`}
          >
            <Moon className="w-4 h-4" />
            <span>Dark mode</span>
          </button>
        </div>
      </section>

      {/* Backup & Storage */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-4">
        <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
          Ma'lumotlar va zaxira nusxa
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          Barcha natijalaringiz, o‘zlashtirilgan Unitlar, takrorlash jadvali va AI dars keshi
          brauzeringizda mahalliy (localStorage) saqlanadi. Istalgan vaqtda JSON zaxira nusxasini
          yuklab olishingiz yoki qayta tiklashingiz mumkin.
        </p>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Download className="w-4 h-4" />
            <span>Natijalarni eksport qilish (JSON)</span>
          </button>

          <button
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <Upload className="w-4 h-4" />
            <span>Zaxiradan tiklash</span>
          </button>
          <input ref={fileRef} type="file" accept="application/json" onChange={handleImport} className="hidden" />
        </div>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-slate-500 dark:text-slate-400">
            Keshda saqlangan AI darslar: <span className="font-mono tabular-nums font-semibold">{cachedLessonCount}</span> ta
          </div>
          <button
            onClick={() => {
              onClearLessonCache();
              setStatusMsg("AI darslar keshi tozalandi (natijalaringiz saqlanib qoldi).");
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Dars keshini tozalash</span>
          </button>
        </div>
      </section>

      {/* Danger Zone */}
      <section className="bg-white dark:bg-[#0F172A] border border-red-200 dark:border-red-900/60 rounded-xl p-6 space-y-3">
        <h2 className="font-display text-lg font-semibold text-red-700 dark:text-red-400">
          Progressni nolga tushirish
        </h2>
        <p className="text-xs text-slate-600 dark:text-slate-400">
          Bu amal barcha o‘zlashtirilgan Unitlar, test ballari, diagnostika natijasi va suhbat
          tarixini o‘chirib tashlaydi.
        </p>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-red-300 dark:border-red-800 text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Barcha natijalarni o‘chirish</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                onResetAll();
                setConfirmReset(false);
                setStatusMsg("Barcha progress muvaffaqiyatli tozalandi.");
              }}
              className="px-4 py-2 rounded-lg bg-red-700 hover:bg-red-800 text-white text-xs font-medium"
            >
              Ha, barchasini o‘chirish
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              Bekor qilish
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
