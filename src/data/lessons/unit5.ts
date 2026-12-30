import { UnitLessonData } from "../../types";

export const unit5Lesson: UnitLessonData = {
  unitNumber: 5,
  source: "builtin",
  intro: {
    summaryUz:
      "Past Simple (O‘tgan oddiy zamon) — o‘tmishda ma'lum bir vaqtda boshlanib, tugagan harakatlar va voqealarni aytib berish uchun ishlatiladi.",
    whyLearnUz:
      "Kechagi kuningiz, o‘tgan sayohatingiz, bolaligingiz yoki hayotingizdagi istalgan voqeani hikoya qilish uchun Past Simple eng asosiy vositadir.",
    dailyLifeUseUz:
      "«Kecha nima qilding?», «Qachon kelding?», «Dam olish kunlaring qanday o‘tdi?» kabi kundalik suhbatlarda har doim ishlatiladi.",
    connectedTopicsUz: [
      "Unit 2: Present simple (hozirgi oddiy zamon)",
      "Unit 6: Past continuous (o‘tgan davomli zamon)",
      "Unit 13–14: Present perfect vs Past simple",
      "Appendix 1: Noto‘g‘ri fe'llar jadvali",
    ],
  },
  explanationSections: [
    {
      questionTitleUz: "Past Simple nima va qachon ishlatiladi?",
      bodyUz:
        "O‘tmishda tugagan va hozir bilan bevosita bog‘liq bo‘lmagan aniq voqealar uchun ishlatiladi. Ko‘pincha gapda vaqt ko‘rsatkichi bo‘ladi: yesterday, last week/year, two days ago, in 2022, when I was a child.",
      keyPointUz: "Tugagan vaqt = Past Simple (V2 / did).",
    },
    {
      questionTitleUz: "To‘g‘ri (regular) va noto‘g‘ri (irregular) fe'llar qanday farqlanadi?",
      bodyUz:
        "To‘g‘ri fe'llarga -ed qo‘shiladi: work → worked, visit → visited, study → studied, stop → stopped. Noto‘g‘ri fe'llar esa jadval asosida o‘zgaradi: go → went, buy → bought, see → saw, take → took, write → wrote, make → made. Ularning hammasini Appendix 1 bo‘limida qidirib o‘rganishingiz mumkin.",
    },
    {
      questionTitleUz: "Did va didn't qanday ishlatiladi?",
      bodyUz:
        "Inkor va savol gaplarda hamma shaxs (I, you, he, she, it, we, they) uchun bir xil yordamchi fe'l «did / didn't» ishlatiladi. Muhim qoida: «did» yoki «didn't» bor gapda asosiy fe'l V1 (toza boshlang‘ich shakl) ga qaytadi! «Did you went?» ❌ → «Did you go?» ✅.",
      keyPointUz: "Did / Didn't + V1 (hech qachon V2 emas!).",
    },
    {
      questionTitleUz: "Was / Were bilan «did» ishlatiladimi?",
      bodyUz:
        "Yo‘q! «to be» fe'lining o‘tgan zamoni (I/he/she/it → was; you/we/they → were) o‘zi mustaqil ravishda inkor (wasn't/weren't) va savol (Was he...? / Were you...?) yasaydi. «Did you be tired?» ❌ → «Were you tired?» ✅.",
    },
    {
      questionTitleUz: "-ed qo‘shimchasi imlo va talaffuzi",
      bodyUz:
        "Imlo: -e bilan tugasa faqat -d (live → lived); undosh + y → -ied (try → tried); qisqa unli + bitta undosh → ikkilanadi (plan → planned). Talaffuz: /t/ (worked, watched), /d/ (played, called), /ɪd/ (wanted, needed).",
    },
  ],
  formulas: [
    {
      labelEn: "Positive",
      labelUz: "Darak gap",
      tone: "positive",
      pattern: "Subject + V2 (regular -ed / irregular) + Object",
      noteUz: "Barcha shaxslar uchun bir xil shaklda!",
      examples: [
        { en: "We visited Samarkand by high-speed train last spring.", uz: "O‘tgan bahorda tezyurar poyezdda Samarqandga bordik." },
        { en: "She bought a new notebook for her grammar notes.", uz: "U grammatika qaydlari uchun yangi daftar sotib oldi." },
        { en: "I studied until midnight before the final test.", uz: "Yakuniy testdan oldin yarim tungacha o‘qidim." },
      ],
    },
    {
      labelEn: "Negative",
      labelUz: "Inkor gap",
      tone: "negative",
      pattern: "Subject + did not (didn't) + V1 + Object",
      noteUz: "Fe'l toza V1 shaklida qoladi!",
      examples: [
        { en: "I didn't see your message until this morning.", uz: "Xabaringizni bugun ertalabgacha ko‘rmadim." },
        { en: "They didn't attend the meeting yesterday.", uz: "Ular kecha yig‘ilishda qatnashishmadi." },
        { en: "He didn't spend much money during the trip.", uz: "U safar davomida ko‘p pul sarflamadi." },
      ],
    },
    {
      labelEn: "Question",
      labelUz: "Savol gap",
      tone: "question",
      pattern: "(Wh-word) + did + Subject + V1?",
      noteUz: "Qisqa javob: Yes, I did. / No, I didn't.",
      examples: [
        { en: "Did you enjoy the concert last night?", uz: "Kecha kechqurun konsert sizga yoqdimi?" },
        { en: "Where did they stay in Tashkent?", uz: "Ular Toshkentda qayerda qolishdi?" },
        { en: "When did you finish your university degree?", uz: "Universitetni qachon tugatgansiz?" },
      ],
    },
    {
      labelEn: "Be in the Past (was/were)",
      labelUz: "To be o‘tgan zamonda",
      tone: "special",
      pattern: "I/He/She/It + was(n't) | We/You/They + were(n't)",
      noteUz: "was/were bilan did ishlatilmaydi!",
      examples: [
        { en: "The weather was sunny and warm yesterday.", uz: "Kecha ob-havo quyoshli va iliq edi." },
        { en: "Were you at the library around noon?", uz: "Tush paytida kutubxonadamidingiz?" },
        { en: "We weren't ready for such a difficult question.", uz: "Bunday qiyin savolga tayyor emas edik." },
      ],
    },
  ],
  examples: [
    { domain: "Travelling", en: "We missed the first flight, so we took the afternoon one.", uz: "Birinchi reysga ulgurmadik, shuning uchun tushdan keyingisiga chipta oldik.", highlight: "missed / took" },
    { domain: "School & University", en: "Our class passed the midterm exam with high scores.", uz: "Sinfimiz oraliq imtihondan yuqori ball bilan o‘tdi.", highlight: "passed" },
    { domain: "Daily routine", en: "I woke up late, skipped breakfast, and ran to the bus stop.", uz: "Kech uyg‘ondim, nonushta qilmadim va bekatga yugurdim.", highlight: "woke / skipped / ran" },
    { domain: "Work & Business", en: "The company launched its updated website two months ago.", uz: "Kompaniya ikki oy oldin yangilangan veb-saytini ishga tushirdi.", highlight: "launched" },
    { domain: "Shopping", en: "I found these running shoes on sale last weekend.", uz: "Bu yugurish krossovkalarini o‘tgan dam olish kunlari chegirmada topdim.", highlight: "found" },
    { domain: "Family & Friends", en: "My cousins cooked dinner for our grandparents' anniversary.", uz: "Amakivachchalarim buvam va buvimning yubileyiga kechki ovqat tayyorlashdi.", highlight: "cooked" },
    { domain: "Technology", en: "The laptop froze suddenly, so I restarted it.", uz: "Noutbuk to‘satdan qotib qoldi, shuning uchun uni qayta yoqdim.", highlight: "froze / restarted" },
    { domain: "Money & Finance", en: "He paid off his laptop installment last Friday.", uz: "U o‘tgan juma noutbukining bo‘lib to‘lash pulini to‘lab tugatdi.", highlight: "paid off" },
    { domain: "Sports", en: "Our team scored a decisive goal in the final minute.", uz: "Jamoamiz oxirgi daqiqada hal qiluvchi golni urdi.", highlight: "scored" },
    { domain: "Personal experiences", en: "I learned to ride a bicycle when I was seven years old.", uz: "Yetti yoshimda velosiped haydashni o‘rgandim.", highlight: "learned / was" },
  ],
  comparison: {
    titleUz: "Past Simple: Oddiy fe'llar vs To be (was/were)",
    leftTitle: "Oddiy fe'llar (did / didn't)",
    rightTitle: "To be (was / were)",
    rows: [
      { aspectUz: "Darak", leftContent: "She worked / They went", rightContent: "She was tired / They were here" },
      { aspectUz: "Inkor", leftContent: "She didn't work / They didn't go", rightContent: "She wasn't tired / They weren't here" },
      { aspectUz: "Savol", leftContent: "Did she work? / Did they go?", rightContent: "Was she tired? / Were they here?" },
      { aspectUz: "Qisqa javob", leftContent: "Yes, she did. / No, they didn't.", rightContent: "Yes, she was. / No, they weren't." },
    ],
    wrongVsRight: [
      { wrong: "Did you went to the cinema yesterday?", right: "Did you go to the cinema yesterday?", noteUz: "«Did» dan keyin V2 (went) emas, V1 (go) ishlatiladi." },
      { wrong: "I didn't knew his address.", right: "I didn't know his address.", noteUz: "«didn't» dan keyin V1 (know) keladi." },
      { wrong: "Why didn't you be at class?", right: "Why weren't you at class?", noteUz: "«be» fe'li o‘tgan zamonda was/were bo‘ladi." },
    ],
  },
  commonMistakes: [
    { incorrect: "Did you saw my email?", correct: "Did you see my email?", whyWrongUz: "«Did» bilan asosiy fe'l V1 (see) shaklida bo‘lishi kerak.", ruleUz: "Did + Subject + V1?", memoryTipUz: "«Did» o‘tgan zamonni o‘ziga oladi — fe'l asl holiga qaytadi." },
    { incorrect: "She didn't bought anything.", correct: "She didn't buy anything.", whyWrongUz: "«didn't» dan keyin V2 (bought) emas, V1 (buy) qo‘yiladi.", ruleUz: "didn't + V1.", memoryTipUz: "Inkorda ham «buy», savolda ham «buy», faqat darakda «bought»." },
    { incorrect: "I buyed a new jacket last week.", correct: "I bought a new jacket last week.", whyWrongUz: "«buy» noto‘g‘ri fe'l — -ed qo‘shilmaydi.", ruleUz: "buy → bought → bought.", memoryTipUz: "Eng muhim noto‘g‘ri fe'llarni 5 tadan yodlang." },
    { incorrect: "They was very happy with the result.", correct: "They were very happy with the result.", whyWrongUz: "«They» ko‘plik, shuning uchun «were» ishlatiladi.", ruleUz: "I/he/she/it → was; you/we/they → were.", memoryTipUz: "Birlik = was (bitta s), ko‘plik = were." },
    { incorrect: "We stoped at a gas station.", correct: "We stopped at a gas station.", whyWrongUz: "Qisqa unli + undosh bilan tugagan «stop» da p ikkilanadi.", ruleUz: "stop → stopped, plan → planned.", memoryTipUz: "C-V-C → oxirgi undosh ikki marta." },
  ],
  interactiveExamples: [
    { id: "u5-ie-1", kind: "fill_blank", promptUz: "O‘tgan oddiy zamonda yozing (write):", sentence: "I ___ a long letter to my pen pal last night.", answer: "wrote", explanationUz: "«write» noto‘g‘ri fe'l: write → wrote → written." },
    { id: "u5-ie-2", kind: "choose_option", promptUz: "To‘g‘ri variantni tanlang:", sentence: "___ the students nervous before the exam?", options: ["Did", "Was", "Were", "Do"], answer: "Were", explanationUz: "Sifat (nervous) bilan «to be» o‘tgan zamonda + ko‘plik → Were." },
    { id: "u5-ie-3", kind: "spot_error", promptUz: "Xatoni tuzating:", sentence: "She didn't told me about the schedule change.", answer: "She didn't tell me about the schedule change.", explanationUz: "«didn't» dan keyin V1 (tell) ishlatiladi." },
    { id: "u5-ie-4", kind: "reorder", promptUz: "Tartiblang:", sentence: "you / did / buy / Where / phone / that ?", answer: "Where did you buy that phone?", explanationUz: "Wh + did + S + V1 + O?" },
    { id: "u5-ie-5", kind: "translate", promptUz: "Tarjima qiling:", sentence: "Biz kecha kutubxonaga bormadik.", answer: "We didn't go to the library yesterday", explanationUz: "Inkor: We didn't go to the library yesterday." },
  ],
  summary: {
    keyRulesUz: [
      "O‘tmishda tugagan aniq voqealar va o‘tgan holatlar uchun ishlatiladi.",
      "Darak gapda V2 (regular -ed yoki irregular), inkor va savolda did/didn't + V1.",
      "To be o‘tgan zamonda was/were bo‘ladi va did olmaydi.",
      "Barcha shaxslar uchun bitta shakl (I went / she went / they went).",
    ],
    formulaRecap: [
      "Positive: S + V2 + O",
      "Negative: S + didn't + V1 + O",
      "Question: (Wh) + did + S + V1?",
      "Be: was/were (no did)",
    ],
    rememberTipsUz: [
      "Signal so‘zlar: yesterday, ago, last week/month/year, in 2020, when I was young.",
      "Did/didn't dan keyin doimo V1 qo‘ying!",
    ],
    mustKnowUz: [
      "Eng ko‘p uchraydigan 30 ta noto‘g‘ri fe'lni (go-went, see-saw, take-took, buy-bought, make-made, come-came) bexato ishlating.",
    ],
  },
  exercises: [
    { id: "u5-ex-1", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "We ___ a fantastic documentary about space yesterday.", options: ["watch", "watched", "did watched", "watches"], correctAnswer: "watched", explanationUz: "«yesterday» — tugagan o‘tgan vaqt → watched.", ruleUz: "Regular verb + -ed.", extraExampleEn: "She watched the news before bed.", extraExampleUz: "U uxlashdan oldin yangiliklarni ko‘rdi." },
    { id: "u5-ex-2", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Did you ___ your homework before dinner?", options: ["finished", "finish", "finishing", "finishes"], correctAnswer: "finish", explanationUz: "«Did» dan keyin V1 (finish) keladi.", ruleUz: "Did + S + V1?", extraExampleEn: "Did he lock the office door?", extraExampleUz: "U ofis eshigini qulfladimi?" },
    { id: "u5-ex-3", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "My grandparents ___ in the village until 1995.", options: ["lived", "live", "living", "lives"], correctAnswer: "lived", explanationUz: "1995-yilgacha tugagan davr → lived.", ruleUz: "in 1995 / until 1995 → Past Simple.", extraExampleEn: "I lived in Bukhara for five years.", extraExampleUz: "Men besh yil Buxoroda yashadim." },
    { id: "u5-ex-4", type: "multiple_choice", difficulty: "medium", promptUz: "Noto‘g‘ri fe'lning to‘g‘ri shaklini tanlang:", sentence: "She ___ her umbrella on the bus and had to walk in the rain.", options: ["leaved", "left", "leave", "leaving"], correctAnswer: "left", explanationUz: "«leave» noto‘g‘ri fe'l: leave → left → left.", ruleUz: "leave → left.", extraExampleEn: "They left the hotel at 6 a.m.", extraExampleUz: "Ular mehmonxonadan soat 6 da chiqib ketishdi." },
    { id: "u5-ex-5", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Why ___ you so tired after the conference?", options: ["did", "were", "was", "are"], correctAnswer: "were", explanationUz: "«tired» sifat + «you» → were.", ruleUz: "to be + adjective in past → was/were.", extraExampleEn: "Were your seats comfortable on the flight?", extraExampleUz: "Parvozda o‘rindiqlaringiz qulay edimi?" },
    { id: "u5-ex-6", type: "fill_blank", difficulty: "easy", promptUz: "O‘tgan zamonda yozing (buy):", sentence: "I ___ a new keyboard online three days ago.", correctAnswer: "bought", explanationUz: "«buy» → «bought» (noto‘g‘ri fe'l).", ruleUz: "buy → bought.", extraExampleEn: "He bought tickets for the football match.", extraExampleUz: "U futbol o‘yiniga chipta sotib oldi." },
    { id: "u5-ex-7", type: "fill_blank", difficulty: "medium", promptUz: "Inkor shaklda yozing (not / sleep):", sentence: "She ___ well last night because of the loud traffic.", correctAnswer: "didn't sleep", acceptedAnswers: ["did not sleep"], explanationUz: "Inkor: didn't + V1 (sleep).", ruleUz: "S + didn't + V1.", extraExampleEn: "I didn't sleep enough before the exam.", extraExampleUz: "Imtihondan oldin yetarlicha uxlamadim." },
    { id: "u5-ex-8", type: "fill_blank", difficulty: "hard", promptUz: "To‘ldiring (be):", sentence: "Neither of the answers ___ completely accurate.", correctAnswer: "was", explanationUz: "«Neither of» rasmiy grammatikada birlik (was) oladi.", ruleUz: "Singular subject in past → was.", extraExampleEn: "The solution was surprisingly simple.", extraExampleUz: "Yechim kutilmaganda oddiy edi." },
    { id: "u5-ex-9", type: "error_correction", difficulty: "easy", promptUz: "Xatoni tuzating:", sentence: "Did they went to the wedding last Saturday?", correctAnswer: "Did they go to the wedding last Saturday?", explanationUz: "«Did» dan keyin V1 (go) qo‘yiladi.", ruleUz: "Did + S + V1?", extraExampleEn: "Did you meet the new manager?", extraExampleUz: "Yangi menejer bilan uchrashdingizmi?" },
    { id: "u5-ex-10", type: "error_correction", difficulty: "medium", promptUz: "Xatoni tuzating:", sentence: "I didn't heard the alarm clock this morning.", correctAnswer: "I didn't hear the alarm clock this morning.", acceptedAnswers: ["I did not hear the alarm clock this morning."], explanationUz: "«didn't» dan keyin V1 (hear) kerak.", ruleUz: "didn't + V1.", extraExampleEn: "We didn't hear any announcement.", extraExampleUz: "Biz hech qanday e'lonni eshitmadik." },
    { id: "u5-ex-11", type: "error_correction", difficulty: "hard", promptUz: "Xatoni tuzating:", sentence: "When did you graduated from university?", correctAnswer: "When did you graduate from university?", explanationUz: "«did» bilan «graduated» emas, «graduate» ishlatiladi.", ruleUz: "Wh + did + S + V1?", extraExampleEn: "When did she move to Tashkent?", extraExampleUz: "U Toshkentga qachon ko‘chib kelgan?" },
    { id: "u5-ex-12", type: "transformation", difficulty: "easy", promptUz: "Inkor gapga aylantiring:", sentence: "He told everyone the news.", correctAnswer: "He didn't tell everyone the news.", acceptedAnswers: ["He did not tell everyone the news."], explanationUz: "«told» → «didn't tell».", ruleUz: "V2 → didn't + V1.", extraExampleEn: "She didn't tell us why she left early.", extraExampleUz: "U nima uchun erta ketganini bizga aytmadi." },
    { id: "u5-ex-13", type: "transformation", difficulty: "medium", promptUz: "Savol gapga aylantiring:", sentence: "They built that bridge in 2018.", correctAnswer: "Did they build that bridge in 2018?", explanationUz: "«built» → «Did they build ...?»", ruleUz: "Did + S + V1?", extraExampleEn: "Did they build this school ten years ago?", extraExampleUz: "Ular bu maktabni o‘n yil oldin qurishganmi?" },
    { id: "u5-ex-14", type: "transformation", difficulty: "hard", promptUz: "«When» bilan savol tuzing:", sentence: "The conference ended at 6 p.m.", correctAnswer: "When did the conference end?", explanationUz: "«When + did + subject + V1?»", ruleUz: "Wh + did + S + V1?", extraExampleEn: "When did the power go out?", extraExampleUz: "Chiroq qachon o‘chib qoldi?" },
    { id: "u5-ex-15", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men kecha yangi telefon sotib oldim.", correctAnswer: "I bought a new phone yesterday.", explanationUz: "buy → bought; yesterday oxirida.", ruleUz: "I + V2 + O + yesterday.", extraExampleEn: "She bought a dress for the party.", extraExampleUz: "U ziyofat uchun ko‘ylak sotib oldi." },
    { id: "u5-ex-16", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "U menga kecha qo‘ng‘iroq qilmadi.", correctAnswer: "He didn't call me yesterday.", acceptedAnswers: ["She didn't call me yesterday.", "He did not call me yesterday.", "She did not call me yesterday."], explanationUz: "didn't + call (V1).", ruleUz: "S + didn't + V1 + O + yesterday.", extraExampleEn: "They didn't call us back.", extraExampleUz: "Ular bizga qaytib qo‘ng‘iroq qilishmadi." },
    { id: "u5-ex-17", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Sen o‘tgan yili qayerga sayohat qilding?", correctAnswer: "Where did you travel last year?", acceptedAnswers: ["Where did you go last year?"], explanationUz: "Where + did + you + travel + last year?", ruleUz: "Wh + did + S + V1 + past time?", extraExampleEn: "Where did you stay during your trip?", extraExampleUz: "Safaringiz davomida qayerda qoldingiz?" },
    { id: "u5-ex-18", type: "context", difficulty: "medium", promptUz: "Vaziyat: Do‘stingiz «How was your weekend?» deb so‘radi. Qaysi javob to‘g‘ri?", sentence: "Choose the natural reply:", options: ["It was great! I visited my parents.", "It is great! I visit my parents.", "It did great! I visited my parents.", "It were great! I visited my parents."], correctAnswer: "It was great! I visited my parents.", explanationUz: "O‘tgan dam olish kunlari uchun «It was great!» va «I visited».", ruleUz: "It was + adj; S + V2.", extraExampleEn: "It was relaxing — I stayed home and read.", extraExampleUz: "Dam olishli o‘tdi — uyda qolib kitob o‘qidim." },
    { id: "u5-ex-19", type: "context", difficulty: "hard", promptUz: "Vaziyat: Ishga kech keldingiz. «Kechirasiz, kech qoldim. Avtobusni o‘tkazib yubordim» deb yozing:", sentence: "Write your apology in Past Simple:", correctAnswer: "Sorry I was late. I missed the bus.", acceptedAnswers: ["Sorry I'm late. I missed the bus.", "I'm sorry I was late. I missed the bus.", "Sorry I was late, I missed the bus."], explanationUz: "«missed» (to‘g‘ri fe'l + -ed) o‘tgan sababni bildiradi.", ruleUz: "Sabab o‘tgan voqea bo‘lsa → Past Simple.", extraExampleEn: "Sorry I missed your call — I was in a meeting.", extraExampleUz: "Qo‘ng‘irog‘ingizni o‘tkazib yuborganim uchun uzr — yig‘ilishda edim." },
    { id: "u5-ex-20", type: "context", difficulty: "hard", promptUz: "Vaziyat: Imtihondan keyin do‘stingizdan «Imtihon qiyin bo‘ldimi?» deb so‘rang:", sentence: "Write the question using Past Simple of 'be':", correctAnswer: "Was the exam difficult?", acceptedAnswers: ["Was the test difficult?", "Was the exam hard?", "Was the test hard?"], explanationUz: "Sifat (difficult) borligi uchun «Was» bilan boshlanadi, «Did» emas.", ruleUz: "Was/Were + Subject + Adjective?", extraExampleEn: "Was the interview stressful?", extraExampleUz: "Suhbat stressli bo‘ldimi?" },
  ],
};
