import "dotenv/config";
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL = "gemini-helium";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

function requireApiKey(res: express.Response): boolean {
  if (!process.env.GEMINI_API_KEY) {
    res.status(500).json({
      error: "GEMINI_API_KEY is not configured on the server. Please check Settings > Secrets.",
    });
    return false;
  }
  return true;
}

function parseJsonSafe(raw: string | undefined, fallbackError: string) {
  if (!raw) throw new Error(fallbackError);
  const cleaned = raw
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  return JSON.parse(cleaned);
}

async function callGeminiWithRetry<T>(fn: () => Promise<T>, retries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        const delay = 600 * Math.pow(2, attempt);
        await new Promise((resolve) => setTimeout(resolve, delay));
      }
    }
  }
  throw lastError;
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const e = err as { status?: number; message?: string };
  const msg = e?.message || "AI service error";
  if (msg.includes("API_KEY_INVALID") || msg.includes("PERMISSION_DENIED") || e?.status === 403) {
    return {
      status: 403,
      message: "API kalitida muammo bor. Settings > Secrets bo‘limidan GEMINI_API_KEY ni tekshiring.",
    };
  }
  if (msg.includes("RESOURCE_EXHAUSTED") || e?.status === 429) {
    return {
      status: 429,
      message: "So‘rovlar limiti vaqtincha tugadi. Birozdan so‘ng qayta urinib ko‘ring.",
    };
  }
  return { status: e?.status && e.status >= 400 && e.status < 600 ? e.status : 500, message: msg };
}

const EXERCISE_ARRAY_SCHEMA = {
  type: "array",
  items: {
    type: "object",
    properties: {
      id: { type: "string" },
      type: {
        type: "string",
        enum: [
          "multiple_choice",
          "fill_blank",
          "error_correction",
          "transformation",
          "translation",
          "context",
        ],
      },
      difficulty: { type: "string", enum: ["easy", "medium", "hard"] },
      promptUz: { type: "string" },
      sentence: { type: "string" },
      options: { type: "array", items: { type: "string" } },
      correctAnswer: { type: "string" },
      acceptedAnswers: { type: "array", items: { type: "string" } },
      hintUz: { type: "string" },
      explanationUz: { type: "string" },
      ruleUz: { type: "string" },
      extraExampleEn: { type: "string" },
      extraExampleUz: { type: "string" },
    },
    required: [
      "id",
      "type",
      "difficulty",
      "promptUz",
      "sentence",
      "correctAnswer",
      "explanationUz",
      "ruleUz",
      "extraExampleEn",
      "extraExampleUz",
    ],
  },
};

