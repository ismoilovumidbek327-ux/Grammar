export type CEFRLevel = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

export type NavSection =
  | "dashboard"
  | "learning-path"
  | "units"
  | "practice"
  | "revision"
  | "ai-teacher"
  | "progress"
  | "settings";

export interface GrammarModule {
  id: number;
  titleEn: string;
  titleUz: string;
  descriptionUz: string;
  startUnit: number;
  endUnit: number;
}

export interface UnitMeta {
  number: number;
  moduleId: number;
  titleEn: string;
  titleUz: string;
  cefr: CEFRLevel;
  shortDescUz: string;
  keywords: string[];
  prerequisites: number[];
  related: number[];
}

export type ExerciseType =
  | "multiple_choice"
  | "fill_blank"
  | "error_correction"
  | "transformation"
  | "translation"
  | "context";

export type Difficulty = "easy" | "medium" | "hard";

export interface Exercise {
  id: string;
  type: ExerciseType;
  difficulty: Difficulty;
  promptUz: string;
  sentence: string;
  options?: string[];
  correctAnswer: string;
  acceptedAnswers?: string[];
  hintUz?: string;
  explanationUz: string;
  ruleUz: string;
  extraExampleEn: string;
  extraExampleUz: string;
}

export interface LessonFormula {
  labelEn: string;
  labelUz: string;
  tone: "positive" | "negative" | "question" | "special";
  pattern: string;
  noteUz: string;
  examples: { en: string; uz: string }[];
}

export interface LessonExample {
  domain: string;
  en: string;
  uz: string;
  highlight?: string;
}

export interface LessonComparison {
  titleUz: string;
  leftTitle: string;
  rightTitle: string;
  rows: {
    aspectUz: string;
    leftContent: string;
    rightContent: string;
  }[];
  wrongVsRight: {
    wrong: string;
    right: string;
    noteUz: string;
  }[];
}

export interface CommonMistake {
  incorrect: string;
  correct: string;
  whyWrongUz: string;
  ruleUz: string;
  memoryTipUz: string;
}

export interface InteractiveExample {
  id: string;
  kind: "fill_blank" | "spot_error" | "choose_option" | "reorder" | "translate";
  promptUz: string;
  sentence: string;
  options?: string[];
  answer: string;
  explanationUz: string;
}

export interface UnitLessonData {
  unitNumber: number;
  source: "builtin" | "ai-cached";
  intro: {
    summaryUz: string;
    whyLearnUz: string;
    dailyLifeUseUz: string;
    connectedTopicsUz: string[];
  };
  explanationSections: {
    questionTitleUz: string;
    bodyUz: string;
    keyPointUz?: string;
  }[];
  formulas: LessonFormula[];
  examples: LessonExample[];
  comparison: LessonComparison;
  commonMistakes: CommonMistake[];
  interactiveExamples: InteractiveExample[];
  summary: {
    keyRulesUz: string[];
    formulaRecap: string[];
    rememberTipsUz: string[];
    mustKnowUz: string[];
  };
  exercises: Exercise[];
}

export interface UnitProgress {
  unitNumber: number;
  sectionsRead: string[]; // "A".."H"
  lessonCompleted: boolean;
  basicCompleted: boolean;
  intermediateCompleted: boolean;
  advancedCompleted: boolean;
  bestTestScore: number | null;
  lastTestScore: number | null;
  testAttempts: number;
  exerciseResults: Record<string, { correct: boolean; userAnswer: string; attempts: number }>;
  mastered: boolean;
  masteredAt: string | null;
  lastStudiedAt: string;
  // Spaced Repetition state
  srStep: number; // 0..4 -> [1, 3, 7, 14, 30] days
  nextReviewAt: string | null;
  reviewCount: number;
}

export interface MistakeRecord {
  id: string;
  unitNumber: number;
  exerciseId: string;
  promptUz: string;
  sentence: string;
  userAnswer: string;
  correctAnswer: string;
  ruleUz: string;
  timestamp: string;
}

export interface StudySessionLog {
  date: string; // YYYY-MM-DD
  minutes: number;
  exercisesSolved: number;
  testsTaken: number;
}

export interface DiagnosticResult {
  completedAt: string;
  score: number;
  total: number;
  percentage: number;
  estimatedLevel: CEFRLevel;
  moduleScores: Record<number, { correct: number; total: number }>;
  recommendedStartUnit: number;
  needsFoundations: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  timestamp: string;
}

export interface PracticeEvaluation {
  isCorrect: boolean;
  score: number;
  usedTargetGrammar: boolean;
  correctedEn: string;
  betterNaturalEn: string;
  errorsUz: string[];
  ruleExplanationUz: string;
  feedbackUz: string;
  followUpQuestionEn: string;
  followUpHintUz: string;
}

export interface AppSettings {
  theme: "light" | "dark";
  learnerName: string;
  dailyGoalMinutes: number;
  autoAdvanceHint: boolean;
}

export interface AppState {
  settings: AppSettings;
  diagnostic: DiagnosticResult | null;
  unitProgress: Record<number, UnitProgress>;
  foundationCompleted: string[];
  mistakes: MistakeRecord[];
  studyLogs: Record<string, StudySessionLog>;
  tutorHistory: ChatMessage[];
  activeUnitNumber: number;
  revisionHistory: {
    id: string;
    title: string;
    score: number;
    total: number;
    percentage: number;
    completedAt: string;
  }[];
}
