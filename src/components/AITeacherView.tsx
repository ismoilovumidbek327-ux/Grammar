import { useEffect, useRef, useState } from "react";
import { Loader2, Send, Trash2 } from "lucide-react";
import { UNIT_MAP } from "../data/syllabus";
import { sendTutorMessageApi } from "../lib/api";
import { getWeakUnits } from "../lib/storage";
import { AppState, ChatMessage } from "../types";

interface AITeacherViewProps {
  state: AppState;
  initialPrompt?: string | null;
  onClearInitialPrompt: () => void;
  onAppendMessages: (msgs: ChatMessage[]) => void;
  onClearHistory: () => void;
}

const QUICK_PROMPTS = [
  "Present Perfect va Past Simple farqini juda sodda misollar bilan tushuntirib bering.",
  "Mening oxirgi xatolarim asosida qisqa mashq yaratib bering.",
  "Ushbu gap to‘g‘rimi: «She doesn't likes coffee yesterday»?",
  "Must va Have to farqini kundalik hayotiy vaziyatlarda ko‘rsating.",
];

// Safe inline markdown renderer (bold **text** and inline `code` only, zero dangerouslySetInnerHTML)
function renderFormattedText(text: string) {
  const lines = text.split("\n");
  return lines.map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    const rendered = parts.map((part, j) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={j} className="font-semibold text-slate-900 dark:text-slate-100">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("`") && part.endsWith("`")) {
        return (
          <code
            key={j}
            className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-slate-700 text-slate-900 dark:text-slate-100"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      return <span key={j}>{part}</span>;
    });
    return (
      <div key={i} className={line.trim() === "" ? "h-2" : "leading-relaxed"}>
        {rendered}
      </div>
    );
  });
}

export function AITeacherView({
  state,
  initialPrompt,
  onClearInitialPrompt,
  onAppendMessages,
  onClearHistory,
}: AITeacherViewProps) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const activeUnit = UNIT_MAP[state.activeUnitNumber];
  const masteredCount = Object.values(state.unitProgress).filter((p) => p.mastered).length;

  useEffect(() => {
    if (initialPrompt) {
      setInput(initialPrompt);
      onClearInitialPrompt();
    }
  }, [initialPrompt, onClearInitialPrompt]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.tutorHistory.length, loading]);

  const sendMessage = async (textOverride?: string) => {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;

    const userMsg: ChatMessage = {
      id: `m-${Date.now()}-u`,
      role: "user",
      text,
      timestamp: new Date().toISOString(),
    };
    const nextHistory = [...state.tutorHistory, userMsg];
    onAppendMessages([userMsg]);
    setInput("");
    setLoading(true);
    setError(null);

    try {
      const reply = await sendTutorMessageApi(nextHistory, {
        cefrLevel: state.diagnostic?.estimatedLevel,
        activeUnit: state.activeUnitNumber,
        masteredUnits: Object.values(state.unitProgress)
          .filter((p) => p.mastered)
          .map((p) => p.unitNumber),
        weakUnits: getWeakUnits(state),
        recentMistakes: state.mistakes.slice(0, 6).map((m) => ({
          unit: m.unitNumber,
          userAnswer: m.userAnswer,
          correctAnswer: m.correctAnswer,
          rule: m.ruleUz,
        })),
      });

      const assistantMsg: ChatMessage = {
        id: `m-${Date.now()}-a`,
        role: "assistant",
        text: reply,
        timestamp: new Date().toISOString(),
      };
      onAppendMessages([assistantMsg]);
    } catch (err) {
      setError((err as Error).message || "AI o‘qituvchi bilan bog‘lanishda xatolik yuz berdi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="text-xs text-slate-500 dark:text-slate-400">
            AI Grammar Teacher · O‘zbek tilida muloqot
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-100 mt-1">
            Shaxsiy AI Grammatika O‘qituvchisi
          </h1>
        </div>
        {state.tutorHistory.length > 0 && (
          <button
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 whitespace-nowrap self-start"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Suhbatni tozalash</span>
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Context Sidebar Card */}
        <aside className="lg:col-span-4 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
          <div className="h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
            <img
              src="/src/assets/images/ai_tutor_desk_1798653046402.jpg"
              alt="Grammar reference books and reading lamp"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-5 space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm">
                O‘qituvchi ko‘rib turgan kontekst
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Darajangiz</span>
                <span className="font-mono font-medium text-slate-900 dark:text-slate-100">
                  {state.diagnostic?.estimatedLevel || "Aniqlanmagan"}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">Hozirgi Unit</span>
                <span className="font-medium text-slate-900 dark:text-slate-100 truncate ml-2">
                  U{activeUnit?.number || 1}: {activeUnit?.titleUz}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100 dark:border-slate-800">
                <span className="text-slate-500">O‘zlashtirilgan</span>
                <span className="font-mono tabular-nums font-medium text-slate-900 dark:text-slate-100">
                  {masteredCount} / 145
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-500">So‘nggi xatolar</span>
                <span className="font-mono tabular-nums font-medium text-amber-700 dark:text-amber-400">
                  {state.mistakes.length} ta
                </span>
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="font-semibold text-slate-700 dark:text-slate-300">
                Tezkor savollar
              </div>
              {QUICK_PROMPTS.map((qp) => (
                <button
                  key={qp}
                  onClick={() => sendMessage(qp)}
                  disabled={loading}
                  className="w-full text-left p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-blue-500 text-slate-700 dark:text-slate-300 transition-colors leading-snug"
                >
                  {qp}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Chat Area */}
        <section className="lg:col-span-8 bg-white dark:bg-[#0F172A] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col min-h-[540px] max-h-[72vh]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {state.tutorHistory.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-2">
                <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                  Istalgan grammatik savolingizni bering
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
                  Qoidani qayta tushuntirish, inglizcha gapingizni tekshirish, qo‘shimcha mashq
                  yaratish yoki xatolaringizni tahlil qilish uchun yozing.
                </p>
              </div>
            ) : (
              state.tutorHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-sm ${
                      msg.role === "user"
                        ? "bg-blue-700 text-white"
                        : "bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                    }`}
                  >
                    {msg.role === "assistant" ? renderFormattedText(msg.text) : msg.text}
                  </div>
                </div>
              ))
            )}

            {loading && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-500 dark:text-slate-400">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>O‘qituvchi javob tayyorlamoqda...</span>
                </div>
              </div>
            )}

            {error && (
              <div className="p-3 rounded-lg bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 text-xs text-red-700 dark:text-red-300">
                {error}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Savolingiz yoki tekshirtirmoqchi bo‘lgan inglizcha gapingiz..."
              className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white text-sm font-medium whitespace-nowrap shrink-0"
            >
              <Send className="w-4 h-4" />
              <span>Yuborish</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
