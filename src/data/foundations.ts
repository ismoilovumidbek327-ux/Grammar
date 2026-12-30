export interface FoundationLesson {
  id: string;
  titleUz: string;
  titleEn: string;
  level: "A1" | "A2";
  summaryUz: string;
  explanationUz: string[];
  formulas: { label: string; pattern: string; example: string; translation: string }[];
  examples: { en: string; uz: string }[];
  quickCheck: { question: string; options: string[]; answer: string; explanationUz: string }[];
}

export const FOUNDATION_LESSONS: FoundationLesson[] = [
  {
    id: "f-to-be",
    titleUz: "Tayyorlov 1: «To be» fe'li va shaxs olmoshlari",
    titleEn: "Pronouns & To Be (am / is / are)",
    level: "A1",
    summaryUz: "Unit 1 (Present Continuous) ni tushunish uchun avvalo I/he/she/it/you/we/they va am/is/are ni bexato bilishingiz kerak.",
    explanationUz: [
      "Ingliz tilida o‘zbek tilidagi «-man, -san, -dir» qo‘shimchalari o‘rniga «am, is, are» alohida so‘z bo‘lib keladi.",
      "I (men) → am ('m). He (u — erkak), She (u — ayol), It (u — jonsiz/hayvon) → is ('s). You (sen/siz), We (biz), They (ular) → are ('re).",
      "Inkor yasash uchun not qo‘yiladi: I'm not, isn't, aren't. Savolda esa am/is/are egadan oldinga chiqadi.",
    ],
    formulas: [
      { label: "Darak", pattern: "I am | He/She/It is | We/You/They are + noun/adj", example: "She is a medical student.", translation: "U tibbiyot talabasi." },
      { label: "Inkor", pattern: "Subject + am/is/are + not + ...", example: "They aren't at home right now.", translation: "Ular hozir uyda emaslar." },
      { label: "Savol", pattern: "Am/Is/Are + Subject + ...?", example: "Are you ready for class?", translation: "Darsga tayyormisiz?" },
    ],
    examples: [
      { en: "I am from Uzbekistan.", uz: "Men O‘zbekistondanman." },
      { en: "This coffee is very hot.", uz: "Bu qahva juda issiq." },
      { en: "We are good friends.", uz: "Biz yaxshi do‘stlarmiz." },
      { en: "Is your phone on silent?", uz: "Telefoningiz ovozsiz rejimidami?" },
    ],
    quickCheck: [
      { question: "My parents ___ doctors.", options: ["am", "is", "are"], answer: "are", explanationUz: "«My parents» ko‘plik (they) → are." },
      { question: "___ Tashkent the capital of Uzbekistan?", options: ["Am", "Is", "Are"], answer: "Is", explanationUz: "Bir shahar (it) → Is." },
    ],
  },
  {
    id: "f-svo",
    titleUz: "Tayyorlov 2: Inglizcha gap tartibi (S + V + O)",
    titleEn: "Basic Sentence Order (Subject + Verb + Object)",
    level: "A1",
    summaryUz: "O‘zbek tilida fe'l oxirida turadi («Men ingliz tili o‘rganaman»). Ingliz tilida esa tartib qat'iy: Ega → Fe'l → To‘ldiruvchi.",
    explanationUz: [
      "O‘zbekcha: «Men (S) olma (O) yeyman (V)».",
      "Inglizcha: «I (S) eat (V) an apple (O)». Fe'l doim egadan darhol keyin keladi!",
      "Vaqt va joy so‘zlari odatda eng oxirida joylashadi: «I study English at home every evening» (Joy → Vaqt).",
    ],
    formulas: [
      { label: "Asosiy tartib", pattern: "Subject + Verb + Object + Place + Time", example: "I meet my friends at the park on Sundays.", translation: "Men yakshanba kunlari bog‘da do‘stlarim bilan uchrashaman." },
    ],
    examples: [
      { en: "Ali drinks tea every morning.", uz: "Ali har ertalab choy ichadi." },
      { en: "She reads English books.", uz: "U inglizcha kitoblar o‘qiydi." },
      { en: "We watched a movie yesterday.", uz: "Biz kecha kino ko‘rdik." },
    ],
    quickCheck: [
      { question: "To‘g‘ri tartibli gapni tanlang:", options: ["I every day English study.", "I study English every day.", "English I study every day."], answer: "I study English every day.", explanationUz: "Ega (I) + Fe'l (study) + To‘ldiruvchi (English) + Vaqt (every day)." },
    ],
  },
  {
    id: "f-there-articles",
    titleUz: "Tayyorlov 3: There is / There are va ko‘plik otlar",
    titleEn: "There is / There are & Basic Plurals",
    level: "A1",
    summaryUz: "Biror joyda nima borligini aytish va birlik/ko‘plikni to‘g‘ri qo‘llash (Unit 69, 84 ga tayyorlov).",
    explanationUz: [
      "Birlik narsa mavjudligini aytish: «There is a book on the desk.»",
      "Ko‘plik narsalar mavjudligini aytish: «There are two books on the desk.»",
      "Oddiy ko‘plik ot oxiriga -s qo‘shish bilan yasaladi (pen → pens, bus → buses, city → cities). Noto‘g‘ri ko‘pliklar: child → children, person → people, man → men, woman → women.",
    ],
    formulas: [
      { label: "Birlik", pattern: "There is (There's) + a/an + singular noun", example: "There's a pharmacy near my house.", translation: "Uyim yaqinida dorixona bor." },
      { label: "Ko‘plik", pattern: "There are + number/some + plural noun", example: "There are three chairs in the room.", translation: "Xonada uchta stul bor." },
    ],
    examples: [
      { en: "Is there a bank around here?", uz: "Bu atrofda bank bormi?" },
      { en: "There aren't any apples left.", uz: "Olmalar umuman qolmabdi." },
      { en: "The children are in the garden.", uz: "Bolalar bog‘da." },
    ],
    quickCheck: [
      { question: "___ many students in the library today.", options: ["There is", "There are", "It is"], answer: "There are", explanationUz: "«many students» ko‘plik → There are." },
    ],
  },
  {
    id: "f-wh-words",
    titleUz: "Tayyorlov 4: Savol so‘zlari va «Can» asoslari",
    titleEn: "Question Words & Basic Can / Can't",
    level: "A2",
    summaryUz: "Suhbatda savol berish va oddiy qobiliyat/iltimoslarni ifodalash (Unit 26, 49 ga tayyorlov).",
    explanationUz: [
      "Asosiy savol so‘zlari: Who (kim), What (nima), Where (qayerda/qayerga), When (qachon), Why (nima uchun), How (qanday), How much/many (qancha).",
      "«Can» barcha shaxslar bilan bir xil ishlatiladi va undan keyin «to» qo‘yilmaydi: «I can swim», «She can't drive», «Can you help me?».",
    ],
    formulas: [
      { label: "Can", pattern: "Subject + can / can't + V1", example: "I can speak English a little.", translation: "Men ingliz tilida biroz gapira olaman." },
      { label: "Wh- savol", pattern: "Wh-word + helper + Subject + ...", example: "Where do you live?", translation: "Qayerda yashaysiz?" },
    ],
    examples: [
      { en: "Who is that man?", uz: "U kishi kim?" },
      { en: "How much is this shirt?", uz: "Bu ko‘ylak necha pul?" },
      { en: "Can I open the window?", uz: "Derazani ochsam bo‘ladimi?" },
    ],
    quickCheck: [
      { question: "___ do you usually wake up? — At 7 a.m.", options: ["Where", "When", "Who"], answer: "When", explanationUz: "Vaqt so‘ralganda «When» (qachon) ishlatiladi." },
    ],
  },
];
