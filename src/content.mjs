// Indexed editions. Projects use the same internal keys in every language.
export const localeOrder = ["en", "de", "es", "fr", "pt-br", "ru", "zh", "ja", "ko"];
export const projects = ["source", "license", "studio", "publishing", "venture"];

const en = {
  code: "en", htmlLang: "en", route: "/", label: "EN", name: "English", indexable: true,
  title: "Nuts.bid — Game licensing, studio partnerships & new ventures",
  description: "An independent games agency for AI labs, studios, publishers and founders. License game source code, find a development or publishing partner, or launch a new venture.",
  nav: ["What we do", "Example", "About us"], menu: "Menu", languages: "Language", skip: "Skip to content",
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
function translated({locale, meta, nav, hero, topics, example, paths, method, steps, team, contact, fields, choices, messages, cookie, legal, sections}) {
  const [code,htmlLang,label,name]=locale;
  const [title,description]=meta;
  const [category,headline,intro,cta,explore,services,outcome]=hero;
  const [notice,q1,q2,story,pathLink]=example;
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
    example:notice,question:[q1,q2],story,pathLink,
    paths:paths.map(([title,body],i)=>[title,body,en.paths[i][2]]),
    process:method[0],promise:method[1],steps,about:person,founder:"Kirill Goncharik",bio,mission,
    contactTitle,contactText,warning,
    form:{name:fullName,email,company,project,details,budget,timeline,optional,select,min,projects:choices,consent,submit,sending,success,error},
    cookie:{text,accept,decline,settings},privacyLink,back,replay,privacy:{title:policy,updated,intro:opening,sections}
  };
}

const zh = translated({
  locale:["zh","zh-Hans","ZH","简体中文"],
  meta:["Nuts.bid — 游戏授权、研发合作与创业","独立游戏商务代理机构。为 AI 实验室寻找游戏源代码，协助工作室授权开发档案、为发行商寻找研发团队，并与创始人共同创办游戏公司。"],
  nav:["业务范围","合作示例","关于我们","菜单","跳至正文","语言"],
  hero:["独立游戏商务代理机构",["促成游戏","商业合作"],"我们为 AI 实验室寻找可授权的游戏源码，帮工作室对接授权买家，协助发行商挑选研发团队，也与创始人一起创办游戏公司。","洽谈合作","查看示例","您需要什么帮助？","交付成果"],
  topics:[
    ["源码授权","获取或授权游戏源码与数据","实验室需要能与修复提交对应的缺陷记录。工作室可能在已停运游戏的档案中保存了这些信息。我们寻找合作方，核实权属，明确使用范围。","我们为买方筛选项目，为权利人寻找意向买家，并列明授权内容和排除项。展示样本前须取得权利人同意。","我需要源码","我有开发档案"],
    ["寻找工作室","为游戏挑选研发团队","面向已有制作预算的发行商和版权方。我们核实团队在目标品类、平台和引擎上的上线经验，并确认哪些成员能实际参与。","候选名单、可比报价、项目负责人、交付风险和首个可玩版本的验收条件。","寻找工作室"],
    ["发行与 IP","寻找发行商或授权合作方","已发行的游戏可以进入新市场，停运的游戏也可以交给新团队运营。我们按地区和平台梳理可授予的权利，接洽合作方并比较方案。","针对收益分配、独家期限、上线承诺及保留权利的建议。","洽谈游戏发行"],
    ["创办公司","启动游戏创业项目","如果您拥有用户群、技术或 IP，并已准备好验证预算，我们可以一起选择业务负责人，确定首款产品和试点目标。","创始团队方案、90 天试点预算，以及决定是否继续投入的标准。","规划新业务"]
  ],
  example:["情景示例","游戏停运后，","还剩下什么？","一家工作室停止运营一款网络游戏，但仍拥有源码和品牌。合作方式取决于团队想保留哪些权利。","讨论这个方案"],
  paths:[
    ["授权开发档案","AI 实验室想评估编程智能体。可提供精选缺陷报告及相应的修复提交，排除玩家数据和第三方素材。"],
    ["重新上线","发行商想在一个地区重启游戏。将其上线预算和运营方案与要求获得的权利及独家期限进行比较。"],
    ["让技术独立发展","其他工作室可能愿意为多人游戏工具付费。先找一家愿意付费试用的团队，再决定是否成立独立公司。"]
  ],
  method:["合作流程","每笔交易只代表一方。"],
  steps:[["明确委托","接洽前确认委托方、决策人、商业目标和收费方式。"],["核实条件","核查权利、技术要求和预算。由您决定可以向谁展示哪些材料。"],["协商条款","比较报价，与您的法律顾问讨论未决事项，明确交接责任。是否签约由您决定。"]],
  team:["项目负责人","Kirill 自 2008 年起从事游戏行业。他曾在 Nival 带领超过 60 人的产品团队，协助 Arkadium 从 Flash 迁移至 HTML5，并共同创立了团队规模曾达 80 人的 Nord Beaver。","我们帮助游戏创作者从已有成果中获得更多收益，并为下一个项目找到合适的伙伴。"],
  contact:["想谈什么合作？","我们承接授权、整款游戏的研发合作及有预算的试点项目。请告诉我们您的资源、需求和决策人。我们会建议下一步，或说明项目为何不合适。","简要说明即可。请勿提交源码、私密链接或机密文件。"],
  fields:["姓名","工作邮箱","公司或工作室","合作目标","您希望达成什么结果？","交易金额或预算","决策日期","选填","选择目标","至少 20 个字符"],
  choices:["获取游戏源码或数据","对外授权游戏开发档案","寻找研发工作室","寻找发行商或 IP 合作方","创办游戏公司"],
  messages:["我同意 Nuts.bid 使用这些信息回复我的咨询。","提交需求","正在发送…","已收到您的需求。我们将通过邮件回复。","发送失败。请发邮件至 hello@nuts.bid。"],
  cookie:["允许使用 Google Analytics 吗？","允许","拒绝","分析设置"],
  legal:["隐私政策","返回 Nuts.bid","重播松鼠动画","隐私政策","2026 年 12 月 22 日","此页说明 Nuts.bid 如何处理信息。有关数据的问题，请联系 hello@nuts.bid。"],
  sections:[["商务咨询","我们使用您提交的信息来评估和回复咨询。请勿发送登录凭证、机密游戏数据或私密链接。"],["网站分析","仅在您同意后加载 Google Analytics 4。我们记录咨询类别等操作，绝不向分析工具发送姓名、邮箱或需求正文。浏览器会保存您的分析偏好和松鼠动画的播放状态。"],["服务提供商与保存期限","Cloudflare 托管网站并转发咨询邮件。Google 提供收件邮箱和可选的网站分析。信息仅在商务沟通及履行相关法律义务所需的期限内保存。"],["您的选择","您可以拒绝分析并继续使用网站，也可在页脚更改设置。如需访问、更正或删除数据，请联系 hello@nuts.bid。"]]
});

