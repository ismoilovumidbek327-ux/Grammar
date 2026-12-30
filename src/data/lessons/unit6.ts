import { UnitLessonData } from "../../types";

export const unit6Lesson: UnitLessonData = {
  unitNumber: 6,
  source: "builtin",
  intro: {
    summaryUz:
      "Past Continuous (O‘tgan davomli zamon) — o‘tmishdagi ma'lum bir lahzada davom etayotgan, hali tugamagan harakatlarni tasvirlash uchun ishlatiladi.",
    whyLearnUz:
      "Hikoya aytayotganda fon manzarasini chizish va «Men dars qilayotgan edim, birdan telefon jiringladi» kabi tabiiy gaplar tuzish uchun bu zamon juda zarur.",
    dailyLifeUseUz:
      "Bitta voqea paytida nima qilayotganingizni tushuntirishda, uzilib qolgan ishlarni aytishda va kecha soat 8 da nima bilan band bo‘lganingizni so‘rashda ishlatiladi.",
    connectedTopicsUz: [
      "Unit 1: Present continuous (am/is/are + -ing)",
      "Unit 5: Past simple (qisqa, uzuvchi harakat)",
      "Unit 16: Past perfect continuous",
    ],
  },
  explanationSections: [
    {
      questionTitleUz: "Past Continuous qachon ishlatiladi?",
      bodyUz:
        "O‘tmishdagi aniq bir vaqtda (at 8 p.m. yesterday, this time last week) biror ish o‘rtasida bo‘lganingizni bildiradi: «At 9 p.m. last night, I was watching a movie.» Harakat soat 9 dan oldin boshlangan va 9 dan keyin ham davom etgan.",
      keyPointUz: "O‘tmishdagi ma'lum daqiqa + jarayon = was/were + V-ing.",
    },
    {
      questionTitleUz: "Past Continuous va Past Simple birga (when / while) qanday ishlatiladi?",
      bodyUz:
        "Ko‘pincha uzun fon harakati (Past Continuous) davomida qisqa harakat (Past Simple) sodir bo‘ladi va uni «bo‘lib» qo‘yadi: «I was walking home when I met Ali.» (Men uyga ketayotgan edim [uzun], Alini uchratib qoldim [qisqa]). «while» dan keyin odatda Past Continuous keladi, «when» dan keyin esa ko‘pincha Past Simple.",
    },
    {
      questionTitleUz: "Ikki harakat bir vaqtda davom etsa nima bo‘ladi?",
      bodyUz:
        "Ikkala ish ham parallel davom etayotgan bo‘lsa, ikkalasini ham Past Continuous da qo‘yamiz: «While I was cooking dinner, my sister was setting the table.»",
    },
    {
      questionTitleUz: "Past Simple va Past Continuous ketma-ketlik farqi",
      bodyUz:
        "1) «When Karim arrived, we were having dinner.» → Karim kelganda biz allaqachon ovqatlanayotgan edik (ovqat oldinroq boshlangan).\n2) «When Karim arrived, we had dinner.» → Avval Karim keldi, keyin biz ovqatlandik (ketma-ket ish!).",
      keyPointUz: "Ketma-ket = Simple + Simple | Ustma-ust = Continuous + Simple.",
    },
    {
      questionTitleUz: "Holat fe'llari (know, want, believe) o‘tgan davomlida ham -ing olmaydi!",
      bodyUz:
        "Unit 4 qoidasi bu yerda ham amal qiladi: «I was knowing him» ❌ → «I knew him» ✅; «We were wanting to leave» ❌ → «We wanted to leave» ✅.",
    },
  ],
  formulas: [
    {
      labelEn: "Positive",
      labelUz: "Darak gap",
      tone: "positive",
      pattern: "I/He/She/It + was + V-ing | We/You/They + were + V-ing",
      noteUz: "Birlik = was, ko‘plik (va you) = were.",
      examples: [
        { en: "At 10 a.m. yesterday, I was attending a workshop.", uz: "Kecha soat 10 da men seminarda qatnashayotgan edim." },
        { en: "The kids were playing soccer in the yard.", uz: "Bolalar hovlida futbol o‘ynashayotgan edi." },
        { en: "It was snowing heavily when we left the office.", uz: "Ofisdan chiqqanimizda qalin qor yog‘ayotgan edi." },
      ],
    },
    {
      labelEn: "Negative",
      labelUz: "Inkor gap",
      tone: "negative",
      pattern: "Subject + was/were + not (wasn't / weren't) + V-ing",
      noteUz: "Qisqa shakllar jonli nutqda tabiiy.",
      examples: [
        { en: "I wasn't driving fast when the officer stopped me.", uz: "Xodim to‘xtatganda men tez haydamayotgan edim." },
        { en: "They weren't listening when the teacher gave the tip.", uz: "O‘qituvchi maslahat berayotganda ular tinglamayotgan edi." },
        { en: "She wasn't feeling well, so she went home early.", uz: "U o‘zini yaxshi his qilmayotgan edi, shuning uchun erta uyga ketdi." },
      ],
    },
    {
      labelEn: "Question",
      labelUz: "Savol gap",
      tone: "question",
      pattern: "(Wh-word) + was / were + Subject + V-ing?",
      noteUz: "did ishlatilmaydi!",
      examples: [
        { en: "What were you doing when I texted you?", uz: "Senga xabar yozganimda nima qilayotgan eding?" },
        { en: "Was it raining when you arrived at the station?", uz: "Bekatga kelganingizda yomg‘ir yog‘ayotgan edimi?" },
        { en: "Why were they laughing so loudly?", uz: "Nima uchun ular bunchalik baland kulishayotgan edi?" },
      ],
    },
    {
      labelEn: "Interrupted Action",
      labelUz: "Uzilgan harakat (when / while)",
      tone: "special",
      pattern: "While + was/were + V-ing, Subject + V2 (Past Simple)",
      noteUz: "Uzun jarayonni qisqa harakat kesib o‘tadi.",
      examples: [
        { en: "While I was studying, the power went out.", uz: "Men dars qilayotganimda, chiroq o‘chib qoldi." },
        { en: "I dropped my phone while I was getting off the bus.", uz: "Avtobusdan tushayotganimda telefonimni tushirib yubordim." },
        { en: "She was cooking when the guests knocked on the door.", uz: "Mehmonlar eshikni taqillatganda u ovqat pishirayotgan edi." },
      ],
    },
  ],
  examples: [
    { domain: "Daily routine", en: "At 7:15 this morning, I was rushing to catch the metro.", uz: "Bugun ertalab 7:15 da men metroga ulgurish uchun shoshib ketayotgan edim.", highlight: "was rushing" },
    { domain: "School & University", en: "The professor was still explaining chapter three when the bell rang.", uz: "Qo‘ng‘iroq chalinganda professor hali ham uchinchi bobni tushuntirayotgan edi.", highlight: "was still explaining / rang" },
    { domain: "Work & Business", en: "We were reviewing the budget while our boss was talking to the client.", uz: "Rahbarimiz mijoz bilan gaplashayotgan paytda biz byudjetni ko‘rib chiqayotgan edik.", highlight: "were reviewing / was talking" },
    { domain: "Technology", en: "My laptop was updating when it suddenly shut down.", uz: "Noutbukim yangilanayotgan paytda to‘satdan o‘chib qoldi.", highlight: "was updating / shut down" },
    { domain: "Travelling", en: "While we were waiting at the gate, they announced a delay.", uz: "Chiqish darvozasida kutayotganimizda, reys kechikishini e'lon qilishdi.", highlight: "were waiting / announced" },
    { domain: "Shopping", en: "I saw an old classmate while I was buying groceries.", uz: "Oziq-ovqat olayotganimda eski sinfdoshimni ko‘rib qoldim.", highlight: "saw / was buying" },
    { domain: "Family & Friends", en: "Everyone was chatting warmly in the living room last evening.", uz: "Kecha kechqurun hamma mehmonxonada iliq suhbatlashib o‘tirgan edi.", highlight: "was chatting" },
    { domain: "Sports", en: "The crowd was cheering loudly as the runner crossed the finish line.", uz: "Yuguruvchi marra chizig‘idan o‘tayotganda olomon baland ovozda olqishlayotgan edi.", highlight: "was cheering / crossed" },
    { domain: "Personal experiences", en: "This time last year, I was preparing for my IELTS exam.", uz: "O‘tgan yili ayni shu paytda men IELTS imtihonimga tayyorlanayotgan edim.", highlight: "was preparing" },
    { domain: "Everyday conversations", en: "Sorry I didn't answer — I was taking a shower.", uz: "Javob bermaganim uchun uzr — dush qabul qilayotgan edim.", highlight: "was taking" },
  ],
  comparison: {
    titleUz: "Past Continuous vs Past Simple",
    leftTitle: "Past Continuous (was/were + -ing)",
    rightTitle: "Past Simple (V2)",
    rows: [
      { aspectUz: "Ma'no", leftContent: "O‘tmishda davom etayotgan uzun jarayon", rightContent: "Tugagan, qisqa yoki ketma-ket harakat" },
      { aspectUz: "Bog‘lovchi", leftContent: "Ko‘pincha while + Past Continuous", rightContent: "Ko‘pincha when + Past Simple" },
      { aspectUz: "Arrived misoli", leftContent: "When he arrived, we were eating. (oldin boshlangan)", rightContent: "When he arrived, we ate. (keyin boshlangan)" },
      { aspectUz: "Holat fe'llari", leftContent: "Ishlatilmaydi (was knowing ❌)", rightContent: "Ishlatiladi (knew ✅)" },
    ],
    wrongVsRight: [
      { wrong: "I was sleeping when the phone was ringing.", right: "I was sleeping when the phone rang.", noteUz: "Telefon jiringlashi qisqa uzuvchi harakat — Past Simple (rang)." },
      { wrong: "We were knowing each other for years.", right: "We knew each other for years.", noteUz: "«know» holat fe'li, Continuous da ishlatilmaydi." },
      { wrong: "What did you doing at 8 p.m.?", right: "What were you doing at 8 p.m.?", noteUz: "Past Continuous savolida «did» emas, «was/were» ishlatiladi." },
    ],
  },
  commonMistakes: [
    { incorrect: "While I walked home, I saw a stray cat.", correct: "While I was walking home, I saw a stray cat.", whyWrongUz: "«While» dan keyin odatda davomli jarayon (was walking) ishlatiladi.", ruleUz: "While + Past Continuous, Past Simple.", memoryTipUz: "While = davom etayotgan paytda → -ing!" },
    { incorrect: "I was meeting him when I walked to work.", correct: "I met him while I was walking to work.", whyWrongUz: "Qaysi ish uzun, qaysi biri qisqa ekani teskari bo‘lib qolgan.", ruleUz: "Uzun fon (walking) → Continuous; qisqa uchrashuv (met) → Simple.", memoryTipUz: "Qaysi ish ko‘proq vaqt oldi? O‘shanga -ing qo‘ying." },
    { incorrect: "She wasn't want to go out.", correct: "She didn't want to go out.", whyWrongUz: "«want» holat fe'li va bu yerda V1 bor, shuning uchun «didn't» kerak.", ruleUz: "State verb in past → Past Simple (didn't want).", memoryTipUz: "wasn't dan keyin V1 kelmaydi — faqat V-ing yoki sifat!" },
    { incorrect: "What you were doing yesterday evening?", correct: "What were you doing yesterday evening?", whyWrongUz: "Savolda so‘z tartibi buzilgan — «were» «you» dan oldin keladi.", ruleUz: "Wh + was/were + Subject + V-ing?", memoryTipUz: "Savol = were you, darak = you were." },
    { incorrect: "At 9 p.m., they was watching the match.", correct: "At 9 p.m., they were watching the match.", whyWrongUz: "«They» ko‘plik, shuning uchun «were» ishlatiladi.", ruleUz: "you/we/they → were.", memoryTipUz: "They = were (hech qachon was emas)." },
  ],
  interactiveExamples: [
    { id: "u6-ie-1", kind: "fill_blank", promptUz: "To‘ldiring (read):", sentence: "At 11 p.m. last night, I ___ in bed.", answer: "was reading", explanationUz: "Aniq o‘tgan vaqtda jarayon → was reading." },
    { id: "u6-ie-2", kind: "choose_option", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I hurt my ankle while I ___ tennis.", options: ["played", "was playing", "am playing", "playing"], answer: "was playing", explanationUz: "«while» dan keyingi uzun jarayon → was playing." },
    { id: "u6-ie-3", kind: "spot_error", promptUz: "Xatoni tuzating:", sentence: "When I woke up, it rained outside.", answer: "When I woke up, it was raining outside.", explanationUz: "Uyg‘onganda yomg‘ir allaqachon yog‘ayotgan edi → was raining." },
    { id: "u6-ie-4", kind: "reorder", promptUz: "Tartiblang:", sentence: "doing / What / you / at / were / midnight ?", answer: "What were you doing at midnight?", explanationUz: "Wh + were + S + V-ing + time?" },
    { id: "u6-ie-5", kind: "translate", promptUz: "Tarjima qiling:", sentence: "Telefon jiringlaganda men ovqat pishirayotgan edim.", answer: "I was cooking when the phone rang", explanationUz: "Uzun = was cooking; qisqa = rang." },
  ],
  summary: {
    keyRulesUz: [
      "O‘tmishdagi aniq bir paytda davom etayotgan harakat uchun was/were + V-ing ishlatiladi.",
      "Uzun jarayonni qisqa harakat uzganda: Continuous + when + Simple.",
      "Ikki parallel harakat: while + Continuous, Continuous.",
      "Holat fe'llari (know, want, believe) Past Continuous da ishlatilmaydi.",
    ],
    formulaRecap: [
      "Positive: S + was/were + V-ing",
      "Negative: S + wasn't/weren't + V-ing",
      "Question: (Wh) + was/were + S + V-ing?",
    ],
    rememberTipsUz: [
      "«When he arrived, we were eating» (allaqachon boshlangan edi) vs «we ate» (keyin boshlandi).",
      "While → odatda Continuous; When → ko‘pincha Simple.",
    ],
    mustKnowUz: [
      "O‘tmish voqealarini jonli aytish uchun Past Simple (voqealar) va Past Continuous (fon) ni uyg‘unlashtiring.",
    ],
  },
  exercises: [
    { id: "u6-ex-1", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I ___ TV when the lights suddenly went out.", options: ["watched", "was watching", "am watching", "watch"], correctAnswer: "was watching", explanationUz: "Chiroq o‘chganda davom etayotgan jarayon → was watching.", ruleUz: "Uzun jarayon + when + V2.", extraExampleEn: "She was typing a report when the Wi-Fi dropped.", extraExampleUz: "Wi-Fi uzilganda u hisobot yozayotgan edi." },
    { id: "u6-ex-2", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "What ___ you doing at 7:30 last evening?", options: ["was", "were", "did", "are"], correctAnswer: "were", explanationUz: "«you» + -ing savolda «were» oladi.", ruleUz: "Wh + were + you + V-ing?", extraExampleEn: "Were you sleeping when I arrived?", extraExampleUz: "Men kelganimda uxlayotganmidingiz?" },
    { id: "u6-ex-3", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "While my mother ___ dinner, my dad was washing the car.", options: ["cooked", "was cooking", "is cooking", "cooks"], correctAnswer: "was cooking", explanationUz: "Bir vaqtda parallel davom etayotgan ikki jarayon → was cooking.", ruleUz: "Parallel actions: Past Cont + Past Cont.", extraExampleEn: "While I was reading, my brother was practicing guitar.", extraExampleUz: "Men o‘qiyotgan paytimda ukam gitara mashq qilayotgan edi." },
    { id: "u6-ex-4", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "As we ___ down the street, we met our former teacher.", options: ["walked", "were walking", "walk", "are walking"], correctAnswer: "were walking", explanationUz: "«as / while» fon harakatini beradi → were walking.", ruleUz: "As/While + Past Continuous, Past Simple.", extraExampleEn: "As she was leaving, she spotted her lost ring.", extraExampleUz: "U chiqib ketayotganida yo‘qotgan uzugini ko‘rib qoldi." },
    { id: "u6-ex-5", type: "multiple_choice", difficulty: "hard", promptUz: "To‘g‘ri ma'noli variantni tanlang:", sentence: "When the taxi arrived, I ___ my suitcase — I had started packing earlier.", options: ["packed", "was packing", "pack", "had pack"], correctAnswer: "was packing", explanationUz: "Taksi kelishidan oldin boshlangan va hali tugamagan ish → was packing.", ruleUz: "Action in progress at past moment → Past Continuous.", extraExampleEn: "When I entered, they were already discussing the plan.", extraExampleUz: "Men kirganimda ular allaqachon rejani muhokama qilishayotgan edi." },
    { id: "u6-ex-6", type: "fill_blank", difficulty: "easy", promptUz: "To‘ldiring (sleep):", sentence: "Sorry I missed your call — I ___.", correctAnswer: "was sleeping", explanationUz: "Qo‘ng‘iroq paytidagi holat → was sleeping.", ruleUz: "I + was + V-ing.", extraExampleEn: "Sorry, I was driving when you texted.", extraExampleUz: "Uzr, xabar yozganingizda rulda edim." },
    { id: "u6-ex-7", type: "fill_blank", difficulty: "medium", promptUz: "To‘ldiring (not / pay attention):", sentence: "I didn't hear the question because I ___.", correctAnswer: "wasn't paying attention", acceptedAnswers: ["was not paying attention"], explanationUz: "Sabab davomli holat → wasn't paying attention.", ruleUz: "was/were + not + V-ing.", extraExampleEn: "She wasn't wearing her glasses, so she didn't recognize him.", extraExampleUz: "U ko‘zoynagini taqmagan edi, shuning uchun uni tanimadi." },
    { id: "u6-ex-8", type: "fill_blank", difficulty: "hard", promptUz: "Ikkala fe'lni to‘g‘ri qo‘ying (fall / ride):", sentence: "Karim ___ off his bike while he ___ very fast.", correctAnswer: "fell ... was riding", acceptedAnswers: ["fell, was riding", "fell / was riding"], explanationUz: "Yiqilish qisqa (fell), haydash uzun jarayon (was riding).", ruleUz: "Short action (V2) while long action (was/were + V-ing).", extraExampleEn: "He burned his hand while he was grilling meat.", extraExampleUz: "Go‘sht pishirayotganida qo‘lini kuydirib oldi." },
    { id: "u6-ex-9", type: "error_correction", difficulty: "easy", promptUz: "Xatoni tuzating:", sentence: "I was seeing her yesterday at the café.", correctAnswer: "I saw her yesterday at the café.", acceptedAnswers: ["I saw her yesterday at the cafe."], explanationUz: "«see» ko‘rish ma'nosida Past Simple da bo‘ladi → saw.", ruleUz: "see (perceive) → Simple.", extraExampleEn: "We saw a brilliant rainbow after the storm.", extraExampleUz: "Bo‘rondan keyin ajoyib kamalak ko‘rdik." },
    { id: "u6-ex-10", type: "error_correction", difficulty: "medium", promptUz: "Xatoni tuzating:", sentence: "While they waited for the bus, it started to snow.", correctAnswer: "While they were waiting for the bus, it started to snow.", explanationUz: "«While» bilan davomli harakat → were waiting.", ruleUz: "While + was/were + V-ing.", extraExampleEn: "While we were waiting, we drank hot cocoa.", extraExampleUz: "Kutayotganimizda issiq kakao ichdik." },
    { id: "u6-ex-11", type: "error_correction", difficulty: "hard", promptUz: "Xatoni tuzating:", sentence: "What did you doing when the fire alarm went off?", correctAnswer: "What were you doing when the fire alarm went off?", explanationUz: "«did» va «doing» birga ishlatilmaydi — «were» kerak.", ruleUz: "Wh + were + S + V-ing?", extraExampleEn: "Who were you talking to when I walked in?", extraExampleUz: "Men kirganimda kim bilan gaplashayotgan edingiz?" },
    { id: "u6-ex-12", type: "transformation", difficulty: "easy", promptUz: "Inkor shaklga aylantiring:", sentence: "We were arguing about the price.", correctAnswer: "We weren't arguing about the price.", acceptedAnswers: ["We were not arguing about the price."], explanationUz: "«were» → «weren't».", ruleUz: "S + weren't + V-ing.", extraExampleEn: "They weren't joking — they were completely serious.", extraExampleUz: "Ular hazillashishmayotgan edi — butunlay jiddiy edilar." },
    { id: "u6-ex-13", type: "transformation", difficulty: "medium", promptUz: "Ikki gapni «while» bilan birlashtiring:", sentence: "I was jogging in the park. I found a wallet.", correctAnswer: "While I was jogging in the park, I found a wallet.", acceptedAnswers: ["I found a wallet while I was jogging in the park."], explanationUz: "Uzun jarayon «while» bilan, qisqa topilma Past Simple da.", ruleUz: "While + Past Continuous, Past Simple.", extraExampleEn: "I found my old photos while I was cleaning the attic.", extraExampleUz: "Chordoqni tozalayotganimda eski suratlarimni topib oldim." },
    { id: "u6-ex-14", type: "transformation", difficulty: "hard", promptUz: "«when» yordamida bitta gap qiling (uzilgan harakat):", sentence: "She was driving to work. Her car stopped suddenly.", correctAnswer: "She was driving to work when her car stopped suddenly.", acceptedAnswers: ["When her car stopped suddenly, she was driving to work."], explanationUz: "«when» dan keyin uzuvchi qisqa harakat (stopped) keladi.", ruleUz: "Past Continuous + when + Past Simple.", extraExampleEn: "He was checking his notes when the presentation began.", extraExampleUz: "Taqdimot boshlanganda u qaydlarini tekshirayotgan edi." },
    { id: "u6-ex-15", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Kecha soat sakkizda men kitob o‘qiyotgan edim.", correctAnswer: "At eight o'clock yesterday, I was reading a book.", acceptedAnswers: ["I was reading a book at 8 o'clock yesterday.", "At 8 yesterday, I was reading a book.", "I was reading a book at eight yesterday."], explanationUz: "Aniq o‘tgan soat → was reading.", ruleUz: "At + time yesterday, S + was/were + V-ing.", extraExampleEn: "At 9 a.m. I was having breakfast.", extraExampleUz: "Soat 9 da nonushta qilayotgan edim." },
    { id: "u6-ex-16", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men uyg‘onganimda yomg‘ir yog‘ayotgan edi.", correctAnswer: "It was raining when I woke up.", acceptedAnswers: ["When I woke up, it was raining."], explanationUz: "Yomg‘ir oldin boshlangan (was raining), uyg‘onish qisqa (woke up).", ruleUz: "Past Continuous + when + Past Simple.", extraExampleEn: "The sun was shining when we left.", extraExampleUz: "Biz chiqqanimizda quyosh charaqlayotgan edi." },
    { id: "u6-ex-17", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men kelganimda ular nima haqida gaplashishayotgan edi?", correctAnswer: "What were they talking about when I arrived?", acceptedAnswers: ["What were they talking about when I came?"], explanationUz: "What + were + they + talking about + when I arrived?", ruleUz: "Wh + were + S + V-ing + when + V2?", extraExampleEn: "What were you looking at when I called you?", extraExampleUz: "Sizni chaqirganimda nimaga qarayotgan edingiz?" },
    { id: "u6-ex-18", type: "context", difficulty: "medium", promptUz: "Vaziyat: «When the boss entered the room, we stopped talking.» vs «were talking». Agar rahbar kirganda suhbat davom etayotgan bo‘lsa:", sentence: "Choose the accurate sentence:", options: ["When the boss entered, we were still talking.", "When the boss was entering, we talked.", "When the boss entered, we talk.", "When the boss enters, we were talking."], correctAnswer: "When the boss entered, we were still talking.", explanationUz: "Kirgan paytda jarayon davom etmoqda → entered / were still talking.", ruleUz: "When + V2, S + was/were + V-ing.", extraExampleEn: "When the movie ended, people were still crying.", extraExampleUz: "Kino tugaganda odamlar hali ham yig‘lashayotgan edi." },
    { id: "u6-ex-19", type: "context", difficulty: "hard", promptUz: "Vaziyat: Do‘stingiz «Why didn't you pick up the phone at 6?» deb so‘radi. Siz mashina haydayotgan edingiz:", sentence: "Write your reply:", correctAnswer: "I was driving at 6.", acceptedAnswers: ["Sorry, I was driving.", "I was driving.", "Because I was driving.", "I was driving my car at 6."], explanationUz: "Uzr / sabab sifatida o‘tmishdagi davomli holat → I was driving.", ruleUz: "Background reason → Past Continuous.", extraExampleEn: "Sorry, I was taking an online exam.", extraExampleUz: "Uzr, onlayn imtihon topshirayotgan edim." },
    { id: "u6-ex-20", type: "context", difficulty: "hard", promptUz: "Vaziyat: Ikki do‘st bir vaqtda dam olayotgan edi: Sardor musiqa eshityapti, Aziz rasm chizyapti. «While» bilan bir gap yozing:", sentence: "Write the parallel past sentence:", correctAnswer: "While Sardor was listening to music, Aziz was painting.", acceptedAnswers: ["While Sardor was listening to music, Aziz was drawing.", "Sardor was listening to music while Aziz was drawing.", "Sardor was listening to music while Aziz was painting."], explanationUz: "Parallel harakatlarda ikkala qism ham Past Continuous bo‘ladi.", ruleUz: "While + Past Cont, Past Cont.", extraExampleEn: "While I was studying, my sister was baking cookies.", extraExampleUz: "Men o‘qiyotganimda singlim pechenye pishirayotgan edi." },
  ],
};
