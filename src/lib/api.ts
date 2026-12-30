import { ChatMessage, Exercise, PracticeEvaluation, UnitLessonData, UnitMeta } from "../types";

async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data?.error || `Server error (${response.status})`);
  }
  return data as T;
}

export async function generateUnitLessonApi(
  unit: UnitMeta,
  moduleName: string,
  relatedTitles: string[]
): Promise<UnitLessonData> {
  const data = await postJson<{ lesson: Omit<UnitLessonData, "source"> }>("/api/lesson/generate", {
    unitNumber: unit.number,
    titleEn: unit.titleEn,
    titleUz: unit.titleUz,
    moduleName,
    cefr: unit.cefr,
    shortDescUz: unit.shortDescUz,
    relatedTitles,
  });
  return { ...data.lesson, source: "ai-cached" };
}

export async function generateExercisesApi(params: {
  unitNumber: number;
  titleEn: string;
  titleUz: string;
  count?: number;
  focusNote?: string;
}): Promise<Exercise[]> {
  const data = await postJson<{ exercises: Exercise[] }>("/api/exercises/generate", params);
  return data.exercises;
}

export async function sendTutorMessageApi(
  messages: ChatMessage[],
  userContext: {
    cefrLevel?: string;
    activeUnit?: number;
    masteredUnits?: number[];
    weakUnits?: number[];
    recentMistakes?: { unit: number; userAnswer: string; correctAnswer: string; rule: string }[];
  }
): Promise<string> {
  const data = await postJson<{ reply: string }>("/api/tutor/chat", { messages, userContext });
  return data.reply;
}

export async function evaluatePracticeApi(params: {
  scenarioTitle: string;
  questionEn: string;
  userAnswerEn: string;
  targetUnitNumber: number;
  targetUnitTitle: string;
}): Promise<PracticeEvaluation> {
  const data = await postJson<{ evaluation: PracticeEvaluation }>("/api/practice/evaluate", params);
  return data.evaluation;
}

export async function generateRevisionApi(params: {
  title: string;
  unitList: number[];
  count?: number;
}): Promise<Exercise[]> {
  const data = await postJson<{ exercises: Exercise[] }>("/api/revision/generate", params);
  return data.exercises;
}
