// Indexed editions. Projects use the same internal keys in every language.
export const localeOrder = ["en", "ru", "sq", "cu", "la", "elf", "nut"];
export const projects = ["source", "license", "studio", "publishing", "venture"];

const en = {
  code: "en", htmlLang: "en", route: "/", label: "EN", name: "English", indexable: true,
  title: "Nuts.bid — Game licensing, studio partnerships & new ventures",
  description: "An independent games agency for AI labs, studios, publishers and founders. License game source code, find a development or publishing partner, or launch a new venture.",
  nav: ["What we do", "Example", "About us"], menu: "Menu", skip: "Skip to content",
  category: "Independent games agency", headline: ["We put", "game deals", "together"],
  intro: "We help AI labs license game code, studios find buyers for their archives, publishers choose development teams and founders launch new ventures.",
  contact: "Discuss a deal", explore: "See an example", services: "What do you need?",
  topics: [
    {
      id: "code", label: "Code licensing", title: "License game code and data",
      body: "An AI lab needs bug reports linked to the commits that fixed them. A studio has years of that history in a dormant game. We find the other party, check who controls the rights and define exactly what the licence would cover.",
      result: "For a buyer, a shortlist of relevant projects. For an owner, a list of qualified buyers. Both start with an inventory and exclusions. You approve any sample of your work before it is shared.",
      actions: [["source", "I need game code"], ["license", "I own an archive"]]
    },
    {
      id: "studio", label: "Studio search", title: "Find a studio to build your game",
      body: "For publishers and IP owners with a production budget. We look at what each team actually shipped in your genre, on your platform and with your engine. Then we check who is available to do the work.",
      result: "A shortlist with comparable bids, named leads, production risks and terms for the first playable build.",
      actions: [["studio", "Find a studio"]]
    },
    {
      id: "rights", label: "Publishing & IP", title: "Find a publisher or a licensee",
      body: "A finished game can reach another market. A dormant franchise can return with a new operator. We identify the rights available by platform and territory, approach partners and compare their offers.",
      result: "A recommendation covering economics, exclusivity, launch commitments and which rights you keep.",
      actions: [["publishing", "Discuss a title"]]
    },
    {
      id: "venture", label: "New ventures", title: "Start a games business",
      body: "For founders and companies with an audience, technology or IP and a budget to test it. We recruit the operating lead with you, define the first product and decide what a pilot must prove.",
      result: "A founding team plan, a 90-day pilot budget and a clear decision on whether to keep investing after the test.",
      actions: [["venture", "Plan a venture"]]
    }
  ],
  outcome: "What you get", example: "Illustrative brief", question: ["The servers are off.", "What’s left?"],
  story: "A studio has shut down an online game. It still owns the code and the brand. The right deal depends on what the owners want to keep.",
  paths: [
    ["License the archive", "An AI lab wants to evaluate a coding agent. Offer selected bug reports and the commits that fixed them. Keep player data and third-party assets out of scope.", "license"],
    ["Relaunch the game", "A publisher wants to reopen the game in one region. Compare its launch budget and live operations plan against the rights and exclusivity it wants.", "publishing"],
    ["Spin out the technology", "Other studios might pay for the multiplayer tools. Find one team willing to run a paid pilot before hiring a full company around them.", "venture"]
  ],
  pathLink: "Discuss this route", process: "How we work", promise: "One side of the table.",
  steps: [
    ["Agree the brief", "We name the party we represent, the decision maker, the commercial goal and our fee before outreach."],
    ["Test the fit", "We check rights, technical fit and budgets. You approve what we can share and who can see it."],
    ["Negotiate the terms", "We compare offers, work with your counsel on open issues and agree who owns the handover. You decide whether to sign."]
  ],
  about: "Who leads your deal", founder: "Kirill Goncharik",
  bio: "Kirill has worked in games since 2008. He led a product group of over 60 people at Nival, helped Arkadium move games from Flash to HTML5 and co-founded Nord Beaver, where the team grew to 80.",
  mission: "We help people who build games earn more from what they already own and find the partners to build what comes next.",
  contactTitle: "What’s on the table?", contactText: "We take on licensing deals, full-game projects and funded pilots. Tell us what you have, what you need and who decides. We’ll suggest a next step or explain why we’re not a fit.",
  warning: "Start with a short description. Please keep code, private links and confidential files out of the form.",
  form: {
    name: "Name", email: "Work email", company: "Company or studio", project: "I want to", details: "What would a good deal look like?", budget: "Deal size or budget", timeline: "Decision date", optional: "optional", select: "Choose a goal", min: "20 characters minimum",
    projects: ["Source game code or data", "License out a game archive", "Find a development studio", "Find a publisher or IP partner", "Build a venture"],
    consent: "Nuts.bid may use these details to respond to my inquiry.", submit: "Send brief", sending: "Sending…", success: "Brief received. We’ll reply by email.", error: "Your brief could not be sent. Please email hello@nuts.bid."
  },
  cookie: {text: "Allow Google Analytics?", accept: "Allow", decline: "Decline", settings: "Analytics settings"},
  privacyLink: "Privacy", replay: "Replay squirrel", games: "Game lab", back: "Back to Nuts.bid",
  privacy: {
    title: "Privacy policy", updated: "22 December 2026",
    intro: "This page explains how Nuts.bid handles information. Contact hello@nuts.bid with questions about your data.",
    sections: [
      ["Inquiries", "We use the information you submit to assess and respond to your business inquiry. Please keep credentials, confidential game data and private links out of the form."],
      ["Analytics", "Google Analytics 4 loads only with your consent. We record interactions such as the type of inquiry, but never send names, email addresses or the text of your brief to analytics. Your browser stores your analytics preference and whether you have seen the squirrel animation."],
      ["Service providers and retention", "Cloudflare hosts the site and routes inquiries. Google provides the receiving mailbox and optional analytics. We keep inquiries for the business conversation and any related legal obligations."],
      ["Your choices", "You can use the site without analytics and change your preference in the footer. For access, correction or deletion, write to hello@nuts.bid."]
    ]
  }
};

