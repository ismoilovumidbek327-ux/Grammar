export interface IrregularVerb {
  v1: string;
  v2: string;
  v3: string;
  uz: string;
}

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { v1: "be", v2: "was/were", v3: "been", uz: "bo‘lmoq" },
  { v1: "become", v2: "became", v3: "become", uz: "aylanmoq, bo‘lib qolmoq" },
  { v1: "begin", v2: "began", v3: "begun", uz: "boshlamoq" },
  { v1: "break", v2: "broke", v3: "broken", uz: "sindirmoq" },
  { v1: "bring", v2: "brought", v3: "brought", uz: "olib kelmoq" },
  { v1: "build", v2: "built", v3: "built", uz: "qurmoq" },
  { v1: "buy", v2: "bought", v3: "bought", uz: "sotib olmoq" },
  { v1: "catch", v2: "caught", v3: "caught", uz: "ushlamoq" },
  { v1: "choose", v2: "chose", v3: "chosen", uz: "tanlamoq" },
  { v1: "come", v2: "came", v3: "come", uz: "kelmoq" },
  { v1: "cost", v2: "cost", v3: "cost", uz: "narxi turmoq" },
  { v1: "cut", v2: "cut", v3: "cut", uz: "kesmoq" },
  { v1: "do", v2: "did", v3: "done", uz: "qilmoq" },
  { v1: "drink", v2: "drank", v3: "drunk", uz: "ichmoq" },
  { v1: "drive", v2: "drove", v3: "driven", uz: "haydamoq" },
  { v1: "eat", v2: "ate", v3: "eaten", uz: "yemoq" },
  { v1: "fall", v2: "fell", v3: "fallen", uz: "yiqilmoq" },
  { v1: "feel", v2: "felt", v3: "felt", uz: "his qilmoq" },
  { v1: "find", v2: "found", v3: "found", uz: "topmoq" },
  { v1: "fly", v2: "flew", v3: "flown", uz: "uchmoq" },
  { v1: "forget", v2: "forgot", v3: "forgotten", uz: "unutmoq" },
  { v1: "get", v2: "got", v3: "got / gotten", uz: "olmoq" },
  { v1: "give", v2: "gave", v3: "given", uz: "bermoq" },
  { v1: "go", v2: "went", v3: "gone", uz: "bormoq" },
  { v1: "grow", v2: "grew", v3: "grown", uz: "o‘smoq" },
  { v1: "have", v2: "had", v3: "had", uz: "ega bo‘lmoq" },
  { v1: "hear", v2: "heard", v3: "heard", uz: "eshitmoq" },
  { v1: "hold", v2: "held", v3: "held", uz: "tutib turmoq" },
  { v1: "keep", v2: "kept", v3: "kept", uz: "saqlamoq" },
  { v1: "know", v2: "knew", v3: "known", uz: "bilmoq" },
  { v1: "leave", v2: "left", v3: "left", uz: "tark etmoq" },
  { v1: "lose", v2: "lost", v3: "lost", uz: "yo‘qotmoq" },
  { v1: "make", v2: "made", v3: "made", uz: "yasamoq, qilmoq" },
  { v1: "meet", v2: "met", v3: "met", uz: "uchrashmoq" },
  { v1: "pay", v2: "paid", v3: "paid", uz: "to‘lamoq" },
  { v1: "put", v2: "put", v3: "put", uz: "qo‘ymoq" },
  { v1: "read", v2: "read", v3: "read", uz: "o‘qimoq" },
  { v1: "run", v2: "ran", v3: "run", uz: "yugurmoq" },
  { v1: "say", v2: "said", v3: "said", uz: "aytmoq" },
  { v1: "see", v2: "saw", v3: "seen", uz: "ko‘rmoq" },
  { v1: "sell", v2: "sold", v3: "sold", uz: "sotmoq" },
  { v1: "send", v2: "sent", v3: "sent", uz: "yubormoq" },
  { v1: "sit", v2: "sat", v3: "sat", uz: "o‘tirmoq" },
  { v1: "sleep", v2: "slept", v3: "slept", uz: "uxlamoq" },
  { v1: "speak", v2: "spoke", v3: "spoken", uz: "gapirmoq" },
  { v1: "spend", v2: "spent", v3: "spent", uz: "sarflamoq" },
  { v1: "stand", v2: "stood", v3: "stood", uz: "tik turmoq" },
  { v1: "take", v2: "took", v3: "taken", uz: "olmoq" },
  { v1: "teach", v2: "taught", v3: "taught", uz: "o‘qitmoq" },
  { v1: "tell", v2: "told", v3: "told", uz: "aytib bermoq" },
  { v1: "think", v2: "thought", v3: "thought", uz: "o‘ylamoq" },
  { v1: "understand", v2: "understood", v3: "understood", uz: "tushunmoq" },
  { v1: "wake", v2: "woke", v3: "woken", uz: "uyg‘onmoq" },
  { v1: "wear", v2: "wore", v3: "worn", uz: "kiymoq" },
  { v1: "win", v2: "won", v3: "won", uz: "g‘alaba qozonmoq" },
  { v1: "write", v2: "wrote", v3: "written", uz: "yozmoq" },
];

