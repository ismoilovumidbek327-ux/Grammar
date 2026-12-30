import { Exercise } from "../types";

export interface RevisionSuite {
  id: string;
  titleUz: string;
  titleEn: string;
  descriptionUz: string;
  unitList: number[];
  staticQuestions?: Exercise[];
}

export const REVISION_SUITES: RevisionSuite[] = [
  {
    id: "mod1-rev",
    titleUz: "Module 1 Takrorlash: Present & Past",
    titleEn: "Module 1 Revision",
    descriptionUz: "Unit 1–6 mavzularini (Present Continuous/Simple, State Verbs, Past Simple/Continuous) aralash tekshirish.",
    unitList: [1, 2, 3, 4, 5, 6],
    staticQuestions: [
      {
        id: "rev-m1-1", type: "multiple_choice", difficulty: "easy",
        promptUz: "To‘g‘ri variantni tanlang:",
        sentence: "My brother usually ___ by metro, but today he ___.",
        options: ["goes / is walking", "is going / walks", "go / walking", "goes / walks"],
        correctAnswer: "goes / is walking",
        explanationUz: "Odat (usually) → Present Simple; bugun (today) → Present Continuous.",
        ruleUz: "Unit 3: Permanent vs Temporary.",
        extraExampleEn: "She usually drinks tea, but today she's drinking coffee.",
        extraExampleUz: "U odatda choy ichadi, bugun esa qahva ichyapti.",
      },
      {
        id: "rev-m1-2", type: "multiple_choice", difficulty: "medium",
        promptUz: "To‘g‘ri variantni tanlang:",
        sentence: "I ___ what you're explaining now — thank you!",
        options: ["am understanding", "understand", "understood", "was understanding"],
        correctAnswer: "understand",
        explanationUz: "«understand» holat fe'li — Continuous da ishlatilmaydi.",
        ruleUz: "Unit 4: State verbs.",
        extraExampleEn: "Do you remember his name?",
        extraExampleUz: "Uning ismini eslaysizmi?",
      },
      {
        id: "rev-m1-3", type: "fill_blank", difficulty: "medium",
        promptUz: "Bo‘sh joyni to‘ldiring (fall / ride):",
        sentence: "While Aziz ___ his bike, he ___ and hurt his knee.",
        correctAnswer: "was riding ... fell",
        acceptedAnswers: ["was riding, fell", "was riding / fell"],
        explanationUz: "Uzun jarayon (was riding) + qisqa hodisa (fell).",
        ruleUz: "Unit 6: While + Past Cont, Past Simple.",
        extraExampleEn: "I met him while I was jogging.",
        extraExampleUz: "Yugurayotganimda uni uchratib qoldim.",
      },
      {
        id: "rev-m1-4", type: "error_correction", difficulty: "medium",
        promptUz: "Xatoni tuzating:",
        sentence: "Did she went to the seminar yesterday?",
        correctAnswer: "Did she go to the seminar yesterday?",
        explanationUz: "«Did» dan keyin V1 (go) qo‘yiladi.",
        ruleUz: "Unit 5: Did + S + V1?",
        extraExampleEn: "Did they finish the project on time?",
        extraExampleUz: "Ular loyihani o‘z vaqtida tugatishdimi?",
      },
      {
        id: "rev-m1-5", type: "translation", difficulty: "hard",
        promptUz: "Ingliz tiliga tarjima qiling:",
        sentence: "Sen nuqul eshikni ochiq qoldirasan!",
        correctAnswer: "You are always leaving the door open!",
        acceptedAnswers: ["You're always leaving the door open!", "You are always leaving the door open."],
        explanationUz: "Norozilik ohangida takroriy odat → are always leaving.",
        ruleUz: "Unit 3: always + -ing complaint.",
        extraExampleEn: "He's always interrupting me!",
        extraExampleUz: "U nuqul gapimni bo‘laveradi!",
      },
      {
        id: "rev-m1-6", type: "multiple_choice", difficulty: "hard",
        promptUz: "To‘g‘ri variantni tanlang:",
        sentence: "Tim is usually kind, so I don't know why he ___ so selfish today.",
        options: ["is", "is being", "was", "be"],
        correctAnswer: "is being",
        explanationUz: "Bugungi vaqtinchalik xatti-harakat → is being.",
        ruleUz: "Unit 4: is vs is being.",
        extraExampleEn: "Stop being so impatient!",
        extraExampleUz: "Bunchalik sabrsiz bo‘lishni bas qil!",
      },
    ],
  },
  {
    id: "mod2-rev",
    titleUz: "Module 2 Takrorlash: Present Perfect & Past",
    titleEn: "Module 2 Revision",
    descriptionUz: "Unit 7–18 bo‘yicha Present Perfect, for/since, Past Perfect va used to aralash testi.",
    unitList: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
  },
  {
    id: "tenses-rev",
    titleUz: "Zamonlar bo‘yicha katta takrorlash",
    titleEn: "Tenses Revision",
    descriptionUz: "Hozirgi, o‘tgan va kelasi zamonlar (Unit 1–25) aralash mashqlari.",
    unitList: [1, 2, 3, 5, 6, 7, 10, 13, 15, 19, 20, 21, 23, 24],
  },
  {
    id: "modals-rev",
    titleUz: "Modal fe'llar takrorlash",
    titleEn: "Modals Revision",
    descriptionUz: "Can, could, must, have to, needn't, may, might, should, would (Unit 26–37).",
    unitList: [26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37],
  },
  {
    id: "cond-rev",
    titleUz: "Shart gaplar va Wish takrorlash",
    titleEn: "Conditionals Revision",
    descriptionUz: "First, second, third conditional va wish tuzilmalari (Unit 38–41).",
    unitList: [38, 39, 40, 41],
  },
  {
    id: "articles-rev",
    titleUz: "Artikllar va otlar takrorlash",
    titleEn: "Articles Revision",
    descriptionUz: "A/an/the, sanaladigan va sanalmaydigan otlar (Unit 69–81).",
    unitList: [69, 70, 71, 72, 73, 74, 75, 77, 78, 79],
  },
  {
    id: "prep-rev",
    titleUz: "Predloglar va Frazali fe'llar",
    titleEn: "Prepositions & Phrasal Verbs Revision",
    descriptionUz: "At/on/in, fe'l+predlog va asosiy frazali fe'llar (Unit 121–145).",
    unitList: [121, 122, 123, 126, 128, 130, 132, 135, 137, 140, 143],
  },
  {
    id: "full-rev",
    titleUz: "Umumiy grammatika imtihoni (1–145)",
    titleEn: "Full Grammar Revision",
    descriptionUz: "Butun kurs bo‘yicha aralash yuqori darajali grammatik tekshiruv.",
    unitList: [1, 4, 7, 13, 15, 23, 27, 31, 39, 42, 47, 56, 61, 72, 87, 94, 106, 113, 122, 137],
  },
];

