import { useState } from "react";
import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from "lucide-react";
import { Exercise } from "../types";
import { checkExerciseAnswer } from "../lib/grading";

interface ExerciseCardProps {
  exercise: Exercise;
  index: number;
  savedResult?: { correct: boolean; userAnswer: string; attempts: number };
  onSubmitResult: (exercise: Exercise, userAnswer: string, isCorrect: boolean) => void;
  showDifficulty?: boolean;
}

const TYPE_LABELS: Record<Exercise["type"], string> = {
  multiple_choice: "Test (Multiple Choice)",
  fill_blank: "Bo‘sh joyni to‘ldirish",
  error_correction: "Xatoni topish",
  transformation: "Gapni qayta tuzish",
  translation: "Tarjima (UZ → EN)",
  context: "Hayotiy vaziyat",
};

const DIFF_LABELS: Record<Exercise["difficulty"], string> = {
  easy: "Oson",
  medium: "O‘rta",
  hard: "Qiyin",
};

export function ExerciseCard({
  exercise,
  index,
  savedResult,
  onSubmitResult,
  showDifficulty = true,
}: ExerciseCardProps) {
  const [input, setInput] = useState(savedResult?.userAnswer || "");
  const [submitted, setSubmitted] = useState(Boolean(savedResult));
  const [isCorrect, setIsCorrect] = useState(savedResult?.correct || false);
  const [showHint, setShowHint] = useState(false);

  const hasOptions = Array.isArray(exercise.options) && exercise.options.length > 0;

  const handleCheck = (valueToCheck?: string) => {
    const val = (valueToCheck ?? input).trim();
    if (!val) return;
    const ok = checkExerciseAnswer(exercise, val);
    setInput(val);
    setIsCorrect(ok);
    setSubmitted(true);
    onSubmitResult(exercise, val, ok);
  };

  const handleRetry = () => {
    setSubmitted(false);
    setInput("");
    setIsCorrect(false);
  };

  return (
    <div
      className={`rounded-xl border p-5 space-y-4 transition-colors ${
        submitted
          ? isCorrect
            ? "bg-emerald-50/40 border-emerald-200 dark:bg-emerald-950/20 dark:border-emerald-900"
            : "bg-red-50/40 border-red-200 dark:bg-red-950/20 dark:border-red-900"
          : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800"
      }`}
    >
      {/* Top quiet metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          <span className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
            {index + 1}.
          </span>
          <span className="mx-1.5">·</span>
          <span>{TYPE_LABELS[exercise.type]}</span>
          {showDifficulty && (
            <>
              <span className="mx-1.5">·</span>
              <span
                className={
                  exercise.difficulty === "hard"
                    ? "text-amber-700 dark:text-amber-400 font-medium"
                    : exercise.difficulty === "medium"
                    ? "text-blue-700 dark:text-blue-400 font-medium"
                    : ""
                }
              >
                {DIFF_LABELS[exercise.difficulty]}
              </span>
            </>
          )}
        </span>

        {submitted && (
          <span
            className={`inline-flex items-center gap-1 font-medium ${
              isCorrect
                ? "text-emerald-700 dark:text-emerald-400"
                : "text-red-700 dark:text-red-400"
            }`}
          >
            {isCorrect ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>To‘g‘ri</span>
              </>
            ) : (
              <>
                <XCircle className="w-3.5 h-3.5" />
                <span>Noto‘g‘ri</span>
              </>
            )}
          </span>
        )}
      </div>

      {/* Prompt & Sentence */}
      <div className="space-y-1.5">
        <p className="text-sm text-slate-600 dark:text-slate-300">{exercise.promptUz}</p>
        <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
          {exercise.sentence}
        </p>
      </div>

      {/* Input / Options */}
      {hasOptions ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {exercise.options!.map((opt) => {
            const picked = input === opt;
            const isAnswer = opt === exercise.correctAnswer;
            let cls =
              "border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/70";
            if (submitted) {
              if (isAnswer) {
                cls =
                  "border-emerald-600 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200";
              } else if (picked && !isCorrect) {
                cls =
                  "border-red-500 bg-red-50 text-red-900 dark:bg-red-950/60 dark:text-red-200";
              }
            } else if (picked) {
              cls =
                "border-blue-600 bg-blue-50 text-blue-900 dark:bg-blue-950/60 dark:text-blue-200";
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={submitted}
                onClick={() => handleCheck(opt)}
                className={`text-left px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors ${cls}`}
              >
                {opt}
              </button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={input}
            disabled={submitted}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !submitted) handleCheck();
            }}
            placeholder="Javobingizni yozing..."
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600 disabled:opacity-75"
          />
          {!submitted && (
            <button
              type="button"
              onClick={() => handleCheck()}
              disabled={!input.trim()}
              className="px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white text-sm font-medium whitespace-nowrap shrink-0"
            >
              Tekshirish
            </button>
          )}
        </div>
      )}

      {/* Hint before revealing answer */}
      {!submitted && exercise.hintUz && (
        <div>
          <button
            type="button"
            onClick={() => setShowHint((v) => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-blue-700 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{showHint ? "Yordamni yashirish" : "Avval o‘ylab ko‘ring — kichik ishora olish"}</span>
          </button>
          {showHint && (
            <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
              {exercise.hintUz}
            </p>
          )}
        </div>
      )}

      {/* Pedagogical Explanation */}
      {submitted && (
        <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 space-y-2.5 text-sm">
          {!isCorrect && (
            <div>
              <span className="text-slate-500 dark:text-slate-400">To‘g‘ri javob: </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {exercise.correctAnswer}
              </span>
            </div>
          )}
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
            <span className="font-medium text-slate-900 dark:text-slate-100">Izoh: </span>
            {exercise.explanationUz}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <span className="font-medium text-slate-800 dark:text-slate-200">Qoida: </span>
            {exercise.ruleUz}
          </p>
          <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs space-y-0.5">
            <div className="font-medium text-slate-800 dark:text-slate-200">
              Qo‘shimcha misol: {exercise.extraExampleEn}
            </div>
            <div className="text-slate-500 dark:text-slate-400">{exercise.extraExampleUz}</div>
          </div>

          {!isCorrect && (
            <button
              type="button"
              onClick={handleRetry}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Qayta urinib ko‘rish</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