const ko = translated({
  locale:["ko","ko","KO","한국어"],
  meta:["Nuts.bid — 게임 라이선스, 개발 파트너 및 창업","게임 소스 코드와 개발 자료의 라이선스 계약, 개발사와 퍼블리셔 선정, 신규 사업 출범을 지원하는 독립 게임 에이전시입니다."],
  nav:["주요 업무","거래 예시","회사 소개","메뉴","본문 바로가기","언어"],
  hero:["독립 게임 에이전시",["게임 업계의","거래를","성사시킵니다"],"AI 연구소에는 게임 소스 코드를, 스튜디오에는 라이선스 구매자를, 퍼블리셔에는 개발팀을 찾아드립니다. 창업자와 함께 새로운 게임 사업도 시작합니다.","거래 상담","사례 보기","어떤 도움이 필요하신가요?","제공하는 결과물"],
  topics:[
    ["코드 라이선스","게임 코드와 개발 자료의 라이선스 계약","AI 연구소가 찾는 버그 기록과 수정 커밋이 서비스가 종료된 게임의 개발 자료에 남아 있을 수 있습니다. 거래 상대를 찾고 권리 관계와 사용 목적을 확인합니다.","구매자에게는 후보 프로젝트를, 권리자에게는 관심을 보인 구매자를 제안합니다. 제공 범위와 제외 항목을 정리하고 권리자가 승인한 샘플만 공개합니다.","코드를 찾고 있습니다","자료를 보유하고 있습니다"],
    ["개발사 선정","게임 제작을 맡길 스튜디오 찾기","제작 예산이 있는 퍼블리셔와 IP 보유자를 위해 장르, 플랫폼, 엔진별 출시 이력을 검토하고 실제로 투입할 수 있는 인력을 확인합니다.","후보 개발사 목록, 비교 가능한 견적, 책임자, 제작 위험 요소, 첫 플레이 가능 버전의 검수 조건을 드립니다.","개발사 찾기"],
    ["퍼블리싱 및 IP","퍼블리셔 또는 라이선스 파트너 찾기","새 시장에 게임을 출시하거나 운영사를 바꿔 서비스를 재개할 수 있습니다. 지역과 플랫폼별로 허용되는 권리를 정리하고 파트너의 제안을 비교합니다.","수익 배분, 독점 기간, 출시 의무와 보유할 권리에 대한 권고안을 드립니다.","게임 상담"],
    ["신규 사업","게임 사업 시작하기","이용자 기반이나 기술, IP를 보유하고 검증 예산을 확보한 팀과 함께 사업 책임자를 찾고 첫 제품과 시험 목표를 정합니다.","초기 팀 구성안, 90일 시범 사업 예산과 후속 투자 여부를 결정할 기준을 제시합니다.","사업 계획 상담"]
  ],
  example:["가상 사례","서버가 꺼진 뒤","무엇이 남을까요?","한 스튜디오가 온라인 게임의 서비스를 종료했습니다. 코드와 브랜드는 여전히 소유하고 있습니다. 어떤 권리를 지킬지에 따라 거래 방식이 달라집니다.","이 방안 상담하기"],
  paths:[["개발 자료 라이선스","AI 연구소가 코딩 에이전트를 평가하려 합니다. 버그 보고서와 수정 커밋을 짝지어 제공하고 플레이어 정보와 제3자 자료는 제외합니다."],["게임 재출시","퍼블리셔가 특정 지역에서 서비스를 재개하려 합니다. 출시 예산과 운영 계획을 요구하는 권리 및 독점 기간과 비교합니다."],["기술 사업 분리","다른 스튜디오가 멀티플레이 도구를 구매할 수 있습니다. 별도 회사를 세우기 전에 유료 시범 도입에 참여할 팀을 먼저 찾습니다."]],
  method:["진행 방식","한 거래에서 한쪽만 대리합니다."],
  steps:[["목표 합의","상대방에게 연락하기 전에 의뢰인, 의사 결정권자, 사업 목표와 보수를 합의합니다."],["적합성 검토","권리와 기술 요건, 예산을 확인합니다. 어떤 자료를 누구에게 공개할지는 의뢰인이 결정합니다."],["조건 협상","조건을 비교하고 의뢰인의 법률 자문과 쟁점을 정리한 뒤 인계 책임자를 정합니다. 최종 서명은 의뢰인이 결정합니다."]],
  team:["거래 책임자","Kirill은 2008년부터 게임 업계에서 일해 왔습니다. Nival에서 60명 이상의 제품 조직을 이끌고 Arkadium의 Flash에서 HTML5로의 전환을 지원했습니다. 공동 창업한 Nord Beaver의 팀은 최대 80명까지 성장했습니다.","게임 제작자가 기존 성과에서 더 큰 수익을 얻고 다음 프로젝트를 함께할 파트너를 찾도록 돕습니다."],
  contact:["어떤 거래를 원하시나요?","라이선스 계약, 게임 전체 제작을 위한 제휴, 예산이 확보된 시범 사업을 맡습니다. 보유 자원과 목표, 결정권자를 알려주시면 다음 단계를 제안하거나 진행하기 어려운 이유를 설명해 드립니다.","간단한 설명이면 충분합니다. 소스 코드, 비공개 링크와 기밀 자료를 보내지 마세요."],
  fields:["이름","업무용 이메일","회사 또는 스튜디오","상담 목적","어떤 결과를 기대하시나요?","거래 규모 또는 예산","결정 예정일","선택","목적 선택","20자 이상"],
  choices:["게임 코드 또는 자료 확보","게임 개발 자료 라이선스 제공","개발 스튜디오 선정","퍼블리셔 또는 IP 파트너 발굴","게임 사업 시작"],
  messages:["Nuts.bid가 문의에 답하기 위해 이 정보를 사용하는 데 동의합니다.","문의 보내기","전송 중…","문의가 접수되었습니다. 이메일로 답변드리겠습니다.","전송에 실패했습니다. hello@nuts.bid로 연락해 주세요."],
  cookie:["Google Analytics를 허용하시겠습니까?","허용","거부","분석 설정"],
  legal:["개인정보 처리방침","Nuts.bid로 돌아가기","다람쥐 다시 보기","개인정보 처리방침","2026년 12월 22일","Nuts.bid의 정보 처리 방식에 대해 안내합니다. 문의는 hello@nuts.bid로 보내 주세요."],
  sections:[["문의 정보","제출하신 정보는 상담 내용을 검토하고 답변하는 데 사용합니다. 접속 정보나 기밀 자료, 비공개 링크는 보내지 마세요."],["분석","동의한 경우에만 Google Analytics 4를 불러옵니다. 문의 유형 등 사이트 이용 내역을 기록하되 이름, 이메일과 본문은 분석 도구로 보내지 않습니다. 브라우저는 분석 설정과 다람쥐 애니메이션을 본 여부를 저장합니다."],["서비스 제공자와 보유 기간","Cloudflare는 사이트 호스팅과 메일 전달을 맡고 Google은 수신 메일함과 선택적 분석을 제공합니다. 업무상 대화와 관련 법적 의무에 필요한 기간만 정보를 보유합니다."],["선택권","분석을 거부해도 사이트를 이용할 수 있고 하단에서 설정을 바꿀 수 있습니다. 열람, 수정 또는 삭제 요청은 hello@nuts.bid로 보내 주세요."]]
});
const de = translated({
  locale:["de","de","DE","Deutsch"],
  meta:["Nuts.bid — Spielelizenzen, Studiopartner und Gründung","Unabhängige Games-Agentur für Quellcode-Lizenzen, die Suche nach Entwicklungsstudios und Publishern sowie den Aufbau neuer Unternehmen."],
  nav:["Leistungen","Beispiel","Über uns","Menü","Zum Inhalt","Sprache"],
  hero:["Unabhängige Games-Agentur",["Wir bringen","Spieledeals","auf den Weg"],"Wir finden Spielcode für KI-Labore, Lizenznehmer für Studios und Entwicklerteams für Publisher. Mit Gründern bauen wir neue Spieleunternehmen auf.","Vorhaben besprechen","Beispiel ansehen","Was haben Sie vor?","Ihr Ergebnis"],
  topics:[
    ["Code lizenzieren","Quellcode und Entwicklungsdaten lizenzieren","Ein KI-Labor braucht Fehlerberichte mit den zugehörigen Korrekturen im Code. Ein Studio hat beides im Archiv eines eingestellten Spiels. Wir finden die Gegenseite, klären die Rechte und grenzen die Nutzung ein.","Für Käufer wählen wir passende Projekte aus, für Rechteinhaber suchen wir Interessenten. Wir dokumentieren Umfang und Ausschlüsse. Jede Probe bedarf der Freigabe des Rechteinhabers.","Ich suche Code","Ich habe ein Archiv"],
    ["Studiosuche","Ein Studio für die Entwicklung finden","Für Publisher und Rechteinhaber mit Produktionsbudget prüfen wir, welche Spiele die Teams im passenden Genre, auf der Plattform und mit der Engine veröffentlicht haben. Wir klären auch, wer verfügbar ist.","Eine engere Auswahl mit vergleichbaren Angeboten, Verantwortlichen, Risiken und Abnahmekriterien für die erste spielbare Version.","Studio finden"],
    ["Publishing & IP","Einen Publisher oder Lizenznehmer gewinnen","Ein bestehendes Spiel kann einen neuen Markt erreichen. Ein eingestelltes Spiel kann mit einem anderen Betreiber zurückkehren. Wir prüfen Rechte je Region und Plattform, sprechen Partner an und vergleichen Angebote.","Eine Empfehlung zu Vergütung, Exklusivität, Pflichten zum Start und den Rechten, die bei Ihnen bleiben.","Spiel besprechen"],
    ["Gründung","Ein Spieleunternehmen aufbauen","Sie bringen eine Zielgruppe, Technologie oder Rechte und ein Testbudget mit. Gemeinsam suchen wir die Geschäftsleitung, definieren das erste Produkt und legen das Ziel des Pilotprojekts fest.","Ein Plan für das Gründungsteam, ein Budget für 90 Tage und Kriterien für die Entscheidung über die nächste Phase.","Gründung planen"]
  ],
  example:["Beispielszenario","Die Server sind aus.","Was bleibt?","Ein Studio hat ein Onlinespiel eingestellt. Es besitzt noch den Code und die Marke. Welche Vereinbarung passt, hängt davon ab, was die Eigentümer behalten wollen.","Option besprechen"],
  paths:[["Archiv lizenzieren","Ein KI-Labor testet einen Programmierassistenten. Es erhält ausgewählte Fehlerberichte und passende Codeänderungen. Spielerdaten und fremde Inhalte bleiben außen vor."],["Spiel neu starten","Ein Publisher will den Betrieb in einer Region aufnehmen. Wir vergleichen sein Startbudget und Betriebskonzept mit den geforderten Rechten und der Dauer der Exklusivität."],["Technologie ausgründen","Andere Studios könnten für die Multiplayer-Werkzeuge bezahlen. Zuerst suchen wir einen zahlenden Pilotkunden, bevor wir die Gründung vorbereiten."]],
  method:["Arbeitsweise","Wir vertreten eine Seite pro Geschäft."],
  steps:[["Auftrag festlegen","Vor der ersten Ansprache vereinbaren wir, wen wir vertreten, wer entscheidet, was erreicht werden soll und wie wir bezahlt werden."],["Partner prüfen","Wir prüfen Rechte, Technik und Budgets. Sie entscheiden, welche Unterlagen wir wem zeigen dürfen."],["Konditionen verhandeln","Wir vergleichen Angebote, klären offene Fragen mit Ihrer Rechtsberatung und regeln die Übergabe. Sie entscheiden über die Unterschrift."]],
  team:["Ihr Ansprechpartner","Kirill arbeitet seit 2008 in der Spielebranche. Er leitete bei Nival ein Produktteam mit über 60 Personen, begleitete Arkadium beim Wechsel von Flash zu HTML5 und gründete Nord Beaver mit, wo das Team auf bis zu 80 Personen wuchs.","Wir helfen Spielestudios, mit ihrer bisherigen Arbeit mehr zu verdienen und Partner für ihr nächstes Projekt zu finden."],
  contact:["Worum geht es?","Wir betreuen Lizenzverträge, komplette Spieleprojekte und finanzierte Pilotvorhaben. Schreiben Sie uns, was Sie mitbringen, was Sie suchen und wer entscheidet. Wir schlagen einen nächsten Schritt vor oder erklären, warum wir nicht passen.","Eine kurze Beschreibung genügt. Bitte senden Sie keinen Code, keine privaten Links und keine vertraulichen Unterlagen."],
  fields:["Name","Geschäftliche E-Mail","Unternehmen oder Studio","Ihr Ziel","Was soll die Vereinbarung leisten?","Volumen oder Budget","Entscheidung bis","optional","Ziel wählen","Mindestens 20 Zeichen"],
  choices:["Spielcode oder Daten beziehen","Ein Spielearchiv lizenzieren lassen","Ein Entwicklungsstudio finden","Publisher oder Lizenzpartner finden","Ein Unternehmen gründen"],
  messages:["Nuts.bid darf diese Angaben zur Beantwortung meiner Anfrage verwenden.","Anfrage senden","Wird gesendet…","Anfrage erhalten. Wir antworten per E-Mail.","Versand fehlgeschlagen. Bitte schreiben Sie an hello@nuts.bid."],
  cookie:["Google Analytics zulassen?","Zulassen","Ablehnen","Analyse-Einstellungen"],
  legal:["Datenschutz","Zurück zu Nuts.bid","Eichhörnchen erneut zeigen","Datenschutzerklärung","22. Dezember 2026","Hier erfahren Sie, wie Nuts.bid Daten verarbeitet. Fragen richten Sie bitte an hello@nuts.bid."],
  sections:[["Anfragen","Wir verwenden Ihre Angaben, um Ihre geschäftliche Anfrage zu prüfen und zu beantworten. Bitte senden Sie keine Zugangsdaten, vertraulichen Spieldaten oder privaten Links."],["Analyse","Wir laden Google Analytics 4 nur mit Ihrer Einwilligung. Wir erfassen etwa die Art der Anfrage. Namen, E-Mail-Adressen und Freitext senden wir nicht an den Analysedienst. Ihr Browser speichert Ihre Auswahl und ob Sie die Animation gesehen haben."],["Anbieter und Speicherdauer","Cloudflare hostet die Website und leitet Anfragen weiter. Google stellt das Postfach und die optionale Analyse bereit. Wir bewahren Anfragen für die Geschäftskorrespondenz und die damit verbundenen gesetzlichen Pflichten auf."],["Ihre Wahl","Sie können die Seite ohne Analyse nutzen und die Einstellung in der Fußzeile ändern. Für Auskunft, Berichtigung oder Löschung schreiben Sie an hello@nuts.bid."]]
});

