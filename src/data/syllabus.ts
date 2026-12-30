import { GrammarModule, UnitMeta } from "../types";

export const MODULES: GrammarModule[] = [
  { id: 1, titleEn: "Present and Past", titleUz: "Hozirgi va o‘tgan zamonlar", descriptionUz: "Kundalik odatlar, hozir sodir bo‘layotgan ishlar va o‘tgan voqealar.", startUnit: 1, endUnit: 6 },
  { id: 2, titleEn: "Present Perfect and Past", titleUz: "Present Perfect va o‘tgan zamon", descriptionUz: "Natija bilan bog‘liq o‘tgan harakatlar, for/since va had done.", startUnit: 7, endUnit: 18 },
  { id: 3, titleEn: "Future", titleUz: "Kelasi zamon", descriptionUz: "Rejalar, qarorlar, bashoratlar va kelajakdagi davomiylik.", startUnit: 19, endUnit: 25 },
  { id: 4, titleEn: "Modals", titleUz: "Modal fe'llar", descriptionUz: "Qobiliyat, majburiyat, maslahat, ehtimol va xushmuomala so‘rovlar.", startUnit: 26, endUnit: 37 },
  { id: 5, titleEn: "If and Wish", titleUz: "Shart gaplar va istak", descriptionUz: "Real/noreal shartlar va pushaymonlik hamda orzular.", startUnit: 38, endUnit: 41 },
  { id: 6, titleEn: "Passive", titleUz: "Majhul nisbat", descriptionUz: "Harakatni bajaruvchi emas, balki obyekt muhim bo‘lgan gaplar.", startUnit: 42, endUnit: 46 },
  { id: 7, titleEn: "Reported Speech", titleUz: "O‘zlashtirma gap", descriptionUz: "Birovning gapini boshqa kishiga yetkazish qoidalari.", startUnit: 47, endUnit: 48 },
  { id: 8, titleEn: "Questions and Auxiliary Verbs", titleUz: "Savollar va yordamchi fe'llar", descriptionUz: "To‘g‘ri savol tuzish, indirect questions va question tags.", startUnit: 49, endUnit: 52 },
  { id: 9, titleEn: "-ing and to ...", titleUz: "Gerund (-ing) va Infinitive (to)", descriptionUz: "Fe'llardan keyin -ing yoki to kelish qonuniyatlari.", startUnit: 53, endUnit: 68 },
  { id: 10, titleEn: "Articles and Nouns", titleUz: "Artikllar va otlar", descriptionUz: "Sanaladigan/sanalmaydigan otlar, a/an/the va ko‘plik.", startUnit: 69, endUnit: 81 },
  { id: 11, titleEn: "Pronouns and Determiners", titleUz: "Olmoshlar va aniqlovchilar", descriptionUz: "Myself, some/any, much/many, all/every/each va both/neither.", startUnit: 82, endUnit: 91 },
  { id: 12, titleEn: "Relative Clauses", titleUz: "Aniqlovchi ergash gaplar", descriptionUz: "Who/that/which/whose/where bilan murakkab gaplar.", startUnit: 92, endUnit: 97 },
  { id: 13, titleEn: "Adjectives and Adverbs", titleUz: "Sifatlar va ravishlar", descriptionUz: "Qiyosiy/orttirma daraja, so/such, too/enough va so‘z tartibi.", startUnit: 98, endUnit: 112 },
  { id: 14, titleEn: "Conjunctions and Prepositions", titleUz: "Bog‘lovchilar va predloglar", descriptionUz: "Although, despite, in case, unless, during, while, by/until.", startUnit: 113, endUnit: 120 },
  { id: 15, titleEn: "Prepositions", titleUz: "Predloglar", descriptionUz: "Vaqt, joy, harakat va fe'l/sifat/ot bilan keladigan predloglar.", startUnit: 121, endUnit: 136 },
  { id: 16, titleEn: "Phrasal Verbs", titleUz: "Frazali fe'llar", descriptionUz: "In/out/on/off/up/down/away/back bilan tuzilgan fe'llar.", startUnit: 137, endUnit: 145 },
];

function u(
  number: number,
  moduleId: number,
  titleEn: string,
  titleUz: string,
  cefr: UnitMeta["cefr"],
  shortDescUz: string,
  keywords: string[] = [],
  prerequisites: number[] = [],
  related: number[] = []
): UnitMeta {
  return { number, moduleId, titleEn, titleUz, cefr, shortDescUz, keywords, prerequisites, related };
}