const ru = {
  code: "ru", htmlLang: "ru", route: "/ru/", label: "RU", name: "Русский", indexable: true,
  title: "Nuts.bid — лицензирование игр, поиск студий и запуск игровых компаний",
  description: "Независимое игровое агентство. Помогаем лицензировать исходный код и архивы, подобрать студию разработки, найти издателя или запустить игровой бизнес.",
  nav: ["Направления", "Пример сделки", "Об агентстве"], menu: "Меню", skip: "К содержанию",
  category: "Независимое игровое агентство", headline: ["Собираем", "сделки", "в геймдеве"],
  intro: "Подбираем ИИ-лабораториям исходники игр, студиям — покупателей лицензий, издателям — команды разработки. Вместе с основателями запускаем игровые компании.",
  contact: "Обсудить сделку", explore: "Посмотреть пример", services: "Какая у вас задача?",
  topics: [
    {
      id: "code", label: "Исходный код", title: "Получить или выдать лицензию на код",
      body: "Лаборатории нужны реальные ошибки и история их исправлений для обучения ИИ. У студии есть архив закрытой игры. Мы выясняем, что сохранилось, кто распоряжается правами и как покупатель планирует использовать материалы.",
      result: "Покупателю подбираем проекты под его требования. Владельцу архива находим заинтересованных покупателей. Фиксируем, что входит в лицензию и что исключено. Образец показываем только с разрешения владельца.",
      actions: [["source", "Мне нужен код"], ["license", "У меня есть архив"]]
    },
    {
      id: "studio", label: "Поиск студии", title: "Выбрать студию для разработки игры",
      body: "У вас есть бюджет и замысел игры. Мы проверяем, что каждая команда выпустила в вашем жанре, на нужной платформе и движке. Выясняем, кто из этих людей сможет работать над вашим проектом.",
      result: "Короткий список студий, сопоставимые сметы, имена руководителей и условия приёмки первой играбельной версии.",
      actions: [["studio", "Подобрать студию"]]
    },
    {
      id: "rights", label: "Издание и права", title: "Найти издателя или партнёра по лицензии",
      body: "Готовую игру можно вывести на новый рынок, а закрытую перезапустить с другим оператором. Мы уточняем доступные права по территориям и платформам, находим партнёров и сравниваем их предложения.",
      result: "Рекомендация по экономике сделки, эксклюзивности, обязательствам по запуску и правам, которые остаются у вас.",
      actions: [["publishing", "Обсудить игру"]]
    },
    {
      id: "venture", label: "Новый бизнес", title: "Запустить игровой бизнес",
      body: "У вас есть аудитория, технология или права на франшизу и бюджет на проверку идеи. Вместе находим руководителя, определяем первый продукт и решаем, что должен доказать пилот.",
      result: "Состав стартовой команды, бюджет на 90 дней и критерии, по которым вы примете решение о следующем этапе.",
      actions: [["venture", "Спланировать запуск"]]
    }
  ],
  outcome: "Что вы получите", example: "Пример задачи", question: ["Серверы выключили.", "Что осталось?"],
  story: "Студия закрыла онлайн-игру. Код и права на бренд остались у неё. Выбор сделки зависит от того, что владельцы хотят сохранить.",
  paths: [
    ["Лицензия на архив", "Лаборатория тестирует ИИ для программистов. Предлагаем ей выборку багов с исправлениями из истории кода. Исключаем данные игроков и чужие материалы.", "license"],
    ["Перезапуск игры", "Издатель готов вернуть игру на один рынок. Сопоставляем бюджет запуска и план поддержки с правами и сроком эксклюзивности, которые он просит.", "publishing"],
    ["Бизнес на технологии", "Сетевые инструменты игры могут пригодиться другим студиям. Сначала находим команду, готовую заплатить за пилот. По результатам решаем, стоит ли создавать компанию.", "venture"]
  ],
  pathLink: "Обсудить этот вариант", process: "Как мы работаем", promise: "Представляем одну сторону сделки.",
  steps: [
    ["Определяем задачу", "До первых переговоров фиксируем, кого представляем, кто принимает решение, чего хотим достичь и как оплачивается наша работа."],
    ["Проверяем партнёров", "Уточняем права, технические требования и бюджеты. Вы решаете, кому и какие материалы можно показать."],
    ["Согласуем условия", "Сравниваем предложения, проходим спорные пункты с вашими юристами и договариваемся о передаче проекта. Решение о подписании остаётся за вами."]
  ],
  about: "Кто ведёт сделку", founder: "Кирилл Гончарик",
  bio: "В игровой индустрии с 2008 года. Руководил продуктовым подразделением из 60 с лишним человек в Nival, участвовал в переходе Arkadium с Flash на HTML5. Сооснователь Nord Beaver, где команда выросла до 80 человек.",
  mission: "Помогаем создателям игр зарабатывать на том, что они уже создали, и находить партнёров для следующего проекта.",
  contactTitle: "Что обсудим?", contactText: "Берёмся за лицензионные сделки, разработку целой игры с партнёром и запуск пилотов с бюджетом. Расскажите, что у вас есть, кого вы ищете и кто принимает решение. Предложим следующий шаг или объясним, почему задача нам не подходит.",
  warning: "Для начала достаточно короткого описания. Не присылайте код, закрытые ссылки и конфиденциальные материалы.",
  form: {
    name: "Имя", email: "Рабочая почта", company: "Компания или студия", project: "Задача", details: "Какой результат вы хотите получить?", budget: "Сумма сделки или бюджет", timeline: "Срок принятия решения", optional: "необязательно", select: "Выберите задачу", min: "Минимум 20 символов",
    projects: ["Получить исходный код или данные", "Выдать лицензию на архив игры", "Выбрать студию разработки", "Найти издателя или партнёра по правам", "Запустить игровой бизнес"],
    consent: "Разрешаю Nuts.bid использовать эти данные для ответа на запрос.", submit: "Отправить запрос", sending: "Отправляем…", success: "Запрос получен. Ответим по почте.", error: "Не удалось отправить запрос. Напишите на hello@nuts.bid."
  },
  cookie: {text: "Разрешить Google Analytics?", accept: "Разрешить", decline: "Отклонить", settings: "Настройки аналитики"},
  privacyLink: "Конфиденциальность", replay: "Повторить забег белки", games: "Игровая лаборатория", back: "Назад на Nuts.bid",
  privacy: {
    title: "Политика конфиденциальности", updated: "22 декабря 2026 года",
    intro: "Здесь описано, как сайт Nuts.bid работает с информацией. По вопросам о данных пишите на hello@nuts.bid.",
    sections: [
      ["Заявки", "Используем данные формы, чтобы оценить деловой запрос и ответить вам. Не отправляйте конфиденциальные материалы, закрытые ссылки и данные для входа."],
      ["Аналитика", "Google Analytics 4 загружается только с вашего согласия. Мы учитываем действия на сайте, включая тип заявки. Имя, почта и текст запроса в аналитику не попадают. Браузер сохраняет выбор настроек аналитики и отметку о показе анимации белки."],
      ["Хранение и получатели", "Cloudflare обслуживает сайт и маршрутизирует почту. Google предоставляет почтовый ящик и аналитику по согласию. Храним запросы, пока это необходимо для деловой переписки и выполнения связанных с ней юридических обязательств."],
      ["Ваш выбор", "Можно отказаться от аналитики и продолжить пользоваться сайтом. Настройки доступны внизу страницы. Для доступа, исправления или удаления данных напишите на hello@nuts.bid."]
    ]
  }
};

