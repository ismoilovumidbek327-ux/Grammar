import { UnitLessonData } from "../../types";

export const unit7Lesson: UnitLessonData = {
  unitNumber: 7,
  source: "builtin",
  intro: {
    summaryUz:
      "Present Perfect 1 (I have done) — o‘tmishda sodir bo‘lgan, lekin HOZIRGI PAYTDA aniq natijasi yoki ta'siri sezilib turgan harakatlarni ifodalash uchun ishlatiladi.",
    whyLearnUz:
      "Ingliz tilidagi eng muhim va o‘zbek tilida to‘liq o‘xshashi bo‘lmagan zamonlardan biri. Present Perfect ni tushunganingizda nutqingiz keskin ravishda B1/B2 darajaga ko‘tariladi.",
    dailyLifeUseUz:
      "Yangilik aytganda («Telefonimni yo‘qotdim!»), tugallangan natijani bildirganda («Men allaqachon tugatdim») va just/already/yet bilan gaplashganda ishlatiladi.",
    connectedTopicsUz: [
      "Unit 5: Past simple (aniq o‘tgan vaqt)",
      "Unit 8: Present perfect 2 (ever/never, been/gone)",
      "Unit 12: For and since",
      "Unit 13–14: Present perfect vs Past simple",
    ],
  },
  explanationSections: [
    {
      questionTitleUz: "Present Perfect nima? Oddiy qoida!",
      bodyUz:
        "Tasavvur qiling, bir ish o‘tmishda bo‘ldi, lekin uning NATIJASI hozir qo‘lingizda yoki ko‘z o‘ngingizda. Masalan: «I have lost my key» (Kalitimni yo‘qotdim → demak HOZIR eshikni ocha olmayapman!). «I have cleaned the room» (Xonani tozaladim → demak HOZIR xona toza!).",
      keyPointUz: "O‘tmishdagi harakat + HOZIRGI natija = have/has + V3.",
    },
    {
      questionTitleUz: "Formula va V3 (Past Participle) qanday yasaladi?",
      bodyUz:
        "I/we/you/they bilan «have ('ve)», he/she/it bilan «has ('s)» ishlatiladi. Undan keyin fe'lning 3-shakli (V3): to‘g‘ri fe'llarda -ed (finished, washed), noto‘g‘ri fe'llarda 3-ustun (gone, done, seen, written, bought, broken).",
    },
    {
      questionTitleUz: "JUST, ALREADY va YET so‘zlari qanday ishlatiladi?",
      bodyUz:
        "1) JUST = hozirgina, boyagina: darak gapda have/has dan keyin → «I have just arrived.»\n2) ALREADY = allaqachon: darak gapda have/has dan keyin (yoki oxirida) → «She has already paid.»\n3) YET = hali (yo‘q) / allaqachonmi?: faqat inkor va savolda, odatda gap OXIRIDA → «Have you finished yet?» / «No, not yet.»",
      keyPointUz: "just/already → o‘rtada (darak) | yet → oxirida (inkor/savol).",
    },
    {
      questionTitleUz: "Qachon Present Perfect ISHLATILMAYDI?",
      bodyUz:
        "Agar gapda tugagan aniq o‘tgan vaqt so‘zi bo‘lsa (yesterday, last week, two days ago, in 2020), Present Perfect ISHLATILMAYDI! O‘sha paytda faqat Past Simple qo‘yiladi: «I have bought it yesterday» ❌ → «I bought it yesterday» ✅.",
    },
    {
      questionTitleUz: "Gone to vs Been to dastlabki tushuncha",
      bodyUz:
        "«Ali has gone to London» — Ali Londonga ketgan va HOZIR hali ham o‘sha yerda. «Ali has been to London» — Ali Londonda bo‘lib qaytgan (tajriba; hozir qaytib kelgan).",
    },
  ],
  formulas: [
    {
      labelEn: "Positive",
      labelUz: "Darak gap",
      tone: "positive",
      pattern: "I/You/We/They + have + V3 | He/She/It + has + V3",
      noteUz: "Qisqa shakl: I've, you've, he's, she's, we've, they've.",
      examples: [
        { en: "I have finished all my homework for today.", uz: "Bugungi barcha uy vazifalarimni tugatdim." },
        { en: "She has just sent the updated contract.", uz: "U hozirgina yangilangan shartnomani yubordi." },
        { en: "We've already booked our train tickets.", uz: "Biz poyezd chiptalarini allaqachon band qilib qo‘ydik." },
      ],
    },
    {
      labelEn: "Negative",
      labelUz: "Inkor gap",
      tone: "negative",
      pattern: "Subject + haven't / hasn't + V3 + (yet)",
      noteUz: "«yet» gap oxirida turadi va «hali» ma'nosini beradi.",
      examples: [
        { en: "I haven't had lunch yet.", uz: "Men hali tushlik qilmadim." },
        { en: "He hasn't replied to my email yet.", uz: "U hali elektron xatimga javob bermadi." },
        { en: "The package hasn't arrived yet.", uz: "Posilka hali yetib kelmadi." },
      ],
    },
    {
      labelEn: "Question",
      labelUz: "Savol gap",
      tone: "question",
      pattern: "Have / Has + Subject + V3 + (... yet)?",
      noteUz: "Qisqa javob: Yes, I have. / No, she hasn't.",
      examples: [
        { en: "Have you checked your exam results yet?", uz: "Imtihon natijalaringizni allaqachon tekshirdingizmi?" },
        { en: "Has your brother repaired his laptop?", uz: "Akangiz noutbukini tuzatdimi?" },
        { en: "Why have they closed the main entrance?", uz: "Nima uchun ular asosiy kirish eshigini yopishibdi?" },
      ],
    },
  ],
  examples: [
    { domain: "Everyday conversations", en: "Oh no! I've forgotten my wallet at home.", uz: "Voy yo‘q! Hamyonimni uyda unutib qoldiribman.", highlight: "'ve forgotten" },
    { domain: "Work & Business", en: "Our manager has just approved the marketing budget.", uz: "Menejerimiz hozirgina marketing byudjetini tasdiqladi.", highlight: "has just approved" },
    { domain: "Studying English", en: "I have already completed the first six units of this course.", uz: "Men bu kursning dastlabki oltita Unitini allaqachon tugatdim.", highlight: "have already completed" },
    { domain: "Technology", en: "Have you installed the latest security update yet?", uz: "Eng so‘nggi xavfsizlik yangilanishini o‘rnatdingizmi?", highlight: "Have ... installed ... yet" },
    { domain: "Shopping", en: "I haven't decided which jacket to buy yet.", uz: "Qaysi kurtkani olishni hali hal qilmadim.", highlight: "haven't decided ... yet" },
    { domain: "Travelling", en: "The plane has just landed at Tashkent airport.", uz: "Samolyot hozirgina Toshkent aeroportiga qo‘ndi.", highlight: "has just landed" },
    { domain: "Family & Friends", en: "My sister has passed her driving test!", uz: "Singlim haydovchilik imtihonidan o‘tdi!", highlight: "has passed" },
    { domain: "Money & Finance", en: "Thank you — we have received your payment.", uz: "Rahmat — to‘lovingizni qabul qildik.", highlight: "have received" },
    { domain: "Home & Daily life", en: "Look at the kitchen — someone has broken a plate.", uz: "Oshxonaga qara — kimdir likopchani sindirib qo‘yibdi.", highlight: "has broken" },
    { domain: "Sports", en: "The referee has stopped the game because of heavy rain.", uz: "Kuchli yomg‘ir tufayli hakam o‘yinni to‘xtatdi.", highlight: "has stopped" },
  ],
  comparison: {
    titleUz: "Present Perfect vs Past Simple (Eng asosiy farq)",
    leftTitle: "Present Perfect (have/has + V3)",
    rightTitle: "Past Simple (V2)",
    rows: [
      { aspectUz: "Asosiy e'tibor", leftContent: "Hozirgi natija muhim (vaqt muhim emas)", rightContent: "O‘tgan aniq vaqt muhim" },
      { aspectUz: "Signal so‘zlar", leftContent: "just, already, yet, recently, so far", rightContent: "yesterday, ago, last week, in 2021" },
      { aspectUz: "Misol 1", leftContent: "I've lost my phone. (hozir yo‘q)", rightContent: "I lost my phone yesterday. (kecha)" },
      { aspectUz: "Misol 2", leftContent: "She hasn't arrived yet. (hali kutamiz)", rightContent: "She didn't arrive last night. (kecha kelmadi)" },
    ],
    wrongVsRight: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", noteUz: "«yesterday» tugagan aniq vaqt → faqat Past Simple." },
      { wrong: "Did you finish your report yet?", right: "Have you finished your report yet?", noteUz: "«yet» bilan odatda Present Perfect ishlatiladi." },
      { wrong: "He has went to the bank.", right: "He has gone to the bank.", noteUz: "«have/has» dan keyin V2 (went) emas, V3 (gone) keladi." },
    ],
  },
  commonMistakes: [
    { incorrect: "I have finished my work yesterday.", correct: "I finished my work yesterday.", whyWrongUz: "«yesterday» tugagan aniq vaqt — Present Perfect bilan kelmaydi.", ruleUz: "Finished past time (yesterday, ago, last...) → Past Simple.", memoryTipUz: "«yesterday» ni ko‘rsangiz have/has ni darhol o‘chiring!" },
    { incorrect: "She has wrote three emails today.", correct: "She has written three emails today.", whyWrongUz: "V2 (wrote) o‘rniga V3 (written) ishlatilishi kerak.", ruleUz: "have/has + V3 (write → wrote → written).", memoryTipUz: "Present Perfect = doim 3-ustun (V3)!" },
    { incorrect: "I already didn't eat.", correct: "I haven't eaten yet.", whyWrongUz: "Inkorda «already» emas, oxirida «yet» ishlatiladi.", ruleUz: "Negative: haven't/hasn't + V3 + yet.", memoryTipUz: "Darak = just/already; Inkor/Savol = yet." },
    { incorrect: "Have you ever saw snow?", correct: "Have you ever seen snow?", whyWrongUz: "«saw» V2, «seen» V3.", ruleUz: "see → saw → seen.", memoryTipUz: "Have/has + seen." },
    { incorrect: "He have lost his passport.", correct: "He has lost his passport.", whyWrongUz: "He/She/It bilan «have» emas, «has» ishlatiladi.", ruleUz: "he/she/it + has + V3.", memoryTipUz: "Birlik 3-shaxs → has." },
  ],
  interactiveExamples: [
    { id: "u7-ie-1", kind: "fill_blank", promptUz: "Present Perfect da yozing (just / arrive):", sentence: "Don't worry — the bus ___.", answer: "has just arrived", explanationUz: "«the bus» birlik → has + just + arrived." },
    { id: "u7-ie-2", kind: "choose_option", promptUz: "To‘g‘ri so‘zni tanlang:", sentence: "Have you cleaned your desk ___?", options: ["already", "yet", "just", "yesterday"], answer: "yet", explanationUz: "Savol oxirida «hali/allaqachonmi» → yet." },
    { id: "u7-ie-3", kind: "spot_error", promptUz: "Xatoni tuzating:", sentence: "I have bought these shoes last week.", answer: "I bought these shoes last week.", explanationUz: "«last week» aniq tugagan vaqt → Past Simple (bought)." },
    { id: "u7-ie-4", kind: "reorder", promptUz: "Tartiblang:", sentence: "yet / replied / She / hasn't / to me .", answer: "She hasn't replied to me yet.", explanationUz: "S + hasn't + V3 + O + yet." },
    { id: "u7-ie-5", kind: "translate", promptUz: "Tarjima qiling:", sentence: "Men allaqachon tushlik qildim.", answer: "I have already had lunch", explanationUz: "I have already had lunch / I've already eaten lunch." },
  ],
  summary: {
    keyRulesUz: [
      "Hozirgi natija bilan bog‘liq o‘tgan harakatlar uchun have/has + V3 ishlatiladi.",
      "JUST (hozirgina) va ALREADY (allaqachon) darak gapda o‘rtada keladi.",
      "YET (hali) inkor va savol gaplarda oxirida keladi.",
      "yesterday, ago, last week, in 2020 kabi tugagan vaqt bilan ISHLATILMAYDI!",
    ],
    formulaRecap: [
      "Positive: S + have/has + (just/already) + V3",
      "Negative: S + haven't/hasn't + V3 + yet",
      "Question: Have/Has + S + V3 + (... yet)?",
    ],
    rememberTipsUz: [
      "Doimo V3 (3-ustun) dan foydalaning: done, gone, seen, written, taken, broken.",
      "Aniq vaqt bormi? Ha → Past Simple. Yo‘q (natija muhim) → Present Perfect.",
    ],
    mustKnowUz: [
      "«I have seen him yesterday» xatosi eng keng tarqalgan xato — buni hech qachon takrorlamang.",
    ],
  },
  exercises: [
    { id: "u7-ex-1", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Look how tidy the room is! Someone ___ it.", options: ["has cleaned", "have cleaned", "cleaned now", "is clean"], correctAnswer: "has cleaned", explanationUz: "Hozirgi natija ko‘rinib turibdi (someone = birlik) → has cleaned.", ruleUz: "Present result + singular subject → has + V3.", extraExampleEn: "The street is wet — it has rained.", extraExampleUz: "Ko‘cha ho‘l — yomg‘ir yog‘ibdi." },
    { id: "u7-ex-2", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I'm not hungry. I have ___ eaten dinner.", options: ["yet", "already", "ago", "yesterday"], correctAnswer: "already", explanationUz: "Darak gapda have va V3 orasida «already» ishlatiladi.", ruleUz: "S + have/has + already + V3.", extraExampleEn: "She has already submitted her essay.", extraExampleUz: "U inshosini allaqachon topshirgan." },
    { id: "u7-ex-3", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Have you told your parents the good news ___?", options: ["just", "already", "yet", "ever ago"], correctAnswer: "yet", explanationUz: "Savol oxirida odatda «yet» ishlatiladi.", ruleUz: "Have/Has + S + V3 + yet?", extraExampleEn: "Has the meeting started yet?", extraExampleUz: "Yig‘ilish boshlandimi?" },
    { id: "u7-ex-4", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri V3 shaklini tanlang:", sentence: "My brother has ___ his arm while skating, so it's in a cast.", options: ["broke", "broken", "break", "breaking"], correctAnswer: "broken", explanationUz: "«break» → broke → «broken» (V3).", ruleUz: "has + V3.", extraExampleEn: "I think I've broken my glasses.", extraExampleUz: "Menimcha, ko‘zoynagimni sindirib qo‘ydim." },
    { id: "u7-ex-5", type: "multiple_choice", difficulty: "hard", promptUz: "Qaysi gap to‘g‘ri?", sentence: "Choose the grammatically correct sentence:", options: ["We have moved here in 2022.", "We moved here in 2022.", "We have move here since 2022.", "We moved here yet."], correctAnswer: "We moved here in 2022.", explanationUz: "«in 2022» tugagan aniq vaqt → Past Simple (moved).", ruleUz: "Specific past year → Past Simple.", extraExampleEn: "She graduated in 2021.", extraExampleUz: "U 2021-yilda tamomlagan." },
    { id: "u7-ex-6", type: "fill_blank", difficulty: "easy", promptUz: "Present Perfect da yozing (lose):", sentence: "Oh no! I ___ my house keys somewhere.", correctAnswer: "have lost", acceptedAnswers: ["'ve lost"], explanationUz: "Hozir kalitsiz qoldingiz (natija) → have lost.", ruleUz: "I + have + V3 (lose → lost).", extraExampleEn: "He's lost his phone twice this year.", extraExampleUz: "U bu yil telefonini ikki marta yo‘qotdi." },
    { id: "u7-ex-7", type: "fill_blank", difficulty: "medium", promptUz: "Inkor shaklda yozing (not / finish):", sentence: "We ___ the translation yet — we need ten more minutes.", correctAnswer: "haven't finished", acceptedAnswers: ["have not finished"], explanationUz: "«yet» + we → haven't finished.", ruleUz: "We + haven't + V3 + yet.", extraExampleEn: "I haven't finished reading that article yet.", extraExampleUz: "Men u maqolani hali o‘qib tugatmadim." },
    { id: "u7-ex-8", type: "fill_blank", difficulty: "hard", promptUz: "To‘ldiring (just / win):", sentence: "Congratulations! Your team ___ the championship!", correctAnswer: "has just won", acceptedAnswers: ["'s just won"], explanationUz: "«Your team» birlik + «just» → has just won.", ruleUz: "has + just + V3 (win → won).", extraExampleEn: "She has just won a scholarship!", extraExampleUz: "U hozirgina stipendiya yutib oldi!" },
    { id: "u7-ex-9", type: "error_correction", difficulty: "easy", promptUz: "Xatoni tuzating:", sentence: "He have already read that book.", correctAnswer: "He has already read that book.", acceptedAnswers: ["He's already read that book."], explanationUz: "«He» bilan «has» ishlatiladi.", ruleUz: "He/She/It + has + V3.", extraExampleEn: "She has already booked the flight.", extraExampleUz: "U parvozni allaqachon band qilgan." },
    { id: "u7-ex-10", type: "error_correction", difficulty: "medium", promptUz: "Xatoni tuzating:", sentence: "I have visited Samarkand two years ago.", correctAnswer: "I visited Samarkand two years ago.", explanationUz: "«two years ago» tugagan vaqt → Past Simple (visited).", ruleUz: "ago → Past Simple.", extraExampleEn: "They opened this store three months ago.", extraExampleUz: "Ular bu do‘konni uch oy oldin ochishgan." },
    { id: "u7-ex-11", type: "error_correction", difficulty: "hard", promptUz: "Xatoni tuzating:", sentence: "She hasn't wrote the report already.", correctAnswer: "She hasn't written the report yet.", acceptedAnswers: ["She has not written the report yet."], explanationUz: "Ikki xato: wrote → written (V3), va inkorda already → yet.", ruleUz: "hasn't + V3 + yet.", extraExampleEn: "He hasn't written back yet.", extraExampleUz: "U hali javob yozmadi." },
    { id: "u7-ex-12", type: "transformation", difficulty: "easy", promptUz: "Inkor shaklga va «yet» bilan o‘tkazing:", sentence: "They have paid the internet bill.", correctAnswer: "They haven't paid the internet bill yet.", acceptedAnswers: ["They have not paid the internet bill yet."], explanationUz: "haven't + paid + ... + yet.", ruleUz: "Negative + yet.", extraExampleEn: "We haven't paid the rent yet.", extraExampleUz: "Biz hali ijarani to‘lamadik." },
    { id: "u7-ex-13", type: "transformation", difficulty: "medium", promptUz: "«yet» bilan savolga aylantiring:", sentence: "Dilshod has repaired the bicycle.", correctAnswer: "Has Dilshod repaired the bicycle yet?", explanationUz: "Has + Dilshod + repaired + ... + yet?", ruleUz: "Has + S + V3 + yet?", extraExampleEn: "Has she called the doctor yet?", extraExampleUz: "U shifokorga qo‘ng‘iroq qildimi?" },
    { id: "u7-ex-14", type: "transformation", difficulty: "hard", promptUz: "«just» qo‘shib qayta yozing:", sentence: "Our flight landed a moment ago.", correctAnswer: "Our flight has just landed.", acceptedAnswers: ["Our flight's just landed."], explanationUz: "«a moment ago» o‘rniga Present Perfect + «just».", ruleUz: "has/have + just + V3.", extraExampleEn: "The train has just departed.", extraExampleUz: "Poyezd hozirgina jo‘nadi." },
    { id: "u7-ex-15", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men hozirgina xatni yubordim.", correctAnswer: "I have just sent the message.", acceptedAnswers: ["I've just sent the message.", "I have just sent the letter.", "I've just sent the email.", "I have just sent the email."], explanationUz: "hozirgina = just; send → sent.", ruleUz: "I've just + V3.", extraExampleEn: "I've just sent you the file.", extraExampleUz: "Sizga hozirgina faylni yubordim." },
    { id: "u7-ex-16", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "U hali uyga qaytib kelmadi.", correctAnswer: "He hasn't come home yet.", acceptedAnswers: ["She hasn't come home yet.", "He hasn't returned home yet.", "She hasn't returned home yet."], explanationUz: "come → came → come; oxirida yet.", ruleUz: "hasn't + V3 + yet.", extraExampleEn: "They haven't arrived home yet.", extraExampleUz: "Ular hali uyga yetib kelishmadi." },
    { id: "u7-ex-17", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Siz bu filmni allaqachon ko‘rganmisiz?", correctAnswer: "Have you already seen this movie?", acceptedAnswers: ["Have you seen this movie yet?", "Have you seen this film yet?", "Have you already seen this film?"], explanationUz: "see → saw → seen.", ruleUz: "Have you + V3 + yet/already?", extraExampleEn: "Have you seen the new exhibition yet?", extraExampleUz: "Yangi ko‘rgazmani ko‘rdingizmi?" },
    { id: "u7-ex-18", type: "context", difficulty: "medium", promptUz: "Vaziyat: Do‘stingiz «Want some tea?» deb so‘radi. «Rahmat, men hozirgina ichdim» deb tanlang:", sentence: "Choose the natural reply:", options: ["Thanks, I just drink it.", "Thanks, I've just had some.", "Thanks, I didn't had yet.", "Thanks, I have drunk yesterday."], correctAnswer: "Thanks, I've just had some.", explanationUz: "«I've just had some» eng tabiiy Present Perfect javobi.", ruleUz: "I've just + V3.", extraExampleEn: "Thanks, I've just eaten.", extraExampleUz: "Rahmat, men hozirgina ovqatlandim." },
    { id: "u7-ex-19", type: "context", difficulty: "hard", promptUz: "Vaziyat: Ish joyida sizdan hisobot tayyormi deb so‘rashdi. «Yo‘q, hali tugatmadim» deb yozing:", sentence: "Write your reply using Present Perfect:", correctAnswer: "No, I haven't finished it yet.", acceptedAnswers: ["No, I haven't finished yet.", "No, I have not finished it yet.", "No, not yet."], explanationUz: "Hali tugamagan, lekin davom etmoqda → haven't finished it yet.", ruleUz: "haven't + V3 + yet.", extraExampleEn: "No, I haven't sent the invoice yet.", extraExampleUz: "Yo‘q, hali hisob-fakturani yubormadim." },
    { id: "u7-ex-20", type: "context", difficulty: "hard", promptUz: "Vaziyat: Uyga kelsangiz hamma joy top-toza. «Kimdir uyni tozalabdi!» deb ingliz tilida yozing:", sentence: "Write a sentence focusing on the present result:", correctAnswer: "Someone has cleaned the house!", acceptedAnswers: ["Somebody has cleaned the house!", "Someone's cleaned the house!", "Somebody's cleaned the house!"], explanationUz: "«someone» birlik olmosh, natija hozir ko‘rinib turibdi → has cleaned.", ruleUz: "Someone/Somebody + has + V3.", extraExampleEn: "Look, someone has left the window open.", extraExampleUz: "Qara, kimdir derazani ochiq qoldiribdi." },
  ],
};