export const ALL_UNITS: UnitMeta[] = [
  // MODULE 1 — PRESENT AND PAST (1-6)
  u(1, 1, "Present continuous (I am doing)", "Hozirgi davomli zamon", "A2", "Hozir ayni paytda sodir bo‘layotgan va vaqtinchalik harakatlarni ifodalash.", ["hozir", "am is are", "ing", "davomli", "now", "continuous"], [], [2, 3, 4, 19]),
  u(2, 1, "Present simple (I do)", "Hozirgi oddiy zamon", "A2", "Kundalik odatlar, doimiy haqiqatlar, jadvallar va umumiy faktlarni aytish.", ["odat", "har kuni", "do", "does", "simple", "every day"], [], [1, 3, 4, 19]),
  u(3, 1, "Present continuous and present simple 1 (I am doing and I do)", "Hozirgi davomli va oddiy zamon farqi 1", "B1", "Hozirgi vaqtinchalik ish bilan doimiy odatni aniq ajratib ishlatish.", ["farq", "solishtirish", "always", "right now", "comparison"], [1, 2], [4]),
  u(4, 1, "Present continuous and present simple 2 (I am doing and I do)", "Hozirgi davomli va oddiy zamon farqi 2", "B1", "Holat fe'llari (state verbs: know, like, believe) va be + being farqi.", ["state verbs", "holat fe'llari", "think", "have", "being"], [1, 2, 3], [17]),
  u(5, 1, "Past simple (I did)", "O‘tgan oddiy zamon", "A2", "O‘tmishda tugagan aniq voqealar, to‘g‘ri va noto‘g‘ri fe'llar, did/didn't.", ["o'tgan zamon", "did", "ed", "yesterday", "ago", "irregular"], [2], [6, 13, 14]),
  u(6, 1, "Past continuous (I was doing)", "O‘tgan davomli zamon", "B1", "O‘tmishdagi ma'lum paytda davom etayotgan harakat va while/when birikmasi.", ["was", "were", "ing", "while", "when", "o'tgan davomli"], [1, 5], [5, 16]),

  // MODULE 2 — PRESENT PERFECT AND PAST (7-18)
  u(7, 2, "Present perfect 1 (I have done)", "Hozirgi tugallangan zamon 1", "B1", "Hozirgi natijasi muhim bo‘lgan o‘tgan harakatlar va just, already, yet.", ["have done", "has done", "just", "already", "yet", "natija"], [5], [8, 13, 14]),
  u(8, 2, "Present perfect 2 (I have done)", "Hozirgi tugallangan zamon 2", "B1", "Hayotiy tajriba (ever/never), been to va gone to farqi, today/this week.", ["ever", "never", "been", "gone", "tajriba", "this week"], [7], [7, 13, 14]),
  u(9, 2, "Present perfect continuous (I have been doing)", "Hozirgi tugallangan davomli zamon", "B1", "Yaqinda to‘xtagan yoki hali ham davom etayotgan faoliyatga urg‘u berish.", ["have been", "ing", "how long", "davomiy"], [1, 7], [10, 11]),
  u(10, 2, "Present perfect continuous and simple", "Present Perfect Continuous va Simple farqi", "B2", "Jarayon davomiyligi bilan tugallangan natija/miqdorni farqlash.", ["how much", "how many", "how long", "jarayon", "natija"], [7, 8, 9], [11, 12]),
  u(11, 2, "How long have you (been) ...?", "Qanchadan beri ...?", "B1", "O‘tmishda boshlanib hozirgacha davom etayotgan holat va ishlar muddati.", ["how long", "qanchadan beri", "since", "for"], [7, 9], [12]),
  u(12, 2, "For and since, when ...? and how long ...?", "For va since; when va how long", "B1", "Vaqt oralig‘i (for) va boshlanish nuqtasi (since) ni to‘g‘ri qo‘llash.", ["for", "since", "when", "how long", "predlog"], [11], [13, 14]),
  u(13, 2, "Present perfect and past 1", "Present Perfect va Past Simple 1", "B1", "Tugamagan vaqt va hozirgi bog‘liqlik bilan tugagan o‘tgan zamonni ajratish.", ["present perfect", "past simple", "farq", "yesterday"], [5, 7, 8], [14]),
  u(14, 2, "Present perfect and past 2", "Present Perfect va Past Simple 2", "B2", "It's the first time, recently, this morning kabi nozik vaziyatlar.", ["first time", "recently", "so far", "today", "past"], [13], [13, 15]),
  u(15, 2, "Past perfect (I had done)", "O‘tgan tugallangan zamon", "B1", "O‘tmishdagi boshqa bir voqeadan oldin tugagan harakatni ko‘rsatish.", ["had done", "before", "after", "o'tmishdan oldin"], [5, 7], [16]),
  u(16, 2, "Past perfect continuous (I had been doing)", "O‘tgan tugallangan davomli zamon", "B2", "O‘tmishdagi nuqtagacha qancha vaqt davom etgan harakatni ifodalash.", ["had been", "ing", "davomli", "past perfect"], [6, 9, 15], [15]),
  u(17, 2, "Have and have got", "Have va have got ishlatilishi", "A2", "Egalik va holatlarni aytishda have va have got farqi hamda savol/inkori.", ["have", "have got", "egalik", "possession"], [2, 4], [4]),
  u(18, 2, "Used to (do)", "Used to (oldin qilardim)", "B1", "O‘tmishdagi odatlar va hozir o‘zgargan holatlarni aytish.", ["used to", "oldin", "odat", "past habit"], [5], [61]),

  // MODULE 3 — FUTURE (19-25)
  u(19, 3, "Present tenses for the future", "Kelasi zamon uchun hozirgi zamonlar", "B1", "Aniq kelishilgan rejalar (I'm doing) va jadvallar (the train leaves).", ["kelasi zamon", "schedule", "arrangement", "future"], [1, 2], [20, 23]),
  u(20, 3, "I'm going to (do)", "I'm going to (niyat va reja)", "A2", "Oldindan qabul qilingan qaror, niyat va aniq alomatga ko‘ra bashorat.", ["going to", "reja", "niyat", "prediction"], [1], [19, 21, 23]),
  u(21, 3, "Will and shall 1", "Will va shall 1", "B1", "Shu zahoti qabul qilingan qarorlar, taklif, va'da va rozi bo‘lish.", ["will", "shall", "qaror", "promise", "offer"], [], [22, 23]),
  u(22, 3, "Will and shall 2", "Will va shall 2", "B1", "Kelajak haqida fikr (I think/probably) va shall we / shall I takliflari.", ["will", "probably", "shall", "bashorat"], [21], [23]),
  u(23, 3, "I will and I'm going to", "I will va I'm going to farqi", "B1", "O‘sha paytdagi qaror bilan oldindan qilingan rejani aniq farqlash.", ["will", "going to", "farq", "decision"], [20, 21], [19, 24]),
  u(24, 3, "Will be doing and will have done", "Future Continuous va Future Perfect", "B2", "Kelajakdagi ma'lum paytda davom etayotgan yoki tugab bo‘ladigan ishlar.", ["will be doing", "will have done", "by then", "future perfect"], [1, 7, 21], [25]),
  u(25, 3, "When I do and when I've done, if and when", "When/If dan keyin kelasi ma'no", "B1", "Vaqt va shart ergash gaplarda will ishlatilmasligi qoidasi.", ["when", "if", "before", "after", "until", "as soon as"], [2, 7, 21], [38]),

  // MODULE 4 — MODALS (26-37)
  u(26, 4, "Can, could and (be) able to", "Can, could va be able to", "B1", "Qobiliyat, imkoniyat va o‘tmishdagi aniq muvaffaqiyatni aytish.", ["can", "could", "able to", "qobiliyat", "modal"], [], [27, 37]),
  u(27, 4, "Could (do) and could have (done)", "Could va could have done", "B2", "Ehtimollik, amalga oshmagan imkoniyat va nazariy taxminlar.", ["could have", "imkoniyat", "past possibility"], [26], [28, 29, 30]),
  u(28, 4, "Must and can't", "Must va can't (mantiqiy xulosa)", "B1", "Dalil asosida biror narsa aniq shunday yoki bo‘lishi mumkin emas deyish.", ["must", "can't", "deduction", "xulosa"], [], [29, 30, 31]),
  u(29, 4, "May and might 1", "May va might 1 (ehtimol)", "B1", "Hozir yoki kelajakdagi ehtimollikni bildirish va may/might have done.", ["may", "might", "ehtimol", "possibility"], [], [30]),
  u(30, 4, "May and might 2", "May va might 2 (kelajak ehtimoli)", "B2", "Kelajak rejalari noaniq bo‘lganda may/might va might as well.", ["might", "may", "might as well", "kelajak"], [29], [23, 29]),
  u(31, 4, "Have to and must", "Have to va must farqi", "B1", "Ichki majburiyat (must) va tashqi qoida/talab (have to).", ["have to", "must", "majburiyat", "obligation"], [], [32]),
  u(32, 4, "Must, mustn't, needn't", "Must, mustn't va needn't", "B1", "Taqiq (mustn't) bilan zarur emaslik (needn't / don't have to) farqi.", ["mustn't", "needn't", "taqiq", "kerak emas"], [31], [31]),
  u(33, 4, "Should 1", "Should 1 (maslahat va fikr)", "B1", "Maslahat berish, to‘g‘ri ishni aytish va should have done.", ["should", "maslahat", "advice", "ought to"], [], [34, 35]),
  u(34, 4, "Should 2", "Should 2 (rasmiy va subjunctive)", "B2", "Suggest/recommend/insist/important bilan should ishlatish.", ["should", "suggest", "recommend", "insist", "essential"], [33], [33, 35]),
  u(35, 4, "I'd better ... / It's time ...", "I'd better va It's time", "B2", "Kuchli maslahat (had better) va kechikkan harakat (It's time we went).", ["had better", "it's time", "maslahat", "urgent"], [33], [33, 39]),
  u(36, 4, "Would", "Would ishlatilishi", "B2", "Xayoliy vaziyatlar, o‘tmishdagi odatlar va refuse ma'nosida would.", ["would", "wouldn't", "o'tmish odat", "imaginary"], [26], [37, 39]),
  u(37, 4, "Can/could/would you...? Requests, offers, permission and invitations", "So‘rov, taklif va ruxsat", "B1", "Xushmuomala so‘rash, ruxsat olish, taklif qilish va mehmonga chaqirish.", ["request", "offer", "permission", "invitation", "xushmuomala"], [26, 36], [26, 36]),

  // MODULE 5 — IF AND WISH (38-41)
  u(38, 5, "If I do ... and if I did ...", "1- va 2-shart gaplar (If)", "B1", "Real kelajak sharti (First conditional) va noreal xayoliy shart (Second).", ["if", "conditional", "shart gap", "unless"], [2, 5, 21], [25, 39, 40]),
  u(39, 5, "If I knew ... I wish I knew ...", "2-shart gap va hozirgi wish", "B2", "Hozirgi haqiqatga zid orzu va taxminlar: If I were / I wish I had.", ["wish", "if I were", "if I knew", "orzu"], [38], [40, 41]),
  u(40, 5, "If I had known ... I wish I had known ...", "3-shart gap va o‘tmish pushaymoni", "B2", "O‘tmishda o‘zgartirib bo‘lmaydigan vaziyatlar va afsuslanish.", ["third conditional", "had known", "would have", "pushaymon"], [15, 38, 39], [41]),
  u(41, 5, "Wish", "Wish (barcha qo‘llanishlari)", "B2", "I wish I could, I wish you would, hope va wish o‘rtasidagi farq.", ["wish", "hope", "istak", "would"], [39, 40], [39, 40]),

  // MODULE 6 — PASSIVE (42-46)
  u(42, 6, "Passive 1 (is done / was done)", "Majhul nisbat 1", "B1", "Hozirgi va o‘tgan oddiy zamonlarda majhul nisbat (be + V3).", ["passive", "majhul", "is done", "was done", "by"], [2, 5], [43, 44]),
  u(43, 6, "Passive 2 (be done / been done / being done)", "Majhul nisbat 2", "B2", "Modallar, davomli va tugallangan zamonlarda majhul nisbat shakllari.", ["being done", "been done", "passive", "majhul"], [42], [44, 45]),
  u(44, 6, "Passive 3", "Majhul nisbat 3 (ikkinchi to‘ldiruvchi)", "B2", "I was given, I don't like being told va get done tuzilmalari.", ["given", "get done", "born", "passive"], [42, 43], [45, 46]),
  u(45, 6, "It is said that ... he is said to ... he is supposed to ...", "It is said / supposed to", "C1", "Yangiliklar va keng tarqalgan fikrlarni hamda kutilayotgan vazifani aytish.", ["said to", "supposed to", "reported passive", "rumor"], [42, 43], [47]),
  u(46, 6, "Have something done", "Have something done (bajarib berdirmoq)", "B2", "Biror ishni boshqa odam/xizmat orqali qildirish (get something done).", ["have something done", "causative", "sartarosh", "ta'mirlash"], [42], [44]),

  // MODULE 7 — REPORTED SPEECH (47-48)
  u(47, 7, "Reported speech 1 (he said that ...)", "O‘zlashtirma gap 1", "B1", "Birovning so‘zini yetkazganda zamonlar orqaga surilishi (backshift).", ["reported speech", "said", "o'zlashtirma", "backshift"], [5, 15], [48]),
  u(48, 7, "Reported speech 2", "O‘zlashtirma gap 2 (say/tell, buyruq)", "B2", "Say va tell farqi, told me to do va zamon o‘zgarmaydigan holatlar.", ["say", "tell", "told to", "ask to", "farq"], [47], [47, 50]),

  // MODULE 8 — QUESTIONS AND AUXILIARY VERBS (49-52)
  u(49, 8, "Questions 1", "Savollar 1 (so‘z tartibi)", "A2", "Oddiy, maxsus va who/what ega bo‘lib keladigan savollar.", ["questions", "savol", "word order", "who", "what"], [2, 5], [50, 52]),
  u(50, 8, "Questions 2 (do you know where ...? / he asked me where ...)", "Bilvosita savollar 2", "B1", "Do you know / Could you tell me / he asked me ichida darak tartibi.", ["indirect questions", "do you know where", "asked me"], [49], [48, 49]),
  u(51, 8, "Auxiliary verbs (have/do/can etc.) I think so / I hope so etc.", "Yordamchi fe'llar va qisqa javoblar", "B2", "So am I, neither do I, I think so, echo questions ishlatilishi.", ["auxiliary", "so am i", "neither", "i think so"], [49], [52]),
  u(52, 8, "Question tags (do you? isn't it? etc.)", "Tasdiq savollari (Question tags)", "B1", "Gap oxirida '... shunday emasmi?' ma'nosini beruvchi qisqa savollar.", ["question tags", "isn't it", "do you", "tasdiq"], [49, 51], [51]),

  // MODULE 9 — -ING AND TO ... (53-68)
  u(53, 9, "Verb + -ing (enjoy doing / stop doing etc.)", "Fe'l + -ing (Gerund)", "B1", "Enjoy, mind, avoid, suggest, finish kabi fe'llardan keyin -ing ishlatish.", ["gerund", "ing", "enjoy", "avoid", "mind", "suggest"], [], [54, 56, 57]),
  u(54, 9, "Verb + to ... (decide to ... / forget to ... etc.)", "Fe'l + to (Infinitive)", "B1", "Decide, hope, promise, agree, manage kabi fe'llardan keyin to + V1.", ["infinitive", "to do", "decide", "promise", "manage"], [], [53, 55, 56]),
  u(55, 9, "Verb (+ object) + to ... (I want you to ...)", "Fe'l + obyekt + to", "B1", "Want, ask, tell, advise, allow somebody to do va make/let qoidasi.", ["want you to", "make", "let", "allow", "advise"], [54], [54, 67]),
  u(56, 9, "Verb + -ing or to ... 1 (remember, regret etc.)", "Ma'nosi o‘zgaradigan fe'llar 1", "B2", "Remember, regret, go on, stop fe'llaridan keyin -ing va to farqi.", ["remember", "regret", "go on", "stop", "ma'no"], [53, 54], [57, 58]),
  u(57, 9, "Verb + -ing or to ... 2 (try, need, help)", "Try, need, help bilan -ing/to", "B2", "Try doing vs try to do, need doing (majhul ma'no) va help.", ["try", "need", "help", "ing", "to"], [53, 54], [56, 58]),
  u(58, 9, "Verb + -ing or to ... 3 (like / would like etc.)", "Like, love, hate va would like", "B1", "Umumiy yoqtirish bilan aniq istak (would like/love/hate) farqi.", ["like", "would like", "hate", "prefer"], [53, 54], [59]),
  u(59, 9, "Prefer and would rather", "Prefer va would rather", "B2", "Afzal ko‘rishni to, rather than va would rather I did bilan aytish.", ["prefer", "would rather", "afzal", "rather than"], [58], [58, 39]),
  u(60, 9, "Preposition + -ing", "Predlog + -ing qoidasi", "B1", "In/at/on/for/of/without/before/after predloglaridan keyin -ing.", ["preposition", "ing", "without", "before", "interested in"], [53], [61, 62]),
  u(61, 9, "Be/get used to ... (I'm used to ...)", "Be/get used to (ko‘nikmoq)", "B2", "Hozirgi o‘rganib qolish (be used to + -ing) bilan oldingi odat (used to).", ["be used to", "get used to", "ko'nikmoq", "used to"], [18, 60], [18]),
  u(62, 9, "Verb + preposition + -ing", "Fe'l + predlog + -ing", "B2", "Succeed in, insist on, apologize for, look forward to + -ing.", ["verb preposition", "succeed in", "look forward to", "ing"], [60], [132, 133]),
  u(63, 9, "There's no point in -ing, it's worth -ing etc.", "Foydasi yo‘q / arziydi iboralari", "B2", "No point in, no use, worth, have difficulty, spend time + -ing.", ["no point", "worth", "difficulty", "busy", "waste time"], [53, 60], [60]),
  u(64, 9, "To ..., for ... and so that ...", "Maqsadni ifodalash (to/for/so that)", "B1", "Nima uchun qilganingizni to + V1, for + noun va so that gap bilan aytish.", ["purpose", "maqsad", "for", "so that", "in order to"], [54], [65]),
  u(65, 9, "Adjective + to ...", "Sifat + to (easy to, happy to)", "B1", "Easy/difficult/safe/surprised/sorry + to va It's nice of you to.", ["adjective to", "easy to", "glad to", "nice of"], [54], [66]),
  u(66, 9, "To ... (afraid to do) and preposition + -ing (afraid of -ing)", "Afraid to va afraid of -ing", "B2", "Sifatdan keyin to va predlog + -ing nozik ma'no farqlari.", ["afraid", "interested", "sorry", "sure"], [60, 65], [130, 131]),
  u(67, 9, "See somebody do and see somebody doing", "Sezgi fe'llari + do / doing", "C1", "To‘liq harakat (see someone cross) va jarayon qismi (crossing).", ["see", "hear", "watch", "notice", "feel"], [55], [68]),
  u(68, 9, "-ing clauses", "-ing bilan bog‘langan ergash gaplar", "C1", "Bir vaqtda yoki ketma-ket bo‘ladigan ikki ishni qisqartirish (Feeling tired...).", ["participle", "ing clause", "having done"], [67], [97]),

  // MODULE 10 — ARTICLES AND NOUNS (69-81)
  u(69, 10, "Countable and uncountable 1", "Sanaladigan va sanalmaydigan otlar 1", "A2", "Asosiy farqlar, ko‘plik qoidasi va a/an ishlatilish chegarasi.", ["countable", "uncountable", "sanaladigan", "sanalmaydigan"], [], [70, 71]),
  u(70, 10, "Countable and uncountable 2", "Sanaladigan va sanalmaydigan otlar 2", "B1", "Information, advice, furniture, luggage hamda ikki ma'noli otlar (paper/glass).", ["advice", "information", "news", "furniture", "uncountable"], [69], [71, 79]),
  u(71, 10, "Countable nouns with a/an and some", "A/an va some ishlatilishi", "A2", "Birlik uchun a/an, noaniq ko‘plik uchun some va kasb nomlari.", ["a", "an", "some", "kasb"], [69], [72, 85]),
  u(72, 10, "A/an and the", "A/an va the farqi", "A2", "Birinchi marta tilga olingan (a) va ikkala tomonga ma'lum (the) otlar.", ["article", "artikl", "a", "an", "the"], [71], [73, 74, 75]),
  u(73, 10, "The 1", "The artikli 1 (yagona narsalar)", "B1", "The sun, the sky, the internet, the cinema, the radio kabi aniq qo‘llanishlar.", ["the", "sun", "internet", "cinema", "radio"], [72], [74, 75, 76]),
  u(74, 10, "The 2 (school / the school etc.)", "The 2 (maqsad vs bino)", "B1", "School/hospital/prison/church/bed/work so‘zlarida the bor-yo‘qligi.", ["school", "hospital", "bed", "work", "home", "the"], [72, 73], [75]),
  u(75, 10, "The 3 (children / the children)", "The 3 (umumiy vs aniq)", "B1", "Umumiy ma'noda ko‘plik/sanalmaydigan otlarda the ishlatilmasligi.", ["general", "umumiy", "children", "music", "life"], [72, 73], [76]),
  u(76, 10, "The 4 (the giraffe / the telephone / the old etc.)", "The 4 (tur, ixtiro va guruhlar)", "B2", "Hayvon/asbob turlari, millatlar va the rich / the elderly tuzilmasi.", ["the rich", "the old", "nationality", "species"], [75], [77, 78]),
  u(77, 10, "Names with and without the 1", "Atoqli otlar va the 1", "B2", "Davlatlar, shaharlar, qit'alar, orollar, tog‘lar va okean/daryolar.", ["countries", "names", "rivers", "oceans", "the"], [73], [78]),
  u(78, 10, "Names with and without the 2", "Atoqli otlar va the 2", "B2", "Ko‘chalar, binolar, aeroportlar, mehmonxonalar, muzey va gazetalar.", ["streets", "hotels", "buildings", "airports", "the"], [77], [77]),
  u(79, 10, "Singular and plural", "Birlik va ko‘plik otlar", "B1", "Police, people, jeans, scissors, team/family bilan birlik yoki ko‘plik fe'l.", ["singular", "plural", "birlik", "ko'plik", "police", "news"], [69, 70], [80]),
  u(80, 10, "Noun + noun (a bus driver / a headache)", "Ot + ot birikmalari", "B1", "Qo‘shma otlar (a shoe shop, a ten-minute break) va tartib qoidalari.", ["compound noun", "bus driver", "headache", "ot"], [69], [81]),
  u(81, 10, "-'s (your sister's name) and of ... (the name of the book)", "Qaratqich kelishigi (-'s va of)", "B1", "Odam/hayvonlar uchun -'s va jonsiz narsalar uchun of tuzilmasi.", ["possessive", "apostrophe", "of", "egalik"], [79], [80]),

  // MODULE 11 — PRONOUNS AND DETERMINERS (82-91)
  u(82, 11, "Myself/yourself/themselves etc.", "O‘zlik olmoshlari", "B1", "Myself/herself va each other farqi, wash/shave kabi fe'llar.", ["myself", "yourself", "each other", "reflexive"], [], [83]),
  u(83, 11, "A friend of mine, my own house, on my own / by myself", "Egalik iboralari va yolg‘izlik", "B1", "A friend of mine, my own va by myself / on my own farqlari.", ["own", "mine", "by myself", "on my own"], [82], [82]),
  u(84, 11, "There ... and it ...", "There is/are va It is farqi", "A2", "Yangi narsa mavjudligini aytish (there) va vaqt/masofa/ob-havo (it).", ["there is", "there are", "it is", "weather", "distance"], [2], [69]),
  u(85, 11, "Some and any", "Some va any ishlatilishi", "A2", "Darak, inkor, savol, taklif va 'istalgan' ma'nosida some/any.", ["some", "any", "something", "anything"], [69, 71], [86]),
  u(86, 11, "No/none/any, nothing/nobody etc.", "No, none, nothing, nobody", "B1", "Ingliz tilida qo‘shaloq inkor bo‘lmasligi va none of / no farqi.", ["no", "none", "nothing", "nobody", "inkor"], [85], [88, 89]),
  u(87, 11, "Much, many, little, few, a lot, plenty", "Miqdor so‘zlari (much/many/few/little)", "B1", "A little vs little, a few vs few va rasmiy/norasmiy ishlatilishi.", ["much", "many", "little", "few", "a lot", "plenty"], [69, 70], [88]),
  u(88, 11, "All / all of, most / most of, no / none of etc.", "All, most, some, none of", "B2", "All people vs all of the people qoidasi va olmoshlar bilan of.", ["all of", "most of", "some of", "none of"], [86, 87], [89, 90]),
  u(89, 11, "Both / both of, neither / neither of, either / either of", "Both, neither, either", "B1", "Ikki narsa/shaxs haqida gapirganda both, either, neither ishlatish.", ["both", "neither", "either", "ikkala"], [88], [90]),
  u(90, 11, "All, every, whole", "All, every va whole farqi", "B2", "All day vs the whole day, everybody bilan birlik fe'l qoidasi.", ["all", "every", "whole", "hammasi", "butun"], [88], [91]),
  u(91, 11, "Each and every", "Each va every farqi", "B2", "Alohida-alohida urg‘u (each) va guruh sifatida umumlashtirish (every).", ["each", "every", "har bir", "each of"], [90], [90]),

  // MODULE 12 — RELATIVE CLAUSES (92-97)
  u(92, 12, "Relative clauses 1: who/that/which", "Aniqlovchi ergash gap 1", "B1", "Shaxs (who/that) va narsa (which/that) ni izohlovchi gap tuzish.", ["relative clause", "who", "that", "which"], [], [93, 94]),
  u(93, 12, "Relative clauses 2: with and without who/that/which", "Who/that/which tushib qolishi", "B1", "Obyekt o‘rnida kelganda bog‘lovchini tushirib qoldirish qoidasi.", ["relative clause", "omission", "who", "which"], [92], [94, 95]),
  u(94, 12, "Relative clauses 3: whose/whom/where", "Whose, whom va where", "B2", "Egalik (whose), joy (where) va rasmiy obyekt (whom) bog‘lovchilari.", ["whose", "whom", "where", "relative"], [92, 93], [95, 96]),
  u(95, 12, "Relative clauses 4: extra information clauses 1", "Qo‘shimcha ma'lumot gaplari 1", "B2", "Vergul bilan ajratilgan (non-defining) gaplarda that ishlatilmasligi.", ["non-defining", "extra information", "comma", "which"], [92, 93, 94], [96]),
  u(96, 12, "Relative clauses 5: extra information clauses 2", "Qo‘shimcha ma'lumot gaplari 2", "C1", "Preposition + whom/which, all of which va butun gapga ishora.", ["all of which", "most of whom", "relative"], [95], [97]),
  u(97, 12, "-ing and -ed clauses", "-ing va -ed sifatdosh ergash gaplari", "B2", "The man talking to Tom vs The window broken last night.", ["participle clause", "ing", "ed", "sifatdosh"], [68, 92], [68, 98]),

  // MODULE 13 — ADJECTIVES AND ADVERBS (98-112)
  u(98, 13, "Adjectives ending in -ing and -ed", "-ing va -ed sifatlar", "B1", "His-tuyg‘u sababchisi (boring) va his qiluvchi (bored) farqi.", ["bored", "boring", "interested", "interesting", "sifat"], [], [99, 100]),
  u(99, 13, "Adjectives: a nice new house, you look tired", "Sifatlar tartibi va sezgi fe'llari", "B1", "Fikr-hajm-yosh-rang tartibi va look/sound/taste/smell + sifat.", ["adjective order", "look tired", "opinion", "size"], [98], [100]),
  u(100, 13, "Adjectives and adverbs 1", "Sifat va ravish 1 (-ly)", "A2", "Quick vs quickly, yaxshi fe'l bilan ravish va be/feel/look bilan sifat.", ["adverb", "ravish", "ly", "quick", "quickly"], [99], [101]),
  u(101, 13, "Adjectives and adverbs 2 (well, fast, late, hard/hardly)", "Sifat va ravish 2 (istisnolar)", "B1", "Good/well, fast, late/lately va hard/hardly ma'no farqlari.", ["well", "fast", "late", "hard", "hardly"], [100], [100]),
  u(102, 13, "So and such", "So va such farqi", "B1", "So + sifat/ravish va such + (a/an) + sifat + ot; so ... that.", ["so", "such", "so that", "daraja"], [99], [103]),
  u(103, 13, "Enough and too", "Enough va too ishlatilishi", "B1", "O‘rin tartibi: old enough vs enough money; too + sifat + to.", ["enough", "too", "yetarli", "haddan tashqari"], [102], [102]),
  u(104, 13, "Quite, pretty, rather and fairly", "Quite, pretty, rather va fairly", "B2", "Ancha/biroz ma'nosini beruvchi ravishlar kuchi va nozik farqlari.", ["quite", "pretty", "rather", "fairly"], [100], [102, 103]),
  u(105, 13, "Comparative 1", "Qiyosiy daraja 1 (-er / more)", "A2", "Qisqa sifatga -er, uzun sifatga more va than ishlatish.", ["comparative", "qiyosiy", "er", "more", "than"], [99], [106, 107, 108]),
  u(106, 13, "Comparative 2", "Qiyosiy daraja 2 (much/a bit, any/no)", "B1", "Much better, a bit more expensive, better and better, the ... the ...", ["much better", "more and more", "the more the better"], [105], [107, 108]),
  u(107, 13, "Comparative 3", "Qiyosiy daraja 3 (as ... as / than)", "B1", "As ... as, not so/as ... as, twice as ... as va the same as.", ["as as", "the same as", "twice as"], [105, 106], [108]),
  u(108, 13, "Superlative", "Orttirma daraja (-est / most)", "A2", "The best, the most interesting, in/of predlogi va I've ever seen.", ["superlative", "orttirma", "the best", "the most"], [105], [105, 107]),
  u(109, 13, "Word order 1: verb + object; place and time", "So‘z tartibi 1 (joy va vaqt)", "B1", "Fe'l va to‘ldiruvchini ajratmaslik va joy → vaqt ketma-ketligi.", ["word order", "so'z tartibi", "place", "time"], [2, 5], [110]),
  u(110, 13, "Word order 2: adverbs with the verb", "So‘z tartibi 2 (ravish o‘rni)", "B1", "Always, usually, also, already, probably ravishlarining gapdagi joyi.", ["always", "usually", "also", "still", "word order"], [109], [111]),
  u(111, 13, "Still, any more, yet, already", "Still, any more, yet, already", "B1", "Hali ham, endi emas, hali yo‘q va allaqachon so‘zlarining o‘rni.", ["still", "any more", "yet", "already", "hali"], [7, 110], [112]),
  u(112, 13, "Even", "Even (hatto) ishlatilishi", "B2", "Even, not even, even better va even though/if bilan kuchaytirish.", ["even", "hatto", "even though", "even if"], [110], [113]),

  // MODULE 14 — CONJUNCTIONS AND PREPOSITIONS (113-120)
  u(113, 14, "Although, though, even though, in spite of, despite", "Garchi / ga qaramay", "B2", "Gap bilan although/though, ot/-ing bilan despite/in spite of farqi.", ["although", "though", "even though", "despite", "in spite of"], [], [114, 115]),
  u(114, 14, "In case", "In case (mabodo / ehtiyot shart)", "B2", "In case va if farqi, kelajak uchun present tense va in case of.", ["in case", "mabodo", "if", "ehtiyot"], [25, 38], [115]),
  u(115, 14, "Unless, as long as, provided", "Unless, as long as, provided", "B2", "Agar ... bo‘lmasa (unless) va faqat shu shart bilan (as long as).", ["unless", "as long as", "provided", "providing"], [25, 38], [114]),
  u(116, 14, "As", "As (bir vaqtda va sabab)", "B2", "Ikki harakat bir paytda (as I walked) va chunki (as it was late).", ["as", "when", "because", "sabab"], [6], [117, 118, 119]),
  u(117, 14, "Like and as", "Like va as (o‘xshatish vs rol)", "B2", "Like = o‘xshash; as = sifatida/lavozimda; like/as + clause.", ["like", "as", "o'xshash", "sifatida"], [116], [118]),
  u(118, 14, "Like / as if", "Like va as if / as though", "B2", "Go‘yoki ma'nosi: look/sound/feel like yoki as if + past tense.", ["as if", "as though", "like", "go'yoki"], [117], [117]),
  u(119, 14, "During, for, while", "During, for va while farqi", "B1", "Ot bilan during, muddat bilan for va ega+fe'l bilan while.", ["during", "for", "while", "davomida"], [12], [120]),
  u(120, 14, "By and until, by the time ...", "By, until va by the time", "B1", "Eng kechi bilan (by) va uzluksiz davom (until) o‘rtasidagi aniq farq.", ["by", "until", "till", "by the time"], [24, 119], [121, 128]),

  // MODULE 15 — PREPOSITIONS (121-136)
  u(121, 15, "At/on/in (time)", "Vaqt predloglari (at/on/in)", "A2", "Soat/tungi (at), kun/sana (on), oy/yil/fasl (in) va last/next/this.", ["at", "on", "in", "time", "vaqt"], [], [122, 123]),
  u(122, 15, "On time and in time; at the end and in the end", "On time/in time; at/in the end", "B1", "Ayni vaqtida vs ulgurish; oxirida vs oxir-oqibat.", ["on time", "in time", "at the end", "in the end"], [121], [121]),
  u(123, 15, "In/at/on (position) 1", "Joy predloglari 1 (in/at/on)", "A2", "Ichida (in), ustida (on) va nuqtada/manzilda (at) asosiy qoidalar.", ["in", "at", "on", "position", "joy"], [], [124, 125, 126]),
  u(124, 15, "In/at/on (position) 2", "Joy predloglari 2 (bino va guruh)", "B1", "In the front/on the left/at the top va transport ichida.", ["in", "at", "on", "corner", "front", "back"], [123], [125]),
  u(125, 15, "In/at/on (position) 3", "Joy predloglari 3 (bino/tashkilot)", "B1", "In hospital vs at hospital, in/at school, arrive in/at.", ["hospital", "school", "arrive", "in", "at"], [74, 123, 124], [126]),
  u(126, 15, "To, at, in and into", "To, at, in va into (harakat)", "B1", "Yo‘nalish (to/into) bilan joylashish (at/in) va get to/arrive.", ["to", "at", "in", "into", "harakat"], [123], [127]),
  u(127, 15, "In/on/at (other uses)", "In/on/at (boshqa qo‘llanishlar)", "B2", "On holiday, in cash, by card, at war, in love, on strike.", ["on holiday", "in cash", "at the age", "on tv"], [121, 123], [128]),
  u(128, 15, "By", "By predlogining barcha ma'nolari", "B2", "By car/credit card, by mistake, a play by Shakespeare, by 10%.", ["by", "by car", "by mistake", "by chance"], [42, 120], [127]),
  u(129, 15, "Noun + preposition", "Ot + predlog birikmalari", "B2", "Reason for, advantage of, solution to, increase in, contact with.", ["noun preposition", "reason for", "solution to"], [60], [130, 131]),
  u(130, 15, "Adjective + preposition 1", "Sifat + predlog 1", "B1", "Nice of/to, angry with/about, excited about, sorry about/for.", ["adjective preposition", "angry with", "sorry for"], [66], [131]),
  u(131, 15, "Adjective + preposition 2", "Sifat + predlog 2", "B2", "Afraid of, good at, famous for, interested in, different from, full of.", ["good at", "interested in", "famous for", "full of"], [130], [132]),
  u(132, 15, "Verb + preposition 1: to and at", "Fe'l + predlog 1 (to/at)", "B1", "Talk to, listen to, shout at/to, throw to/at, laugh at.", ["talk to", "listen to", "shout at", "throw"], [], [133, 134]),
  u(133, 15, "Verb + preposition 2: about/for/of/after", "Fe'l + predlog 2 (about/for/of/after)", "B2", "Care about/for, look for/after, wait for, apply for, ask for.", ["look for", "look after", "wait for", "care about"], [132], [134, 135]),
  u(134, 15, "Verb + preposition 3: about and of", "Fe'l + predlog 3 (about/of)", "B2", "Dream about/of, hear about/of/from, think about/of, complain about/of.", ["dream of", "hear from", "think about", "complain"], [133], [135, 136]),
  u(135, 15, "Verb + preposition 4: of/for/from/on", "Fe'l + predlog 4 (of/for/from/on)", "B2", "Accuse of, thank for, prevent from, depend on, insist on, spend on.", ["depend on", "spend on", "thank for", "prevent from"], [134], [136]),
  u(136, 15, "Verb + preposition 5: in/into/with/to/on", "Fe'l + predlog 5 (in/into/with/to/on)", "B2", "Believe in, divide into, agree with, prefer to, concentrate on.", ["believe in", "agree with", "concentrate on"], [135], [137]),

  // MODULE 16 — PHRASAL VERBS (137-145)
  u(137, 16, "Phrasal verbs 1: Introduction", "Frazali fe'llar 1: Kirish", "B1", "Frazali fe'llar tuzilishi va ajratiladigan (turn it off) qoida.", ["phrasal verbs", "frazali fe'l", "turn off", "it"], [], [138, 139, 140]),
  u(138, 16, "Phrasal verbs 2: in/out", "Frazali fe'llar 2 (in/out)", "B2", "Move in, drop in, check out, fill in/out, find out, leave out.", ["in", "out", "check out", "find out", "fill in"], [137], [139]),
  u(139, 16, "Phrasal verbs 3: out", "Frazali fe'llar 3 (out)", "B2", "Work out, carry out, turn out, run out of, sort out, point out.", ["out", "work out", "run out of", "turn out"], [137, 138], [140]),
  u(140, 16, "Phrasal verbs 4: on/off 1", "Frazali fe'llar 4 (on/off 1)", "B1", "Put on, take off, get on/off, go on, keep on, switch on/off.", ["on", "off", "put on", "take off", "get on"], [137], [141]),
  u(141, 16, "Phrasal verbs 5: on/off 2", "Frazali fe'llar 5 (on/off 2)", "B2", "Put off, call off, show off, see off, carry on, get on with.", ["put off", "call off", "carry on", "get on with"], [140], [142]),
  u(142, 16, "Phrasal verbs 6: up/down", "Frazali fe'llar 6 (up/down)", "B2", "Turn up/down, slow down, break down, calm down, write down, cut down.", ["up", "down", "break down", "calm down", "write down"], [137], [143, 144]),
  u(143, 16, "Phrasal verbs 7: up 1", "Frazali fe'llar 7 (up 1)", "B2", "Give up, grow up, pick up, set up, make up, bring up, show up.", ["give up", "pick up", "set up", "make up"], [142], [144]),
  u(144, 16, "Phrasal verbs 8: up 2", "Frazali fe'llar 8 (up 2)", "C1", "Catch up with, keep up with, come up with, end up, use up, clear up.", ["catch up", "come up with", "end up", "keep up"], [143], [145]),
  u(145, 16, "Phrasal verbs 9: away/back", "Frazali fe'llar 9 (away/back)", "B2", "Throw away, run away, get away with, call back, pay back, look back.", ["away", "back", "throw away", "pay back", "call back"], [137], [144]),
];

export const UNIT_MAP: Record<number, UnitMeta> = Object.fromEntries(
  ALL_UNITS.map((unit) => [unit.number, unit])
);

export function getModuleById(id: number): GrammarModule {
  return MODULES.find((m) => m.id === id) || MODULES[0];
}

export function getUnitsByModule(moduleId: number): UnitMeta[] {
  return ALL_UNITS.filter((unit) => unit.moduleId === moduleId);
}