const sq = {
  code: "sq", htmlLang: "sq", route: "/sq/", label: "SQ", name: "Shqip", indexable: true,
  title: "Nuts.bid — Licencim lojërash, partneritete dhe biznese të reja",
  description: "Agjenci e pavarur për industrinë e lojërave. Licenconi kodin burimor, gjeni një studio ose botues dhe krijoni një biznes të ri.",
  nav: ["Shërbimet", "Shembull", "Rreth nesh"], menu: "Menu", skip: "Te përmbajtja",
  category: "Agjenci e pavarur lojërash", headline: ["Marrëveshje", "në botën", "e lojërave"],
  intro: "Ndihmojmë laboratorët e IA-së të licencojnë kod, studiot të gjejnë blerës për arkivat e tyre, botuesit të zgjedhin ekipin dhe themeluesit të nisin biznese të reja.",
  contact: "Të bisedojmë", explore: "Shih shembullin", services: "Çfarë ju nevojitet?",
  topics: [
    {
      id: "code", label: "Licencim kodi", title: "Licenconi kodin dhe të dhënat e lojës",
      body: "Një laborator kërkon shembuj realë gabimesh dhe historikun e korrigjimeve. Një studio i ka në arkivin e një projekti të mbyllur. Verifikojmë çfarë ruhet, kush zotëron të drejtat dhe si do të përdoren materialet.",
      result: "Blerësit i gjejmë projekte të përshtatshme, ndërsa pronarit të arkivit i gjejmë blerës të interesuar. Përcaktojmë çfarë përfshihet dhe çfarë përjashtohet. Një mostër ndahet vetëm me miratimin e pronarit.",
      actions: [["source", "Kërkoj kod"], ["license", "Kam një arkiv"]]
    },
    {
      id: "studio", label: "Kërkim studioje", title: "Gjeni studion që do të zhvillojë lojën",
      body: "Për botuesit dhe pronarët e të drejtave me buxhet prodhimi. Verifikojmë lojërat që secili ekip ka nxjerrë në zhanrin, platformën dhe motorin e zgjedhur, si dhe kush është i lirë të punojë në projekt.",
      result: "Një listë e shkurtër me oferta të krahasueshme, drejtues, rreziqe dhe kushtet për versionin e parë të luajtshëm.",
      actions: [["studio", "Kërkoj studio"]]
    },
    {
      id: "rights", label: "Botim dhe të drejta", title: "Gjeni një botues ose partner licence",
      body: "Një lojë e përfunduar mund të hyjë në një treg të ri. Një lojë e mbyllur mund të rikthehet me një operator tjetër. Përcaktojmë të drejtat sipas territorit e platformës, kontaktojmë partnerë dhe krahasojmë ofertat.",
      result: "Rekomandim për kushtet financiare, ekskluzivitetin, detyrimet e lançimit dhe të drejtat që mbani.",
      actions: [["publishing", "Të flasim për lojën"]]
    },
    {
      id: "venture", label: "Biznes i ri", title: "Nisni një biznes lojërash",
      body: "Për themelues e kompani me audiencë, teknologji ose të drejta dhe me buxhet për të provuar idenë. Bashkë gjejmë drejtuesin, përcaktojmë produktin e parë dhe çfarë duhet të vërtetojë prova.",
      result: "Plani i ekipit fillestar, buxheti për 90 ditë dhe kriteret për të vendosur nëse ia vlen të vazhdoni.",
      actions: [["venture", "Planifikojmë nisjen"]]
    }
  ],
  outcome: "Çfarë merrni", example: "Shembull ilustrues", question: ["Serverët u fikën.", "Çfarë mbetet?"],
  story: "Një studio mbylli një lojë online. Ende zotëron kodin dhe markën. Marrëveshja varet nga ajo që pronarët duan të ruajnë.",
  paths: [
    ["Licencimi i arkivit", "Një laborator po teston një agjent programimi. Përzgjidhni raporte gabimesh dhe korrigjimet përkatëse. Përjashtoni të dhënat e lojtarëve dhe materialet e palëve të treta.", "license"],
    ["Rikthimi i lojës", "Një botues do ta rihapë lojën në një rajon. Krahasoni buxhetin e lançimit dhe planin e mirëmbajtjes me të drejtat dhe ekskluzivitetin që kërkon.", "publishing"],
    ["Biznes i ri teknologjik", "Studiot e tjera mund të paguajnë për mjetet e lojës në rrjet. Gjeni një klient që pranon një provë me pagesë përpara se të krijoni një kompani.", "venture"]
  ],
  pathLink: "Diskuto këtë mundësi", process: "Si punojmë", promise: "Përfaqësojmë njërën palë.",
  steps: [
    ["Përcaktojmë qëllimin", "Para kontakteve të para biem dakord kë përfaqësojmë, kush vendos, çfarë synojmë dhe si paguhemi."],
    ["Kontrollojmë përputhjen", "Shqyrtojmë të drejtat, kushtet teknike dhe buxhetet. Vetëm ju miratoni çfarë ndajmë dhe me kë."],
    ["Negociojmë kushtet", "Krahasojmë ofertat, zgjidhim pikat e hapura me juristët tuaj dhe përcaktojmë përgjegjësitë për dorëzimin. Vendimin për të nënshkruar e merrni ju."]
  ],
  about: "Kush i drejton negociatat", founder: "Kirill Goncharik",
  bio: "Kirill punon në industrinë e lojërave që nga viti 2008. Drejtoi një ekip produkti prej mbi 60 vetash në Nival, ndihmoi Arkadium të kalonte nga Flash në HTML5 dhe bashkëthemeloi Nord Beaver, ku ekipi u rrit deri në 80 veta.",
  mission: "Ndihmojmë krijuesit e lojërave të fitojnë më shumë nga puna e tyre dhe të gjejnë partnerët për projektin tjetër.",
  contactTitle: "Për çfarë do të flasim?", contactText: "Merremi me licenca, prodhimin e një loje të plotë me partnerë dhe prova të financuara. Na tregoni çfarë zotëroni ose kërkoni, kush vendos dhe përmasat e projektit. Do të propozojmë hapin tjetër ose do t’ju shpjegojmë pse nuk mund të ndihmojmë.",
  warning: "Mjafton një përshkrim i shkurtër. Mos dërgoni kod, lidhje private ose dokumente konfidenciale.",
  form: {
    name: "Emri", email: "Email i punës", company: "Kompania ose studioja", project: "Qëllimi", details: "Çfarë rezultati kërkoni?", budget: "Vlera ose buxheti", timeline: "Afati i vendimit", optional: "opsionale", select: "Zgjidhni qëllimin", min: "Të paktën 20 karaktere",
    projects: ["Të gjej kod ose të dhëna", "Të jap me licencë një arkiv", "Të gjej një studio zhvillimi", "Të gjej një botues ose partner licence", "Të nis një biznes"],
    consent: "Pranoj që Nuts.bid të përdorë këto të dhëna për t’iu përgjigjur kërkesës sime.", submit: "Dërgo kërkesën", sending: "Po dërgohet…", success: "Kërkesa u mor. Do t’ju përgjigjemi me email.", error: "Dërgimi dështoi. Na shkruani te hello@nuts.bid."
  },
  cookie: {text: "Lejoni Google Analytics?", accept: "Lejo", decline: "Refuzo", settings: "Cilësimet e statistikave"},
  privacyLink: "Privatësia", replay: "Riluaj ketrin", games: "Laboratori i lojërave", back: "Kthehu te Nuts.bid",
  privacy: {
    title: "Politika e privatësisë", updated: "22 dhjetor 2026",
    intro: "Këtu shpjegohet si i trajton Nuts.bid të dhënat tuaja. Për pyetje shkruani te hello@nuts.bid.",
    sections: [
      ["Kërkesat", "Të dhënat e formularit i përdorim për të shqyrtuar dhe për t’iu përgjigjur kërkesës. Mos dërgoni materiale konfidenciale, lidhje private apo kredenciale."],
      ["Statistikat", "Google Analytics 4 ngarkohet vetëm me pëlqimin tuaj. Regjistrojmë veprime si lloji i kërkesës. Nuk dërgojmë emra, email ose përmbajtjen e kërkesës. Shfletuesi ruan zgjedhjen tuaj dhe nëse e keni parë animacionin e ketrit."],
      ["Ruajtja dhe marrësit", "Cloudflare shërben faqen dhe drejton postën. Google ofron kutinë postare dhe statistikat me pëlqimin tuaj. Kërkesat ruhen sa nevojitet për bisedën e biznesit dhe detyrimet ligjore përkatëse."],
      ["Zgjedhjet tuaja", "Mund ta përdorni faqen pa statistika dhe të ndryshoni zgjedhjen në fund të saj. Për qasje, korrigjim ose fshirje, shkruani te hello@nuts.bid."]
    ]
  }
};

