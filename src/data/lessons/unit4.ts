import { UnitLessonData } from "../../types";

export const unit4Lesson: UnitLessonData = {
  unitNumber: 4,
  source: "builtin",
  intro: {
    summaryUz:
      "Bu darsda «holat fe'llari» (State verbs: know, like, want, believe, understand) nima uchun Present Continuous da ishlatilmasligini va think, have, see kabi ikki ma'noli fe'llarni o‘rganamiz.",
    whyLearnUz:
      "O‘zbek tilida «Men seni tushunyapman», «Men bilmayapman», «Bu menga yoqyapti» deb aytamiz. Shuning uchun ko‘pchilik ingliz tilida «I am understanding» deb xato qiladi. Unit 4 bu xatoni butunlay tuzatadi.",
    dailyLifeUseUz:
      "Fikr bildirish (I think), his-tuyg‘uni aytish (I love/hate), egalik (I have) va odamning doimiy xarakteri bilan vaqtinchalik xatti-harakatini (He is being rude) farqlashda ishlatiladi.",
    connectedTopicsUz: [
      "Unit 1–3: Present continuous va Present simple",
      "Unit 17: Have and have got",
      "Unit 99: Look/sound/taste/smell + sifat",
    ],
  },
  explanationSections: [
    {
      questionTitleUz: "State verbs (holat fe'llari) nima?",
      bodyUz:
        "Ular jismoniy harakatni emas, balki miya, his-tuyg‘u, egalik va sezgi holatini bildiradi. Bunday fe'llar odatda Continuous (-ing) da ISHLATILMAYDI, hatto hozirgi lahzada gapirayotgan bo‘lsangiz ham: like, love, hate, want, need, prefer, know, understand, believe, remember, mean, belong, seem, contain.",
      keyPointUz: "«I am knowing» ❌ → «I know» ✅; «I am wanting» ❌ → «I want» ✅.",
    },
    {
      questionTitleUz: "Think fe'lining ikki xil ma'nosi",
      bodyUz:
        "1) «Fikrida / deb o‘ylamoq» (opinion): Continuous da ishlatilmaydi → «I think this movie is brilliant.»\n2) «O‘ylamoq / bosh qotirmoq» (mental process): Continuous da ISHLATILADI → «I am thinking about changing my job.»",
    },
    {
      questionTitleUz: "Have fe'lining ikki xil ma'nosi",
      bodyUz:
        "1) Egalik / bor bo‘lish: Continuous da ishlatilmaydi → «She has a modern laptop.»\n2) Harakat/tajriba iboralarida (have breakfast, have a shower, have fun, have a problem): Continuous da ishlatiladi → «She is having breakfast right now.»",
    },
    {
      questionTitleUz: "«He is selfish» va «He is being selfish» farqi",
      bodyUz:
        "«He is selfish» — uning doimiy tabiati shunaqa (xarakter). «He is being selfish» — u odatda unaqa emas, lekin ayni hozir shunday xudbinlik qilyapti (vaqtinchalik xatti-harakat!). E'tibor bering: faqat odam boshqara oladigan xulq-atvorlar bilan «is being» ishlatiladi («It is being hot» ❌ deyilmaydi).",
    },
    {
      questionTitleUz: "See, hear, smell, taste, feel fe'llari",
      bodyUz:
        "Bu sezgi fe'llari bilan ko‘pincha Present Simple yoki «can» ishlatiladi: «Can you hear that noise?» (Are you hearing? ❌ EMAS). «This soup tastes delicious!» (is tasting ❌ EMAS). Lekin «look/feel» odamning ayni holatida ikkala zamonda ham kelishi mumkin: «You look tired» = «You're looking tired».",
    },
  ],
  formulas: [
    {
      labelEn: "State Verbs (No -ing)",
      labelUz: "Holat fe'llari (faqat Simple)",
      tone: "positive",
      pattern: "Subject + know / understand / want / need / believe / prefer + ...",
      noteUz: "Hozirgi ma'no bersa ham -ing qo‘shilmaydi!",
      examples: [
        { en: "I understand your question clearly now.", uz: "Savolingizni endi aniq tushunyapman." },
        { en: "Do you remember the password for the Wi-Fi?", uz: "Wi-Fi parolini eslaysizmi?" },
        { en: "This suitcase belongs to my grandfather.", uz: "Bu chamadon bobomga tegishli." },
      ],
    },
    {
      labelEn: "Dual-Meaning Verbs",
      labelUz: "Ikki ma'noli fe'llar (think, have)",
      tone: "special",
      pattern: "Opinion/Possession → Simple | Action/Process → Continuous",
      noteUz: "Ma'noga qarab zamon tanlang.",
      examples: [
        { en: "I think online learning is effective. / I'm thinking about buying a tablet.", uz: "Onlayn o‘qish samarali deb o‘ylayman. / Planshet olish haqida o‘ylayapman." },
        { en: "He has a great voice. / He is having a coffee break right now.", uz: "Uning ovozi ajoyib. / U hozir qahva tanaffusida." },
        { en: "I see what you mean. / I'm seeing the dentist tomorrow.", uz: "Nima demoqchi ekaningizni tushundim. / Ertaga tish shifokoriga boryapman." },
      ],
    },
    {
      labelEn: "be vs being",
      labelUz: "Doimiy xarakter vs hozirgi xatti-harakat",
      tone: "negative",
      pattern: "Subject + is + Adj (always) vs Subject + is being + Adj (right now)",
      noteUz: "«is being» faqat ataylab qilinayotgan vaqtinchalik xatti-harakatda.",
      examples: [
        { en: "Why are you being so impatient today?", uz: "Nima uchun bugun bunchalik sabrsiz bo‘lyapsiz?" },
        { en: "He is usually polite, but today he's being rude.", uz: "U odatda muloyim, lekin bugun qo‘pol muomala qilyapti." },
        { en: "My friend is very generous by nature.", uz: "Do‘stim tabiatan juda saxiy." },
      ],
    },
  ],
  examples: [
    { domain: "Studying English", en: "Now I know the difference between state and action verbs.", uz: "Endi holat va harakat fe'llari farqini bilaman.", highlight: "know" },
    { domain: "Everyday conversations", en: "I don't believe that rumor — it sounds completely false.", uz: "Men u mish-mishga ishonmayman — butunlay yolg‘ondek eshitilyapti.", highlight: "don't believe" },
    { domain: "Shopping", en: "Do you prefer the black jacket or the grey one?", uz: "Qora kurtkani afzal ko‘rasizmi yoki kulranginimi?", highlight: "prefer" },
    { domain: "Food & Daily life", en: "This green tea smells wonderful and tastes very fresh.", uz: "Bu ko‘k choy juda xushbo‘y hid taratadi va ta'mi juda yangi.", highlight: "smells / tastes" },
    { domain: "Technology", en: "Wait, this app contains too many ads. I need a simpler one.", uz: "Shoshma, bu ilovada reklama haddan tashqari ko‘p. Menga soddaroq ilova kerak.", highlight: "contains / need" },
    { domain: "Family & Friends", en: "I'm thinking about inviting all my cousins for Eid.", uz: "Hayitga hamma amakivachchalarimni taklif qilishni o‘ylab yuribman.", highlight: "'m thinking" },
    { domain: "Work & Business", en: "She is having an important video call with London right now.", uz: "U hozir London bilan muhim videoqo‘ng‘iroqda.", highlight: "is having" },
    { domain: "Personal experiences", en: "You're being unusually quiet tonight. Is everything okay?", uz: "Bugun kechqurun odatdagidan jimjit ko‘rinyapsan. Hammasi joyidami?", highlight: "'re being" },
    { domain: "Money & Finance", en: "We owe them nothing; we already paid the invoice.", uz: "Biz ulardan hech narsa qarz emasmiz; hisobni allaqachon to‘ladik.", highlight: "owe" },
    { domain: "Travelling", en: "Excuse me, does this suitcase belong to you?", uz: "Kechirasiz, bu chamadon siznikimi?", highlight: "belong" },
  ],
  comparison: {
    titleUz: "Holat (Simple) vs Harakat (Continuous)",
    leftTitle: "Holat ma'nosi (Simple)",
    rightTitle: "Harakat ma'nosi (Continuous)",
    rows: [
      { aspectUz: "Think", leftContent: "Fikr: I think he's honest.", rightContent: "O‘ylash jarayoni: I'm thinking about my trip." },
      { aspectUz: "Have", leftContent: "Egalik: We have a small garden.", rightContent: "Jarayon: We're having dinner." },
      { aspectUz: "Taste / Smell", leftContent: "Xususiyat: The cake tastes sweet.", rightContent: "Sinab ko‘rish: The chef is tasting the soup." },
      { aspectUz: "Be", leftContent: "Tabiat: She is kind.", rightContent: "Vaqtinchalik xulq: She's being unusually quiet." },
    ],
    wrongVsRight: [
      { wrong: "I am wanting a glass of cold water.", right: "I want a glass of cold water.", noteUz: "«want» holat fe'li, Continuous ga qo‘yilmaydi." },
      { wrong: "Are you hearing that song?", right: "Can you hear that song? / Do you hear that song?", noteUz: "«hear» uchun can/Simple ishlatiladi." },
      { wrong: "He is knowing the answer.", right: "He knows the answer.", noteUz: "«know» doimo Simple da ishlatiladi." },
    ],
  },
  commonMistakes: [
    { incorrect: "I am understanding everything now.", correct: "I understand everything now.", whyWrongUz: "«understand» holat fe'li, -ing olmaydi.", ruleUz: "Aqliy holat fe'llari (know, understand, mean) → Simple.", memoryTipUz: "O‘zbekcha «tushunyapman» = inglizcha «I understand»." },
    { incorrect: "She is having two brothers.", correct: "She has two brothers.", whyWrongUz: "Egalik va qarindoshlik ma'nosida «have» -ing olmaydi.", ruleUz: "Possession = have/has (Simple).", memoryTipUz: "Bor bo‘lish = have; ovqat/dush = be having." },
    { incorrect: "What are you thinking about my new car?", correct: "What do you think of my new car?", whyWrongUz: "Fikr so‘ralganda «think» -ing olmaydi.", ruleUz: "Opinion: What do you think of/about...?", memoryTipUz: "Fikr = What do you think?; O‘y-xayol = What are you thinking about?" },
    { incorrect: "The milk is smelling sour.", correct: "The milk smells sour.", whyWrongUz: "Mahsulotning o‘z hidi holat sifatida Simple da aytiladi.", ruleUz: "smell/taste + adjective → Simple.", memoryTipUz: "Ta'm/hid = sifat + Simple." },
    { incorrect: "I'm not remembering his surname.", correct: "I don't remember his surname.", whyWrongUz: "«remember» holat fe'li, Continuous ga kirmaydi.", ruleUz: "remember/forget/believe → Simple.", memoryTipUz: "Xotira fe'llari — oddiy zamonda." },
  ],
  interactiveExamples: [
    { id: "u4-ie-1", kind: "fill_blank", promptUz: "To‘g‘ri shaklni yozing (belong):", sentence: "Who ___ this dictionary ___ to?", answer: "does ... belong", explanationUz: "«belong» holat fe'li → Does this dictionary belong to...?" },
    { id: "u4-ie-2", kind: "choose_option", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Don't throw that away — I ___ it.", options: ["am needing", "need", "needs", "am need"], answer: "need", explanationUz: "«need» holat fe'li, hozirgi paytda ham Simple ishlatiladi." },
    { id: "u4-ie-3", kind: "spot_error", promptUz: "Xatoni tuzating:", sentence: "I'm loving this city, but I'm not knowing many people yet.", answer: "I love this city, but I don't know many people yet.", explanationUz: "«love» va «know» holat fe'llari bo‘lgani uchun Simple da bo‘ladi." },
    { id: "u4-ie-4", kind: "reorder", promptUz: "Tartiblang:", sentence: "think / I / this / is / fair / don't .", answer: "I don't think this is fair.", explanationUz: "Fikr bildirish inkori: I don't think + clause." },
    { id: "u4-ie-5", kind: "translate", promptUz: "Tarjima qiling:", sentence: "U hozir dush qabul qilyapti.", answer: "He is having a shower right now", explanationUz: "Harakat iborasi «have a shower» Continuous da ishlatiladi." },
  ],
  summary: {
    keyRulesUz: [
      "Holat fe'llari (know, want, need, understand, believe, belong, like, prefer) odatda Continuous da ishlatilmaydi.",
      "«think» fikr ma'nosida Simple, jarayon ma'nosida Continuous bo‘ladi.",
      "«have» egalikda Simple, harakatda (have lunch/a shower/a great time) Continuous bo‘ladi.",
      "«is being + adjective» vaqtinchalik xatti-harakatni ko‘rsatadi.",
    ],
    formulaRecap: [
      "State: S + know/want/need/believe (NO -ing)",
      "Opinion: What do you think of ...?",
      "Temp behavior: S + is being + rude/kind/quiet",
    ],
    rememberTipsUz: [
      "O‘zbekcha tarjima aldamasin: «bilmayapman» = I don't know; «xohlayapman» = I want.",
      "Sezgi fe'llari bilan «can» juda tabiiy: Can you see/hear/smell that?",
    ],
    mustKnowUz: [
      "Har safar «I am + verb-ing» yozishdan oldin o‘zingizdan so‘rang: bu harakatmi yoki holatmi?",
    ],
  },
  exercises: [
    { id: "u4-ex-1", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I ___ you completely now. Thank you for explaining.", options: ["am understanding", "understand", "understands", "understanding"], correctAnswer: "understand", explanationUz: "«understand» holat fe'li, Continuous da ishlatilmaydi.", ruleUz: "understand → Present Simple.", extraExampleEn: "Do you understand these instructions?", extraExampleUz: "Ushbu ko‘rsatmalarni tushunyapsizmi?" },
    { id: "u4-ex-2", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Excuse me, what ___ this word ___?", options: ["is / meaning", "does / mean", "do / mean", "is / mean"], correctAnswer: "does / mean", explanationUz: "«mean» holat fe'li — savolda «does ... mean».", ruleUz: "mean → Simple.", extraExampleEn: "What does this traffic sign mean?", extraExampleUz: "Bu yo‘l belgisi nimani anglatadi?" },
    { id: "u4-ex-3", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Please call back in 20 minutes. We ___ dinner right now.", options: ["have", "are having", "has", "having"], correctAnswer: "are having", explanationUz: "«have dinner» — ovqatlanish harakati, Continuous da keladi.", ruleUz: "have + meal → Continuous mumkin.", extraExampleEn: "They're having a fantastic time in Antalya.", extraExampleUz: "Ular Antaliyada ajoyib vaqt o‘tkazishyapti." },
    { id: "u4-ex-4", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Siroj is normally very calm, so I don't know why he ___ so angry today.", options: ["is", "is being", "be", "are being"], correctAnswer: "is being", explanationUz: "Odatda bunday emas, lekin bugun shunday xulq ko‘rsatyapti → is being.", ruleUz: "Vaqtinchalik xatti-harakat = is being + Adj.", extraExampleEn: "You're being very stubborn right now.", extraExampleUz: "Sen hozir juda o‘jarlik qilyapsan." },
    { id: "u4-ex-5", type: "multiple_choice", difficulty: "hard", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I ___ about applying for a master's degree abroad.", options: ["think", "am thinking", "thinks", "are thinking"], correctAnswer: "am thinking", explanationUz: "Bu yerda «think about» — rejani ko‘rib chiqish jarayoni → am thinking.", ruleUz: "think about (consider) → Continuous.", extraExampleEn: "She's thinking of selling her old car.", extraExampleUz: "U eski mashinasini sotish haqida o‘ylayapti." },
    { id: "u4-ex-6", type: "fill_blank", difficulty: "easy", promptUz: "To‘ldiring (know):", sentence: "She ___ all the neighbors on this street.", correctAnswer: "knows", explanationUz: "«know» holat fe'li + she → knows.", ruleUz: "know → Simple.", extraExampleEn: "I know the password by heart.", extraExampleUz: "Parolni yoddan bilaman." },
    { id: "u4-ex-7", type: "fill_blank", difficulty: "medium", promptUz: "To‘ldiring (believe):", sentence: "I ___ a single word of that story!", correctAnswer: "don't believe", acceptedAnswers: ["do not believe"], explanationUz: "«believe» holat fe'li → don't believe.", ruleUz: "believe → Simple.", extraExampleEn: "She doesn't believe in luck alone.", extraExampleUz: "U faqat omadga ishonmaydi." },
    { id: "u4-ex-8", type: "fill_blank", difficulty: "hard", promptUz: "To‘ldiring (taste):", sentence: "The chef ___ the soup right now to see if it needs salt.", correctAnswer: "is tasting", explanationUz: "Oshpaz ataylab tatib ko‘ryapti (faol harakat) → is tasting.", ruleUz: "taste (active tasting) → Continuous.", extraExampleEn: "This soup tastes a bit salty.", extraExampleUz: "Bu sho‘rvaning ta'mi biroz sho‘rroq." },
    { id: "u4-ex-9", type: "error_correction", difficulty: "easy", promptUz: "Xatoni tuzating:", sentence: "I am wanting to learn Japanese next year.", correctAnswer: "I want to learn Japanese next year.", explanationUz: "«want» holat fe'li — -ing qo‘shilmaydi.", ruleUz: "want → Simple.", extraExampleEn: "They want a bigger apartment.", extraExampleUz: "Ular kattaroq kvartira xohlashadi." },
    { id: "u4-ex-10", type: "error_correction", difficulty: "medium", promptUz: "Xatoni tuzating:", sentence: "Are you hearing that strange sound outside?", correctAnswer: "Can you hear that strange sound outside?", acceptedAnswers: ["Do you hear that strange sound outside?"], explanationUz: "«hear» bilan odatda «can» yoki «do you hear» ishlatiladi.", ruleUz: "hear → can hear / Simple.", extraExampleEn: "I can hear someone knocking at the door.", extraExampleUz: "Kimdir eshikni taqillatayotganini eshityapman." },
    { id: "u4-ex-11", type: "error_correction", difficulty: "hard", promptUz: "Xatoni tuzating:", sentence: "This bag is belonging to my colleague.", correctAnswer: "This bag belongs to my colleague.", explanationUz: "«belong» egalik holat fe'li → belongs.", ruleUz: "belong → Simple.", extraExampleEn: "Does this charger belong to you?", extraExampleUz: "Bu quvvatlagich siznikimi?" },
    { id: "u4-ex-12", type: "transformation", difficulty: "medium", promptUz: "Gapni «not remember» bilan to‘g‘ri Simple inkorda yozing:", sentence: "I am forgetting his phone number.", correctAnswer: "I don't remember his phone number.", acceptedAnswers: ["I do not remember his phone number."], explanationUz: "Holat fe'li «remember» bilan Present Simple inkori.", ruleUz: "I don't remember ...", extraExampleEn: "She doesn't remember where she parked.", extraExampleUz: "U mashinani qayerga qo‘yganini eslamayapti." },
    { id: "u4-ex-13", type: "transformation", difficulty: "medium", promptUz: "Savolni «think» ning fikr ma'nosida qayta tuzing:", sentence: "What are you thinking of the new design?", correctAnswer: "What do you think of the new design?", explanationUz: "Fikr so‘rashda «What do you think of...?» ishlatiladi.", ruleUz: "Fikr = Simple (What do you think?).", extraExampleEn: "What do you think of this proposal?", extraExampleUz: "Bu taklif haqida nima deb o‘ylaysiz?" },
    { id: "u4-ex-14", type: "transformation", difficulty: "hard", promptUz: "«Hozirgi vaqtinchalik xatti-harakat» ma'nosida qayta yozing (being):", sentence: "Why is he so rude today?", correctAnswer: "Why is he being so rude today?", explanationUz: "Vaqtinchalik xulq-atvor «is he being» bilan ta'kidlanadi.", ruleUz: "is + S + being + adjective?", extraExampleEn: "He's being very patient with the kids.", extraExampleUz: "U bolalar bilan juda sabrli bo‘lyapti." },
    { id: "u4-ex-15", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men senga to‘liq ishonaman.", correctAnswer: "I trust you completely.", acceptedAnswers: ["I believe you completely.", "I totally trust you.", "I totally believe you."], explanationUz: "Ishonish holati → I trust / believe you.", ruleUz: "believe / trust → Simple.", extraExampleEn: "We completely trust our team.", extraExampleUz: "Biz jamoamizga to‘liq ishonamiz." },
    { id: "u4-ex-16", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Bu palov juda mazali ko‘rinyapti!", correctAnswer: "This plov looks delicious!", acceptedAnswers: ["This plov looks very delicious!", "This plov looks tasty!", "This plov looks so delicious!"], explanationUz: "Sezgi ko‘rinishi → looks + sifat.", ruleUz: "look/smell/taste + adjective.", extraExampleEn: "Your presentation looks very professional.", extraExampleUz: "Taqdimotingiz juda professional ko‘rinyapti." },
    { id: "u4-ex-17", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men ish joyimni o‘zgartirish haqida o‘ylayapman.", correctAnswer: "I am thinking about changing my job.", acceptedAnswers: ["I'm thinking about changing my job.", "I'm thinking of changing my job.", "I am thinking of changing my job."], explanationUz: "O‘ylash jarayoni (reja) → am thinking about / of + -ing.", ruleUz: "think about/of + -ing → Continuous mumkin.", extraExampleEn: "We're thinking of moving to another district.", extraExampleUz: "Boshqa tumanga ko‘chib o‘tishni o‘ylab yuribmiz." },
    { id: "u4-ex-18", type: "context", difficulty: "medium", promptUz: "Vaziyat: Restoranda ovqat haqida fikringizni so‘rashdi. Qaysi gap to‘g‘ri?", sentence: "Choose the natural, accurate sentence:", options: ["I'm thinking this meal tastes great.", "I think this meal tastes great.", "I think this meal is tasting great.", "I'm thinking this meal is tasting great."], correctAnswer: "I think this meal tastes great.", explanationUz: "Ikkala fe'l ham (think — fikr, taste — ta'm) holat fe'li → Simple.", ruleUz: "Opinion + sense characteristic → Simple.", extraExampleEn: "I think this coffee smells amazing.", extraExampleUz: "Menimcha, bu qahvaning hidi ajoyib." },
    { id: "u4-ex-19", type: "context", difficulty: "hard", promptUz: "Vaziyat: Hamkasbingiz odatda mehribon, lekin bugun hammaga qo‘pol gapiryapti. «U bugun nega bunchalik qo‘pol bo‘lyapti?» deb yozing:", sentence: "Write the question using 'being':", correctAnswer: "Why is he being so rude today?", acceptedAnswers: ["Why is she being so rude today?", "Why is he being rude today?", "Why is she being rude today?"], explanationUz: "Vaqtinchalik xulq → is ... being so rude?", ruleUz: "am/is/are + being + behavior adjective.", extraExampleEn: "Stop being so negative!", extraExampleUz: "Bunchalik salbiy bo‘lishni bas qil!" },
    { id: "u4-ex-20", type: "context", difficulty: "hard", promptUz: "Vaziyat: Kimdir «Are you having a car?» deb noto‘g‘ri so‘radi. «Do» bilan to‘g‘ri savolni yozing:", sentence: "Rewrite the question correctly:", correctAnswer: "Do you have a car?", acceptedAnswers: ["Have you got a car?"], explanationUz: "Egalik ma'nosida «have» bilan «Do you have...?» ishlatiladi.", ruleUz: "Possession: Do you have / Have you got?", extraExampleEn: "Do you have a few minutes to talk?", extraExampleUz: "Gaplashishga bir necha daqiqangiz bormi?" },
  ],
};