const es = translated({
  locale:["es","es","ES","Español"],
  meta:["Nuts.bid — Licencias de videojuegos, estudios y nuevos negocios","Agencia independiente de videojuegos. Conseguimos licencias de código fuente, buscamos estudios y editoras y creamos empresas junto a sus fundadores."],
  nav:["Servicios","Ejemplo","Quiénes somos","Menú","Ir al contenido","Idioma"],
  hero:["Agencia independiente de videojuegos",["Cerramos","acuerdos en","videojuegos"],"Buscamos código de juegos para laboratorios de IA, compradores de licencias para estudios y equipos de desarrollo para editoras. También creamos empresas junto a sus fundadores.","Hablar de un acuerdo","Ver un ejemplo","¿Qué necesitas?","Qué recibes"],
  topics:[
    ["Licencias de código","Obtener o conceder licencias de código y datos","Un laboratorio necesita informes de errores vinculados a los cambios que los corrigieron. Un estudio puede tenerlos en el archivo de un juego retirado. Buscamos a la otra parte y comprobamos la titularidad y los usos previstos.","Los compradores reciben una selección de proyectos y los titulares, posibles clientes. Documentamos el alcance y las exclusiones. Solo mostramos muestras con autorización del titular.","Busco código","Tengo un archivo"],
    ["Buscar estudio","Elegir un estudio para desarrollar tu juego","Si tienes presupuesto de producción, comprobamos qué juegos ha lanzado cada equipo en tu género, plataforma y motor, y quién está disponible para el proyecto.","Una selección con ofertas comparables, responsables, riesgos y criterios para aceptar la primera versión jugable.","Buscar estudio"],
    ["Edición y licencias","Encontrar una editora o un licenciatario","Un título puede llegar a otros mercados o volver con un nuevo operador. Revisamos los derechos por plataforma y territorio, contactamos con socios y comparamos propuestas.","Una recomendación sobre condiciones económicas, exclusividad, compromisos de lanzamiento y derechos que conservas.","Hablar de mi juego"],
    ["Nuevos negocios","Crear una empresa de videojuegos","Partimos de tu audiencia, tecnología o propiedad intelectual y de un presupuesto de prueba. Buscamos contigo a la persona que liderará el negocio y definimos el primer producto y el objetivo del piloto.","Un plan de equipo fundador, un presupuesto para 90 días y criterios para decidir si merece la pena seguir invirtiendo.","Planificar el negocio"]
  ],
  example:["Ejemplo hipotético","Los servidores se apagaron.","¿Qué queda?","Un estudio ha cerrado un juego en línea y conserva el código y la marca. El acuerdo adecuado depende de lo que sus propietarios quieran mantener.","Hablar de esta opción"],
  paths:[["Licenciar el archivo","Un laboratorio de IA quiere evaluar un agente de programación. Seleccionamos informes de errores y sus correcciones. Quedan fuera los datos de jugadores y el contenido de terceros."],["Relanzar el juego","Una editora quiere reabrir el juego en una región. Comparamos el presupuesto de lanzamiento y el plan de operación con los derechos y la exclusividad que pide."],["Crear una empresa tecnológica","Otros estudios podrían pagar por las herramientas multijugador. Buscamos un cliente dispuesto a pagar una prueba antes de formar una empresa."]],
  method:["Cómo trabajamos","Representamos a una sola parte en cada acuerdo."],
  steps:[["Definir el encargo","Antes del primer contacto acordamos a quién representamos, quién decide, el objetivo y nuestros honorarios."],["Comprobar el encaje","Revisamos los derechos, los requisitos técnicos y los presupuestos. Tú decides qué podemos compartir y con quién."],["Negociar las condiciones","Comparamos ofertas, resolvemos dudas con tu equipo jurídico y definimos la entrega. Tú decides si firmas."]],
  team:["Quién dirige la negociación","Kirill trabaja en videojuegos desde 2008. Dirigió un equipo de producto de más de 60 personas en Nival, ayudó a Arkadium a pasar de Flash a HTML5 y cofundó Nord Beaver, cuyo equipo llegó a 80 personas.","Ayudamos a quienes crean juegos a generar más ingresos con su trabajo y a encontrar socios para su próximo proyecto."],
  contact:["¿Qué tienes en mente?","Trabajamos en licencias, proyectos de desarrollo integral y pilotos con presupuesto. Cuéntanos qué tienes, qué buscas y quién decide. Te propondremos un siguiente paso o te diremos por qué no encajamos.","Basta con un resumen. Evita incluir código, enlaces privados o archivos confidenciales."],
  fields:["Nombre","Correo profesional","Empresa o estudio","Objetivo","¿Qué resultado buscas?","Importe o presupuesto","Fecha de decisión","opcional","Elige un objetivo","Mínimo 20 caracteres"],
  choices:["Obtener código o datos de juegos","Licenciar mi archivo a terceros","Encontrar un estudio de desarrollo","Buscar editora o socio de licencias","Crear una empresa"],
  messages:["Autorizo a Nuts.bid a usar estos datos para responder a mi consulta.","Enviar consulta","Enviando…","Consulta recibida. Te responderemos por correo.","No se ha podido enviar. Escribe a hello@nuts.bid."],
  cookie:["¿Permites Google Analytics?","Permitir","Rechazar","Ajustes de analítica"],
  legal:["Privacidad","Volver a Nuts.bid","Repetir la animación de la ardilla","Política de privacidad","22 de diciembre de 2026","Aquí explicamos cómo trata tus datos Nuts.bid. Para cualquier consulta, escribe a hello@nuts.bid."],
  sections:[["Consultas","Usamos los datos del formulario para evaluar y responder a tu consulta comercial. No incluyas credenciales, datos confidenciales de juegos ni enlaces privados."],["Analítica","Google Analytics 4 solo se carga con tu permiso. Registramos acciones como el tipo de consulta. No enviamos nombres, correos ni el texto de tu solicitud a la herramienta. Tu navegador guarda tus preferencias y si ya has visto la animación."],["Proveedores y conservación","Cloudflare aloja la web y dirige los mensajes. Google proporciona el buzón y la analítica opcional. Conservamos las consultas durante el tiempo necesario para las conversaciones comerciales y las obligaciones legales asociadas."],["Tus opciones","Puedes usar el sitio sin analítica y cambiar tus preferencias al pie de la página. Para acceder a tus datos, corregirlos o eliminarlos, escribe a hello@nuts.bid."]]
});
const ja = translated({
  locale:["ja","ja","JA","日本語"],
  meta:["Nuts.bid — ゲームのライセンス契約、開発会社探し、事業立ち上げ","ゲーム業界の独立系エージェンシー。ソースコードの利用許諾、開発会社やパブリッシャーの選定、新規事業の立ち上げを支援します。"],
  nav:["事業内容","取引の例","私たちについて","メニュー","本文へ","言語"],
  hero:["ゲーム業界の独立系エージェンシー",["ゲームの取引を","形にします"],"AI 研究所にはゲームのソースコードを、スタジオにはライセンス供与先を、パブリッシャーには開発チームを探します。創業者と一緒にゲーム事業も立ち上げます。","取引を相談する","事例を見る","どのようなご相談ですか？","ご提供するもの"],
  topics:[
    ["コードの利用許諾","ゲームのコードや開発資料をライセンスする","AI 研究所が求めるバグ報告と修正履歴が、サービスを終了したゲームの開発資料に残っていることがあります。取引先を探し、権利の所在と利用目的を確認します。","買い手には候補案件を、権利者には利用を希望する企業をご紹介します。対象と除外項目を整理し、サンプルは権利者の承認後に開示します。","コードを探す","開発資料を提供する"],
    ["開発会社の選定","ゲーム開発を任せるスタジオを探す","制作予算をお持ちの企業に向け、ジャンル、対応機種、エンジンごとに発売実績を調べます。実際に参加できるメンバーも確認します。","候補企業と見積もりの比較表、責任者、制作上のリスク、最初のプレイ可能なバージョンの検収条件をまとめます。","開発会社を探す"],
    ["販売・IP 提携","パブリッシャーやライセンス先を探す","別の市場での販売や、新たな運営会社によるサービス再開を検討します。地域・機種ごとに利用可能な権利を整理し、提携候補に打診して提案を比べます。","収益配分、独占期間、発売に関する約束、手元に残す権利について提案します。","作品について相談する"],
    ["新規事業","ゲーム事業を立ち上げる","顧客基盤や技術、IP と検証予算をお持ちの方と事業責任者を探し、最初の製品と試験運用の目的を決めます。","創業チームの構成案、90 日間の検証予算、その後の投資判断に使う基準を提示します。","立ち上げを相談する"]
  ],
  example:["想定事例","サービス終了後、","何が残るのか。","オンラインゲームの運営を終えたスタジオが、コードとブランドの権利を保有しています。どの権利を残すかによって、取引の形が変わります。","この方法を相談する"],
  paths:[["開発資料の利用許諾","AI 研究所がコーディングエージェントを評価します。バグ報告と修正コミットを選び、プレイヤー情報や第三者の素材は除外します。"],["サービス再開","パブリッシャーが特定の地域で再開を希望しています。立ち上げ予算と運営計画を、求められる権利や独占期間と照らし合わせます。"],["技術を独立事業にする","マルチプレイ用のツールを他のスタジオが購入する可能性があります。会社を設立する前に、有料で試験導入する顧客を探します。"]],
  method:["進め方","取引ごとに一方の当事者を代理します。"],
  steps:[["依頼内容を確認","交渉相手に連絡する前に、依頼者、決裁者、目的、報酬を決めます。"],["条件を検証","権利関係、技術要件、予算を確認します。開示する資料と相手は依頼者が決めます。"],["契約条件を交渉","提案を比較し、依頼者の法務担当と論点を整理して引き継ぎの責任者を決めます。契約の最終判断は依頼者が行います。"]],
  team:["担当者","Kirill は 2008 年からゲーム業界で働き、Nival で 60 人を超える製品チームを率いました。Arkadium の Flash から HTML5 への移行を支援し、最大 80 人のチームに成長した Nord Beaver を共同創業しました。","ゲームの作り手がこれまでの成果からさらに収益を得て、次の作品を一緒に作る仲間を見つけられるよう支援します。"],
  contact:["ご相談内容をお聞かせください","ライセンス契約、ゲーム全体の開発提携、予算を確保した実証事業を扱います。お持ちの資産、ご希望、決裁者をお知らせください。次の一歩をご提案し、対応が難しい場合は理由をお伝えします。","概要だけで十分です。コード、非公開リンク、機密資料は送らないでください。"],
  fields:["お名前","勤務先メールアドレス","会社・スタジオ名","ご希望","どのような成果を期待していますか？","取引規模・予算","決定予定日","任意","目的を選択","20 文字以上"],
  choices:["ゲームのコードやデータを探す","開発資料の利用を許諾する","開発会社を探す","パブリッシャーや IP 提携先を探す","新規事業を始める"],
  messages:["Nuts.bid がお問い合わせへの回答にこの情報を利用することに同意します。","送信する","送信中…","受け付けました。メールでご連絡します。","送信できませんでした。hello@nuts.bid にご連絡ください。"],
  cookie:["Google Analytics を許可しますか？","許可","拒否","アクセス解析の設定"],
  legal:["プライバシー","Nuts.bid に戻る","リスの動画を再生","プライバシーポリシー","2026 年 12 月 22 日","Nuts.bid の情報の取り扱いについて説明します。お問い合わせ先は hello@nuts.bid です。"],
  sections:[["お問い合わせ","送信された情報を確認と回答に使用します。ログイン情報、ゲームの機密情報や非公開リンクは送らないでください。"],["アクセス解析","同意がある場合のみ Google Analytics 4 を読み込みます。相談の種類などを記録しますが、氏名、メールアドレス、相談本文は解析サービスに送信しません。ブラウザは解析の設定とアニメーションの表示履歴を保存します。"],["提供事業者と保存期間","Cloudflare がサイトの運用とメールの転送を担当し、Google が受信メールと任意の解析機能を提供します。取引上の連絡と関連する法的義務に必要な期間のみ情報を保存します。"],["お客様の選択","解析を拒否しても利用できます。設定はページ下部で変更できます。開示、訂正、削除は hello@nuts.bid までご連絡ください。"]]
});
const fr = translated({
  locale:["fr","fr","FR","Français"],
  meta:["Nuts.bid — Licences, studios et création d’entreprises de jeux vidéo","Agence indépendante spécialisée dans les licences de code source, les partenariats de développement et d’édition et la création d’entreprises de jeux vidéo."],
  nav:["Services","Exemple","À propos","Menu","Aller au contenu","Langue"],
  hero:["Agence indépendante du jeu vidéo",["Vos accords","dans le","jeu vidéo"],"Nous trouvons du code pour les laboratoires d’IA, des acheteurs de licences pour les studios et des équipes pour les éditeurs. Nous créons aussi des entreprises avec leurs fondateurs.","Parler d’un projet","Voir un exemple","Quel est votre objectif ?","Ce que vous obtenez"],
  topics:[
    ["Licences de code","Obtenir ou concéder une licence de code et de données","Un laboratoire cherche des rapports de bugs associés à leurs correctifs. Un studio les a conservés dans les archives d’un jeu fermé. Nous cherchons le partenaire et vérifions les droits et les usages prévus.","Une sélection de projets pour l’acheteur ou d’acquéreurs potentiels pour le studio. Nous listons les éléments inclus et exclus. Le titulaire valide tout échantillon avant sa diffusion.","Je cherche du code","Je détiens des archives"],
    ["Choix du studio","Trouver un studio pour développer votre jeu","Si vous disposez d’un budget de production, nous vérifions les titres sortis dans le genre visé, sur la plateforme et avec le moteur retenus. Nous confirmons aussi la disponibilité de l’équipe.","Une sélection de studios, des devis comparables, les responsables, les risques et les critères de validation de la première version jouable.","Chercher un studio"],
    ["Édition et droits","Trouver un éditeur ou un licencié","Vous envisagez un nouveau marché ou la reprise d’un jeu par un autre opérateur. Nous recensons les droits par territoire et plateforme, contactons les partenaires et comparons leurs offres.","Une recommandation sur la rémunération, l’exclusivité, les engagements de lancement et les droits à conserver.","Parler d’un jeu"],
    ["Création d’entreprise","Créer une entreprise de jeux vidéo","Vous avez un public, une technologie ou des droits et un budget de validation. Ensemble, nous cherchons la personne qui pilotera l’activité et définissons le premier produit à tester.","Un plan pour constituer l’équipe fondatrice, un budget sur 90 jours et des critères pour décider de poursuivre ou non.","Préparer le lancement"]
  ],
  example:["Exemple fictif","Les serveurs sont éteints.","Que reste-t-il ?","Un studio a fermé son jeu en ligne. Il détient encore le code et la marque. Le bon accord dépend des droits qu’il souhaite garder.","Étudier cette piste"],
  paths:[["Concéder une licence sur les archives","Un laboratoire d’IA évalue un agent de programmation. Nous sélectionnons des rapports de bugs et les correctifs associés, sans données de joueurs ni contenus de tiers."],["Relancer le jeu","Un éditeur veut relancer le titre sur un territoire. Nous comparons son budget et son plan d’exploitation aux droits et à la durée d’exclusivité demandés."],["Créer une activité autour des outils","D’autres studios pourraient payer pour les outils multijoueurs. Nous cherchons un premier client prêt à financer un essai avant de créer une société."]],
  method:["Notre méthode","Nous représentons une seule partie par accord."],
  steps:[["Définir le mandat","Avant toute démarche, nous précisons qui nous représentons, qui décide, l’objectif commercial et nos honoraires."],["Vérifier la compatibilité","Nous examinons les droits, les contraintes techniques et les budgets. Vous choisissez les documents à partager et leurs destinataires."],["Négocier les conditions","Nous comparons les offres, traitons les questions ouvertes avec vos juristes et organisons le transfert. Vous décidez de signer."]],
  team:["Votre interlocuteur","Kirill travaille dans le jeu vidéo depuis 2008. Il a dirigé une équipe produit de plus de 60 personnes chez Nival, accompagné le passage de Flash à HTML5 chez Arkadium et cofondé Nord Beaver, dont l’équipe a compté jusqu’à 80 personnes.","Nous aidons les créateurs de jeux à tirer plus de revenus de leur travail et à trouver les partenaires de leur prochain projet."],
  contact:["Parlons de votre projet","Nous intervenons sur des licences, des productions complètes et des pilotes financés. Décrivez vos ressources, vos besoins et le circuit de décision. Nous vous proposerons une suite ou préciserons pourquoi nous ne pouvons pas intervenir.","Un résumé suffit. Merci de ne joindre ni code, ni liens privés, ni documents confidentiels."],
  fields:["Nom","E-mail professionnel","Entreprise ou studio","Objectif","Quel résultat visez-vous ?","Montant ou budget","Date de décision","facultatif","Choisir un objectif","20 caractères minimum"],
  choices:["Obtenir du code ou des données de jeu","Concéder une licence sur mes archives","Trouver un studio de développement","Trouver un éditeur ou un licencié","Créer une entreprise"],
  messages:["J’autorise Nuts.bid à utiliser ces informations pour répondre à ma demande.","Envoyer la demande","Envoi…","Demande reçue. Nous répondrons par e-mail.","Échec de l’envoi. Écrivez à hello@nuts.bid."],
  cookie:["Autoriser Google Analytics ?","Autoriser","Refuser","Réglages de mesure d’audience"],
  legal:["Confidentialité","Retour à Nuts.bid","Revoir l’écureuil","Politique de confidentialité","22 décembre 2026","Cette page décrit le traitement de vos informations par Nuts.bid. Pour toute question, écrivez à hello@nuts.bid."],
  sections:[["Demandes","Nous utilisons vos informations pour étudier votre demande et y répondre. Ne partagez aucun identifiant, lien privé ou contenu confidentiel."],["Mesure d’audience","Google Analytics 4 ne se charge qu’avec votre accord. Nous enregistrons des actions telles que le type de demande. Les noms, e-mails et textes libres ne sont pas transmis à cet outil. Votre navigateur mémorise votre choix et l’affichage de l’animation."],["Prestataires et conservation","Cloudflare héberge le site et achemine les demandes. Google fournit la messagerie et la mesure d’audience facultative. Nous conservons les demandes le temps nécessaire aux échanges et aux obligations légales associées."],["Vos choix","Vous pouvez refuser la mesure d’audience et modifier votre choix en bas de page. Pour consulter, rectifier ou supprimer vos données, écrivez à hello@nuts.bid."]]
});

