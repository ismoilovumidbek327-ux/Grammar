import { UnitLessonData } from "../../types";

export const unit3Lesson: UnitLessonData = {
  unitNumber: 3,
  source: "builtin",
  intro: {
    summaryUz:
      "Bu darsda Present Continuous (I am doing) va Present Simple (I do) zamonlarini yonma-yon qo‘yib, har qanday vaziyatda qaysi biri to‘g‘ri ekanini aniq ajratishni o‘rganamiz.",
    whyLearnUz:
      "Ko‘plab o‘quvchilar ikkala zamonni alohida bilsa ham, gapirayotganda aralashtirib yuboradi. Unit 3 aynan shu chalkashlikni butunlay yo‘q qiladi.",
    dailyLifeUseUz:
      "Odatiy ishingiz bilan bugungi vaqtinchalik ishingizni solishtirganda: «Men Toshkentda yashayman, lekin bu oy Buxoroda ishlayapman».",
    connectedTopicsUz: [
      "Unit 1: Present continuous",
      "Unit 2: Present simple",
      "Unit 4: State verbs va always + -ing",
    ],
  },
  explanationSections: [
    {
      questionTitleUz: "Vaqtinchalik va doimiy harakatni qanday ajratamiz?",
      bodyUz:
        "O‘zingizga bitta oddiy savol bering: «Bu ish uzoq vaqtdan beri doimiy bo‘ladimi yoki faqat hozir / vaqtinchalikmi?» Agar doimiy bo‘lsa — Present Simple (I live with my parents). Agar vaqtinchalik bo‘lsa — Present Continuous (I am living with a friend until I find an apartment).",
      keyPointUz: "Permanent (doimiy) → Simple | Temporary (vaqtinchalik) → Continuous.",
    },
    {
      questionTitleUz: "«I always do» va «I'm always doing» o‘rtasida qanday farq bor?",
      bodyUz:
        "«I always lose my keys» — shunchaki fakt: har safar shunday bo‘ladi. «I'm always losing my keys!» — esa norozilik yoki hayrat ohangida «Nuqul / haddan tashqari tez-tez yo‘qotib yuraman!» degan ma'no beradi. Ya'ni always + -ing hissiyot (ko‘pincha jahli chiqish) bildiradi.",
    },
    {
      questionTitleUz: "Gapirish paytidagi ish va umuman sodir bo‘ladigan ish",
      bodyUz:
        "«Can you drive?» (Umumiy qobiliyat) — lekin «Where is Ali?» «He is driving to work.» (Hozir ayni paytda). «The water is boiling — turn it off!» (Hozir qaynayapti) vs «Water boils at 100 degrees.» (Umumiy fizik qonun).",
    },
    {
      questionTitleUz: "Hozirgi davrda o‘zgarayotgan dunyo va ko‘nikmalar",
      bodyUz:
        "O‘zgarishni tasvirlash uchun doimo Present Continuous ishlatiladi: «The population of the city is growing fast.» (O‘sish jarayoni). «Is your Russian getting better?» (Yaxshilanyaptimi?)",
    },
    {
      questionTitleUz: "Ish va o‘qish haqida qanday to‘g‘ri gapirish kerak?",
      bodyUz:
        "Doimiy ishingiz/o‘qishingiz: «I work at a bank. / I study economics.» Vaqtinchalik loyiha yoki stajirovka: «I am working on a short-term project this month. / I am taking an extra Python course.»",
    },
  ],
  formulas: [
    {
      labelEn: "Temporary (Continuous)",
      labelUz: "Vaqtinchalik jarayon",
      tone: "positive",
      pattern: "am/is/are + V-ing + (today / this week / at the moment)",
      noteUz: "Boshlangan, hali tugamagan va doimiy emas.",
      examples: [
        { en: "I'm staying with my cousin while my flat is painted.", uz: "Kvartiram bo‘yalayotgan paytda amakivachchamnikida turibman." },
        { en: "She is taking the bus this week because her car broke down.", uz: "Mashinasi buzilgani uchun u bu hafta avtobusda qatnayapti." },
        { en: "Are you enjoying your stay in Khiva?", uz: "Xivadagi safaringiz sizga yoqyaptimi?" },
      ],
    },
    {
      labelEn: "Permanent (Simple)",
      labelUz: "Doimiy odat va fakt",
      tone: "special",
      pattern: "V1 / V1(s/es) + (usually / always / every day)",
      noteUz: "Odatda o‘zgarmas tartib va umumiy haqiqat.",
      examples: [
        { en: "I live near the central station.", uz: "Men markaziy bekat yaqinida yashayman." },
        { en: "She drives to the office every morning.", uz: "U har kuni ertalab ofisga mashina haydab boradi." },
        { en: "Most people sleep about seven to eight hours.", uz: "Ko‘pchilik odamlar taxminan yetti-sakkiz soat uxlaydi." },
      ],
    },
    {
      labelEn: "Annoying Habit (always + -ing)",
      labelUz: "Haddan tashqari tez-tez / shikoyat",
      tone: "negative",
      pattern: "Subject + am/is/are + always + V-ing",
      noteUz: "Salbiy ohang yoki hayratni kuchaytiradi.",
      examples: [
        { en: "You're always forgetting to lock the front door!", uz: "Sen nuqul eshikni qulflashni unutib qo‘yasan!" },
        { en: "My phone battery is always dying during calls.", uz: "Telefonimning quvvati nuqul qo‘ng‘iroq paytida tugab qoladi." },
        { en: "He's always interrupting people in meetings.", uz: "U yig‘ilishlarda nuqul odamlarning gapini bo‘laveradi." },
      ],
    },
  ],
  examples: [
    { domain: "Daily routine", en: "I usually drink coffee, but today I'm drinking herbal tea.", uz: "Men odatda qahva ichaman, lekin bugun o‘t choy ichyapman.", highlight: "drink / 'm drinking" },
    { domain: "Work & Business", en: "Timur works in logistics, and this week he is training a new intern.", uz: "Timur logistikada ishlaydi va bu hafta yangi amaliyotchini o‘qityapti.", highlight: "works / is training" },
    { domain: "Studying English", en: "Normally I study alone, but this month I'm attending a speaking club.", uz: "Odatda yakka o‘zim o‘qiyman, lekin bu oy gapirish klubiga qatnayapman.", highlight: "study / 'm attending" },
    { domain: "Travelling", en: "A: Are you working in London? B: No, I'm just visiting friends.", uz: "A: Londonda ishlayapsizmi? B: Yo‘q, shunchaki do‘stlarimnikiga keldim.", highlight: "Are you working / 'm visiting" },
    { domain: "Technology", en: "The internet usually works fast here, but it's running slowly right now.", uz: "Bu yerda internet odatda tez ishlaydi, lekin hozir sekin ishlayapti.", highlight: "works / 's running" },
    { domain: "Family & Friends", en: "My brother is always borrowing my headphones without asking.", uz: "Ukam nuqul mendan so‘ramasdan quloqchinimni olaveradi.", highlight: "is always borrowing" },
    { domain: "Shopping", en: "I rarely buy jackets online, though I'm looking at one today.", uz: "Men kamdan-kam onlayn kurtka olaman, garchi bugun bittasini ko‘rayotgan bo‘lsam ham.", highlight: "buy / 'm looking" },
    { domain: "Sports", en: "Sitora runs five kilometers every morning, and right now she's stretching.", uz: "Sitora har ertalab besh km yuguradi, hozir esa cho‘zilish mashqini bajaryapti.", highlight: "runs / 's stretching" },
    { domain: "Money & Finance", en: "Prices are rising quickly, so families spend more carefully.", uz: "Narxlar tez oshyapti, shuning uchun oilalar pulni ehtiyotkorroq sarflaydi.", highlight: "are rising / spend" },
    { domain: "Everyday conversations", en: "Don't turn off the light — I'm still reading!", uz: "Chiroqni o‘chirma — men hali ham o‘qiyapman!", highlight: "'m still reading" },
  ],
  comparison: {
    titleUz: "Simple vs Continuous: 4 oltin qoida",
    leftTitle: "Present Simple (do / does)",
    rightTitle: "Present Continuous (am/is/are + -ing)",
    rows: [
      { aspectUz: "Davomiylik", leftContent: "Doimiy (Permanent): I live in Fergana.", rightContent: "Vaqtinchalik (Temporary): I'm living in a dorm this semester." },
      { aspectUz: "Vaqt", leftContent: "Umuman / har doim: It rains a lot in April.", rightContent: "Ayni paytda: Take an umbrella — it's raining." },
      { aspectUz: "O‘zgarish", leftContent: "O‘zgarmas fakt: English has 26 letters.", rightContent: "O‘zgarayotgan holat: My English is improving." },
      { aspectUz: "always bilan", leftContent: "Odat: I always start at 9.", rightContent: "Shikoyat: You're always arriving late!" },
    ],
    wrongVsRight: [
      { wrong: "I am living in Uzbekistan since I was born.", right: "I live in Uzbekistan. (doimiy yashash)", noteUz: "Doimiy yashash joyi uchun Present Simple (yoki muddat bilan Present Perfect)." },
      { wrong: "Look! The bus comes.", right: "Look! The bus is coming.", noteUz: "Ko‘z o‘ngingizda kelayotgan avtobus — Present Continuous." },
      { wrong: "Usually I am waking up at 7 a.m.", right: "Usually I wake up at 7 a.m.", noteUz: "«Usually» doimiy odatni bildiradi — Present Simple." },
    ],
  },
  commonMistakes: [
    {
      incorrect: "Normally I am working from home.",
      correct: "Normally I work from home.",
      whyWrongUz: "«Normally» odatni bildiradi, davomli zamon bilan emas, Present Simple bilan keladi.",
      ruleUz: "normally / usually / often / every day → Present Simple.",
      memoryTipUz: "Odat = Oddiy zamon (Present Simple).",
    },
    {
      incorrect: "Let's go inside, it starts to rain.",
      correct: "Let's go inside, it's starting to rain.",
      whyWrongUz: "Ayni shu lahzada boshlanayotgan jarayon uchun Present Continuous kerak.",
      ruleUz: "Hozirgi vaziyatda boshlanish → is starting.",
      memoryTipUz: "Agar hozir sodir bo‘layotganini ko‘rib turgan bo‘lsangiz: -ing!",
    },
    {
      incorrect: "He works in a hotel this summer only.",
      correct: "He is working in a hotel this summer only.",
      whyWrongUz: "«this summer only» aniq vaqtinchalik holatni bildiradi.",
      ruleUz: "Vaqtinchalik ish → am/is/are + -ing.",
      memoryTipUz: "«Faqat shu hafta/oy/yoz» → Present Continuous.",
    },
    {
      incorrect: "She always losing her phone!",
      correct: "She is always losing her phone!",
      whyWrongUz: "«always + -ing» tuzilmasida «is» yordamchi fe'li unutilgan.",
      ruleUz: "Subject + am/is/are + always + V-ing.",
      memoryTipUz: "Always + ing ning oldida doimo am/is/are tursin.",
    },
    {
      incorrect: "Does it rain right now?",
      correct: "Is it raining right now?",
      whyWrongUz: "«right now» uchun «Does» emas, «Is ... -ing» ishlatiladi.",
      ruleUz: "Right now → Present Continuous.",
      memoryTipUz: "«right now» so‘zini ko‘rgan zahoti «am/is/are + ing» ni eslang.",
    },
  ],
  interactiveExamples: [
    {
      id: "u3-ie-1", kind: "fill_blank",
      promptUz: "Qavs ichidagi fe'lni to‘g‘ri zamonda yozing (work):",
      sentence: "I usually walk to class, but today I ___ from home.",
      answer: "am working",
      explanationUz: "Bugun (today) vaqtinchalik jarayon → am working.",
    },
    {
      id: "u3-ie-2", kind: "choose_option",
      promptUz: "Eng to‘g‘ri variantni tanlang:",
      sentence: "Hurry up! Everybody ___ for you.",
      options: ["waits", "is waiting", "are waiting", "wait"],
      answer: "is waiting",
      explanationUz: "«Everybody» birlik olmosh va harakat hozir sodir bo‘lyapti → is waiting.",
    },
    {
      id: "u3-ie-3", kind: "spot_error",
      promptUz: "Xatoni tuzating:",
      sentence: "What do you do? — I'm cooking dinner right now.",
      answer: "What are you doing? — I'm cooking dinner right now.",
      explanationUz: "«What do you do?» kasbni so‘raydi; hozirgi ishni «What are you doing?» deb so‘raymiz.",
    },
    {
      id: "u3-ie-4", kind: "reorder",
      promptUz: "Gapni tartiblang:",
      sentence: "losing / He / always / his / is / keys !",
      answer: "He is always losing his keys!",
      explanationUz: "Shikoyat ohangida: Subject + is + always + V-ing.",
    },
    {
      id: "u3-ie-5", kind: "translate",
      promptUz: "Tarjima qiling:",
      sentence: "Ingliz tilim yaxshilanyapti.",
      answer: "My English is getting better",
      explanationUz: "O‘zgarish jarayoni → My English is getting better / is improving.",
    },
  ],
  summary: {
    keyRulesUz: [
      "Doimiy odat, umumiy haqiqat va kasb → Present Simple.",
      "Ayni paytdagi harakat, vaqtinchalik ish va o‘zgarish → Present Continuous.",
      "«What do you do?» = Kasbingiz nima? «What are you doing?» = Hozir nima qilyapsiz?",
      "«am/is/are + always + -ing» takroriy, g‘ashga tegadigan odatni bildiradi.",
    ],
    formulaRecap: [
      "Permanent: S + V1(s/es)",
      "Temporary: S + am/is/are + V-ing",
      "Complaint: S + am/is/are + always + V-ing",
    ],
    rememberTipsUz: [
      "Vaqtinchalik so‘zlar: this week, today, at the moment, for now.",
      "Doimiy so‘zlar: usually, normally, every day, in general.",
    ],
    mustKnowUz: [
      "Bitta gap ichida ikkala zamonni ham bemalol ishlatish mumkin: «I usually drink tea, but today I'm drinking coffee.»",
    ],
  },
  exercises: [
    { id: "u3-ex-1", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Let's go out. It ___ anymore.", options: ["doesn't rain", "isn't raining", "don't rain", "aren't raining"], correctAnswer: "isn't raining", explanationUz: "Hozirgi ob-havo holati → isn't raining.", ruleUz: "Ayni paytda → Present Continuous.", extraExampleEn: "Look, it isn't snowing now.", extraExampleUz: "Qara, hozir qor yog‘mayapti." },
    { id: "u3-ex-2", type: "multiple_choice", difficulty: "easy", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Shahzod ___ very well in German. He grew up in Berlin.", options: ["speaks", "is speaking", "speaking", "speak"], correctAnswer: "speaks", explanationUz: "Doimiy til bilish qobiliyati → Present Simple.", ruleUz: "Doimiy holat → Present Simple.", extraExampleEn: "She speaks Uzbek, Russian, and English.", extraExampleUz: "U o‘zbek, rus va ingliz tillarida gapiradi." },
    { id: "u3-ex-3", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "I'm tired of my roommate. He ___ dirty dishes in the sink!", options: ["always leaves", "is always leaving", "leaving always", "leave always"], correctAnswer: "is always leaving", explanationUz: "Shikoyat / g‘ashga tegadigan odat → is always leaving.", ruleUz: "am/is/are + always + V-ing = complaint.", extraExampleEn: "She is always coming to class late!", extraExampleUz: "U nuqul darsga kech kelaveradi!" },
    { id: "u3-ex-4", type: "multiple_choice", difficulty: "medium", promptUz: "To‘g‘ri variantni tanlang:", sentence: "Can I call you back? I ___ dinner with my family.", options: ["have", "am having", "having", "has"], correctAnswer: "am having", explanationUz: "«have dinner» ovqatlanish harakati bo‘lgani uchun hozirgi paytda «am having» bo‘ladi.", ruleUz: "have (ovqatlanish) → Continuous da ishlatilishi mumkin.", extraExampleEn: "We're having lunch at a café right now.", extraExampleUz: "Biz hozir kafeda tushlik qilyapmiz." },
    { id: "u3-ex-5", type: "multiple_choice", difficulty: "hard", promptUz: "To‘g‘ri variantni tanlang:", sentence: "The cost of living ___. Every year things get more expensive.", options: ["rises", "is rising", "rise", "are rising"], correctAnswer: "is rising", explanationUz: "Davom etayotgan trend/o‘zgarish → is rising.", ruleUz: "O‘zgarish (rising, falling, growing) → Present Continuous.", extraExampleEn: "Global temperatures are gradually rising.", extraExampleUz: "Dunyo harorati asta-sekin ko‘tarilmoqda." },
    { id: "u3-ex-6", type: "fill_blank", difficulty: "easy", promptUz: "To‘ldiring (listen):", sentence: "You can turn off the radio. I ___ to it.", correctAnswer: "am not listening", acceptedAnswers: ["'m not listening"], explanationUz: "Ayni paytda eshitmayapsiz → am not listening.", ruleUz: "Hozirgi inkor → am/is/are + not + V-ing.", extraExampleEn: "You can close the tab; I'm not reading it.", extraExampleUz: "Sahifani yopishingiz mumkin; men uni o‘qimayapman." },
    { id: "u3-ex-7", type: "fill_blank", difficulty: "medium", promptUz: "To‘ldiring (finish):", sentence: "What time ___ your brother usually ___ work?", correctAnswer: "does ... finish", acceptedAnswers: ["does your brother usually finish", "does finish"], explanationUz: "«usually» doimiy odatni bildiradi → does ... finish.", ruleUz: "Doimiy jadval → do/does + S + V1.", extraExampleEn: "What time do banks close here?", extraExampleUz: "Bu yerda banklar soat nechada yopiladi?" },
    { id: "u3-ex-8", type: "fill_blank", difficulty: "hard", promptUz: "To‘ldiring (live):", sentence: "Madina ___ in Tashkent, but this month she ___ in Nukus for a project.", correctAnswer: "lives ... is living", acceptedAnswers: ["lives, is living", "lives / is living", "lives ... 's living"], explanationUz: "Doimiy → lives; bu oy vaqtinchalik → is living.", ruleUz: "Permanent (Simple) vs Temporary (Continuous).", extraExampleEn: "I work in IT, but I'm teaching a workshop this week.", extraExampleUz: "Men IT da ishlayman, lekin bu hafta seminar o‘tyapman." },
    { id: "u3-ex-9", type: "error_correction", difficulty: "easy", promptUz: "Xatoni tuzating:", sentence: "Usually I am walking to university.", correctAnswer: "Usually I walk to university.", explanationUz: "«Usually» doimiy odat → Present Simple.", ruleUz: "usually + Present Simple.", extraExampleEn: "Usually we eat breakfast at 7:30.", extraExampleUz: "Odatda biz soat 7:30 da nonushta qilamiz." },
    { id: "u3-ex-10", type: "error_correction", difficulty: "medium", promptUz: "Xatoni tuzating:", sentence: "Don't disturb her — she talks with a client.", correctAnswer: "Don't disturb her — she is talking with a client.", acceptedAnswers: ["Don't disturb her - she is talking with a client.", "Don't disturb her. She's talking with a client.", "Don't disturb her, she is talking with a client."], explanationUz: "Hozirgi lahzadagi sabab → is talking.", ruleUz: "Hozir → Present Continuous.", extraExampleEn: "Wait outside — the doctor is examining a patient.", extraExampleUz: "Tashqarida kuting — shifokor bemorni ko‘ryapti." },
    { id: "u3-ex-11", type: "error_correction", difficulty: "hard", promptUz: "Xatoni tuzating:", sentence: "My roommate always leaves his shoes in the hallway, it's so annoying!", correctAnswer: "My roommate is always leaving his shoes in the hallway, it's so annoying!", acceptedAnswers: ["My roommate is always leaving his shoes in the hallway! It's so annoying!", "My roommate's always leaving his shoes in the hallway, it's so annoying!"], explanationUz: "«so annoying» shikoyat ohangini bildiradi → is always leaving.", ruleUz: "Noqulay/g‘ashga tegadigan odat = am/is/are + always + V-ing.", extraExampleEn: "He is always losing his wallet!", extraExampleUz: "U nuqul hamyonini yo‘qotaveradi!" },
    { id: "u3-ex-12", type: "transformation", difficulty: "medium", promptUz: "«normally» o‘rniga «right now» qo‘yib, gapni qayta yozing:", sentence: "She normally designs websites.", correctAnswer: "She is designing websites right now.", acceptedAnswers: ["She's designing websites right now."], explanationUz: "«right now» kelganda zamon Present Continuous ga o‘zgaradi.", ruleUz: "normally → Simple; right now → Continuous.", extraExampleEn: "He is updating the app right now.", extraExampleUz: "U hozir ilovani yangilayapti." },
    { id: "u3-ex-13", type: "transformation", difficulty: "medium", promptUz: "«today» o‘rniga «every day» qo‘yib, gapni qayta yozing:", sentence: "I am taking the train today.", correctAnswer: "I take the train every day.", explanationUz: "«every day» muntazam odat → Present Simple.", ruleUz: "today → Continuous; every day → Simple.", extraExampleEn: "They drink tea every afternoon.", extraExampleUz: "Ular har tushdan keyin choy ichishadi." },
    { id: "u3-ex-14", type: "transformation", difficulty: "hard", promptUz: "«always + -ing» bilan norozilik gapiga aylantiring:", sentence: "You complain about the weather too often.", correctAnswer: "You are always complaining about the weather.", acceptedAnswers: ["You're always complaining about the weather.", "You are always complaining about the weather!"], explanationUz: "Haddan tashqari takroriyshikoyat → You are always complaining.", ruleUz: "Subject + am/is/are + always + V-ing.", extraExampleEn: "You're always checking your phone at dinner!", extraExampleUz: "Kechki ovqatda nuqul telefoningga qarayverasan!" },
    { id: "u3-ex-15", type: "translation", difficulty: "medium", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Men odatda choy ichaman, lekin bugun qahva ichyapman.", correctAnswer: "I usually drink tea, but today I am drinking coffee.", acceptedAnswers: ["I usually drink tea, but today I'm drinking coffee.", "I usually drink tea, but I'm drinking coffee today."], explanationUz: "Odat = drink (Simple), bugun = am drinking (Continuous).", ruleUz: "Odat va bugungi istisnoni ajrating.", extraExampleEn: "He usually drives, but today he's walking.", extraExampleUz: "U odatda mashina haydaydi, bugun esa piyoda yurmoqda." },
    { id: "u3-ex-16", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Hozir yomg‘ir yog‘yaptimi?", correctAnswer: "Is it raining right now?", acceptedAnswers: ["Is it raining now?", "Is it raining?"], explanationUz: "Hozirgi ob-havo savoli → Is it raining?", ruleUz: "Is it + V-ing?", extraExampleEn: "Is it getting colder outside?", extraExampleUz: "Tashqarida sovuqroq bo‘lyaptimi?" },
    { id: "u3-ex-17", type: "translation", difficulty: "hard", promptUz: "Ingliz tiliga tarjima qiling:", sentence: "Sening ingliz tiling tez yaxshilanyapti.", correctAnswer: "Your English is improving fast.", acceptedAnswers: ["Your English is getting better fast.", "Your English is improving quickly.", "Your English is getting better quickly."], explanationUz: "Jarayon va o‘sish → is improving / is getting better.", ruleUz: "Rivojlanish → Present Continuous.", extraExampleEn: "His speaking is getting much more confident.", extraExampleUz: "Uning gapirishi ancha ishonchli bo‘lib boryapti." },
    { id: "u3-ex-18", type: "context", difficulty: "medium", promptUz: "Vaziyat: «What do you do?» va «What are you doing?» farqini ko‘rsating. Hozirgi ishingizni aytmoqchisiz:", sentence: "Choose the right question & answer pair:", options: ["What do you do? — I'm painting the wall.", "What are you doing? — I'm painting the wall.", "What are you doing? — I'm an architect.", "What do you do? — I paint right now."], correctAnswer: "What are you doing? — I'm painting the wall.", explanationUz: "Hozirgi harakatni so‘rash uchun «What are you doing?» ishlatiladi.", ruleUz: "What do you do = kasb; What are you doing = hozirgi ish.", extraExampleEn: "What do you do? — I'm a civil engineer.", extraExampleUz: "Nima ish qilasiz? — Men qurilish muhandisiman." },
    { id: "u3-ex-19", type: "context", difficulty: "hard", promptUz: "Vaziyat: Do‘stingiz sizning doimiy yashash joyingizni emas, shu oy qayerda turganingizni so‘rayapti. Javob yozing (hotel):", sentence: "Complete: Normally I live at home, but this month ___", correctAnswer: "I am staying at a hotel.", acceptedAnswers: ["I'm staying at a hotel.", "I am living in a hotel.", "I'm living in a hotel.", "I am staying in a hotel.", "I'm staying in a hotel."], explanationUz: "Vaqtinchalik yashash (this month) → am staying / am living.", ruleUz: "Vaqtinchalik → Present Continuous.", extraExampleEn: "This month I'm staying with my aunt in Namangan.", extraExampleUz: "Bu oy Namanganda xolamnikida turibman." },
    { id: "u3-ex-20", type: "context", difficulty: "hard", promptUz: "Vaziyat: Sizning hamkasbingiz nuqul kalitini yo‘qotaveradi va bu sizni asabiylashtiryapti. Ingliz tilida yozing:", sentence: "Write the complaint sentence using 'always':", correctAnswer: "He is always losing his keys!", acceptedAnswers: ["He's always losing his keys!", "He is always losing his keys.", "She is always losing her keys.", "My colleague is always losing his keys!"], explanationUz: "Shikoyat ohangida «is always losing» ishlatiladi.", ruleUz: "Annoying repetition = is always + V-ing.", extraExampleEn: "They're always arguing about tiny things!", extraExampleUz: "Ular nuqul mayda narsalar ustida tortishaveradi!" },
  ],
};