// Creative editions keep the negotiation example, privacy notice and legal consent
// in plain English (Russian for /cu/). They are never search landing pages.
function edition(base, code, htmlLang, label, name, copy) {
  const {titles, labels, results, actions, ...rest} = copy;
  const topics = base.topics.map((topic, i) => ({
    ...topic, label:labels[i], title:titles[i][0], body:titles[i][1], result:results[i],
    actions:topic.actions.map(([key]) => [key,actions[projects.indexOf(key)]])
  }));
  return {...base, ...rest, code, htmlLang, label, name, route:"/"+code+"/", indexable:false,
    title: "Nuts.bid — " + name, topics, form:{...base.form,projects:actions,submit:copy.contact}};
}

const cu = edition(ru, "cu", "cu", "OCS", "Словѣньскъ", {
  note:"Вольная стилизация. Пример и условия на русском языке.",
  category:"Посольство игръ", headline:["Сводимъ","творьцевъ","игръ воедино"],
  intro:"Единъ хранитъ писаниѧ игры, другыи ищетъ мастеровъ. Помагаемъ имъ обрѣсти другъ друга и условитися о дѣлѣ.",
  nav:["Дѣла наша","Примѣръ","О насъ"], contact:"Начати бесѣду", explore:"Виждь примѣръ",services:"Чего ищеши?",
  labels:["Писаниѧ","Мастера","Изданіе","Новое дѣло"],
  titles:[["О писаніи игры","Испытуемъ, что въ хранилищи есть, кому принадлежитъ и кому на пользу будетъ."],["О дружинѣ мастеровъ","Ищемъ творьцевъ, уже сотворившихъ игры подобныя."],["Объ изданіи игры","Ищемъ издателѧ и вѣдаемъ, въ коихъ земляхъ игру явити подобаетъ."],["О началѣ дѣла","Собираемъ первыхъ мастеровъ и замышляемъ испытаніе."]],
  results:["Опись и образецъ съ воли владѣльца.","Имена, цѣна и срокъ перваго испытаніѧ.","Сравненіе условій и правъ.","Замыселъ и смѣта на девѧносто дній."],
  actions:["Ищу писаніѧ","Храню писаніѧ","Ищу дружину","Ищу издателѧ","Начинаю дѣло"], outcome:"Плодъ труда", contactTitle:"Рцы намъ о дѣлѣ."
});