const LESSON_SCHEMA = {
  type: "object",
  properties: {
    unitNumber: { type: "integer" },
    intro: {
      type: "object",
      properties: {
        summaryUz: { type: "string" },
        whyLearnUz: { type: "string" },
        dailyLifeUseUz: { type: "string" },
        connectedTopicsUz: { type: "array", items: { type: "string" } },
      },
      required: ["summaryUz", "whyLearnUz", "dailyLifeUseUz", "connectedTopicsUz"],
    },
    explanationSections: {
      type: "array",
      items: {
        type: "object",
        properties: {
          questionTitleUz: { type: "string" },
          bodyUz: { type: "string" },
          keyPointUz: { type: "string" },
        },
        required: ["questionTitleUz", "bodyUz"],
      },
    },
    formulas: {
      type: "array",
      items: {
        type: "object",
        properties: {
          labelEn: { type: "string" },
          labelUz: { type: "string" },
          tone: { type: "string", enum: ["positive", "negative", "question", "special"] },
          pattern: { type: "string" },
          noteUz: { type: "string" },
          examples: {
            type: "array",
            items: {
              type: "object",
              properties: {
                en: { type: "string" },
                uz: { type: "string" },
              },
              required: ["en", "uz"],
            },
          },
        },
        required: ["labelEn", "labelUz", "tone", "pattern", "noteUz", "examples"],
      },
    },
    examples: {
      type: "array",
      items: {
        type: "object",
        properties: {
          domain: { type: "string" },
          en: { type: "string" },
          uz: { type: "string" },
          highlight: { type: "string" },
        },
        required: ["domain", "en", "uz"],
      },
    },
    comparison: {
      type: "object",
      properties: {
        titleUz: { type: "string" },
        leftTitle: { type: "string" },
        rightTitle: { type: "string" },
        rows: {
          type: "array",
          items: {
            type: "object",
            properties: {
              aspectUz: { type: "string" },
              leftContent: { type: "string" },
              rightContent: { type: "string" },
            },
            required: ["aspectUz", "leftContent", "rightContent"],
          },
        },
        wrongVsRight: {
          type: "array",
          items: {
            type: "object",
            properties: {
              wrong: { type: "string" },
              right: { type: "string" },
              noteUz: { type: "string" },
            },
            required: ["wrong", "right", "noteUz"],
          },
        },
      },
      required: ["titleUz", "leftTitle", "rightTitle", "rows", "wrongVsRight"],
    },
    commonMistakes: {
      type: "array",
      items: {
        type: "object",
        properties: {
          incorrect: { type: "string" },
          correct: { type: "string" },
          whyWrongUz: { type: "string" },
          ruleUz: { type: "string" },
          memoryTipUz: { type: "string" },
        },
        required: ["incorrect", "correct", "whyWrongUz", "ruleUz", "memoryTipUz"],
      },
    },
    interactiveExamples: {
      type: "array",
      items: {
        type: "object",
        properties: {
          id: { type: "string" },
          kind: {
            type: "string",
            enum: ["fill_blank", "spot_error", "choose_option", "reorder", "translate"],
          },
          promptUz: { type: "string" },
          sentence: { type: "string" },
          options: { type: "array", items: { type: "string" } },
          answer: { type: "string" },
          explanationUz: { type: "string" },
        },
        required: ["id", "kind", "promptUz", "sentence", "answer", "explanationUz"],
      },
    },
    summary: {
      type: "object",
      properties: {
        keyRulesUz: { type: "array", items: { type: "string" } },
        formulaRecap: { type: "array", items: { type: "string" } },
        rememberTipsUz: { type: "array", items: { type: "string" } },
        mustKnowUz: { type: "array", items: { type: "string" } },
      },
      required: ["keyRulesUz", "formulaRecap", "rememberTipsUz", "mustKnowUz"],
    },
    exercises: EXERCISE_ARRAY_SCHEMA,
  },
  required: [
    "unitNumber",
    "intro",
    "explanationSections",
    "formulas",
    "examples",
    "comparison",
    "commonMistakes",
    "interactiveExamples",
    "summary",
    "exercises",
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "2mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ ok: true, hasKey: Boolean(process.env.GEMINI_API_KEY) });
  });

  // Generate complete A-H lesson + 20 exercises for any Unit 1..145
  app.post("/api/lesson/generate", async (req, res) => {
    if (!requireApiKey(res)) return;
    const { unitNumber, titleEn, titleUz, moduleName, cefr, shortDescUz, relatedTitles } = req.body ?? {};
    if (!unitNumber || !titleEn) {
      res.status(400).json({ error: "unitNumber and titleEn are required." });
      return;
    }

    try {
      const prompt = `Create a comprehensive, deeply clear, 100% ORIGINAL English grammar lesson for Uzbek learners.

Unit: ${unitNumber} of 145
English Title: ${titleEn}
Uzbek Title: ${titleUz || titleEn}
Module: ${moduleName || ""}
CEFR Level: ${cefr || "B1"}
Focus: ${shortDescUz || ""}
Related Units: ${Array.isArray(relatedTitles) ? relatedTitles.join(", ") : ""}

STRICT ORIGINALITY & SCOPE RULES:
- Stay faithful to the exact grammar scope of Unit ${unitNumber} ("${titleEn}") as taught in standard intermediate English grammar courses (Raymond Murphy's 145-unit sequence), WITHOUT copying any copyrighted textbook sentences or exercises verbatim.
- Write all explanations, tips, notes, and instructions in clear, natural, modern Uzbek (using standard Latin script with proper o‘ and g‘). Keep all English grammar terms, formulas, and English example sentences in English.
- Do NOT write superficial explanations. Explain what it is, when it is used, why it works that way, how to form positive/negative/question (or relevant structures), and how it differs from similar structures.

REQUIRED QUANTITIES:
1. explanationSections: at least 5 thorough Q&A sections (e.g., "Bu mavzu nima?", "Qachon ishlatiladi?", "Qanday yasaladi?", "Muhim istisnolar", "Boshqa mavzulardan farqi").
2. formulas: 3 to 4 visual formula cards (tone: positive/negative/question/special), each with at least 3 original English examples with Uzbek translations.
3. examples: exactly 10 original real-life examples covering diverse daily domains (School/University, Studying English, Daily routine, Family/Friends, Shopping, Travelling, Work/Business, Technology, Social media, Future plans, Sports, Money, Everyday conversations, Personal experiences).
4. comparison: 1 clear comparison table (4 rows comparing this structure vs the closest easily confused structure) + 3 wrongVsRight pairs.
5. commonMistakes: exactly 5 common mistakes Uzbek learners actually make, with incorrect, correct, whyWrongUz, ruleUz, memoryTipUz.
6. interactiveExamples: exactly 5 quick checks (1 fill_blank, 1 spot_error, 1 choose_option, 1 reorder, 1 translate).
7. summary: concise keyRulesUz (4), formulaRecap (3), rememberTipsUz (3), mustKnowUz (3).
8. exercises: EXACTLY 20 original graded exercises with exact type distribution:
   - 5 "multiple_choice" (include 4 options array each)
   - 3 "fill_blank" (use ___ in sentence)
   - 3 "error_correction" (sentence has 1 clear error; correctAnswer is the full corrected sentence)
   - 3 "transformation" (transform sentence per promptUz)
   - 3 "translation" (translate Uzbek sentence in sentence/promptUz into English)
   - 3 "context" (real-life situation prompt requiring a natural sentence or choosing best option; include options for 1 or keep all typed input)
   Balance difficulties across "easy" (7), "medium" (7), and "hard" (6).
   Use unique IDs like "u${unitNumber}-ex-1" ... "u${unitNumber}-ex-20".
   Provide acceptedAnswers array for non-multiple-choice questions with sensible punctuation/contraction variations.
   Every exercise MUST include detailed explanationUz, ruleUz, extraExampleEn, and extraExampleUz.`;

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: MODEL,
          input: prompt,
          system_instruction:
            "You are a distinguished English grammar professor teaching Uzbek students. Produce accurate, crystal-clear, strictly original pedagogical JSON matching the provided schema.",
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: LESSON_SCHEMA,
          },
          store: false,
        })
      );

      const lesson = parseJsonSafe(interaction.output_text, "AI did not return lesson JSON.");
      res.json({ lesson });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Generate fresh exercises for Spaced Repetition or extra practice
  app.post("/api/exercises/generate", async (req, res) => {
    if (!requireApiKey(res)) return;
    const { unitNumber, titleEn, titleUz, count = 8, focusNote } = req.body ?? {};
    if (!unitNumber || !titleEn) {
      res.status(400).json({ error: "unitNumber and titleEn are required." });
      return;
    }

    try {
      const safeCount = Math.min(Math.max(Number(count) || 8, 5), 20);
      const prompt = `Generate ${safeCount} brand-new, ORIGINAL English grammar exercises testing Unit ${unitNumber}: "${titleEn}" (${titleUz || ""}) for Uzbek learners.
${focusNote ? `Extra focus (based on learner's previous mistakes): ${focusNote}` : ""}
Do NOT reuse textbook sentences. Mix types: multiple_choice (with 4 options), fill_blank (with ___), error_correction, transformation, translation (Uzbek to English), and context.
Spread difficulties across easy, medium, and hard.
IDs must start with "sr-u${unitNumber}-${Date.now()}-".
Provide accurate acceptedAnswers (contractions/punctuation variations), explanationUz, ruleUz, extraExampleEn, and extraExampleUz.`;

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: MODEL,
          input: prompt,
          system_instruction:
            "You are an expert English grammar assessment designer for Uzbek learners. Output strictly valid JSON array matching the schema.",
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: { exercises: EXERCISE_ARRAY_SCHEMA },
              required: ["exercises"],
            },
          },
          store: false,
        })
      );

      const parsed = parseJsonSafe(interaction.output_text, "AI did not return exercises.");
      res.json({ exercises: parsed.exercises });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // AI Grammar Teacher chat
  app.post("/api/tutor/chat", async (req, res) => {
    if (!requireApiKey(res)) return;
    const { messages, userContext } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      res.status(400).json({ error: "messages array is required." });
      return;
    }

    try {
      const contextLines: string[] = [];
      if (userContext?.cefrLevel) contextLines.push(`Student CEFR level: ${userContext.cefrLevel}`);
      if (userContext?.activeUnit) contextLines.push(`Currently studying: Unit ${userContext.activeUnit}`);
      if (Array.isArray(userContext?.masteredUnits) && userContext.masteredUnits.length > 0) {
        contextLines.push(`Mastered units count: ${userContext.masteredUnits.length}/145`);
      }
      if (Array.isArray(userContext?.weakUnits) && userContext.weakUnits.length > 0) {
        contextLines.push(`Weak/problem units: ${userContext.weakUnits.slice(0, 8).join(", ")}`);
      }
      if (Array.isArray(userContext?.recentMistakes) && userContext.recentMistakes.length > 0) {
        contextLines.push(
          `Recent student mistakes:\n${userContext.recentMistakes
            .slice(0, 6)
            .map((m: { unit: number; userAnswer: string; correctAnswer: string; rule: string }) => `- Unit ${m.unit}: student wrote "${m.userAnswer}", correct "${m.correctAnswer}" (${m.rule})`)
            .join("\n")}`
        );
      }

      const systemInstruction = `You are a warm, rigorous, highly skilled English grammar professor teaching Uzbek students inside English Grammar Academy (145-unit system).
LANGUAGE RULE: Communicate in clear, natural Uzbek (Latin script, proper o‘ and g‘). Always keep English example sentences and grammar terminology in English.
PEDAGOGICAL RULES:
1. NEVER praise or validate a grammatically incorrect English sentence as right. Always point out the exact mistake politely and honestly, give the corrected version, and explain WHY using the exact rule.
2. When explaining complex grammar, break it down step by step using clear formulas and real-life examples with Uzbek translations.
3. Reference relevant Unit numbers (1–145) when helpful.
4. Keep responses crisp, structured, scannable (use bold labels and short bullets), and encouraging without fluff.
5. Take the student's actual learning context and recent mistakes into account when giving examples or practice tasks.

${contextLines.length > 0 ? `CURRENT STUDENT CONTEXT:\n${contextLines.join("\n")}` : ""}`;

      const conversation = messages
        .slice(-14)
        .map((m: { role: string; text: string }) =>
          `${m.role === "assistant" ? "Teacher" : "Student"}: ${String(m.text || "").slice(0, 2000)}`
        )
        .join("\n\n");

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: MODEL,
          input: conversation,
          system_instruction: systemInstruction,
          generation_config: { thinking_level: "low" },
          store: false,
        })
      );

      res.json({ reply: interaction.output_text || "Kechirasiz, javob shakllantirishda muammo bo‘ldi." });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Real-Life Grammar Practice evaluation
  app.post("/api/practice/evaluate", async (req, res) => {
    if (!requireApiKey(res)) return;
    const { scenarioTitle, questionEn, userAnswerEn, targetUnitNumber, targetUnitTitle } = req.body ?? {};
    if (!userAnswerEn || !questionEn) {
      res.status(400).json({ error: "questionEn and userAnswerEn are required." });
      return;
    }

    try {
      const schema = {
        type: "object",
        properties: {
          isCorrect: { type: "boolean" },
          score: { type: "integer" },
          usedTargetGrammar: { type: "boolean" },
          correctedEn: { type: "string" },
          betterNaturalEn: { type: "string" },
          errorsUz: { type: "array", items: { type: "string" } },
          ruleExplanationUz: { type: "string" },
          feedbackUz: { type: "string" },
          followUpQuestionEn: { type: "string" },
          followUpHintUz: { type: "string" },
        },
        required: [
          "isCorrect",
          "score",
          "usedTargetGrammar",
          "correctedEn",
          "betterNaturalEn",
          "errorsUz",
          "ruleExplanationUz",
          "feedbackUz",
          "followUpQuestionEn",
          "followUpHintUz",
        ],
      };

      const prompt = `Evaluate this Uzbek student's real-life English response honestly and accurately.

Scenario: ${scenarioTitle || "Everyday conversation"}
AI's question: "${questionEn}"
Student's reply: "${userAnswerEn}"
Target grammar unit: Unit ${targetUnitNumber || 1} — ${targetUnitTitle || "General English"}

Be strict and honest: if there is ANY grammar mistake, missing article, wrong tense, wrong preposition, or awkward word order, set isCorrect to false and explain it clearly in Uzbek. Give a score from 0 to 100. Provide a corrected version (minimal fix) and a more natural B2/C1 version. End with a natural follow-up question in English to continue the conversation.`;

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: MODEL,
          input: prompt,
          system_instruction:
            "You are a strict, supportive English grammar coach evaluating Uzbek students' real-life spoken/written responses. Never mark incorrect English as correct.",
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema,
          },
          store: false,
        })
      );

      const evaluation = parseJsonSafe(interaction.output_text, "Evaluation failed.");
      res.json({ evaluation });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Mixed Revision Generator
  app.post("/api/revision/generate", async (req, res) => {
    if (!requireApiKey(res)) return;
    const { title, unitList, count = 12 } = req.body ?? {};
    try {
      const safeCount = Math.min(Math.max(Number(count) || 12, 6), 20);
      const prompt = `Create ${safeCount} brand-new, ORIGINAL mixed grammar revision questions for Uzbek students.
Revision Focus: ${title || "General Grammar Revision"}
Target Units: ${Array.isArray(unitList) ? unitList.join(", ") : "Units 1-145"}
Include a balanced mix of multiple_choice (4 options each), fill_blank (___), error_correction, and translation.
Difficulty: mixed easy, medium, hard.
Every question must have explanationUz, ruleUz, extraExampleEn, extraExampleUz, and acceptedAnswers.`;

      const interaction = await callGeminiWithRetry(() =>
        ai.interactions.create({
          model: MODEL,
          input: prompt,
          system_instruction: "Output strictly valid JSON matching the schema.",
          generation_config: { thinking_level: "low" },
          response_format: {
            type: "text",
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: { exercises: EXERCISE_ARRAY_SCHEMA },
              required: ["exercises"],
            },
          },
          store: false,
        })
      );

      const parsed = parseJsonSafe(interaction.output_text, "Revision generation failed.");
      res.json({ exercises: parsed.exercises });
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  // Vite dev middleware or static serving
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, "dist");
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get("*", (_req, res) => {
        res.sendFile(path.join(distDir, "index.html"));
      });
    }
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`English Grammar Academy server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
