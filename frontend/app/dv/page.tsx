"use client";

import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import { useLang } from "../_components/LanguageContext";

const COPY = {
  zh: {
    eyebrow: "内部草稿 · 未列入门户导航 · 先不上主页",
    title: "律所专业 AI Agent：让依据找得到、看得懂、答得准",
    lead: "律所的资料并不少。公开法规在外部网站，本所旧案在案卷和共享盘，合同与客户档案又各有权限。律师分析案件、接待客户时，原先大量时间花在查法条、翻旧案、核对哪一版还能用。我们提供的专业 AI Agent，就是先把这些依据找齐，再交给律师判断。",
    draftNote:
      "这是讨论用草稿。首页、导航和现有三个产业应用都不放这个入口。",
    problemTitle: "资料很多，难的是找对依据",
    problem: [
      "熟悉业务的律师和助理知道哪份法规已经修订，也知道同一份案卷能不能拿去对外说明。接入 AI 以后，这些原来靠经验做的判断，也要让系统做对：哪份条文是现行有效的，哪份只是所内参考，哪些内容可以写进给客户的答复。",
      "比如，一部法规刚公布修订稿，旧条文仍在检索结果里；一份内部意见标着仅供所内讨论；另一份已结案卷宗只有主办律师可以看。如果只把这些材料一起丢进知识库，系统很可能挑一份看起来最相关的来答。上传得晚，不代表已经生效；律师有权阅读的材料，也不见得能放进对外口径。",
      "所以律所建这套能力，可以先分清三件事：现行规则按哪版执行，Agent 到哪里找公开依据，本所过去怎么处理又到哪里查。",
    ],
    offerTitle: "通过我们，律所可以得到什么样的专业 AI Agent",
    offerLead:
      "律师问一次，Agent 先找法条和本所旧案，并带来源。判断和对外口径仍由律师负责。资料留在律所自己的环境里。",
    offers: [
      {
        k: "01",
        t: "查清相关法条",
        d: "按国家公开法规和通行法律名词检索。先回答现行有效的条文，并标出出处。律师可以顺着一条法条看到相关条款和原文。",
      },
      {
        k: "02",
        t: "对照本所旧案",
        d: "在本所授权范围内检索过去案例。只使用该所自己的材料。甲所的卷宗不拿去回答乙所。",
      },
      {
        k: "03",
        t: "把助理原先的整理先做完",
        d: "把法条、相关案例和待核对点收成一页。律师少做一轮翻找，仍负责判断、取舍和对外说明。",
      },
    ],
    threeTitle: "先分清三件事",
    threes: [
      {
        t: "规则按哪版执行",
        d: "公开法规以现行有效文本为准。修订中、已废止或仅供参考的材料单独标记，不拿来当现行依据。",
      },
      {
        t: "公开依据到哪里找",
        d: "外部公开资料做成可检索目录。Agent 查的是这份目录和原文出处，并保留法规之间的引用关系。",
      },
      {
        t: "本所旧案到哪里查",
        d: "所内案例转成向量库文件，只进入该客户自己的库。提问时先按权限取出相关片段，再整理回答。",
      },
    ],
    wikiTitle: "公开法规：先整理成能顺着查的目录",
    wiki: [
      "公开法规适合先做成可检索目录。可以把它理解为一本按法规、条款和主题互相链接的手册。打开一条法条，能看到相关条款、上位规定和原文出处。比起在一层层网页里翻找，这种组织方式能让律师顺着问题找到下一份依据。",
      "写进目录的每一条，都标清生效状态、适用范围和原文地址。哪些内容可以给 Agent 引用，也要有明确标记。公开法规可以预装，也可以定期更新。法规更新后，替换有效文本即可，不必为了这一次更新重新训练模型。",
      "不用一开始就把所有公开网站都接进来。先挑几类常被问、答错会返工的问题，把相关法规和条款整理清楚。正式口径仍由律师确认。",
    ],
    ragTitle: "所内案例：回答之前先找资料",
    ragExplain: [
      "如果律师问“这类争议本所过去怎么处理”，Agent 先在它有权访问的案卷里找相关段落，再结合这些资料回答。这种先检索、再根据查到的内容生成回答的方式，就是 RAG。",
      "很多人觉得系统答得不准，往往是资料找得不对。该找到的旧案漏了，或者混进了无关卷宗，后面的回答都会偏。所以入库后要抽查：已知案例能不能找回原文，无权限账号能不能看到。",
      "有时案例已经找对，答案仍可能出错。问题可能出在更早一步：案卷入库时是怎么切成一段一段的。争点、事实、处理结果如果被拆开，系统只拿到其中一句，就看不懂这份案例到底说明了什么。",
      "判断一段切得合不合理，可以把这一段单独拿给新同事看：他能否看明白这是哪一类案件、争议是什么、本所当时怎么处理。案号、日期、业务类型和访问范围要跟着段落一起保存。",
    ],
    agentTitle: "专业 Agent：把公开规则和本所记录用到一起",
    agentExplain: [
      "只查法条，能回答“这件事相关规定是什么”。只查旧案，能回答“本所过去怎么处理”。律师更常问的是另一句：这件事现在该依据什么，所里有没有相近做法，还有哪些点需要核对。",
      "要回答这句话，Agent 要把两边材料凑齐。公开法规给出规则，本所向量库给出旧案片段。两边结果分开列出，再收成一页，并附上条文出处和案例来源，方便律师核对。",
      "目录和向量库都没有足够材料时，Agent 说明未检索到，并列出已查范围。缺一条依据时要明说，这比给出一段看起来完整的空话更有用。",
      "合同、案卷和客户档案留在客户自己的环境里。本地建库，再用本地模型做搜索、问答、提取和报告。第一版可以先在开发电脑上跑通：导入资料，本地知识库，Ollama，问答和出处。",
    ],
    buildTitle: "我们怎么帮律所把这套 Agent 建起来",
    buildLead:
      "律所打开这一页，除了知道能得到什么，也要知道我们具体怎么协助搭建。建立功能分成四步。",
    toc: [
      { href: "#setup", k: "01", t: "帮法律服务公司搭建 Agent" },
      { href: "#public", k: "02", t: "接入外部公开资料，供智能体检索查询" },
      { href: "#vector", k: "03", t: "把律所内部案例做成向量库文件" },
      { href: "#rag", k: "04", t: "支持 Agent 进行 RAG" },
    ],
    setupTitle: "1. 如何帮法律服务公司搭建 Agent",
    setupLead:
      "先在律所指定的电脑或服务器上把 Agent 跑起来。第一版先具备提问、检索和带来源回答，律师核对后再用于所内工作。",
    setupSteps: [
      {
        t: "确认部署环境",
        d: "和律所确认安装位置：所内电脑、客户指定服务器，或先在开发机跑通再迁过去。合同、案卷和客户档案留在这个环境里。",
      },
      {
        t: "安装运行组件",
        d: "安装 Agent 服务、本地知识库和本地模型。模型可用 Ollama 一类本地方案，问答、提取和报告整理都在客户环境里完成。",
      },
      {
        t: "设定 Agent 职责",
        d: "给 Agent 固定三件事：查公开法规、查本所授权案例、把找到的材料收成一页并标出处。",
      },
      {
        t: "接上两类资料入口",
        d: "公开资料走检索目录。内部案例走本所向量库。Agent 提问时按权限调用这两个入口。",
      },
      {
        t: "先交付可试用的一版",
        d: "先让所里用公开法规检索。内部案例等文件范围、扫描件比例和权限确认后，再单独接入。",
      },
    ],
    publicTitle: "2. 如何把外部公开资料接入，供智能体检索、查询",
    publicLead:
      "公开法规和公开资料先整理成可检索目录。Agent 查的是这份目录和原文出处。",
    publicSteps: [
      {
        t: "选定公开来源",
        d: "先接国家法规等公开网站，以及通行法律名词。每条资料保留来源地址、发布机关和生效状态。",
      },
      {
        t: "采集并整理文本",
        d: "把公开页面或公开文件转成可检索文本。法规名称、条款号、关键词分开保存。过期文本单独标记。",
      },
      {
        t: "做成可跳转的目录",
        d: "按法规、条款和主题建目录。页面之间保留引用关系，律师可以从一条法条点到相关条款和原文。",
      },
      {
        t: "交给 Agent 检索",
        d: "Agent 按法规名称、条款和案件关键词查询这份目录，返回条文、出处和相关页。需要更新时，按来源重新采集并替换旧文本。",
      },
    ],
    vectorTitle: "3. 如何把律所内部的案例建立向量库文件",
    vectorLead:
      "内部案例只进入该律所自己的库。先把文件变成可切分的文本，再生成向量库文件，供后面的 RAG 检索。",
    vectorSteps: [
      {
        t: "清点所内材料",
        d: "确认过去案例数量、文件格式、是否扫描件，以及谁可以看哪些卷宗。未授权材料不入库。",
      },
      {
        t: "转成可处理文本",
        d: "可复制文本直接整理。扫描件先做文字识别。统一转成 Markdown，保留案号、日期、业务类型和来源文件名。",
      },
      {
        t: "分段并写上权限",
        d: "按争点把事实、处理过程和结果放在一起。每一段带上案例编号、位置和访问范围。",
      },
      {
        t: "生成向量库文件",
        d: "用本地向量模型把各段写成向量，保存为本所的向量库文件和原文对照。库文件留在客户环境。",
      },
      {
        t: "入库后抽查",
        d: "用几件已知案例试检索，核对能否找回原文、出处是否正确、无权限账号是否看不到。",
      },
    ],
    ragTitle2: "4. 如何支持 Agent 进行 RAG",
    ragLead:
      "RAG 的做法是先检索、再回答。Agent 先从公开目录和本所向量库取出相关片段，再根据这些片段整理答复，并附上来源。",
    ragSteps: [
      {
        t: "接收问题",
        d: "律师提出案件问题后，Agent 先抽出法规名称、条款、案由和关键词，并确认当前账号能看哪些内部材料。",
      },
      {
        t: "两边同时检索",
        d: "公开资料在法规目录里查现行条文。内部案例在本所向量库里查相近片段。两边结果分开列出。",
      },
      {
        t: "把检索结果交给模型",
        d: "只把这次检索到的片段和出处放进回答上下文。模型根据这些材料整理答复，并写明每条依据来自哪部法规或哪份案例。",
      },
      {
        t: "找不到就明确说明",
        d: "目录和向量库都没有足够材料时，Agent 说明未检索到，并列出已查范围。",
      },
      {
        t: "律师核对后使用",
        d: "回答页保留来源链接和案例片段。律师核对条文是否现行、案例是否可引用，再决定如何对外使用。",
      },
    ],
    startTitle: "什么样的律所适合先试",
    start: [
      "如果所里已经有公开法规检索需求和一批旧案，但一个日常问题仍要律师或助理打开几个地方、再找人确认哪份材料算数，这类工作就值得先试。",
      "律师仍要决定怎么判断、怎么对外说明。Agent 先把法条、旧案和出处找齐。问一次，拿到可核对的依据。",
      "要判断值不值得，先拿一个每周都在做、至少要查法规和旧案的问题试一轮。由主办律师定清楚哪些材料算数、哪些人有权查。再让人工和 Agent 用同一批材料各做一次，比较找齐依据用了多久、答案对不对，以及缺一条材料时有没有明说。",
    ],
    pricePlanTitle: "产品定价构想",
    pricePlanLead:
      "这些是用来验证市场的尝试报价，只放在这张隐藏页。个人安装、工作室知识库、企业定制和月维护，对应的是部署深度。",
    pricePlans: [
      { name: "个人私有 AI 安装", value: "¥299～999" },
      { name: "小型工作室知识库", value: "¥1,999～4,999" },
      { name: "企业定制部署", value: "¥5,000～30,000" },
      { name: "后续维护", value: "¥199～999 / 月" },
    ],
    costTitle: "技术成本草稿",
    costLead:
      "下面只估技术成本。云端接口按 2026 年 12 月 23 日查阅的公开价目估算。若改在客户电脑上用 Ollama 本地运行，模型调用费可以接近 0，成本转到本机配置、安装调试和售后。正式报价前要再核对官网。",
    priceTitle: "公开单价",
    prices: [
      {
        name: "DeepSeek deepseek-flash",
        detail:
          "闲时：输入未命中缓存 $0.15 / 百万 tokens，输出 $0.60 / 百万 tokens。高峰为闲时两倍。来源：DeepSeek 官方价目。",
      },
      {
        name: "Kimi kimi-k3.1-pro",
        detail:
          "输入 ¥13 / 百万 tokens，输出 ¥68 / 百万 tokens，缓存命中输入 ¥1.30 / 百万 tokens。来源：Kimi 开放平台。",
      },
      {
        name: "DeepSeek 文件解析",
        detail: "OCR / 文件解析 $0.225 / 每 1,000 页。来源：DeepSeek 官方价目。",
      },
      {
        name: "腾讯云轻量服务器",
        detail:
          "中国内地入门型 2 核 4GB 公开价 ¥65 / 月。来源：腾讯云轻量应用服务器价格总览。",
      },
    ],
    runTitle: "对照用的费用口径",
    runs: [
      {
        name: "本地 Ollama",
        value: "模型调用约 ¥0",
        note: "资料和模型都留在客户环境时，不按云端 token 计费。需要另计的是电脑配置、安装、知识库整理和后续维护。",
      },
      {
        name: "云端接口对照",
        value: "DeepSeek 约 $4.62 / 月",
        note: "按 5 名律师、每月 2,200 次检索估算。Kimi 按同一用量约 ¥453 / 月。",
      },
      {
        name: "内部案例入库",
        value: "主要是人工时间",
        note: "扫描件才产生识别费用。转 Markdown、分段、建向量库和权限核对，按实际文件量计算工作日。",
      },
    ],
    sourceNote:
      "价目来源：DeepSeek API Docs Models & Pricing；Kimi 开放平台；腾讯云轻量应用服务器价格总览。",
  },
  en: {
    eyebrow: "Internal draft · not in portal navigation · not on the homepage",
    title: "A professional AI agent for law firms: find the basis, read it clearly, answer accurately",
    lead: "Law firms already have plenty of material. Public regulations sit on outside sites, past matters sit in files and shared drives, and contracts and client records each have their own access rules. When a lawyer analyzes a matter or meets a client, much of the time used to go to finding statutes, opening old files, and checking which version still applies. The professional AI agent we provide gathers those sources first, then leaves the judgment to the lawyer.",
    draftNote:
      "This is a discussion draft. It is not linked from the homepage, navigation, or the three current industry applications.",
    problemTitle: "The material is there. The hard part is finding the right basis",
    problem: [
      "An experienced lawyer or assistant knows which regulation has been amended, and whether a file can be used in an external explanation. After AI is connected, those judgments still have to be made correctly: which text is currently in force, which note is only for internal reference, and what may go into a reply to a client.",
      "For example, an amended draft may already be public while the old article still appears in search; an internal opinion may be marked for firm discussion only; a closed file may be visible only to the handling lawyer. If all of that is dropped into one store, the system may pick whichever text looks most relevant. A later upload is not the same as a text in force. Material a lawyer may read is not automatically material that may go into an external reply.",
      "A firm can start by separating three things: which version of the rule applies, where the agent finds public authority, and where it looks up how this firm handled the matter before.",
    ],
    offerTitle: "What professional AI agent a firm can get from us",
    offerLead:
      "A lawyer asks once. The agent first finds the statutes and the firm’s past matters, and keeps the sources. Judgment and external wording stay with the lawyer. The materials stay in the firm’s own environment.",
    offers: [
      {
        k: "01",
        t: "Find the relevant statutes",
        d: "Search public national regulations and standard legal terms. Prefer texts currently in force, and cite the source. A lawyer can follow one article to related articles and the original text.",
      },
      {
        k: "02",
        t: "Compare this firm’s past matters",
        d: "Search past matters only inside the firm’s authorized materials. One firm’s files are not used to answer another firm.",
      },
      {
        k: "03",
        t: "Finish the assistant’s former prep work",
        d: "Collect statutes, related matters, and points to verify on one page. The lawyer spends less time searching, and still owns the judgment and the external explanation.",
      },
    ],
    threeTitle: "Separate three things first",
    threes: [
      {
        t: "Which version of the rule applies",
        d: "Public regulations follow the text currently in force. Drafts, repealed texts, and reference-only material are marked separately.",
      },
      {
        t: "Where public authority is found",
        d: "External public materials become a searchable catalog. The agent searches that catalog and the original source, and keeps citation links between regulations.",
      },
      {
        t: "Where this firm’s past matters are found",
        d: "Internal matters become vector library files and enter only that client’s own store. A question first retrieves authorized passages, then drafts the answer.",
      },
    ],
    wikiTitle: "Public law: organize it into a catalog that can be followed",
    wiki: [
      "Public regulations can become a searchable catalog first. It works like a handbook linked by regulation, article, and topic. Open one article, and related articles, higher-level rules, and the original source are nearby. A lawyer can follow the question to the next basis, without opening page after page.",
      "Each item in the catalog keeps its effective status, scope, and source address. What the agent may cite is marked clearly. Public regulations can be preloaded or updated on a schedule. After a regulation changes, replace the effective text. The model does not need to be retrained for that update.",
      "There is no need to connect every public site at the start. Pick a few questions that are asked often and costly to answer wrongly, and organize the related regulations and articles first. The lawyer still confirms the formal wording.",
    ],
    ragTitle: "Internal matters: find the material before answering",
    ragExplain: [
      "If a lawyer asks how this firm handled a similar dispute, the agent first finds relevant passages in the files it may access, then answers from those materials. Searching first and answering from what was found is RAG.",
      "When an answer is wrong, the material was often found wrongly. A past matter that should have been retrieved was missed, or an unrelated file was mixed in. After loading, spot-check whether a known matter can be found, and whether an unauthorized account can see it.",
      "Sometimes the right matter is found and the answer is still wrong. The earlier step may be how the file was split into passages. If the issue, the facts, and the outcome are separated, the system may receive only one sentence and miss what the matter actually shows.",
      "A simple check is to give one passage to a new colleague. Can that person tell what kind of matter it is, what the dispute was, and how the firm handled it? Matter number, date, practice area, and access scope stay with the passage.",
    ],
    agentTitle: "The professional agent: use public rules and firm records together",
    agentExplain: [
      "Statute search can answer which rules apply. Matter search can answer how the firm handled it before. Lawyers more often ask a combined question: what should this matter rely on now, has the firm done something similar, and what still needs checking.",
      "To answer that, the agent gathers both sides. Public regulations provide the rules. The firm’s vector library provides past-matter passages. The two result sets stay separate, then go onto one page with statute sources and matter sources for the lawyer to check.",
      "If the catalog and the vector library do not have enough material, the agent says nothing was retrieved and lists the scope already searched. Saying that a source is missing is more useful than a complete-looking answer with no basis.",
      "Contracts, case files, and client records stay in the client’s own environment. The knowledge base is built locally, and a local model handles search, questions, extraction, and reports. The first version can run on the development computer: import materials, local knowledge base, Ollama, questions, and sources.",
    ],
    buildTitle: "How we help a firm build this agent",
    buildLead:
      "After opening this page, a firm should see both what it can get and how we help set it up. The build work has four parts.",
    toc: [
      { href: "#setup", k: "01", t: "Set up the agent for a legal service firm" },
      { href: "#public", k: "02", t: "Connect public materials for agent search" },
      { href: "#vector", k: "03", t: "Build vector library files from internal matters" },
      { href: "#rag", k: "04", t: "Support the agent with RAG" },
    ],
    setupTitle: "1. How to set up an agent for a legal service firm",
    setupLead:
      "First run the agent on the computer or server the firm designates. The first version can take a question, search, and answer with sources. A lawyer reviews the result before it is used inside the firm.",
    setupSteps: [
      {
        t: "Confirm the deployment place",
        d: "Agree where it will run: a firm computer, a server the client designates, or a development machine first and then a move. Contracts, case files, and client records stay in that environment.",
      },
      {
        t: "Install the runtime",
        d: "Install the agent service, the local knowledge base, and a local model. A local option such as Ollama can handle questions, extraction, and report drafting inside the client environment.",
      },
      {
        t: "Fix the agent’s duties",
        d: "Give the agent three jobs: search public regulations, search authorized firm matters, and collect the found material on one page with sources.",
      },
      {
        t: "Connect the two material entries",
        d: "Public materials go through the search catalog. Internal matters go through the firm’s own vector library. The agent calls these two entries by permission.",
      },
      {
        t: "Deliver a first usable version",
        d: "Let the firm start with public-regulation search. Internal matters are connected later, after file scope, scan ratio, and access rights are confirmed.",
      },
    ],
    publicTitle: "2. How to connect external public materials for agent search",
    publicLead:
      "Public regulations and public materials are first organized into a searchable catalog. The agent searches that catalog and the original source.",
    publicSteps: [
      {
        t: "Choose the public sources",
        d: "Start with public sites such as national regulations, plus standard legal terms. Keep the source URL, issuing body, and effective status for each item.",
      },
      {
        t: "Collect and clean the text",
        d: "Turn public pages or public files into searchable text. Store regulation name, article number, and keywords separately. Mark outdated text separately.",
      },
      {
        t: "Build a catalog that can be followed",
        d: "Organize by regulation, article, and topic. Keep citation links between pages, so a lawyer can move from one article to related articles and the original text.",
      },
      {
        t: "Give the catalog to the agent",
        d: "The agent searches by regulation name, article, and matter keywords, then returns the text, the source, and related pages. When an update is needed, collect the source again and replace the old text.",
      },
    ],
    vectorTitle: "3. How to build vector library files from the firm’s internal matters",
    vectorLead:
      "Internal matters enter only that firm’s own library. Files are first turned into text that can be split, then written into vector library files for later RAG search.",
    vectorSteps: [
      {
        t: "Inventory the firm’s materials",
        d: "Confirm how many past matters there are, the file formats, whether they are scans, and who may see which files. Unauthorized material stays out of the library.",
      },
      {
        t: "Turn files into usable text",
        d: "Selectable text is cleaned directly. Scans go through text recognition first. Convert everything to Markdown, and keep the matter number, date, practice area, and source file name.",
      },
      {
        t: "Split passages and attach access rights",
        d: "Keep the issue, facts, handling, and outcome together. Each passage keeps the matter id, position, and access scope.",
      },
      {
        t: "Write the vector library files",
        d: "A local embedding model turns each passage into a vector. Save the firm’s vector library files together with the original text map. Keep those files in the client environment.",
      },
      {
        t: "Spot-check after loading",
        d: "Search a few known matters. Check that the original text comes back, the source is correct, and an unauthorized account cannot see them.",
      },
    ],
    ragTitle2: "4. How to support the agent with RAG",
    ragLead:
      "RAG means search first, then answer. The agent takes relevant passages from the public catalog and the firm’s vector library, then drafts the reply from those passages and attaches the sources.",
    ragSteps: [
      {
        t: "Receive the question",
        d: "After a lawyer asks a matter question, the agent extracts regulation names, articles, cause of action, and keywords, and checks which internal materials the current account may see.",
      },
      {
        t: "Search both sides",
        d: "Public materials are searched in the regulation catalog for texts currently in force. Internal matters are searched in the firm’s vector library for nearby passages. The two result sets stay separate.",
      },
      {
        t: "Give the retrieved passages to the model",
        d: "Only the passages and sources retrieved for this question go into the answer context. The model drafts from those materials and states which regulation or matter each point comes from.",
      },
      {
        t: "Say so when nothing is found",
        d: "If the catalog and the vector library do not have enough material, the agent says nothing was retrieved and lists the scope already searched.",
      },
      {
        t: "Lawyer review before use",
        d: "The answer page keeps source links and matter passages. The lawyer checks whether the article is current and whether the matter can be cited, then decides how to use it externally.",
      },
    ],
    startTitle: "Which firms should try this first",
    start: [
      "If a firm already needs public-regulation search and has a body of past matters, but a daily question still means opening several places and asking someone which material counts, that work is worth a first trial.",
      "The lawyer still decides the judgment and the external explanation. The agent first gathers the statutes, past matters, and sources. Ask once, and receive a basis that can be checked.",
      "To judge whether it is worth doing, take one weekly question that requires both regulations and past matters. The handling lawyer decides which materials count and who may search them. Then have staff and the agent work through the same materials, and compare how long it took to gather the basis, whether the answer was right, and whether a missing source was stated clearly.",
    ],
    pricePlanTitle: "Product price ideas",
    pricePlanLead:
      "These are trial prices for market testing and stay on this hidden page. Personal installation, a studio knowledge base, enterprise deployment, and monthly maintenance correspond to deployment depth.",
    pricePlans: [
      { name: "Personal private AI install", value: "¥299–999" },
      { name: "Small studio knowledge base", value: "¥1,999–4,999" },
      { name: "Enterprise custom deployment", value: "¥5,000–30,000" },
      { name: "Ongoing maintenance", value: "¥199–999 / month" },
    ],
    costTitle: "Technical cost draft",
    costLead:
      "The figures below are technical cost only. Cloud API estimates use public prices checked on 23 December 2026. If the model runs locally with Ollama on the client computer, model call cost can be near zero, and the cost moves to machine setup, installation, and support. Recheck official pages before any quote.",
    priceTitle: "Published unit prices",
    prices: [
      {
        name: "DeepSeek deepseek-flash",
        detail:
          "Off-peak: $0.15 / 1M input tokens on a cache miss, $0.60 / 1M output tokens. Peak rates are double. Source: DeepSeek official pricing.",
      },
      {
        name: "Kimi kimi-k3.1-pro",
        detail:
          "¥13 / 1M input tokens, ¥68 / 1M output tokens, ¥1.30 / 1M cached input tokens. Source: Kimi API platform.",
      },
      {
        name: "DeepSeek file parsing",
        detail: "OCR / file parsing is $0.225 per 1,000 pages. Source: DeepSeek official pricing.",
      },
      {
        name: "Tencent Cloud Lighthouse",
        detail:
          "Mainland China entry plan, 2 cores and 4 GB, listed at ¥65 / month. Source: Tencent Cloud Lighthouse price overview.",
      },
    ],
    runTitle: "Cost figures for comparison",
    runs: [
      {
        name: "Local Ollama",
        value: "Model calls about ¥0",
        note: "When materials and the model stay in the client environment, there is no cloud token bill. Machine setup, installation, knowledge-base preparation, and later maintenance are counted separately.",
      },
      {
        name: "Cloud API comparison",
        value: "DeepSeek about $4.62 / month",
        note: "Estimated for 5 lawyers and 2,200 searches a month. Kimi on the same volume is about ¥453 / month.",
      },
      {
        name: "Internal matter loading",
        value: "Mostly staff time",
        note: "Recognition fees appear only for scans. Markdown conversion, splitting, vector library building, and access checks are counted in working days by actual file volume.",
      },
    ],
    sourceNote:
      "Sources: DeepSeek API Docs Models & Pricing; Kimi API platform; Tencent Cloud Lighthouse price overview.",
  },
} as const;

