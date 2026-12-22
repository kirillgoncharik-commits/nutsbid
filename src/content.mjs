// Indexed editions. Projects use the same internal keys in every language.
export const localeOrder = ["en", "de", "es", "fr", "pt-br", "ru", "zh", "ja", "ko"];
export const projects = ["source", "license", "studio", "publishing", "venture"];

const en = {
  code: "en", htmlLang: "en", route: "/", label: "EN", name: "English", indexable: true,
  title: "Nuts.bid — Game licensing, studio partnerships & new ventures",
  description: "An independent games agency for AI labs, studios, publishers and founders. License game source code, find a development or publishing partner, or launch a new venture.",
  nav: ["What we do", "Example", "About us"], menu: "Menu", languages: "Language", skip: "Skip to content",
  category: "Independent games agency", headline: ["We put", "game deals", "together"],
  intro: "We help you license game code, find a studio or publisher, or start a games business. Before we talk price, we ask what you want to keep.",
  contact: "Discuss a deal", explore: "See an example", services: "What do you need?",
  topics: [
    {
      id: "code", label: "Code licensing", title: "License game code",
      body: "For AI labs, we source projects by engine, language and commit history. For studios, we find buyers for code and development records.",
      result: "A shortlist of partners, an inventory and proposed license terms. The owner approves any sample we share.",
      actions: [["source", "I need game code"], ["license", "I own an archive"]]
    },
    {
      id: "studio", label: "Studio search", title: "Find a studio to build your game",
      body: "A studio has a hit in your genre. We find out which people behind it will actually work on your game.",
      result: "Comparable bids, named leads and acceptance criteria for the first playable build.",
      actions: [["studio", "Find a studio"]]
    },
    {
      id: "rights", label: "Publishing & IP", title: "Negotiate a publishing deal",
      body: "We find publishers and calculate what you keep once they recover their advance and marketing costs.",
      result: "Offers compared by net proceeds, launch dates and exclusivity in each market and on each platform.",
      actions: [["publishing", "Discuss a title"]]
    },
    {
      id: "venture", label: "New ventures", title: "Start a games business",
      body: "We look for a paying customer, choose a lead with you and agree on what the pilot needs to prove.",
      result: "A founding team plan, a 90-day budget and criteria for investing more or walking away.",
      actions: [["venture", "Plan a venture"]]
    }
  ],
  outcome: "What you get", example: "Illustrative brief", question: ["The game shut down.", "What about the sequel?"],
  story: "An AI lab asks for the entire repository. The studio wants to earn money from its archive and reuse the code in a sequel.",
  paths: [
    ["What does the lab need?", "The lab wants to see if a model can fix a bug. A player disconnects just as they collect a reward. When they sign back in, they get it again."],
    ["What goes into the sample?", "With the studio’s approval, we take the code before the fix, a test for duplicate rewards and the original patch for comparison. We remove player data and third-party assets."],
    ["What would we negotiate?", "A nonexclusive license for model evaluation. Training would need a separate agreement. The studio keeps the right to reuse its code in the sequel."]
  ],
  process: "How we work", promise: "A good deal leaves you with options.",
  steps: [
    ["Which rights do you keep?", "If you want to self-publish on consoles next year, we’ll ask the publisher for a PC-only deal."],
    ["Who makes the call?", "If the producer is accountable for the release date, we check that they can change the team and decide how to spend the budget."],
    ["When should you walk away?", "We agree on what you won’t give up. If every offer crosses that line, we’ll tell you to wait."]
  ],
  about: "Who leads your deal", founder: "Kirill Goncharik",
  bio: "I’ve worked in games since 2008. I led a team at Nival, helped move Arkadium games from Flash to HTML5 and co-founded Nord Beaver, where we grew to 80 people.",
  mission: "My favorite part is hearing that you’re making a second game together. And this time you worked out the deal without me.",
  contactTitle: "What do you want from this deal?", contactText: "What do you have, what do you want to achieve and what won’t you risk? I represent one side of each deal. We agree on fees before I start the search.",
  warning: "A few lines will do. Keep code, private links and confidential documents out of this form.",
  form: {
    name: "Name", email: "Work email", company: "Company or studio", project: "I want to", details: "What would a good deal look like?", budget: "Deal size or budget", timeline: "Decision date", optional: "optional", select: "Choose a goal", min: "20 characters minimum",
    projects: ["Source game code or data", "License out a game archive", "Find a development studio", "Find a publisher or IP partner", "Build a venture"],
    hints: [
      "We need C++ projects with bug-fix histories to evaluate a model.",
      "We shut down an online game. We want to license the code and keep the sequel rights.",
      "We have a budget and need a studio that has shipped a co-op RPG on consoles.",
      "We need a publisher in Korea and want to keep all other territories.",
      "We want to turn our server tech into a product and find a first paying customer."
    ],
    consent: "Nuts.bid may use these details to respond to my inquiry.", submit: "Send brief", sending: "Sending…", success: "Brief received. We’ll reply by email.", error: "Your brief could not be sent. Please email hello@nuts.bid."
  },
  cookie: {text: "Allow Google Analytics?", accept: "Allow", decline: "Decline", settings: "Analytics settings"},
  privacyLink: "Privacy", replay: "Replay squirrel", back: "Back to Nuts.bid",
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
  nav: ["Направления", "Пример сделки", "Об агентстве"], menu: "Меню", languages: "Язык", skip: "К содержанию",
  category: "Независимое игровое агентство", headline: ["Собираем", "сделки", "в геймдеве"],
  intro: "Помогаем лицензировать код игр, найти студию или издателя, запустить игровой бизнес. Прежде чем говорить о цене, спрашиваем, что вы хотите оставить за собой.",
  contact: "Обсудить сделку", explore: "Посмотреть пример", services: "Какая у вас задача?",
  topics: [
    {
      id: "code", label: "Исходный код", title: "Лицензировать код игры",
      body: "Для ИИ-лабораторий подбираем проекты по движку, языку и истории изменений. Для студий ищем покупателей лицензий.",
      result: "Список партнёров, опись архива и проект условий лицензии. Образцы показываем только с согласия владельца.",
      actions: [["source", "Мне нужен код"], ["license", "У меня есть архив"]]
    },
    {
      id: "studio", label: "Поиск студии", title: "Найти студию для разработки игры",
      body: "У студии в портфолио есть хит в вашем жанре. Выясняем, кто из его авторов будет работать над вашей игрой.",
      result: "Сравнение смет, имена руководителей и критерии приёмки первой играбельной версии.",
      actions: [["studio", "Подобрать студию"]]
    },
    {
      id: "rights", label: "Издание и права", title: "Договориться с издателем",
      body: "Ищем издателя и считаем, сколько вы получите после того, как он вернёт аванс и затраты на маркетинг из выручки игры.",
      result: "Сравнение предложений по доходу студии, срокам запуска и эксклюзивности в каждом регионе и на каждой платформе.",
      actions: [["publishing", "Обсудить игру"]]
    },
    {
      id: "venture", label: "Новый бизнес", title: "Запустить игровой бизнес",
      body: "Ищем первого платящего клиента. Вместе выбираем руководителя и решаем, что должен доказать пилот.",
      result: "Состав команды, бюджет на 90 дней и условия, при которых продолжаем проект или закрываем его.",
      actions: [["venture", "Спланировать запуск"]]
    }
  ],
  outcome: "Что вы получите", example: "Пример задачи", question: ["Игру закрыли.", "А как же сиквел?"],
  story: "Представим, что ИИ-лаборатория просит весь репозиторий. Студия хочет заработать на архиве и использовать тот же код в продолжении.",
  paths: [
    ["Зачем лаборатории код?", "Она проверяет, справится ли модель с таким багом. Игрок получает награду, связь обрывается. После повторного входа награду выдают ещё раз."],
    ["Что покажем на пробу?", "С согласия студии берём код до исправления, тест на повторную выдачу и саму правку для сверки. Исключаем данные игроков и чужие материалы."],
    ["О чём договариваемся?", "Предлагаем неисключительную лицензию для оценки модели. Обучение обсуждаем отдельно. Студия сохраняет право использовать код в сиквеле."]
  ],
  process: "Как мы работаем", promise: "Хорошая сделка оставляет вам выбор.",
  steps: [
    ["Какие права сохранить?", "Хотите через год сами выпустить игру на консолях? Тогда с издателем обсудим только права на ПК-версию."],
    ["Кто принимает решения?", "Если продюсер отвечает за дату релиза, выясняем, может ли он менять состав команды и распоряжаться бюджетом."],
    ["Когда лучше отказаться?", "Заранее определяем, чем вы не готовы поступиться. Если этого требуют все покупатели, посоветуем подождать."]
  ],
  about: "Кто ведёт сделку", founder: "Кирилл Гончарик",
  bio: "Я в играх с 2008 года. Руководил командой в Nival, участвовал в переходе Arkadium с Flash на HTML5. Вместе с партнёрами вырастил Nord Beaver до 80 человек.",
  mission: "Больше всего я люблю узнавать, что вы вместе делаете уже вторую игру. И на этот раз договорились без меня.",
  contactTitle: "Зачем вам эта сделка?", contactText: "Что у вас есть, чего хотите добиться и чем не готовы рисковать? Я представляю одну сторону сделки. Гонорар согласуем до начала поиска.",
  warning: "Достаточно пары строк. Не присылайте код, закрытые ссылки и конфиденциальные документы.",
  form: {
    name: "Имя", email: "Рабочая почта", company: "Компания или студия", project: "Задача", details: "Какой результат вы хотите получить?", budget: "Сумма сделки или бюджет", timeline: "Срок принятия решения", optional: "необязательно", select: "Выберите задачу", min: "Минимум 20 символов",
    projects: ["Получить исходный код или данные", "Выдать лицензию на архив игры", "Выбрать студию разработки", "Найти издателя или партнёра по правам", "Запустить игровой бизнес"],
    hints: [
      "Ищем проекты на C++ с историей исправлений для оценки модели.",
      "Закрыли онлайн-игру. Хотим лицензировать код и сохранить права на продолжение.",
      "Ищем студию, которая выпустила кооперативную RPG на консолях. Бюджет утверждён.",
      "Ищем издателя в Корее. Права на остальные рынки оставим себе.",
      "Хотим превратить серверную технологию в продукт. Ищем первого платящего клиента."
    ],
    consent: "Разрешаю Nuts.bid использовать эти данные для ответа на запрос.", submit: "Отправить запрос", sending: "Отправляем…", success: "Запрос получен. Ответим по почте.", error: "Не удалось отправить запрос. Напишите на hello@nuts.bid."
  },
  cookie: {text: "Разрешить Google Analytics?", accept: "Разрешить", decline: "Отклонить", settings: "Настройки аналитики"},
  privacyLink: "Конфиденциальность", replay: "Повторить забег белки", back: "Назад на Nuts.bid",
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

// Each translation supplies the full page, including form, consent and privacy.
// Stable project keys are shared by the mail handler and consented analytics.
function translated({locale, meta, nav, hero, topics, example, paths, method, steps, team, contact, fields, choices, hints, messages, cookie, legal, sections}) {
  const [code,htmlLang,label,name]=locale;
  const [title,description]=meta;
  const [category,headline,intro,cta,explore,services,outcome]=hero;
  const [notice,q1,q2,story]=example;
  const [person,bio,mission]=team;
  const [contactTitle,contactText,warning]=contact;
  const [fullName,email,company,project,details,budget,timeline,optional,select,min]=fields;
  const [consent,submit,sending,success,error]=messages;
  const [text,accept,decline,settings]=cookie;
  const [privacyLink,back,replay,policy,updated,opening]=legal;
  return {
    code,htmlLang,label,name,route:"/"+code+"/",indexable:true,title,description,
    nav:nav.slice(0,3),menu:nav[3],skip:nav[4],languages:nav[5],category,headline,intro,contact:cta,explore,services,outcome,
    topics: topics.map(([label,title,body,result,...links],i)=>({
      id:en.topics[i].id,label,title,body,result,actions:en.topics[i].actions.map(([key],n)=>[key,links[n]])
    })),
    example:notice,question:[q1,q2],story,paths,
    process:method[0],promise:method[1],steps,about:person,founder:"Kirill Goncharik",bio,mission,
    contactTitle,contactText,warning,
    form:{name:fullName,email,company,project,details,budget,timeline,optional,select,min,projects:choices,hints,consent,submit,sending,success,error},
    cookie:{text,accept,decline,settings},privacyLink,back,replay,privacy:{title:policy,updated,intro:opening,sections}
  };
}

const zh = translated({
  locale:["zh","zh-Hans","ZH","简体中文"],
  meta:["Nuts.bid — 游戏授权、研发合作与创业","独立游戏商务代理机构。为 AI 实验室寻找游戏源代码，协助工作室授权开发档案、为发行商寻找研发团队，并与创始人共同创办游戏公司。"],
  nav:["业务范围","合作示例","关于我们","菜单","跳至正文","语言"],
  hero:["独立游戏商务代理机构",["促成游戏","商业合作"],"我们为游戏源码寻找买家，为项目匹配开发团队和发行商。谈价格前，我们先问您希望保留哪些权利。","洽谈合作","查看示例","您需要什么帮助？","交付成果"],
  topics:[
    ["源码授权","授权或获取游戏源码","我们按 AI 实验室的测试需求筛选游戏项目，也为工作室的源码和开发记录寻找买家。","候选合作方名单、资料清单和许可条款草案。样本经您同意后才会提供给对方。","我需要源码","我有开发档案"],
    ["寻找工作室","为游戏寻找开发团队","一家工作室做过同类爆款。我们会核实，当时的主创中有哪些人会实际参与您的项目。","可直接对比的报价、项目负责人名单和首个可玩版本的验收标准。","寻找工作室"],
    ["发行与 IP","与发行商谈合作","我们寻找发行商，算清对方收回预付款和营销费用后，工作室能分到多少钱。","按市场和平台对比各家的收益分配、上线日期和独家发行条件。","洽谈游戏发行"],
    ["创办公司","创办游戏公司","我们寻找第一位愿意付费的客户，和您一起选定负责人，明确试点要验证的问题。","团队配置、90 天预算，以及决定继续投入或叫停项目的标准。","规划新业务"]
  ],
  example:["情景示例","游戏停运了。","续作怎么办？","假设一家 AI 实验室想拿到完整的代码库。工作室希望靠开发档案获得收入，也想在续作中复用这些代码。"],
  paths:[
    ["实验室想验证什么？","模型能否修复这样的漏洞？玩家领取奖励时掉线，重新登录后又领到了一份奖励。"],
    ["样本里放什么？","经工作室同意，我们选取修复前的代码、检测重复发奖的测试用例和供比对的原始补丁。玩家数据和第三方素材均不包含在内。"],
    ["授权范围怎么定？","我们建议采用非独占许可，仅限模型评测。模型训练另行协商。工作室保留在续作中复用代码的权利。"]
  ],
  method:["合作方式","好的合作，让您签约后仍有选择。"],
  steps:[["保留哪些权利？","如果您打算明年自行发行主机版，我们就只和发行商谈 PC 版的发行权。"],["谁能拍板？","如果制作人对上线日期负责，我们就要先确认，制作人能否调配团队和支配预算。"],["什么时候该拒绝？","先谈清楚您不能让步的条件。如果所有报价都越过了这条线，我们会建议您再等等。"]],
  team:["项目负责人","我从 2008 年开始在游戏行业工作，曾在 Nival 带领团队，参与 Arkadium 从 Flash 到 HTML5 的迁移。我和伙伴们共同创办了 Nord Beaver，团队发展到 80 人。","最让我开心的消息，是听说你们已经在一起做第二款游戏了。而这一次，你们自己就谈成了合作。"],
  contact:["您想通过这次合作实现什么？","您手里有哪些资源？目标是什么？哪些风险不能接受？每笔交易我只代表一方，开始寻找合作伙伴前就商定费用。","简单介绍即可，请勿发送源码、私密链接或保密文件。"],
  fields:["姓名","工作邮箱","公司或工作室","合作目标","您希望达成什么结果？","交易金额或预算","决策日期","选填","选择目标","至少 20 个字符"],
  choices:["获取游戏源码或数据","对外授权游戏开发档案","寻找研发工作室","寻找发行商或 IP 合作方","创办游戏公司"],
  hints:[
    "我们需要有缺陷修复记录的 C++ 项目来评测模型。",
    "网游已经停运。我们希望授权源码，同时保留开发续作的权利。",
    "预算已批，希望寻找有主机合作 RPG 上线经验的团队。",
    "我们想找一家韩国发行商，其他市场的权利由我们保留。",
    "我们打算将服务器技术做成产品，正在寻找第一位付费客户。"
  ],
  messages:["我同意 Nuts.bid 使用这些信息回复我的咨询。","提交需求","正在发送…","已收到您的需求。我们将通过邮件回复。","发送失败。请发邮件至 hello@nuts.bid。"],
  cookie:["允许使用 Google Analytics 吗？","允许","拒绝","分析设置"],
  legal:["隐私政策","返回 Nuts.bid","重播松鼠动画","隐私政策","2026 年 12 月 22 日","此页说明 Nuts.bid 如何处理信息。有关数据的问题，请联系 hello@nuts.bid。"],
  sections:[["商务咨询","我们使用您提交的信息来评估和回复咨询。请勿发送登录凭证、机密游戏数据或私密链接。"],["网站分析","仅在您同意后加载 Google Analytics 4。我们记录咨询类别等操作，绝不向分析工具发送姓名、邮箱或需求正文。浏览器会保存您的分析偏好和松鼠动画的播放状态。"],["服务提供商与保存期限","Cloudflare 托管网站并转发咨询邮件。Google 提供收件邮箱和可选的网站分析。信息仅在商务沟通及履行相关法律义务所需的期限内保存。"],["您的选择","您可以拒绝分析并继续使用网站，也可在页脚更改设置。如需访问、更正或删除数据，请联系 hello@nuts.bid。"]]
});

const ko = translated({
  locale:["ko","ko","KO","한국어"],
  meta:["Nuts.bid — 게임 라이선스, 개발 파트너 및 창업","게임 소스 코드와 개발 자료의 라이선스 계약, 개발사와 퍼블리셔 선정, 신규 사업 출범을 지원하는 독립 게임 에이전시입니다."],
  nav:["주요 업무","거래 예시","회사 소개","메뉴","본문 바로가기","언어"],
  hero:["독립 게임 에이전시",["게임 업계의","거래를","성사시킵니다"],"게임 소스 코드 구매자와 개발 스튜디오, 퍼블리셔를 찾습니다. 가격을 논의하기 전에 어떤 권리를 남겨 두고 싶은지 먼저 묻습니다.","거래 상담","사례 보기","어떤 도움이 필요하신가요?","제공하는 결과물"],
  topics:[
    ["코드 라이선스","게임 소스 코드 라이선스 계약","AI 연구소에는 평가 목적에 맞는 프로젝트를, 스튜디오에는 코드와 개발 기록을 구매할 파트너를 찾습니다.","파트너 후보 명단과 자료 목록, 라이선스 조건 초안을 드립니다. 샘플은 사전 동의를 받아 공유합니다.","코드를 찾고 있습니다","자료를 보유하고 있습니다"],
    ["개발사 선정","게임 개발을 맡길 스튜디오 찾기","같은 장르에서 흥행작을 낸 스튜디오라면 그 작품을 만든 사람 중 누가 이번 프로젝트에 참여할지 확인합니다.","동일한 기준으로 정리한 견적, 책임자 명단, 첫 플레이 가능 빌드의 검수 기준을 드립니다.","개발사 찾기"],
    ["퍼블리싱 및 IP","퍼블리셔와 계약 조건 협상","퍼블리셔를 찾고 선급금과 마케팅 비용을 회수한 뒤 스튜디오에 얼마나 돌아오는지 계산합니다.","지역과 플랫폼별 수익, 출시 일정, 독점 조건을 비교해 드립니다.","게임 상담"],
    ["신규 사업","게임 사업 시작하기","첫 유료 고객을 찾습니다. 함께 사업 책임자를 정하고 시범 사업으로 무엇을 검증할지 결정합니다.","팀 구성안과 90일 예산, 추가 투자 또는 중단을 결정할 기준을 정리합니다.","사업 계획 상담"]
  ],
  example:["가상 사례","서비스는 끝났습니다.","후속작은요?","한 AI 연구소가 코드 저장소 전체를 요청합니다. 스튜디오는 개발 자료로 수익을 내고 후속작에도 같은 코드를 쓰고 싶습니다."],
  paths:[["연구소가 확인하려는 것은?","모델이 버그를 고칠 수 있는지 평가하려고 합니다. 예를 들어 플레이어가 보상을 받을 때 접속이 끊기면 다시 로그인한 뒤 같은 보상을 한 번 더 받습니다."],["샘플에 무엇을 담을까?","스튜디오의 허락을 받아 수정 전 코드와 중복 지급을 감지하는 테스트, 비교용 패치를 준비합니다. 플레이어 정보와 제3자 자료는 제외합니다."],["어떤 조건을 제안할까?","모델 평가에 한정한 비독점 라이선스를 제안합니다. 학습 용도는 별도로 협상하고 후속작에 코드를 쓸 권리는 스튜디오가 보유합니다."]],
  method:["협상 방식","좋은 계약은 선택의 여지를 남깁니다."],
  steps:[["어떤 권리를 남길까요?","내년에 콘솔 버전을 직접 출시할 계획이라면 퍼블리셔와 PC 버전 판권만 협상합니다."],["누가 결정할까요?","프로듀서가 출시 일정을 책임진다면 팀 구성과 예산 집행을 결정할 권한도 있는지 먼저 확인합니다."],["언제 거절할까요?","포기할 수 없는 조건을 먼저 정합니다. 어떤 제안도 그 조건을 충족하지 못한다면 기다리는 편이 낫다고 말씀드립니다."]],
  team:["거래 책임자","2008년부터 게임 업계에서 일했습니다. Nival에서 팀을 이끌었고 Arkadium의 Flash에서 HTML5로의 전환에 참여했습니다. 공동 창업한 Nord Beaver는 80명 규모로 성장했습니다.","제가 소개한 분들이 벌써 두 번째 게임을 함께 만들고 있다는 소식이 가장 반갑습니다. 이번에는 제 도움 없이 직접 계약까지 마쳤다고 하면 더 기쁩니다."],
  contact:["이번 계약으로 무엇을 이루고 싶으세요?","무엇을 갖고 계신지, 목표가 무엇인지, 꼭 지켜야 할 것은 무엇인지 알려 주세요. 저는 한쪽만 대리합니다. 보수는 파트너를 찾기 전에 합의합니다.","몇 줄이면 충분합니다. 코드, 비공개 링크, 기밀 문서는 보내지 마세요."],
  fields:["이름","업무용 이메일","회사 또는 스튜디오","상담 목적","어떤 결과를 기대하시나요?","거래 규모 또는 예산","결정 예정일","선택","목적 선택","20자 이상"],
  choices:["게임 코드 또는 자료 확보","게임 개발 자료 라이선스 제공","개발 스튜디오 선정","퍼블리셔 또는 IP 파트너 발굴","게임 사업 시작"],
  hints:[
    "모델 평가에 쓸 버그 수정 이력이 있는 C++ 프로젝트를 찾습니다.",
    "온라인 게임 서비스를 종료했습니다. 후속작 권리를 보유하면서 코드 라이선스를 제공하고 싶습니다.",
    "예산은 확보했고 콘솔용 협동 RPG를 출시한 스튜디오를 찾습니다.",
    "한국 퍼블리셔를 찾습니다. 다른 지역의 판권은 보유하고 싶습니다.",
    "서버 기술을 제품화하고 첫 유료 고객을 찾고 싶습니다."
  ],
  messages:["Nuts.bid가 문의에 답하기 위해 이 정보를 사용하는 데 동의합니다.","문의 보내기","전송 중…","문의가 접수되었습니다. 이메일로 답변드리겠습니다.","전송에 실패했습니다. hello@nuts.bid로 연락해 주세요."],
  cookie:["Google Analytics를 허용하시겠습니까?","허용","거부","분석 설정"],
  legal:["개인정보 처리방침","Nuts.bid로 돌아가기","다람쥐 다시 보기","개인정보 처리방침","2026년 12월 22일","Nuts.bid의 정보 처리 방식에 대해 안내합니다. 문의는 hello@nuts.bid로 보내 주세요."],
  sections:[["문의 정보","제출하신 정보는 상담 내용을 검토하고 답변하는 데 사용합니다. 접속 정보나 기밀 자료, 비공개 링크는 보내지 마세요."],["분석","동의한 경우에만 Google Analytics 4를 불러옵니다. 문의 유형 등 사이트 이용 내역을 기록하되 이름, 이메일과 본문은 분석 도구로 보내지 않습니다. 브라우저는 분석 설정과 다람쥐 애니메이션을 본 여부를 저장합니다."],["서비스 제공자와 보유 기간","Cloudflare는 사이트 호스팅과 메일 전달을 맡고 Google은 수신 메일함과 선택적 분석을 제공합니다. 업무상 대화와 관련 법적 의무에 필요한 기간만 정보를 보유합니다."],["선택권","분석을 거부해도 사이트를 이용할 수 있고 하단에서 설정을 바꿀 수 있습니다. 열람, 수정 또는 삭제 요청은 hello@nuts.bid로 보내 주세요."]]
});
const de = translated({
  locale:["de","de","DE","Deutsch"],
  meta:["Nuts.bid — Spielelizenzen, Studiopartner und Gründung","Unabhängige Games-Agentur für Quellcode-Lizenzen, die Suche nach Entwicklungsstudios und Publishern sowie den Aufbau neuer Unternehmen."],
  nav:["Leistungen","Beispiel","Über uns","Menü","Zum Inhalt","Sprache"],
  hero:["Unabhängige Games-Agentur",["Wir bringen","Spieledeals","auf den Weg"],"Wir vermitteln Lizenzen für Spielcode und finden Entwicklungsstudios und Publisher. Vor der Preisfrage klären wir, welche Rechte Sie behalten wollen.","Vorhaben besprechen","Beispiel ansehen","Was haben Sie vor?","Ihr Ergebnis"],
  topics:[
    ["Code lizenzieren","Spielcode lizenzieren","Für KI-Labore suchen wir Projekte, die zu ihrem Forschungsziel passen. Für Studios finden wir Abnehmer für Code und Entwicklungshistorien.","Eine Auswahl an Partnern, ein Verzeichnis der Inhalte und Lizenzvorschläge. Muster zeigen wir nur mit Ihrer Zustimmung.","Ich suche Code","Ich habe ein Archiv"],
    ["Studiosuche","Ein Studio für Ihr Spiel finden","Ein Studio hat einen Hit in Ihrem Genre gelandet. Wir klären, wer aus dem damaligen Team an Ihrem Spiel mitarbeiten wird.","Vergleichbare Angebote, die Namen der Verantwortlichen und Abnahmekriterien für die erste spielbare Version.","Studio finden"],
    ["Publishing & IP","Mit einem Publisher verhandeln","Wir suchen Publisher und berechnen, was Ihnen bleibt, sobald Vorschuss und Marketingkosten eingespielt sind.","Ein Vergleich von Erlösen, Startterminen und Exklusivrechten je Markt und Plattform.","Spiel besprechen"],
    ["Gründung","Ein Spieleunternehmen gründen","Wir suchen den ersten zahlenden Kunden. Gemeinsam wählen wir die Projektleitung aus und legen fest, was der Pilot zeigen soll.","Ein Teamplan, ein Budget für 90 Tage und Kriterien für die Entscheidung, ob Sie weiter investieren.","Gründung planen"]
  ],
  example:["Beispielszenario","Spiel eingestellt.","Und die Fortsetzung?","Ein KI-Labor fragt nach dem gesamten Repository. Das Studio will mit dem Archiv Geld verdienen und den Code für die Fortsetzung nutzen."],
  paths:[["Was will das Labor prüfen?","Kann das Modell einen Fehler beheben? Ein Spieler verliert beim Abholen einer Belohnung die Verbindung. Nach der Anmeldung erhält er sie erneut."],["Was zeigen wir als Muster?","Mit Zustimmung des Studios stellen wir den ursprünglichen Code, einen Test auf doppelte Belohnungen und den Patch zum Vergleich zusammen. Spielerdaten und fremde Inhalte bleiben außen vor."],["Was schlagen wir vor?","Eine nicht exklusive Lizenz zur Bewertung des Modells. Über das Training verhandeln wir gesondert. Das Studio darf den Code für die Fortsetzung verwenden."]],
  method:["So arbeiten wir","Ein guter Vertrag lässt Ihnen die Wahl."],
  steps:[["Welche Rechte bleiben bei Ihnen?","Wollen Sie nächstes Jahr die Konsolenversion selbst veröffentlichen? Dann verhandeln wir mit dem Publisher nur über die PC-Rechte."],["Wer entscheidet?","Ist der Producer für den Starttermin verantwortlich, klären wir vorab, ob er über die Besetzung des Teams und das Budget entscheiden kann."],["Wann lieber absagen?","Sie legen fest, worauf Sie nicht verzichten wollen. Verlangt jedes Angebot genau diesen Verzicht, raten wir Ihnen zu warten."]],
  team:["Ihr Ansprechpartner","Ich bin seit 2008 in der Spielebranche. Bei Nival leitete ich ein Team, bei Arkadium half ich beim Wechsel von Flash auf HTML5. Mit meinen Mitgründern habe ich Nord Beaver auf 80 Personen ausgebaut.","Am meisten freue ich mich, wenn ich höre, dass Sie schon Ihr zweites Spiel zusammen entwickeln. Und sich diesmal ohne mich geeinigt haben."],
  contact:["Was soll der Vertrag ermöglichen?","Was bringen Sie mit? Was wollen Sie erreichen, was auf keinen Fall riskieren? Ich vertrete eine Seite. Mein Honorar vereinbaren wir vor Beginn der Suche.","Ein paar Sätze genügen. Bitte senden Sie keinen Code, keine privaten Links oder vertraulichen Unterlagen."],
  fields:["Name","Geschäftliche E-Mail","Unternehmen oder Studio","Ihr Ziel","Was soll die Vereinbarung leisten?","Volumen oder Budget","Entscheidung bis","optional","Ziel wählen","Mindestens 20 Zeichen"],
  choices:["Spielcode oder Daten beziehen","Ein Spielearchiv lizenzieren lassen","Ein Entwicklungsstudio finden","Publisher oder Lizenzpartner finden","Ein Unternehmen gründen"],
  hints:[
    "Wir suchen C++-Projekte mit dokumentierten Fehlerbehebungen für einen Modelltest.",
    "Unser Onlinespiel ist eingestellt. Wir wollen den Code lizenzieren und die Rechte an der Fortsetzung behalten.",
    "Wir suchen ein Studio mit einem veröffentlichten Koop-Rollenspiel für Konsolen. Das Budget steht.",
    "Wir suchen einen Publisher für Korea und behalten alle anderen Märkte.",
    "Wir wollen unsere Servertechnik vermarkten und suchen den ersten zahlenden Kunden."
  ],
  messages:["Nuts.bid darf diese Angaben zur Beantwortung meiner Anfrage verwenden.","Anfrage senden","Wird gesendet…","Anfrage erhalten. Wir antworten per E-Mail.","Versand fehlgeschlagen. Bitte schreiben Sie an hello@nuts.bid."],
  cookie:["Google Analytics zulassen?","Zulassen","Ablehnen","Analyse-Einstellungen"],
  legal:["Datenschutz","Zurück zu Nuts.bid","Eichhörnchen erneut zeigen","Datenschutzerklärung","22. Dezember 2026","Hier erfahren Sie, wie Nuts.bid Daten verarbeitet. Fragen richten Sie bitte an hello@nuts.bid."],
  sections:[["Anfragen","Wir verwenden Ihre Angaben, um Ihre geschäftliche Anfrage zu prüfen und zu beantworten. Bitte senden Sie keine Zugangsdaten, vertraulichen Spieldaten oder privaten Links."],["Analyse","Wir laden Google Analytics 4 nur mit Ihrer Einwilligung. Wir erfassen etwa die Art der Anfrage. Namen, E-Mail-Adressen und Freitext senden wir nicht an den Analysedienst. Ihr Browser speichert Ihre Auswahl und ob Sie die Animation gesehen haben."],["Anbieter und Speicherdauer","Cloudflare hostet die Website und leitet Anfragen weiter. Google stellt das Postfach und die optionale Analyse bereit. Wir bewahren Anfragen für die Geschäftskorrespondenz und die damit verbundenen gesetzlichen Pflichten auf."],["Ihre Wahl","Sie können die Seite ohne Analyse nutzen und die Einstellung in der Fußzeile ändern. Für Auskunft, Berichtigung oder Löschung schreiben Sie an hello@nuts.bid."]]
});

const es = translated({
  locale:["es","es","ES","Español"],
  meta:["Nuts.bid — Licencias de videojuegos, estudios y nuevos negocios","Agencia independiente de videojuegos. Conseguimos licencias de código fuente, buscamos estudios y editoras y creamos empresas junto a sus fundadores."],
  nav:["Servicios","Ejemplo","Quiénes somos","Menú","Ir al contenido","Idioma"],
  hero:["Agencia independiente de videojuegos",["Cerramos","acuerdos en","videojuegos"],"Negociamos licencias de código y buscamos estudios de desarrollo y editoras. Antes de hablar de precio, te preguntamos qué derechos quieres conservar.","Hablar de un acuerdo","Ver un ejemplo","¿Qué necesitas?","Qué recibes"],
  topics:[
    ["Licencias de código","Licenciar código de videojuegos","Buscamos proyectos que encajen con las pruebas de cada laboratorio de IA. Para los estudios buscamos compradores de código e historiales de desarrollo.","Una selección de socios, un inventario y una propuesta de licencia. Solo mostramos muestras con tu permiso.","Busco código","Tengo un archivo"],
    ["Buscar estudio","Encontrar un estudio para tu juego","El estudio tiene un éxito en tu género. Averiguamos quiénes de los que hicieron ese juego trabajarán en el tuyo.","Presupuestos comparables, nombres de los responsables y criterios para aceptar la primera versión jugable.","Buscar estudio"],
    ["Edición y licencias","Negociar con una editora","Buscamos editoras y calculamos cuánto te quedará cuando recuperen el anticipo y los gastos de marketing.","Una comparativa de ingresos, fechas de lanzamiento y exclusividad por mercado y plataforma.","Hablar de mi juego"],
    ["Nuevos negocios","Crear una empresa de videojuegos","Buscamos al primer cliente dispuesto a pagar. Elegimos contigo a quien liderará el proyecto y definimos qué debe demostrar el piloto.","Un plan de equipo, un presupuesto para 90 días y criterios para decidir si seguir invirtiendo.","Planificar el negocio"]
  ],
  example:["Ejemplo hipotético","El juego cerró.","¿Y la secuela?","Un laboratorio de IA pide el repositorio completo. El estudio quiere sacar partido a su archivo y reutilizar el código en una secuela."],
  paths:[["¿Qué quiere probar el laboratorio?","Si el modelo sabe corregir un error. Un jugador pierde la conexión al recibir una recompensa. Cuando vuelve a entrar, la recibe otra vez."],["¿Qué incluye la muestra?","Con permiso del estudio, reunimos el código original, una prueba que detecta el premio duplicado y el parche de referencia. Excluimos datos de jugadores y material de terceros."],["¿Qué proponemos?","Una licencia no exclusiva para evaluar el modelo. El entrenamiento se negocia aparte. El estudio conserva el derecho a reutilizar el código en la secuela."]],
  method:["Cómo trabajamos","Un buen acuerdo te deja elegir."],
  steps:[["¿Qué derechos conservas?","Si el año que viene quieres publicar por tu cuenta en consolas, negociaremos con la editora solo los derechos de PC."],["¿Quién decide?","Si el productor responde por la fecha de lanzamiento, comprobamos que pueda cambiar el equipo y decidir cómo gastar el presupuesto."],["¿Cuándo conviene decir que no?","Acordamos qué no estás dispuesto a ceder. Si todas las ofertas te exigen cederlo, te diremos que es mejor esperar."]],
  team:["Quién dirige la negociación","Trabajo en videojuegos desde 2008. Dirigí un equipo en Nival y participé en la transición de Flash a HTML5 en Arkadium. Cofundé Nord Beaver, donde llegamos a ser 80 personas.","Lo que más me gusta es enterarme de que ya están haciendo un segundo juego juntos. Y que esta vez llegaron a un acuerdo sin mí."],
  contact:["¿Qué buscas con este acuerdo?","¿Qué tienes, qué quieres conseguir y qué no quieres arriesgar? Represento a una sola parte. Acordamos mis honorarios antes de iniciar la búsqueda.","Bastan unas líneas. No envíes código, enlaces privados ni documentos confidenciales."],
  fields:["Nombre","Correo profesional","Empresa o estudio","Objetivo","¿Qué resultado buscas?","Importe o presupuesto","Fecha de decisión","opcional","Elige un objetivo","Mínimo 20 caracteres"],
  choices:["Obtener código o datos de juegos","Licenciar mi archivo a terceros","Encontrar un estudio de desarrollo","Buscar editora o socio de licencias","Crear una empresa"],
  hints:[
    "Buscamos proyectos en C++ con un historial de correcciones para evaluar un modelo.",
    "Cerramos un juego en línea. Queremos licenciar el código y conservar los derechos de la secuela.",
    "Tenemos presupuesto y buscamos un estudio que haya publicado un RPG cooperativo en consolas.",
    "Necesitamos una editora para Corea. Conservaremos los demás mercados.",
    "Queremos comercializar nuestra tecnología de servidores y buscamos al primer cliente de pago."
  ],
  messages:["Autorizo a Nuts.bid a usar estos datos para responder a mi consulta.","Enviar consulta","Enviando…","Consulta recibida. Te responderemos por correo.","No se ha podido enviar. Escribe a hello@nuts.bid."],
  cookie:["¿Permites Google Analytics?","Permitir","Rechazar","Ajustes de analítica"],
  legal:["Privacidad","Volver a Nuts.bid","Repetir la animación de la ardilla","Política de privacidad","22 de diciembre de 2026","Aquí explicamos cómo trata tus datos Nuts.bid. Para cualquier consulta, escribe a hello@nuts.bid."],
  sections:[["Consultas","Usamos los datos del formulario para evaluar y responder a tu consulta comercial. No incluyas credenciales, datos confidenciales de juegos ni enlaces privados."],["Analítica","Google Analytics 4 solo se carga con tu permiso. Registramos acciones como el tipo de consulta. No enviamos nombres, correos ni el texto de tu solicitud a la herramienta. Tu navegador guarda tus preferencias y si ya has visto la animación."],["Proveedores y conservación","Cloudflare aloja la web y dirige los mensajes. Google proporciona el buzón y la analítica opcional. Conservamos las consultas durante el tiempo necesario para las conversaciones comerciales y las obligaciones legales asociadas."],["Tus opciones","Puedes usar el sitio sin analítica y cambiar tus preferencias al pie de la página. Para acceder a tus datos, corregirlos o eliminarlos, escribe a hello@nuts.bid."]]
});
const ja = translated({
  locale:["ja","ja","JA","日本語"],
  meta:["Nuts.bid — ゲームのライセンス契約、開発会社探し、事業立ち上げ","ゲーム業界の独立系エージェンシー。ソースコードの利用許諾、開発会社やパブリッシャーの選定、新規事業の立ち上げを支援します。"],
  nav:["事業内容","取引の例","私たちについて","メニュー","本文へ","言語"],
  hero:["ゲーム業界の独立系エージェンシー",["ゲームの取引を","形にします"],"ゲームのソースコードの提供先や、開発会社、パブリッシャーを探します。金額の話に入る前に、どの権利を手元に残したいかを伺います。","取引を相談する","事例を見る","どのようなご相談ですか？","ご提供するもの"],
  topics:[
    ["コードの利用許諾","ゲームのソースコードをライセンスする","AI研究機関には評価目的に合うプロジェクトを、スタジオにはコードや開発履歴の提供先を探します。","提携候補の一覧、提供資料の明細、ライセンス条件案をお渡しします。サンプルの共有には事前に許可をいただきます。","コードを探す","開発資料を提供する"],
    ["開発会社の選定","開発を任せるスタジオを探す","同じジャンルでヒット作を出したスタジオなら、その作品を手がけた人のうち誰が今回の開発に参加するのかを確かめます。","同じ基準で比較できる見積もり、責任者の氏名、最初にプレイできるバージョンの検収基準。","開発会社を探す"],
    ["販売・IP 提携","パブリッシャーと交渉する","候補を探し、パブリッシャーが前払金と宣伝費を回収した後のスタジオの取り分を計算します。","地域・プラットフォーム別の収益、発売時期、独占条件の比較表。","作品について相談する"],
    ["新規事業","ゲーム事業を立ち上げる","最初の有料顧客を探します。事業責任者を一緒に選び、試験運用で何を確かめるかを決めます。","チーム構成、90日間の予算、追加投資や撤退を判断する基準。","立ち上げを相談する"]
  ],
  example:["想定事例","サービス終了。","続編はどうする？","あるAI研究機関がリポジトリ全体を求めています。スタジオは開発資料を収益化しながら、続編でもコードを使いたいと考えています。"],
  paths:[["研究機関の目的は？","モデルがバグを直せるかを調べることです。例えば、報酬を受け取った瞬間に接続が切れ、再ログインすると同じ報酬がもう一度もらえるバグです。"],["何をサンプルにする？","スタジオの許可を得て、修正前のコード、報酬の二重付与を検出するテスト、照合用の修正パッチを用意します。プレイヤーの情報や第三者の素材は除きます。"],["どんな条件を提案する？","モデルの評価に限った非独占ライセンスを提案します。学習への利用は別途協議し、続編でコードを使う権利はスタジオに残します。"]],
  method:["交渉の進め方","よい契約は、次の選択肢を残します。"],
  steps:[["どの権利を残すか","来年、家庭用ゲーム機版を自社で発売したいなら、パブリッシャーとはPC版の権利に絞って交渉します。"],["誰が決めるのか","発売日に責任を持つプロデューサーに、人員配置や予算の使い方を決める権限があるかを確認します。"],["いつ断るか","譲れない条件を先に決めます。どの提案もその条件を満たさないなら、今回は見送ることを勧めます。"]],
  team:["担当者","2008年からゲーム業界で働いています。Nivalでチームを率い、ArkadiumではFlashからHTML5への移行に携わりました。仲間と立ち上げたNord Beaverは80人のチームに育ちました。","一番うれしいのは、私が引き合わせた皆さんがもう一緒に2作目を作っていると聞くことです。しかも今度は、私の手を借りずに話をまとめているんです。"],
  contact:["今回の取引で何を実現したいですか？","今あるもの、目標、そして守りたいものを教えてください。私は取引の一方だけを代理します。報酬は相手探しを始める前に決めます。","まずは数行で十分です。コードや非公開リンク、機密資料は送らないでください。"],
  fields:["お名前","勤務先メールアドレス","会社・スタジオ名","ご希望","どのような成果を期待していますか？","取引規模・予算","決定予定日","任意","目的を選択","20 文字以上"],
  choices:["ゲームのコードやデータを探す","開発資料の利用を許諾する","開発会社を探す","パブリッシャーや IP 提携先を探す","新規事業を始める"],
  hints:[
    "モデル評価のため、バグの修正履歴が残っているC++のプロジェクトを探しています。",
    "オンラインゲームの運営を終了しました。続編の権利を残してコードを提供したいです。",
    "予算は確保済みです。家庭用ゲーム機で協力型RPGを発売した実績のある会社を探しています。",
    "韓国でのパブリッシャーを探しています。他地域の権利は自社で持ちたいです。",
    "サーバー技術を製品化し、最初の有料顧客を見つけたいです。"
  ],
  messages:["Nuts.bid がお問い合わせへの回答にこの情報を利用することに同意します。","送信する","送信中…","受け付けました。メールでご連絡します。","送信できませんでした。hello@nuts.bid にご連絡ください。"],
  cookie:["Google Analytics を許可しますか？","許可","拒否","アクセス解析の設定"],
  legal:["プライバシー","Nuts.bid に戻る","リスの動画を再生","プライバシーポリシー","2026 年 12 月 22 日","Nuts.bid の情報の取り扱いについて説明します。お問い合わせ先は hello@nuts.bid です。"],
  sections:[["お問い合わせ","送信された情報を確認と回答に使用します。ログイン情報、ゲームの機密情報や非公開リンクは送らないでください。"],["アクセス解析","同意がある場合のみ Google Analytics 4 を読み込みます。相談の種類などを記録しますが、氏名、メールアドレス、相談本文は解析サービスに送信しません。ブラウザは解析の設定とアニメーションの表示履歴を保存します。"],["提供事業者と保存期間","Cloudflare がサイトの運用とメールの転送を担当し、Google が受信メールと任意の解析機能を提供します。取引上の連絡と関連する法的義務に必要な期間のみ情報を保存します。"],["お客様の選択","解析を拒否しても利用できます。設定はページ下部で変更できます。開示、訂正、削除は hello@nuts.bid までご連絡ください。"]]
});
const fr = translated({
  locale:["fr","fr","FR","Français"],
  meta:["Nuts.bid — Licences, studios et création d’entreprises de jeux vidéo","Agence indépendante spécialisée dans les licences de code source, les partenariats de développement et d’édition et la création d’entreprises de jeux vidéo."],
  nav:["Services","Exemple","À propos","Menu","Aller au contenu","Langue"],
  hero:["Agence indépendante du jeu vidéo",["Vos accords","dans le","jeu vidéo"],"Nous négocions des licences de code et trouvons des studios et des éditeurs. Avant de parler prix, nous vous demandons quels droits vous voulez garder.","Parler d’un projet","Voir un exemple","Quel est votre objectif ?","Ce que vous obtenez"],
  topics:[
    ["Licences de code","Obtenir ou accorder une licence de code","Nous cherchons des projets adaptés aux tests des laboratoires d’IA. Pour les studios, nous trouvons des acheteurs pour le code et son historique.","Une sélection de partenaires, un inventaire et une proposition de licence. Vous validez chaque échantillon avant envoi.","Je cherche du code","Je détiens des archives"],
    ["Choix du studio","Trouver un studio pour votre jeu","Le studio a signé un succès dans votre genre. Nous vérifions qui, dans l’équipe de ce jeu, travaillera sur le vôtre.","Des devis comparables, les noms des responsables et les critères de validation de la première version jouable.","Chercher un studio"],
    ["Édition et droits","Négocier avec un éditeur","Nous cherchons des éditeurs et calculons ce qui vous revient une fois l’avance et les frais marketing récupérés.","Un comparatif des revenus, des dates de sortie et des exclusivités par territoire et par plateforme.","Parler d’un jeu"],
    ["Création d’entreprise","Créer une entreprise de jeux vidéo","Nous cherchons un premier client prêt à payer. Ensemble, nous choisissons qui dirigera le projet et ce que le pilote doit démontrer.","La composition de l’équipe, un budget sur 90 jours et des critères pour décider de poursuivre ou de s’arrêter.","Préparer le lancement"]
  ],
  example:["Exemple fictif","Le jeu a fermé.","Et la suite ?","Un laboratoire d’IA demande l’intégralité du dépôt. Le studio veut tirer un revenu de ses archives et réutiliser le code dans le prochain opus."],
  paths:[["Que veut tester le laboratoire ?","La capacité du modèle à corriger un bug. Un joueur perd la connexion en recevant une récompense. À la reconnexion, il la reçoit une deuxième fois."],["Que contient l’échantillon ?","Avec l’accord du studio, nous réunissons le code initial, un test qui détecte le doublon et le correctif de référence. Nous excluons les données des joueurs et les contenus tiers."],["Que négocions-nous ?","Une licence non exclusive pour évaluer le modèle. L’entraînement se négocie séparément. Le studio garde le droit de réutiliser le code pour la suite."]],
  method:["Notre méthode","Un bon accord vous laisse le choix."],
  steps:[["Quels droits garder ?","Si vous voulez publier vous-même le jeu sur console dans un an, nous négocions avec l’éditeur les seuls droits sur PC."],["Qui décide ?","Si le producteur répond de la date de sortie, nous vérifions qu’il peut modifier son équipe et décider de l’usage du budget."],["Quand faut-il refuser ?","Vous précisez ce que vous tenez à garder. Si toutes les offres exigent d’y renoncer, nous vous conseillerons d’attendre."]],
  team:["Votre interlocuteur","Je travaille dans le jeu vidéo depuis 2008. J’ai dirigé une équipe chez Nival et participé au passage de Flash à HTML5 chez Arkadium. J’ai cofondé Nord Beaver, où notre équipe a atteint 80 personnes.","Ce que j’aime le plus, c’est apprendre que vous faites déjà un deuxième jeu ensemble. Et que cette fois, vous vous êtes mis d’accord sans moi."],
  contact:["Que doit vous apporter cet accord ?","De quoi disposez-vous ? Que visez-vous ? Que voulez-vous préserver ? Je représente une seule partie. Nous fixons mes honoraires avant la recherche.","Quelques lignes suffisent. Merci de ne pas envoyer de code, de liens privés ou de documents confidentiels."],
  fields:["Nom","E-mail professionnel","Entreprise ou studio","Objectif","Quel résultat visez-vous ?","Montant ou budget","Date de décision","facultatif","Choisir un objectif","20 caractères minimum"],
  choices:["Obtenir du code ou des données de jeu","Concéder une licence sur mes archives","Trouver un studio de développement","Trouver un éditeur ou un licencié","Créer une entreprise"],
  hints:[
    "Nous cherchons des projets C++ avec un historique de correctifs pour évaluer un modèle.",
    "Notre jeu en ligne a fermé. Nous voulons concéder une licence sur le code et garder les droits sur la suite.",
    "Nous avons le budget et cherchons un studio qui a déjà sorti un RPG coopératif sur console.",
    "Nous cherchons un éditeur en Corée et gardons les autres territoires.",
    "Nous voulons vendre notre technologie serveur et trouver un premier client payant."
  ],
  messages:["J’autorise Nuts.bid à utiliser ces informations pour répondre à ma demande.","Envoyer la demande","Envoi…","Demande reçue. Nous répondrons par e-mail.","Échec de l’envoi. Écrivez à hello@nuts.bid."],
  cookie:["Autoriser Google Analytics ?","Autoriser","Refuser","Réglages de mesure d’audience"],
  legal:["Confidentialité","Retour à Nuts.bid","Revoir l’écureuil","Politique de confidentialité","22 décembre 2026","Cette page décrit le traitement de vos informations par Nuts.bid. Pour toute question, écrivez à hello@nuts.bid."],
  sections:[["Demandes","Nous utilisons vos informations pour étudier votre demande et y répondre. Ne partagez aucun identifiant, lien privé ou contenu confidentiel."],["Mesure d’audience","Google Analytics 4 ne se charge qu’avec votre accord. Nous enregistrons des actions telles que le type de demande. Les noms, e-mails et textes libres ne sont pas transmis à cet outil. Votre navigateur mémorise votre choix et l’affichage de l’animation."],["Prestataires et conservation","Cloudflare héberge le site et achemine les demandes. Google fournit la messagerie et la mesure d’audience facultative. Nous conservons les demandes le temps nécessaire aux échanges et aux obligations légales associées."],["Vos choix","Vous pouvez refuser la mesure d’audience et modifier votre choix en bas de page. Pour consulter, rectifier ou supprimer vos données, écrivez à hello@nuts.bid."]]
});

const pt = translated({
  locale:["pt-br","pt-BR","PT","Português (Brasil)"],
  meta:["Nuts.bid — Licenciamento de jogos, estúdios e novos negócios","Agência independente de jogos. Apoiamos o licenciamento de código-fonte, a escolha de estúdios e publicadoras e a criação de empresas de jogos."],
  nav:["Serviços","Exemplo","Quem somos","Menu","Ir para o conteúdo","Idioma"],
  hero:["Agência independente de jogos",["Negociamos","acordos","para jogos"],"Negociamos licenças de código e buscamos estúdios de desenvolvimento e publicadoras. Antes de falar de preço, perguntamos quais direitos você quer manter.","Conversar sobre um projeto","Ver exemplo","O que você procura?","O que você recebe"],
  topics:[
    ["Licenças de código","Licenciar o código de um jogo","Buscamos projetos que atendam aos testes dos laboratórios de IA. Para os estúdios, encontramos compradores para o código e o histórico de desenvolvimento.","Uma seleção de parceiros, um inventário e uma proposta de licença. Você aprova as amostras antes do envio.","Procuro código","Tenho um acervo"],
    ["Busca de estúdio","Escolher um estúdio para o seu jogo","O estúdio lançou um sucesso no seu gênero. Descobrimos quem daquela equipe vai trabalhar no seu jogo.","Orçamentos comparáveis, nomes dos responsáveis e critérios para aprovar a primeira versão jogável.","Buscar estúdio"],
    ["Publicação e IP","Negociar com uma publicadora","Buscamos publicadoras e calculamos quanto sobra para você depois que elas recuperam o adiantamento e os gastos com marketing.","Uma comparação de receitas, datas de lançamento e exclusividade por território e plataforma.","Conversar sobre o jogo"],
    ["Novos negócios","Criar uma empresa de jogos","Buscamos o primeiro cliente disposto a pagar. Escolhemos com você quem vai liderar o projeto e o que o piloto precisa demonstrar.","A composição da equipe, um orçamento para 90 dias e critérios para decidir se vale a pena continuar.","Planejar a empresa"]
  ],
  example:["Exemplo hipotético","O jogo saiu do ar.","E a sequência?","Um laboratório de IA pede o repositório inteiro. O estúdio quer ganhar dinheiro com o acervo e reutilizar o código na sequência."],
  paths:[["O que o laboratório quer testar?","Se o modelo consegue corrigir um bug. Um jogador perde a conexão ao receber uma recompensa. Quando volta, recebe a mesma recompensa outra vez."],["O que entra na amostra?","Com autorização do estúdio, reunimos o código original, um teste que detecta a recompensa em dobro e a correção de referência. Retiramos dados de jogadores e materiais de terceiros."],["O que propomos?","Uma licença não exclusiva para avaliar o modelo. O treinamento exige outra negociação. O estúdio mantém o direito de reutilizar o código na sequência."]],
  method:["Como trabalhamos","Um bom acordo deixa a escolha com você."],
  steps:[["Quais direitos manter?","Se você quer lançar o jogo por conta própria nos consoles no ano que vem, negociamos com a publicadora apenas os direitos para PC."],["Quem decide?","Se o produtor responde pelo prazo de lançamento, verificamos se ele pode mudar a equipe e decidir como usar o orçamento."],["Quando recusar?","Definimos o que você não aceita ceder. Se todas as propostas exigirem essa concessão, vamos recomendar que espere."]],
  team:["Quem conduz a negociação","Trabalho com jogos desde 2008. Liderei uma equipe na Nival e participei da migração de Flash para HTML5 na Arkadium. Fui um dos fundadores da Nord Beaver, onde chegamos a 80 pessoas.","O que mais gosto é de saber que vocês já estão fazendo o segundo jogo juntos. E que, dessa vez, chegaram a um acordo sem mim."],
  contact:["O que você quer com esse acordo?","O que você tem, o que quer alcançar e o que não quer arriscar? Represento um único lado na negociação. Combinamos meus honorários antes de iniciar a busca.","Bastam algumas linhas. Não envie código, links privados ou documentos confidenciais."],
  fields:["Nome","E-mail profissional","Empresa ou estúdio","Objetivo","Que resultado você espera?","Valor ou orçamento","Data da decisão","opcional","Escolha um objetivo","Pelo menos 20 caracteres"],
  choices:["Obter código ou dados de jogos","Licenciar meu acervo a terceiros","Encontrar um estúdio de desenvolvimento","Buscar publicadora ou parceiro de IP","Criar uma empresa"],
  hints:[
    "Procuramos projetos em C++ com histórico de correções para avaliar um modelo.",
    "Encerramos um jogo online. Queremos licenciar o código e manter os direitos da sequência.",
    "Temos verba e buscamos um estúdio que já lançou um RPG cooperativo em consoles.",
    "Procuramos uma publicadora na Coreia. Queremos manter os outros territórios.",
    "Queremos vender nossa tecnologia de servidores e buscar o primeiro cliente pagante."
  ],
  messages:["Autorizo a Nuts.bid a usar esses dados para responder à minha solicitação.","Enviar solicitação","Enviando…","Recebemos a solicitação. Vamos responder por e-mail.","Falha no envio. Escreva para hello@nuts.bid."],
  cookie:["Permitir o Google Analytics?","Permitir","Recusar","Configurar análise"],
  legal:["Privacidade","Voltar à Nuts.bid","Rever o esquilo","Política de privacidade","22 de dezembro de 2026","Esta página explica como a Nuts.bid trata seus dados. Em caso de dúvidas, escreva para hello@nuts.bid."],
  sections:[["Contato","Usamos as informações do formulário para avaliar e responder à sua solicitação. Não envie credenciais, dados confidenciais ou links privados."],["Análise","O Google Analytics 4 só é carregado com seu consentimento. Registramos interações como o tipo de solicitação. Nomes, e-mails e textos do formulário não são enviados à ferramenta. O navegador armazena sua escolha e se você já viu a animação."],["Fornecedores e retenção","A Cloudflare hospeda o site e encaminha as mensagens. O Google fornece a caixa de e-mail e a análise opcional. Guardamos as solicitações pelo tempo necessário à conversa comercial e às obrigações legais relacionadas."],["Suas opções","Você pode recusar a análise e alterar sua escolha no rodapé. Para acessar, corrigir ou excluir dados, escreva para hello@nuts.bid."]]
});

export const locales={en,de,es,fr,"pt-br":pt,ru,zh,ja,ko};