const la = edition(en,"la","la","LA","Latine",{
  note:"Latine libere redditum. Exempla et condiciones Anglice leguntur.",
  category:"Procuratores ludorum", headline:["Pacta","ludorum","iungimus"],
  intro:"Conditores ludorum et socios convenire facimus, ut codices ad usum concedant, artifices inveniant atque novas societates condant.",
  nav:["Munera","Exemplum","De nobis"],contact:"Colloquamur",explore:"Vide exemplum",services:"Quid quaeris?",
  labels:["Codices","Artifices","Iura","Societates"],
  titles:[["Codices ad usum concedere","Quaerimus quid in tabulario supersit, cuius sit et ad quem usum petatur."],["Artifices reperire","Quaerimus qui ludos similes iam ediderint et operi vacent."],["Editorem invenire","Quae iura apud quas gentes concedi possint exploramus, tum editores adimus."],["Societatem condere","Una ducem eligimus et primum operis experimentum paramus."]],
  results:["Index rerum cum exemplo a domino probato.","Nomina, pretia et condiciones primi operis.","Collatio pactorum et iurium quae retines.","Consilium et impensae nonaginta dierum."],
  actions:["Codicem quaero","Tabularium habeo","Artifices quaero","Editorem quaero","Societatem condo"], outcome:"Fructus", contactTitle:"De quo agamus?"
});