function StepList({
  steps,
}: {
  steps: readonly { t: string; d: string }[];
}) {
  return (
    <ol className="mt-4 space-y-3">
      {steps.map((item, index) => (
        <li
          key={item.t}
          className="rounded-xl border border-slate-200 bg-slate-50 p-4"
        >
          <div className="text-[11px] font-mono text-slate-400">
            {String(index + 1).padStart(2, "0")}
          </div>
          <h3 className="mt-1 font-semibold text-ink-900">{item.t}</h3>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.d}</p>
        </li>
      ))}
    </ol>
  );
}

function Prose({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="mt-3 space-y-3">
      {paragraphs.map((paragraph) => (
        <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
          {paragraph}
        </p>
      ))}
    </div>
  );
}

export default function LegalAgentPreviewPage() {
  const { lang } = useLang();
  const t = lang === "en" ? COPY.en : COPY.zh;

  return (
    <>
      <PortalHeader
        subtitleZh="内部草稿 · 律所专业 AI Agent"
        subtitleEn="Internal draft · Law-firm AI agent"
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        <section className="bg-ink-900 text-white rounded-2xl p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-widest text-cyan-300 mb-2">
            {t.eyebrow}
          </p>
          <h1 className="text-2xl sm:text-4xl font-bold leading-tight max-w-4xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm sm:text-base text-slate-300 leading-relaxed">
            {t.lead}
          </p>
          <p className="mt-4 max-w-3xl text-xs sm:text-sm text-slate-400 leading-relaxed">
            {t.draftNote}
          </p>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.problemTitle}</h2>
          <Prose paragraphs={t.problem} />
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink-900">{t.offerTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.offerLead}</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.offers.map((item) => (
              <article
                key={item.k}
                className="bg-white rounded-2xl border border-slate-200 p-5"
              >
                <div className="text-[11px] font-mono text-slate-400">{item.k}</div>
                <h3 className="mt-2 font-semibold text-ink-900">{item.t}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink-900">{t.threeTitle}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.threes.map((item) => (
              <article
                key={item.t}
                className="bg-white rounded-2xl border border-slate-200 p-5"
              >
                <h3 className="font-semibold text-ink-900">{item.t}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.wikiTitle}</h2>
          <Prose paragraphs={t.wiki} />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.ragTitle}</h2>
          <Prose paragraphs={t.ragExplain} />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.agentTitle}</h2>
          <Prose paragraphs={t.agentExplain} />
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink-900">{t.buildTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.buildLead}</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
            {t.toc.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-slate-400"
              >
                <div className="text-[11px] font-mono text-slate-400">{item.k}</div>
                <div className="mt-2 font-semibold text-ink-900">{item.t}</div>
              </a>
            ))}
          </div>
        </section>

        <section
          id="setup"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 scroll-mt-24"
        >
          <h2 className="text-xl font-bold text-ink-900">{t.setupTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.setupLead}</p>
          <StepList steps={t.setupSteps} />
        </section>

        <section
          id="public"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 scroll-mt-24"
        >
          <h2 className="text-xl font-bold text-ink-900">{t.publicTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.publicLead}</p>
          <StepList steps={t.publicSteps} />
        </section>

        <section
          id="vector"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 scroll-mt-24"
        >
          <h2 className="text-xl font-bold text-ink-900">{t.vectorTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.vectorLead}</p>
          <StepList steps={t.vectorSteps} />
        </section>

        <section
          id="rag"
          className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 scroll-mt-24"
        >
          <h2 className="text-xl font-bold text-ink-900">{t.ragTitle2}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.ragLead}</p>
          <StepList steps={t.ragSteps} />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.startTitle}</h2>
          <Prose paragraphs={t.start} />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.pricePlanTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.pricePlanLead}</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {t.pricePlans.map((item) => (
              <article
                key={item.name}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="text-sm text-slate-500">{item.name}</div>
                <div className="mt-1 font-semibold text-ink-900">{item.value}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-5">
          <div>
            <h2 className="text-xl font-bold text-ink-900">{t.costTitle}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.costLead}</p>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900">{t.priceTitle}</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">
              {t.prices.map((item) => (
                <article
                  key={item.name}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="font-medium text-ink-900">{item.name}</div>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900">{t.runTitle}</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
              {t.runs.map((item) => (
                <article
                  key={item.name}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="text-xs text-slate-400">{item.name}</div>
                  <div className="mt-1 font-semibold text-ink-900">{item.value}</div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {item.note}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">{t.sourceNote}</p>
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
