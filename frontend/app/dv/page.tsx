"use client";

import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import { useLang } from "../_components/LanguageContext";

const COPY = {
  zh: {
    eyebrow: "内部草稿 · 未列入门户导航 · 先不上主页",
    title: "为律所搭建私有 AI Agent",
    lead: "律所的资料并不少。公开法规在外部网站，本所旧案在案卷和共享盘，合同与客户档案又各有权限。律师分析案件、接待客户时，原先大量时间花在查法条、翻旧案、核对哪一版还能用。我们协助律所搭建私有 Agent，将公开法律资料与本所授权案卷接入同一工作入口，先检索依据，再生成可核验的答复。搭建、建库、接入和验收均由我们协助完成。",
    draftNote:
      "以本地部署为起点，逐步接入律所已有的文档、案卷和业务系统。",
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
    buildTitle: "我们怎么帮律所把这套 Agent 建起来",
    buildLead:
      "从部署环境、公开资料接入、内部向量库到 RAG 问答，提供四项搭建服务。",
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
        d: "配置 Agent 的检索工具、身份授权、任务流程和输出模板。可接入律所既有案卷管理系统的只读接口，记录任务进度、检索范围及引用依据，支持中断后恢复。",
      },
      {
        t: "接上两类资料入口",
        d: "公开资料走检索目录。内部案例走本所向量库。Agent 提问时按权限调用这两个入口。",
      },
      {
        t: "先交付可试用的一版",
        d: "交付可运行的 Agent、部署配置、公开检索工具、所内文档导入入口及操作说明。以律师选定的场景完成试运行，再按材料范围接入内部案例。",
      },
    ],
    publicTitle: "2. 如何把外部公开资料接入，供智能体检索、查询",
    publicLead:
      "公开法规和公开资料先整理成可检索目录。Agent 查的是这份目录和原文出处。",
    publicSteps: [
      {
        t: "选定公开来源与更新机制",
        d: "与律师确认可用的官方法律法规、公开裁判文书和监管文件来源。通过授权 API 或公开文件定期采集，记录发布机关、原文链接、发布日期及施行状态。",
      },
      {
        t: "采集并整理文本",
        d: "把公开页面或公开文件转成可检索文本。法规名称、条款号、关键词分开保存。过期文本单独标记。",
      },
      {
        t: "做成可跳转的目录",
        d: "按法规、条款、主题建立 Wiki 式目录及全文索引。明确记录引用、修订、废止及上下位关系，供律师和 Agent 顺着关系查询。",
      },
      {
        t: "交给 Agent 检索",
        d: "提供关键词、条款编号及语义查询工具，返回有来源的片段。按来源增量同步，保留历史版本并标记现行文本；按问题涉及的时间筛选适用版本。",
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
        d: "加载 PDF、Word 和扫描件，按需用本地 OCR 提取文本。清理重复页、页眉页脚，按律所规则脱敏姓名、证件号等数据，保留原文件定位及授权标签。",
      },
      {
        t: "分段并写上权限",
        d: "按案由、争点和条文结构切分；将事实、适用条件、处理过程、结果及例外尽量放在同一段，跨段保留上下文引用。每段记录案号、页码、日期与访问范围。",
      },
      {
        t: "生成向量库文件",
        d: "使用本地 Embedding 模型把片段编码为向量，同时保存关键词索引、文本片段、元数据及原文定位。向量库在律所环境持久化，新文件或修订文件按文档 ID 增量重建索引。",
      },
      {
        t: "入库后抽查",
        d: "使用律师标注的典型问题统计召回率和精确率，抽查原文定位、修改删除后的索引一致性及越权检索拦截。",
      },
    ],
    ragTitle2: "4. 如何支持 Agent 进行 RAG",
    ragLead:
      "RAG 的做法是先检索、再回答。Agent 先从公开目录和本所向量库取出相关片段，再根据这些片段整理答复，并附上来源。",
    ragSteps: [
      {
        t: "接收问题",
        d: "律师提出问题后，Agent 先识别案由、争点、条款和适用时间，生成问题向量，并核对当前用户身份、案卷访问权限及对外引用范围。",
      },
      {
        t: "混合检索与重排",
        d: "通过关键词和向量相似度同时召回公开法规与获授权的本所案例，再对候选片段重排（Rerank），按相关性、适用版本及权限选取证据。",
      },
      {
        t: "把检索结果交给模型",
        d: "将重排后的片段、原文定位及任务指令组装进提示词，由本地大模型生成结构化答复。每项关键论点绑定对应条文或案卷引用。",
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
    title: "Build a private AI agent for your law firm",
    lead: "Law firms already have plenty of material. Public regulations sit on outside sites, past matters sit in files and shared drives, and contracts and client records each have their own access rules. When a lawyer analyzes a matter or meets a client, much of the time used to go to finding statutes, opening old files, and checking which version still applies. We help law firms deploy a private agent that connects public legal sources and authorized case files, retrieves evidence, and generates reviewable answers. We assist with deployment, indexing, integration and acceptance testing.",
    draftNote:
      "Start with on-premises deployment, then connect existing documents, matter files and business systems.",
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
    buildTitle: "How we help a firm build this agent",
    buildLead:
      "Four implementation services cover deployment, public-source integration, internal vector indexing and RAG question answering.",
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
        d: "Configure search tools, identity and access controls, workflow and output templates. Connect read-only interfaces to existing matter systems as needed, retaining task progress, search scope and citations for resumption.",
      },
      {
        t: "Connect the two material entries",
        d: "Public materials go through the search catalog. Internal matters go through the firm’s own vector library. The agent calls these two entries by permission.",
      },
      {
        t: "Deliver a first usable version",
        d: "Deliver a running agent, deployment configuration, public search tools, a private document import entry and operating instructions. Pilot a lawyer-selected task, then connect approved internal files.",
      },
    ],
    publicTitle: "2. How to connect external public materials for agent search",
    publicLead:
      "Public regulations and public materials are first organized into a searchable catalog. The agent searches that catalog and the original source.",
    publicSteps: [
      {
        t: "Choose sources and update schedules",
        d: "Agree on official legislation, public judgments and regulatory sources. Collect through authorized APIs or public documents on a schedule and retain issuer, source URL, publication date and effective status.",
      },
      {
        t: "Collect and clean the text",
        d: "Turn public pages or public files into searchable text. Store regulation name, article number, and keywords separately. Mark outdated text separately.",
      },
      {
        t: "Build a catalog that can be followed",
        d: "Build a wiki-style catalog and full-text index by regulation, article and topic. Record citation, amendment, repeal and hierarchy relationships.",
      },
      {
        t: "Give the catalog to the agent",
        d: "Expose keyword, article-number and semantic search tools. Synchronize changed documents incrementally, preserve historical versions and select the version applicable to the relevant date.",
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
        d: "Load PDF, Word and scanned documents using local OCR when needed. Remove duplicate pages and headers, mask personal data according to firm rules, and retain original locations and access tags.",
      },
      {
        t: "Split passages and attach access rights",
        d: "Split by legal issue and document structure, keeping facts, conditions, handling, outcome and exceptions together where possible. Retain context links, matter ID, page and access scope.",
      },
      {
        t: "Write the vector library files",
        d: "Encode passages using a local embedding model and persist vectors, a keyword index, text, metadata and source locations in the firm environment. Incrementally rebuild changed documents by ID.",
      },
      {
        t: "Spot-check after loading",
        d: "Measure retrieval recall and precision on lawyer-labeled questions. Check source locations, update and deletion consistency, and access-denial behavior.",
      },
    ],
    ragTitle2: "4. How to support the agent with RAG",
    ragLead:
      "RAG means search first, then answer. The agent takes relevant passages from the public catalog and the firm’s vector library, then drafts the reply from those passages and attaches the sources.",
    ragSteps: [
      {
        t: "Receive the question",
        d: "Identify legal issues, relevant articles and dates, embed the question, and check the user identity, case access and external citation permissions.",
      },
      {
        t: "Hybrid retrieval and reranking",
        d: "Combine keyword and vector retrieval across public sources and authorized internal matters. Rerank candidates by relevance, applicable version and access rights.",
      },
      {
        t: "Give the retrieved passages to the model",
        d: "Assemble the reranked passages, source locations and task instructions into the prompt. A local language model generates a structured response with citations for key claims.",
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

const ARCHITECTURE = {
  zh: {
    title: "律所 Agent 的运行架构",
    intro: "在律所授权的环境中接入现有资料与业务接口，由 Agent 统一组织检索、生成和核验。",
    sources: [
      { title: "外部公开知识", detail: "法规 · 公开裁判文书 · 监管文件" },
      { title: "律所已有系统", detail: "案卷 · 合同 · 客户档案 · 业务记录" },
    ],
    layers: [
      { title: "授权与数据接入", detail: "核验身份、访问权限、资料版本及引用范围" },
      { title: "私有知识库", detail: "公开法规目录 + 本所关键词索引与向量库" },
      { title: "Agent 组织执行", detail: "任务编排 · 混合检索 · 重排 · 本地模型生成 · 任务恢复" },
      { title: "核验后交付", detail: "结论与依据 · 原文引用 · 缺失资料 · 律师审核" },
    ],
    pipelines: [
      { title: "离线入库", note: "首次导入及资料变更时执行", steps: ["文档加载", "清洗脱敏", "结构化切分", "向量化", "写入本地索引"] },
      { title: "在线问答", note: "每次律师提问时执行", steps: ["问题向量化", "混合检索召回", "候选重排", "组装提示词", "生成带出处的答案"] },
    ],
    exampleTitle: "一次典型的律所问答",
    question: "这类合同争议有哪些公开法律依据？本所过去如何处理？还需要核对哪些事实？",
    example: "Agent 先检索适用时间的公开法规，再查授权范围内的旧案，将相关条文、案例争点及处理结果汇总。答复逐条附原文链接或案卷页码，列出缺失的事实或材料，供承办律师审核。",
  },
  en: {
    title: "Law-firm agent architecture",
    intro: "Connect existing sources and business interfaces inside the firm's authorized environment. The agent orchestrates retrieval, generation and verification.",
    sources: [
      { title: "Public legal knowledge", detail: "Legislation · published judgments · regulatory documents" },
      { title: "Existing firm systems", detail: "Matter files · contracts · client files · business records" },
    ],
    layers: [
      { title: "Authorization and connection", detail: "Verify identity, permissions, document versions and citation scope" },
      { title: "Private knowledge base", detail: "Public legal catalog + internal keyword and vector indexes" },
      { title: "Agent orchestration", detail: "Workflow · hybrid retrieval · reranking · local generation · task resumption" },
      { title: "Verified delivery", detail: "Findings and evidence · citations · missing materials · lawyer review" },
    ],
    pipelines: [
      { title: "Offline indexing", note: "Initial import and incremental updates", steps: ["Load documents", "Clean and redact", "Structure-aware chunks", "Embed", "Persist local indexes"] },
      { title: "Online question answering", note: "For each lawyer's question", steps: ["Embed question", "Hybrid retrieval", "Rerank candidates", "Assemble prompt", "Generate cited answer"] },
    ],
    exampleTitle: "A typical law-firm question",
    question: "What public legal sources relate to this contract dispute, how has the firm handled similar matters, and what facts still need checking?",
    example: "The agent retrieves public rules applicable to the relevant date and authorized past matters, then summarizes the articles, issues and outcomes. Each finding links to its source or case-file page and flags missing facts or materials for lawyer review.",
  },
} as const;

function Architecture({ english }: { english: boolean }) {
  const a = english ? ARCHITECTURE.en : ARCHITECTURE.zh;
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-ink-900">{a.title}</h2>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">{a.intro}</p>
      </div>
      <div className="rounded-2xl bg-slate-50 p-4 sm:p-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
          {a.sources.map((node) => (
            <div key={node.title} className="rounded-xl border border-teal-700 bg-white p-4 text-center">
              <h3 className="font-semibold text-teal-900">{node.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{node.detail}</p>
            </div>
          ))}
        </div>
        {a.layers.map((node, index) => (
          <div key={node.title} className="max-w-2xl mx-auto">
            <div aria-hidden="true" className="text-center text-2xl font-bold text-teal-700 leading-8">↓</div>
            <div className={index === 2 ? "rounded-xl bg-teal-800 text-white p-4 text-center" : "rounded-xl border border-teal-700 bg-white p-4 text-center"}>
              <h3 className="font-bold">{node.title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{node.detail}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="space-y-4">
        {a.pipelines.map((pipeline) => (
          <div key={pipeline.title} className="rounded-xl border border-slate-200 p-4">
            <h3 className="font-bold text-ink-900">{pipeline.title}</h3>
            <p className="mt-1 mb-3 text-xs text-slate-500">{pipeline.note}</p>
            <ol className="grid grid-cols-1 sm:grid-cols-5 gap-2">
              {pipeline.steps.map((step, index) => (
                <li key={step} className="rounded-lg bg-teal-50 px-3 py-3 text-sm text-teal-900 font-medium flex items-center gap-2">
                  <span className="text-xs text-teal-700">{index + 1}</span>{step}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-slate-100 p-5">
        <h3 className="font-bold text-ink-900">{a.exampleTitle}</h3>
        <p className="mt-3 font-medium text-teal-900">“{a.question}”</p>
        <p className="mt-3 text-sm text-slate-600 leading-relaxed">{a.example}</p>
      </div>
    </section>
  );
}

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

        <Architecture english={lang === "en"} />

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