export interface PracticeScenario {
  id: string;
  titleUz: string;
  titleEn: string;
  contextUz: string;
  recommendedUnit: number;
  starterQuestionEn: string;
  hintUz: string;
}

export const PRACTICE_SCENARIOS: PracticeScenario[] = [
  {
    id: "univ",
    titleUz: "Universitetdagi suhbat",
    titleEn: "University Conversation",
    contextUz: "Yangi tanishgan talaba bilan o‘qishingiz va hozirgi darslaringiz haqida gaplashing.",
    recommendedUnit: 1,
    starterQuestionEn: "Hey! What are you studying at university this semester?",
    hintUz: "Present Continuous yoki Present Simple dan foydalanib to‘liq gap yozing.",
  },
  {
    id: "daily",
    titleUz: "Kundalik tartib va odatlar",
    titleEn: "Daily Routine Chat",
    contextUz: "Hamkasbingiz bilan odatiy kuningiz va bugungi rejangiz farqi haqida suhbatlashing.",
    recommendedUnit: 3,
    starterQuestionEn: "What does your typical morning look like, and are you doing anything differently today?",
    hintUz: "Odat uchun Present Simple (I usually...), bugungi ish uchun Continuous (today I'm...) ishlating.",
  },
  {
    id: "travel",
    titleUz: "Aeroport va sayohat",
    titleEn: "Airport & Travel Story",
    contextUz: "So‘nggi safaringizda nima bo‘lganini va qayerlarda bo‘lganingizni aytib bering.",
    recommendedUnit: 5,
    starterQuestionEn: "Where did you travel on your last trip, and what happened while you were there?",
    hintUz: "Past Simple (V2) va Past Continuous (was/were + -ing) ni qo‘llang.",
  },
  {
    id: "interview",
    titleUz: "Ish intervyusi",
    titleEn: "Job Interview",
    contextUz: "HR menejeri sizning tajribangiz va erishgan natijalaringiz haqida so‘ramoqda.",
    recommendedUnit: 7,
    starterQuestionEn: "What projects have you completed recently that you are proud of?",
    hintUz: "Natija va tajriba uchun Present Perfect (I have completed / I've built...) ishlating.",
  },
  {
    id: "plans",
    titleUz: "Kelajak rejalari",
    titleEn: "Future Plans & Goals",
    contextUz: "Do‘stingiz bilan keyingi yildagi rejalaringiz va maqsadlaringizni muhokama qiling.",
    recommendedUnit: 23,
    starterQuestionEn: "What are you going to focus on over the next six months?",
    hintUz: "Oldingi rejalar uchun going to, shu paytdagi qaror uchun will ishlating.",
  },
  {
    id: "advice",
    titleUz: "Do‘stga maslahat berish",
    titleEn: "Giving Advice",
    contextUz: "Do‘stingiz ingliz tilini tezroq o‘rganish bo‘yicha sizdan maslahat so‘radi.",
    recommendedUnit: 33,
    starterQuestionEn: "I keep forgetting new English words. What should I do to remember them better?",
    hintUz: "Should / had better / could modal fe'llari bilan maslahat yozing.",
  },
];