const pt = translated({
  locale:["pt-br","pt-BR","PT","Português (Brasil)"],
  meta:["Nuts.bid — Licenciamento de jogos, estúdios e novos negócios","Agência independente de jogos. Apoiamos o licenciamento de código-fonte, a escolha de estúdios e publicadoras e a criação de empresas de jogos."],
  nav:["Serviços","Exemplo","Quem somos","Menu","Ir para o conteúdo","Idioma"],
  hero:["Agência independente de jogos",["Negociamos","acordos","para jogos"],"Encontramos código de jogos para laboratórios de IA, compradores de licenças para estúdios e equipes para publicadoras. Também criamos empresas ao lado dos fundadores.","Conversar sobre um projeto","Ver exemplo","O que você procura?","O que você recebe"],
  topics:[
    ["Licenças de código","Licenciar código e dados de jogos","Um laboratório procura relatórios de erros ligados às correções no código. Um estúdio pode ter esse histórico no acervo de um jogo encerrado. Buscamos a outra parte, verificamos os direitos e delimitamos o uso.","Uma seleção de projetos para o comprador ou possíveis compradores para o titular. Registramos o escopo e as exclusões. O titular aprova cada amostra antes do compartilhamento.","Procuro código","Tenho um acervo"],
    ["Busca de estúdio","Escolher um estúdio para desenvolver o jogo","Para quem já tem orçamento de produção, verificamos os lançamentos no gênero, na plataforma e no motor escolhidos. Confirmamos quem estará disponível para trabalhar no projeto.","Uma lista de estúdios, propostas comparáveis, responsáveis, riscos e critérios para aprovar a primeira versão jogável.","Buscar estúdio"],
    ["Publicação e IP","Encontrar uma publicadora ou um licenciado","Um jogo pode entrar em outro mercado ou voltar com uma nova operadora. Mapeamos os direitos por território e plataforma, abordamos parceiros e comparamos as propostas.","Recomendação sobre remuneração, exclusividade, compromissos de lançamento e os direitos que ficam com você.","Conversar sobre o jogo"],
    ["Novos negócios","Criar uma empresa de jogos","Você tem uma audiência, tecnologia ou propriedade intelectual e verba para testar a ideia. Escolhemos juntos a liderança, o produto inicial e o que o piloto precisa comprovar.","Plano da equipe fundadora, orçamento para 90 dias e critérios para decidir se vale a pena continuar investindo.","Planejar a empresa"]
  ],
  example:["Exemplo hipotético","Os servidores desligaram.","O que ficou?","Um estúdio encerrou um jogo online e ainda detém o código e a marca. O acordo depende dos direitos que os donos desejam manter.","Discutir essa opção"],
  paths:[["Licenciar o acervo","Um laboratório de IA quer avaliar um agente de programação. Selecionamos registros de erros e as respectivas correções. Excluímos os dados de jogadores e o conteúdo de terceiros."],["Relançar o jogo","Uma publicadora quer retomar a operação em uma região. Comparamos orçamento de lançamento e plano de operação com os direitos e o prazo de exclusividade solicitados."],["Criar um negócio com a tecnologia","Outros estúdios podem pagar pelas ferramentas multijogador. Primeiro buscamos um cliente disposto a pagar pelo piloto. Com o resultado, avaliamos a criação da empresa."]],
  method:["Como trabalhamos","Representamos uma única parte por negociação."],
  steps:[["Definir o objetivo","Antes de iniciar os contatos, definimos quem representamos, quem decide, a meta comercial e a nossa remuneração."],["Verificar a compatibilidade","Analisamos direitos, requisitos técnicos e orçamentos. Você escolhe quais materiais podemos mostrar e para quem."],["Negociar os termos","Comparamos propostas, discutimos pontos em aberto com sua assessoria jurídica e organizamos a entrega. Você decide se assina."]],
  team:["Quem conduz a negociação","Kirill trabalha com jogos desde 2008. Liderou uma equipe de produto com mais de 60 pessoas na Nival, ajudou a Arkadium a migrar de Flash para HTML5 e cofundou a Nord Beaver, cuja equipe chegou a 80 pessoas.","Ajudamos quem cria jogos a gerar mais receita com o que já desenvolveu e a encontrar parceiros para o próximo projeto."],
  contact:["Vamos conversar?","Trabalhamos com licenciamento, projetos completos de jogos e pilotos com orçamento aprovado. Conte o que você tem, o que procura e quem decide. Vamos sugerir o próximo passo ou explicar por que o projeto foge do nosso escopo.","Basta um resumo. Evite enviar código, links privados ou materiais confidenciais."],
  fields:["Nome","E-mail profissional","Empresa ou estúdio","Objetivo","Que resultado você espera?","Valor ou orçamento","Data da decisão","opcional","Escolha um objetivo","Pelo menos 20 caracteres"],
  choices:["Obter código ou dados de jogos","Licenciar meu acervo a terceiros","Encontrar um estúdio de desenvolvimento","Buscar publicadora ou parceiro de IP","Criar uma empresa"],
  messages:["Autorizo a Nuts.bid a usar esses dados para responder à minha solicitação.","Enviar solicitação","Enviando…","Recebemos a solicitação. Vamos responder por e-mail.","Falha no envio. Escreva para hello@nuts.bid."],
  cookie:["Permitir o Google Analytics?","Permitir","Recusar","Configurar análise"],
  legal:["Privacidade","Voltar à Nuts.bid","Rever o esquilo","Política de privacidade","22 de dezembro de 2026","Esta página explica como a Nuts.bid trata seus dados. Em caso de dúvidas, escreva para hello@nuts.bid."],
  sections:[["Contato","Usamos as informações do formulário para avaliar e responder à sua solicitação. Não envie credenciais, dados confidenciais ou links privados."],["Análise","O Google Analytics 4 só é carregado com seu consentimento. Registramos interações como o tipo de solicitação. Nomes, e-mails e textos do formulário não são enviados à ferramenta. O navegador armazena sua escolha e se você já viu a animação."],["Fornecedores e retenção","A Cloudflare hospeda o site e encaminha as mensagens. O Google fornece a caixa de e-mail e a análise opcional. Guardamos as solicitações pelo tempo necessário à conversa comercial e às obrigações legais relacionadas."],["Suas opções","Você pode recusar a análise e alterar sua escolha no rodapé. Para acessar, corrigir ou excluir dados, escreva para hello@nuts.bid."]]
});

export const locales={en,de,es,fr,"pt-br":pt,ru,zh,ja,ko};