const elf = edition(en,"elf","qaa-x-nuts-elf","ELF","Veyrûn",{
  note:"Veyrûn · An original fantasy edition with the example and terms in English.",
  category:"Vaela ar vey",headline:["Vaela kin","ar pacta","seyra"],
  intro:"Sen binds game-forgers to kin who seek their code, guilds to publishers and first founders to their next venture.",
  nav:["Vaela","Seyra","Orin"],contact:"Vae al sen",explore:"See the tale",services:"Nae vaela?",
  labels:["Code scrolls","Guilds","Rights","New ventures"],
  titles:[["Share the code scrolls","We trace the owner and the purpose before opening the vault."],["Find a guild","We look for game-forgers who have shipped a title like yours."],["Find a herald","We seek a publisher in the lands where your rights are free."],["Gather a new guild","We choose a leader and the first trial together."]],
  results:["A record of the archive and a sample plan for its keeper.","A list of guilds, prices and terms for the first trial.","A comparison of offers and rights retained.","A guild roster and a budget for ninety days."],
  actions:["Seek code","Offer scrolls","Seek a guild","Seek a herald","Found a guild"],outcome:"Orin",contactTitle:"Tell us your tale."
});

const nut = edition(en,"nut","qaa-x-nuttish","NUT","Nuttish",{
  note:"Nuttish · Our house language. Example and terms in plain English.",
  category:"Nut-crew for games",headline:["Good nuts.","Smart bids.","Deal-cha?"],
  intro:"Your code stash, our sniff-check. We find buyers for game archives, match publishers with a nut-crew and help founders test the next big idea.",
  nav:["Wot we kraka","One tale","Old shells"],contact:"Toss the brief",explore:"See the deal",services:"Wot you need-cha?",
  labels:["Code stash","Nut-crews","Game rights","New shells"],
  titles:[["Open the code stash","We sniff-check the archive, ask who owns it and find out what a buyer needs."],["Pick a nut-crew","We check real games shipped and who is free for your next one."],["Find a publisher","We check game rights by territory and compare offers."],["Grow a new shell","Pick the lead, plan the test and check the coin pile together."]],
  results:["The stash list, exclusions and a sample plan for owner paw-check.","Crews, bids and first-playable terms.","What you earn and what you keep.","A founding crew plan and a 90-day coin pile."],
  actions:["Need code","Got a stash","Need a crew","Need a publisher","Grow a venture"],outcome:"Wot you get",contactTitle:"Toss the brief.",replay:"Summon tail-zoom"
});

export const locales = {en, ru, sq, cu, la, elf, nut};
