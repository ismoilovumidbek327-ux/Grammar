import { CEFRLevel } from "../types";

export interface DiagnosticQuestion {
  id: number;
  level: CEFRLevel;
  moduleId: number;
  unitRef: number;
  question: string;
  options: string[];
  correctAnswer: string;
  ruleUz: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  // A1 (5)
  { id: 1, level: "A1", moduleId: 1, unitRef: 2, question: "My sister ___ in a hospital.", options: ["work", "works", "working", "is work"], correctAnswer: "works", ruleUz: "Present Simple: he/she/it bilan fe'lga -s qo‘shiladi (Unit 2)." },
  { id: 2, level: "A1", moduleId: 1, unitRef: 1, question: "Look! It ___ outside right now.", options: ["rains", "rain", "is raining", "raining"], correctAnswer: "is raining", ruleUz: "Hozir sodir bo‘layotgan ish — Present Continuous (Unit 1)." },
  { id: 3, level: "A1", moduleId: 1, unitRef: 5, question: "We ___ to Samarkand yesterday.", options: ["go", "gone", "went", "going"], correctAnswer: "went", ruleUz: "Past Simple: go → went (Unit 5)." },
  { id: 4, level: "A1", moduleId: 10, unitRef: 72, question: "I bought ___ umbrella because it was raining.", options: ["a", "an", "some", "many"], correctAnswer: "an", ruleUz: "Unli tovush bilan boshlanadigan birlik ot oldidan «an» keladi (Unit 71–72)." },
  { id: 5, level: "A1", moduleId: 15, unitRef: 121, question: "Our English class starts ___ 9 o'clock.", options: ["in", "on", "at", "to"], correctAnswer: "at", ruleUz: "Aniq soatlar oldidan «at» ishlatiladi (Unit 121)." },

  // A2 (6)
  { id: 6, level: "A2", moduleId: 1, unitRef: 5, question: "Did you ___ your homework last night?", options: ["finished", "finish", "finishing", "finishes"], correctAnswer: "finish", ruleUz: "Savolda «did» dan keyin V1 keladi (Unit 5)." },
  { id: 7, level: "A2", moduleId: 3, unitRef: 20, question: "Watch out! You ___ drop those plates!", options: ["will", "are going to", "go to", "drop"], correctAnswer: "are going to", ruleUz: "Aniq ko‘rinib turgan belgiga ko‘ra bashorat — going to (Unit 20)." },
  { id: 8, level: "A2", moduleId: 11, unitRef: 85, question: "Is there ___ milk left in the fridge?", options: ["some", "any", "many", "a few"], correctAnswer: "any", ruleUz: "Sanalmaydigan otlar bilan savolda «any» ishlatiladi (Unit 85)." },
  { id: 9, level: "A2", moduleId: 13, unitRef: 105, question: "This laptop is much ___ than my old one.", options: ["fast", "more fast", "faster", "fastest"], correctAnswer: "faster", ruleUz: "Qisqa sifatning qiyosiy darajasi -er (Unit 105)." },
  { id: 10, level: "A2", moduleId: 2, unitRef: 17, question: "She ___ two brothers and a younger sister.", options: ["have got", "has got", "is have", "got"], correctAnswer: "has got", ruleUz: "He/she/it + has got (Unit 17)." },
  { id: 11, level: "A2", moduleId: 8, unitRef: 49, question: "___ lives in that blue house on the corner?", options: ["Who", "Who does", "Does who", "Where"], correctAnswer: "Who", ruleUz: "«Who» ega bo‘lib kelganda do/does ishlatilmaydi (Unit 49)." },

  // B1 (7)
  { id: 12, level: "B1", moduleId: 1, unitRef: 6, question: "I was reading a book when the phone ___.", options: ["was ringing", "ring", "rang", "has rung"], correctAnswer: "rang", ruleUz: "Uzun jarayonni qisqa harakat uzganda Past Simple ishlatiladi (Unit 6)." },
  { id: 13, level: "B1", moduleId: 2, unitRef: 12, question: "They have lived in Tashkent ___ 2019.", options: ["for", "since", "ago", "from"], correctAnswer: "since", ruleUz: "Boshlanish nuqtasi (2019) bilan «since» keladi (Unit 12)." },
  { id: 14, level: "B1", moduleId: 2, unitRef: 13, question: "I ___ him three days ago at the conference.", options: ["have seen", "saw", "had seen", "see"], correctAnswer: "saw", ruleUz: "«ago» tugagan aniq vaqt → Past Simple (Unit 13)." },
  { id: 15, level: "B1", moduleId: 4, unitRef: 31, question: "In this hospital, visitors ___ wear a mask inside.", options: ["have to", "mustn't", "needn't", "shouldn't"], correctAnswer: "have to", ruleUz: "Tashqi qoida va talab — have to (Unit 31)." },
  { id: 16, level: "B1", moduleId: 5, unitRef: 38, question: "If it ___ tomorrow, we'll stay at home.", options: ["will rain", "rains", "rained", "is going to rain"], correctAnswer: "rains", ruleUz: "1-shart gapda «if» qismida Present Simple keladi (Unit 25, 38)." },
  { id: 17, level: "B1", moduleId: 6, unitRef: 42, question: "This historic mosque ___ in the 15th century.", options: ["built", "was built", "is built", "has built"], correctAnswer: "was built", ruleUz: "O‘tgan zamon majhul nisbati: was/were + V3 (Unit 42)." },
  { id: 18, level: "B1", moduleId: 9, unitRef: 53, question: "I really enjoy ___ English podcasts in the morning.", options: ["listen to", "to listen", "listening to", "listened to"], correctAnswer: "listening to", ruleUz: "«enjoy» dan keyin -ing (Gerund) keladi (Unit 53)." },