export interface AppendixSection {
  id: number;
  titleEn: string;
  titleUz: string;
  descriptionUz: string;
  rows: { col1: string; col2: string; col3: string }[];
  headers: [string, string, string];
  noteUz: string;
  practice: { question: string; options: string[]; answer: string; explanationUz: string }[];
}

export const APPENDICES: AppendixSection[] = [
  {
    id: 1,
    titleEn: "Regular and irregular verbs",
    titleUz: "To‘g‘ri va noto‘g‘ri fe'llar",
    descriptionUz: "To‘g‘ri fe'llarda V2 va V3 bir xil (-ed bilan) yasaladi. Noto‘g‘ri fe'llar esa alohida shakllarga ega bo‘lib, ularni yodlash zarur.",
    headers: ["V1 (Base)", "V2 (Past)", "V3 (Participle)"],
    rows: [
      { col1: "work (to‘g‘ri)", col2: "worked", col3: "worked" },
      { col1: "study (to‘g‘ri)", col2: "studied", col3: "studied" },
      { col1: "go (noto‘g‘ri)", col2: "went", col3: "gone" },
      { col1: "write (noto‘g‘ri)", col2: "wrote", col3: "written" },
      { col1: "buy (noto‘g‘ri)", col2: "bought", col3: "bought" },
    ],
    noteUz: "Pastda butun 56 ta eng ko‘p ishlatiladigan noto‘g‘ri fe'llar qidiruvi berilgan.",
    practice: [
      { question: "Choose V3 of 'speak':", options: ["spoke", "spoken", "speaked"], answer: "spoken", explanationUz: "speak → spoke → spoken." },
      { question: "Choose V2 of 'teach':", options: ["teached", "taught", "tought"], answer: "taught", explanationUz: "teach → taught → taught." },
    ],
  },
  {
    id: 2,
    titleEn: "Present and past tenses",
    titleUz: "Hozirgi va o‘tgan zamonlar jadvali",
    descriptionUz: "Ingliz tilidagi barcha asosiy hozirgi va o‘tgan zamonlarning umumiy ko‘rinishi.",
    headers: ["Zamon", "Formula", "Misol"],
    rows: [
      { col1: "Present Simple", col2: "V1 / V1(s/es)", col3: "I read every night." },
      { col1: "Present Continuous", col2: "am/is/are + V-ing", col3: "I'm reading right now." },
      { col1: "Present Perfect", col2: "have/has + V3", col3: "I've read three chapters." },
      { col1: "Present Perfect Continuous", col2: "have/has been + V-ing", col3: "I've been reading for an hour." },
      { col1: "Past Simple", col2: "V2 / did + V1", col3: "I read that book last year." },
      { col1: "Past Continuous", col2: "was/were + V-ing", col3: "I was reading at 9 p.m." },
      { col1: "Past Perfect", col2: "had + V3", col3: "I had read it before class." },
    ],
    noteUz: "Simple = fakt/tugagan, Continuous = jarayon, Perfect = bog‘liqlik/natija.",
    practice: [
      { question: "«Men 2 soatdan beri o‘qiyapman»:", options: ["I'm reading for 2 hours", "I've been reading for 2 hours", "I read for 2 hours"], answer: "I've been reading for 2 hours", explanationUz: "O‘tmishdan hozirgacha davomiylik → Present Perfect Continuous." },
    ],
  },
  {
    id: 3,
    titleEn: "The future",
    titleUz: "Kelasi zamon turlari",
    descriptionUz: "Kelajakni ifodalashda reja, qaror, jadval va taxmin uchun turli shakllar tanlanadi.",
    headers: ["Shakl", "Qachon ishlatiladi", "Misol"],
    rows: [
      { col1: "Present Continuous", col2: "Aniq kelishilgan reja", col3: "I'm meeting Ali at 5 p.m." },
      { col1: "Present Simple", col2: "Rasmiy jadval", col3: "The train leaves at 8:00." },
      { col1: "be going to", col2: "Oldingi niyat / alomat", col3: "I'm going to study IT." },
      { col1: "will", col2: "Shu paytdagi qaror / va'da", col3: "I'll help you with that!" },
      { col1: "will be doing", col2: "Kelajakda davom etayotgan", col3: "At 10 tomorrow, I'll be flying." },
      { col1: "will have done", col2: "Kelajakda tugab bo‘ladigan", col3: "By Friday, I'll have finished." },
    ],
    noteUz: "When / If / Before / Until dan keyin kelajak ma'noda «will» emas, Present Simple keladi.",
    practice: [
      { question: "Telephone rings. «Men olaman!»:", options: ["I'm going to get it", "I'll get it", "I get it"], answer: "I'll get it", explanationUz: "Shu zahoti qabul qilingan qaror — will." },
    ],
  },
  {
    id: 4,
    titleEn: "Modal verbs",
    titleUz: "Modal fe'llar xulosasi",
    descriptionUz: "Modal fe'llardan keyin to qo‘yilmaydi va 3-shaxs birlikda -s olmaydi.",
    headers: ["Modal", "Asosiy ma'nosi", "Misol"],
    rows: [
      { col1: "can / could", col2: "Qobiliyat, ruxsat, iltimos", col3: "Can you pass the salt?" },
      { col1: "may / might", col2: "Ehtimollik (ehtimol)", col3: "It might rain later." },
      { col1: "must / have to", col2: "Majburiyat / kuchli taxmin", col3: "You mustn't park here." },
      { col1: "should / ought to", col2: "Maslahat va tavsiya", col3: "You should get more sleep." },
      { col1: "needn't", col2: "Zarur emas", col3: "You needn't hurry." },
      { col1: "would", col2: "Xayoliy vaziyat / taklif", col3: "Would you like some tea?" },
    ],
    noteUz: "O‘tmish haqida taxmin/afsus: modal + have + V3 (should have studied, must have forgotten).",
    practice: [
      { question: "«Buni qilish shart emas»:", options: ["You mustn't do it", "You needn't do it", "You can't do it"], answer: "You needn't do it", explanationUz: "mustn't = taqiq; needn't / don't have to = zarur emas." },
    ],
  },
  {
    id: 5,
    titleEn: "Short forms (contractions)",
    titleUz: "Qisqa shakllar (Contractions)",
    descriptionUz: "Og‘zaki nutq va norasmiy yozuvda so‘zlar apostrof (') bilan qisqartiriladi.",
    headers: ["To‘liq shakl", "Qisqa shakl", "Izoh"],
    rows: [
      { col1: "I am / you are / he is", col2: "I'm / you're / he's", col3: "he's = he is YOKI he has" },
      { col1: "I have / she has", col2: "I've / she's", col3: "Keyingi fe'l V3 bo‘lsa = has" },
      { col1: "I will / we will", col2: "I'll / we'll", col3: "will not → won't" },
      { col1: "I would / I had", col2: "I'd", col3: "V1 kelsa = would, V3 kelsa = had" },
      { col1: "do not / does not / did not", col2: "don't / doesn't / didn't", col3: "Eng ko‘p uchraydigan inkorlar" },
    ],
    noteUz: "Rasmiy insholar va akademik maqolalarda qisqa shakllardan qochish tavsiya etiladi.",
    practice: [
      { question: "«She'd finished before I called» dagi 'd nimani bildiradi?", options: ["would", "had", "did"], answer: "had", explanationUz: "Keyin V3 (finished) kelgan → had." },
    ],
  },
  {
    id: 6,
    titleEn: "Spelling",
    titleUz: "Imlo qoidalari (-s, -ing, -ed, -er)",
    descriptionUz: "Fe'l va sifatga qo‘shimcha qo‘shilgandagi eng muhim 4 ta imlo qoidasi.",
    headers: ["Qoida", "O‘zgarish", "Misollar"],
    rows: [
      { col1: "-s / -es (-sh, -ch, -s, -x, -o)", col2: "+ es", col3: "watches, washes, goes, buses" },
      { col1: "Undosh + y", col2: "y → i + es / ed / er", col3: "studies, tried, happier" },
      { col1: "Oxiri -e (o‘qilmaydigan)", col2: "-e tushib qoladi", col3: "making, writing, lived, larger" },
      { col1: "Qisqa unli + bitta undosh", col2: "Undosh ikkilanadi", col3: "running, stopped, bigger, planning" },
      { col1: "-ie bilan tugasa", col2: "ie → y + ing", col3: "lying, dying, tying" },
    ],
    noteUz: "Unli + y da hech narsa o‘zgarmaydi: play → plays, played, playing.",
    practice: [
      { question: "To‘g‘ri imloni tanlang:", options: ["stoping", "stopping", "stopeing"], answer: "stopping", explanationUz: "stop → stopping (p ikkilanadi)." },
    ],
  },
  {
    id: 7,
    titleEn: "American English",
    titleUz: "Britaniya va Amerika ingliz tili farqlari",
    descriptionUz: "Grammar in Use asosan British English da yozilgan, ammo xalqaro muhitda American English variantlari ham keng uchraydi.",
    headers: ["Mavzu", "British English (BrE)", "American English (AmE)"],
    rows: [
      { col1: "Just/already/yet", col2: "Have you eaten yet?", col3: "Did you eat yet? (ham to‘g‘ri)" },
      { col1: "Have / have got", col2: "Have you got a pen?", col3: "Do you have a pen?" },
      { col1: "Imlo (-our / -re)", col2: "colour, centre, travelling", col3: "color, center, traveling" },
      { col1: "Predlog", col2: "at the weekend, write to me", col3: "on the weekend, write me" },
      { col1: "So‘z boyligi", col2: "flat, lift, holiday, underground", col3: "apartment, elevator, vacation, subway" },
    ],
    noteUz: "IELTS yoki yozuvda bitta uslubni (BrE yoki AmE) izchil saqlash muhim.",
    practice: [
      { question: "American English da «flat» (kvartira) so‘zi qanday?", options: ["apartment", "elevator", "subway"], answer: "apartment", explanationUz: "BrE: flat = AmE: apartment." },
    ],
  },
];
