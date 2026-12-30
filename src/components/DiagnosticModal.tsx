import { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, X } from "lucide-react";
import { DIAGNOSTIC_QUESTIONS, evaluateDiagnostic } from "../data/diagnosticTest";
import { DiagnosticResult } from "../types";

interface DiagnosticModalProps {
  onComplete: (result: DiagnosticResult) => void;
  onClose: () => void;
}

export function DiagnosticModal({ onComplete, onClose }: DiagnosticModalProps) {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<DiagnosticResult | null>(null);

  const q = DIAGNOSTIC_QUESTIONS[index];
  const answeredCount = Object.keys(answers).length;
  const pct = Math.round(((index + 1) / DIAGNOSTIC_QUESTIONS.length) * 100);

  const handleSelect = (opt: string) => {
    setAnswers((prev) => ({ ...prev, [q.id]: opt }));
  };

  const handleFinish = () => {
    const res = evaluateDiagnostic(answers);
    setResult(res);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {result ? "Diagnostik test natijasi" : "30 savollik diagnostik test"}
            </h2>
            {!result && (
              <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Savol {index + 1} / {DIAGNOSTIC_QUESTIONS.length} · Daraja: {q.level} · Unit {q.unitRef}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close diagnostic test"
            className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {!result ? (
            <div className="space-y-6">
              <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-all duration-200"
                  style={{ width: `${pct}%` }}
                />
              </div>

              <div className="space-y-4">
                <p className="text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {q.question}
                </p>

                <div className="space-y-2.5">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelect(opt)}
                        className={`w-full text-left px-4 py-3.5 rounded-lg border text-sm font-medium transition-colors ${
                          selected
                            ? "border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/50 dark:text-blue-200"
                            : "border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Taxminiy daraja</div>
                  <div className="font-display text-3xl font-semibold text-blue-700 dark:text-blue-400 mt-1">
                    {result.estimatedLevel}
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">To‘g‘ri javoblar</div>
                  <div className="font-mono tabular-nums text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
                    {result.score}/{result.total}
                  </div>
                </div>
                <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div className="text-xs text-slate-500 dark:text-slate-400">Natija</div>
                  <div className="font-mono tabular-nums text-3xl font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                    {result.percentage}%
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Individual o‘quv yo‘lingiz tayyor</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {result.needsFoundations
                    ? "Sizning darajangiz A1–A2 oralig‘ida baholandi. Tavsiya: avval «My Learning Path» bo‘limidagi 4 ta boshlang‘ich tayyorlov darsini ko‘rib chiqing, so‘ngra Unit 1 dan bosqichma-bosqich barcha 145 ta Unitni o‘zlashtiring."
                    : `Siz ${result.estimatedLevel} darajadasiz! Tavsiya etilgan boshlanish nuqtasi: Unit ${result.recommendedStartUnit}. Shunga qaramay, oldingi Unitlarni ham istalgan vaqtda ko‘rib chiqishingiz mumkin.`}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
          {!result ? (
            <>
              <button
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-300 disabled:opacity-40 whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Oldingi</span>
              </button>

              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums hidden sm:inline">
                Belgilangan: {answeredCount} / {DIAGNOSTIC_QUESTIONS.length}
              </span>

              {index < DIAGNOSTIC_QUESTIONS.length - 1 ? (
                <button
                  onClick={() => setIndex((i) => i + 1)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium whitespace-nowrap"
                >
                  <span>Keyingi</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinish}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-medium whitespace-nowrap"
                >
                  <span>Natijani ko‘rish</span>
                  <CheckCircle2 className="w-4 h-4" />
                </button>
              )}
            </>
          ) : (
            <button
              onClick={() => onComplete(result)}
              className="w-full px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium"
            >
              O‘quv yo‘limni saqlash va boshlash
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