  // B2 (6)
  { id: 19, level: "B2", moduleId: 2, unitRef: 10, question: "How many pages ___ so far today?", options: ["have you been writing", "have you written", "did you write", "are you writing"], correctAnswer: "have you written", ruleUz: "Miqdor/natija so‘ralganda Present Perfect Simple (Unit 10)." },
  { id: 20, level: "B2", moduleId: 5, unitRef: 39, question: "If I ___ more free time, I would learn Italian.", options: ["have", "had", "will have", "would have"], correctAnswer: "had", ruleUz: "2-shart gap: If + Past Simple, would + V1 (Unit 39)." },
  { id: 21, level: "B2", moduleId: 7, unitRef: 47, question: "She said that she ___ the report the previous day.", options: ["finishes", "will finish", "had finished", "has finished"], correctAnswer: "had finished", ruleUz: "O‘zlashtirma gapda Past Simple → Past Perfect (Unit 47)." },
  { id: 22, level: "B2", moduleId: 9, unitRef: 61, question: "At first the schedule was hard, but now I'm used to ___ up early.", options: ["get", "getting", "got", "gets"], correctAnswer: "getting", ruleUz: "«be used to» dan keyin V-ing keladi (Unit 61)." },
  { id: 23, level: "B2", moduleId: 12, unitRef: 94, question: "That's the engineer ___ design won the national award.", options: ["who", "which", "whose", "whom"], correctAnswer: "whose", ruleUz: "Egalik ma'nosidagi bog‘lovchi — whose (Unit 94)." },
  { id: 24, level: "B2", moduleId: 14, unitRef: 113, question: "___ the heavy traffic, we arrived on time.", options: ["Although", "Even though", "Despite", "However"], correctAnswer: "Despite", ruleUz: "Otdan oldin «Despite / In spite of» ishlatiladi (Unit 113)." },

  // C1 (4)
  { id: 25, level: "C1", moduleId: 4, unitRef: 27, question: "You ___ the earlier train if you'd left five minutes sooner.", options: ["could catch", "could have caught", "must catch", "had caught"], correctAnswer: "could have caught", ruleUz: "O‘tmishda amalga oshmagan imkoniyat — could have + V3 (Unit 27)." },
  { id: 26, level: "C1", moduleId: 6, unitRef: 45, question: "The new CEO is said ___ three languages fluently.", options: ["speaking", "to speak", "speak", "spoken"], correctAnswer: "to speak", ruleUz: "Passive reporting: is said to + V1 (Unit 45)." },
  { id: 27, level: "C1", moduleId: 12, unitRef: 96, question: "He sent me ten photos, none of ___ were in focus.", options: ["that", "what", "which", "them"], correctAnswer: "which", ruleUz: "Verguldan keyin «none of which» (non-defining clause) (Unit 96)." },
  { id: 28, level: "C1", moduleId: 16, unitRef: 144, question: "We need to ___ a practical solution before Friday's meeting.", options: ["come up with", "keep up with", "put up with", "look up to"], correctAnswer: "come up with", ruleUz: "«come up with» = yangi g‘oya/yechim o‘ylab topmoq (Unit 144)." },

  // C2 (2)
  { id: 29, level: "C2", moduleId: 9, unitRef: 68, question: "___ the contract carefully, she noticed a hidden fee.", options: ["Read", "Having read", "To reading", "Being read"], correctAnswer: "Having read", ruleUz: "Oldin tugagan harakatni -ing clause bilan qisqartirish: Having + V3 (Unit 68)." },
  { id: 30, level: "C2", moduleId: 4, unitRef: 35, question: "It's high time we ___ our backup strategy seriously.", options: ["review", "reviewed", "will review", "have reviewed"], correctAnswer: "reviewed", ruleUz: "«It's (high) time + Subject + Past Simple» hozirgi zaruratni bildiradi (Unit 35)." },
];

export function evaluateDiagnostic(answers: Record<number, string>) {
  let correct = 0;
  const moduleScores: Record<number, { correct: number; total: number }> = {};

  for (const q of DIAGNOSTIC_QUESTIONS) {
    if (!moduleScores[q.moduleId]) {
      moduleScores[q.moduleId] = { correct: 0, total: 0 };
    }
    moduleScores[q.moduleId].total += 1;
    if (answers[q.id] === q.correctAnswer) {
      correct += 1;
      moduleScores[q.moduleId].correct += 1;
    }
  }

  const total = DIAGNOSTIC_QUESTIONS.length;
  const percentage = Math.round((correct / total) * 100);

  let estimatedLevel: CEFRLevel = "A1";
  let recommendedStartUnit = 1;
  let needsFoundations = true;

  if (percentage >= 92) {
    estimatedLevel = "C2";
    recommendedStartUnit = 137;
    needsFoundations = false;
  } else if (percentage >= 82) {
    estimatedLevel = "C1";
    recommendedStartUnit = 92;
    needsFoundations = false;
  } else if (percentage >= 68) {
    estimatedLevel = "B2";
    recommendedStartUnit = 38;
    needsFoundations = false;
  } else if (percentage >= 50) {
    estimatedLevel = "B1";
    recommendedStartUnit = 7;
    needsFoundations = false;
  } else if (percentage >= 30) {
    estimatedLevel = "A2";
    recommendedStartUnit = 1;
    needsFoundations = true;
  } else {
    estimatedLevel = "A1";
    recommendedStartUnit = 1;
    needsFoundations = true;
  }

  return {
    completedAt: new Date().toISOString(),
    score: correct,
    total,
    percentage,
    estimatedLevel,
    moduleScores,
    recommendedStartUnit,
    needsFoundations,
  };
}
