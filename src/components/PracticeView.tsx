import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Send, XCircle } from "lucide-react";
import { PRACTICE_SCENARIOS } from "../data/revisions";
import { ALL_UNITS, UNIT_MAP } from "../data/syllabus";
import { evaluatePracticeApi } from "../lib/api";
import { PracticeEvaluation } from "../types";

interface PracticeTurn {
  questionEn: string;
  userAnswerEn: string;
  evaluation: PracticeEvaluation;
}

interface PracticeViewProps {
  activeUnitNumber: number;
  onLogPracticeMinute: () => void;
}

export function PracticeView({ activeUnitNumber, onLogPracticeMinute }: PracticeViewProps) {
  const [selectedScenarioId, setSelectedScenarioId] = useState(PRACTICE_SCENARIOS[0].id);
  const [targetUnitNum, setTargetUnitNum] = useState(activeUnitNumber || 1);
  const [currentQuestion, setCurrentQuestion] = useState(PRACTICE_SCENARIOS[0].starterQuestionEn);
  const [currentHint, setCurrentHint] = useState(PRACTICE_SCENARIOS[0].hintUz);
  const [answer, setAnswer] = useState("");
  const [turns, setTurns] = useState<PracticeTurn[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scenario =
    PRACTICE_SCENARIOS.find((s) => s.id === selectedScenarioId) || PRACTICE_SCENARIOS[0];
  const targetUnit = UNIT_MAP[targetUnitNum] || UNIT_MAP[1];

  const handleSelectScenario = (id: string) => {
    const found = PRACTICE_SCENARIOS.find((s) => s.id === id);
    if (!found) return;
    setSelectedScenarioId(id);
    setTargetUnitNum(found.recommendedUnit);
    setCurrentQuestion(found.starterQuestionEn);
    setCurrentHint(found.hintUz);
    setTurns([]);
    setAnswer("");
    setError(null);
  };

  const handleSubmit = async () => {
    const trimmed = answer.trim();
    if (!trimmed) return;
    setLoading(true);
    setError(null);
    try {
      const evalRes = await evaluatePracticeApi({
        scenarioTitle: scenario.titleEn,
        questionEn: currentQuestion,
        userAnswerEn: trimmed,
        targetUnitNumber: targetUnit.number,
        targetUnitTitle: targetUnit.titleEn,
      });
      setTurns((prev) => [
        ...prev,
        { questionEn: currentQuestion, userAnswerEn: trimmed, evaluation: evalRes },
      ]);
      setCurrentQuestion(evalRes.followUpQuestionEn);
      setCurrentHint(evalRes.followUpHintUz);
      setAnswer("");
      onLogPracticeMinute();
    } catch (err) {
      setError((err as Error).message || "Javobni tahlil qilishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <div className="text-xs text-slate-500 dark:text-slate-400">
          Real-Life Grammar Practice · Jonli vaziyatlar
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
          Hayotiy vaziyatlarda grammatika amaliyoti
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 max-w-2xl">
          O‘rgangan qoidalaringizni haqiqiy suhbatlarda ishlating. AI tizim har bir gapingizni
          tekshiradi, xatolarni tushuntiradi va yanada tabiiy variantni taklif qiladi.
        </p>
      </div>

      {/* Scenario Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {PRACTICE_SCENARIOS.map((sc) => {
          const active = sc.id === selectedScenarioId;
          return (
            <button
              key={sc.id}
              onClick={() => handleSelectScenario(sc.id)}
              className={`text-left p-4 rounded-xl border transition-colors ${
                active
                  ? "border-blue-600 bg-blue-50/60 dark:border-blue-500 dark:bg-blue-950/30"
                  : "bg-white dark:bg-[#0F172A] border-slate-200 dark:border-slate-800 hover:border-blue-400"
              }`}
            >
              <div className="text-xs text-slate-500 dark:text-slate-400 font-mono tabular-nums mb-1">
                Tavsiya: Unit {sc.recommendedUnit}
              </div>
              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {sc.titleUz}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2">
                {sc.contextUz}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Conversation Workspace */}
      <section className="bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {scenario.titleUz} ({scenario.titleEn})
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {scenario.contextUz}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="target-unit" className="text-xs text-slate-500 dark:text-slate-400">
              Maqsadli Unit:
            </label>
            <select
              id="target-unit"
              value={targetUnitNum}
              onChange={(e) => setTargetUnitNum(Number(e.target.value))}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 max-w-[200px]"
            >
              {ALL_UNITS.map((u) => (
                <option key={u.number} value={u.number}>
                  U{u.number}: {u.titleEn}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* History of Evaluated Turns */}
        {turns.length > 0 && (
          <div className="space-y-4">
            {turns.map((turn, i) => (
              <div
                key={i}
                className="space-y-3 pb-4 border-b border-slate-200 dark:border-slate-800"
              >
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-900 dark:text-slate-100">AI:</strong>{" "}
                  {turn.questionEn}
                </div>
                <div className="text-sm text-slate-900 dark:text-slate-100 bg-slate-50 dark:bg-slate-800/60 p-3 rounded-lg border border-slate-200 dark:border-slate-700">
                  <strong>Siz:</strong> {turn.userAnswerEn}
                </div>

                {/* Strict evaluation card */}
                <div
                  className={`p-4 rounded-xl border space-y-2.5 text-sm ${
                    turn.evaluation.isCorrect
                      ? "bg-emerald-50/50 border-emerald-200 dark:bg-emerald-950/25 dark:border-emerald-900"
                      : "bg-amber-50/50 border-amber-200 dark:bg-amber-950/25 dark:border-amber-900"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 font-semibold text-xs ${
                        turn.evaluation.isCorrect
                          ? "text-emerald-700 dark:text-emerald-400"
                          : "text-amber-700 dark:text-amber-400"
                      }`}
                    >
                      {turn.evaluation.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <XCircle className="w-4 h-4" />
                      )}
                      <span>
                        {turn.evaluation.isCorrect
                          ? "Grammatik jihatdan to‘g‘ri"
                          : "Xatolik aniqlandi — tuzatishga qarang"}
                      </span>
                    </span>
                    <span className="font-mono tabular-nums text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Baho: {turn.evaluation.score}/100
                    </span>
                  </div>

                  {!turn.evaluation.isCorrect && (
                    <div className="space-y-1 text-xs">
                      <div>
                        <span className="text-slate-500 dark:text-slate-400">
                          Tuzatilgan variant:{" "}
                        </span>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          {turn.evaluation.correctedEn}
                        </span>
                      </div>
                      {turn.evaluation.errorsUz.length > 0 && (
                        <ul className="list-disc pl-4 text-slate-700 dark:text-slate-300 space-y-0.5">
                          {turn.evaluation.errorsUz.map((e, idx) => (
                            <li key={idx}>{e}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}

                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-semibold">Tabiiyroq (B2/C1) variant: </span>
                    <span className="text-blue-700 dark:text-blue-400 font-medium">
                      {turn.evaluation.betterNaturalEn}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    <strong>Qoida izohi:</strong> {turn.evaluation.ruleExplanationUz}{" "}
                    {turn.evaluation.feedbackUz}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Current AI Question Prompt */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5">
          <div className="text-xs font-medium text-blue-700 dark:text-blue-400">
            Suhbatdosh savoli
          </div>
          <p className="text-base font-semibold text-slate-900 dark:text-slate-100">
            {currentQuestion}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{currentHint}</p>
        </div>

        {error && (
          <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        <div className="space-y-3">
          <textarea
            rows={3}
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                handleSubmit();
              }
            }}
            placeholder="Javobingizni ingliz tilida yozing... (Ctrl+Enter — tekshirish)"
            className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Maqsadli mavzu: Unit {targetUnit.number} — {targetUnit.titleUz}
            </span>
            <button
              onClick={handleSubmit}
              disabled={loading || !answer.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white text-sm font-medium whitespace-nowrap"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Tekshirilmoqda...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Tekshirish va davom etish</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
