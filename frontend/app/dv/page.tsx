"use client";

import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import { useLang } from "../_components/LanguageContext";

const COPY = {
  zh: {
    eyebrow: "内部草稿 · 未列入门户导航 · 先不上主页",
    title: "如何协助律所搭建智能体服务",
    lead: "这一页说明我们怎么帮法律服务公司把智能体建起来。工作分成四步：先在客户环境里搭好 Agent，再把外部公开资料接进来供检索查询，然后把律所内部案例做成向量库文件，最后让 Agent 按 RAG 先检索再回答。合同、案卷和客户档案留在律所自己的机器上。",
    draftNote:
      "这是讨论用草稿。首页、导航和现有三个产业应用都不放这个入口。",
    tocTitle: "建立功能",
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
        d: "和律所确认安装位置：所内电脑、客户指定服务器，或先在开发机跑通再迁过去。合同、案卷和客户档案默认留在这个环境里。",
      },
      {
        t: "安装运行组件",
        d: "安装 Agent 服务、本地知识库和本地模型。模型可用 Ollama 一类本地方案，问答、提取和报告整理都在客户环境里完成。",
      },
      {
        t: "设定 Agent 职责",
        d: "给 Agent 固定三件事：查公开法规、查本所授权案例、把找到的材料收成一页并标出处。判断和对外口径仍由律师负责。",
      },
      {
        t: "接上两类资料入口",
        d: "公开资料走检索目录。内部案例走本所向量库。Agent 提问时按权限调用这两个入口，甲所的库不拿去回答乙所。",
      },
      {
        t: "先交付可试用的一版",
        d: "先让所里用公开法规检索。内部案例等文件范围、扫描件比例和权限确认后，再单独接入。",
      },
    ],
    publicTitle: "2. 如何把外部公开资料接入，供智能体检索、查询",
    publicLead:
      "公开法规和公开资料先整理成可检索目录。Agent 查的是这份目录和原文出处，律师可以顺着条款看到相关页。",
    publicSteps: [
      {
        t: "选定公开来源",
        d: "先接国家法规等公开网站，以及通行法律名词。每条资料保留来源地址、发布机关和生效状态。",
      },
      {
        t: "采集并整理文本",
        d: "把公开页面或公开文件转成可检索文本。法规名称、条款号、关键词分开保存，过期文本单独标记，不当成现行依据。",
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
        d: "按段落或按争点切开。每一段带上案例编号、页码或段落位置，以及访问范围，方便以后只检索有权查看的片段。",
      },
      {
        t: "生成向量库文件",
        d: "用本地向量模型把各段写成向量，保存为本所的向量库文件和原文对照。库文件留在客户环境，不和别的律所混放。",
      },
      {
        t: "入库后抽查",
        d: "用几件已知案例试检索，核对能否找回原文、出处是否正确、无权限账号是否看不到。通过后再交给 Agent 使用。",
      },
    ],
    ragTitle: "4. 如何支持 Agent 进行 RAG",
    ragLead:
      "RAG 的做法是先检索、再回答。Agent 先从公开目录和本所向量库取出相关片段，再根据这些片段整理答复，并附上来源。",
    ragSteps: [
      {
        t: "接收问题",
        d: "律师提出案件问题后，Agent 先抽出法规名称、条款、案由和关键词，并确认当前账号能看哪些内部材料。",
      },
      {
        t: "两边同时检索",
        d: "公开资料在法规目录里查现行条文。内部案例在本所向量库里查相近片段。两边结果分开列出，避免把公开条文和所内旧案混成一条。",
      },
      {
        t: "把检索结果交给模型",
        d: "只把这次检索到的片段和出处放进回答上下文。模型根据这些材料整理答复，并写明每条依据来自哪部法规或哪份案例。",
      },
      {
        t: "找不到就明确说明",
        d: "目录和向量库都没有足够材料时，Agent 说明未检索到，并列出已查范围。律师再决定是否补资料或改问法。",
      },
      {
        t: "律师核对后使用",
        d: "回答页保留来源链接和案例片段。律师核对条文是否现行、案例是否可引用，再决定如何对外使用。",
      },
    ],
    envTitle: "搭建时一并遵守的环境要求",
    envItems: [
      "公开资料和内部案例分开存放。公开目录可以预装或定期更新，内部向量库只属于该律所。",
      "第一版可以先在开发电脑上跑通，再按客户机器安装。",
      "本地模型负责搜索、问答、信息提取和报告整理。资料和模型都留在客户环境时，所内文件默认不送到外部接口。",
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
          "输入 ¥13 / 百万 tokens，输出 ¥68 / 百万 tokens，缓存命中输入 ¥1.30 / 百万 tokens。该模型始终开启思考，输出量会高于普通短答。来源：Kimi 开放平台。",
      },
      {
        name: "DeepSeek 文件解析",
        detail: "OCR / 文件解析 $0.225 / 每 1,000 页。来源：DeepSeek 官方价目。",
      },
      {
        name: "腾讯云轻量服务器",
        detail:
          "中国内地入门型 2 核 4GB 公开价 ¥65 / 月。来源：腾讯云轻量应用服务器价格总览，页面更新日期 2026-11-11。",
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
        note: "按 5 名律师、每月 2,200 次检索估算。Kimi 按同一用量约 ¥453 / 月。这是云端对照，私有部署以本机成本为主。",
      },
      {
        name: "内部案例入库",
        value: "主要是人工时间",
        note: "扫描件才产生识别费用。转 Markdown、分段、建向量库和权限核对，按实际文件量计算工作日。",
      },
    ],
    sourceNote:
      "价目来源：DeepSeek API Docs Models & Pricing；Kimi 开放平台；腾讯云轻量应用服务器价格总览。汇率未折算，美元和人民币分开列。",
  },
  en: {
    eyebrow: "Internal draft · not in portal navigation · not on the homepage",
    title: "How we help a law firm set up an agent service",
    lead: "This page explains how we help a legal service firm build the agent. The work has four parts: set up the agent in the client environment, connect public materials for search, turn the firm’s internal matters into vector library files, and let the agent answer with RAG. Contracts, case files, and client records stay on the firm’s own machines.",
    draftNote:
      "This is a discussion draft. It is not linked from the homepage, navigation, or the three current industry applications.",
    tocTitle: "Build functions",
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
        d: "Agree where it will run: a firm computer, a server the client designates, or a development machine first and then a move. Contracts, case files, and client records stay in that environment by default.",
      },
      {
        t: "Install the runtime",
        d: "Install the agent service, the local knowledge base, and a local model. A local option such as Ollama can handle questions, extraction, and report drafting inside the client environment.",
      },
      {
        t: "Fix the agent’s duties",
        d: "Give the agent three jobs: search public regulations, search authorized firm matters, and collect the found material on one page with sources. Judgment and external wording stay with the lawyer.",
      },
      {
        t: "Connect the two material entries",
        d: "Public materials go through the search catalog. Internal matters go through the firm’s own vector library. The agent calls these two entries by permission. One firm’s library is not used to answer another firm.",
      },
      {
        t: "Deliver a first usable version",
        d: "Let the firm start with public-regulation search. Internal matters are connected later, after file scope, scan ratio, and access rights are confirmed.",
      },
    ],
    publicTitle: "2. How to connect external public materials for agent search",
    publicLead:
      "Public regulations and public materials are first organized into a searchable catalog. The agent searches that catalog and the original source, and a lawyer can follow an article to related pages.",
    publicSteps: [
      {
        t: "Choose the public sources",
        d: "Start with public sites such as national regulations, plus standard legal terms. Keep the source URL, issuing body, and effective status for each item.",
      },
      {
        t: "Collect and clean the text",
        d: "Turn public pages or public files into searchable text. Store regulation name, article number, and keywords separately. Mark outdated text so it is not treated as current authority.",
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
        d: "Split by paragraph or by issue. Each passage keeps the matter id, page or paragraph position, and access scope, so later search returns only passages the user may see.",
      },
      {
        t: "Write the vector library files",
        d: "A local embedding model turns each passage into a vector. Save the firm’s vector library files together with the original text map. Keep those files in the client environment, separate from any other firm.",
      },
      {
        t: "Spot-check after loading",
        d: "Search a few known matters. Check that the original text comes back, the source is correct, and an unauthorized account cannot see them. The agent uses the library only after this check.",
      },
    ],
    ragTitle: "4. How to support the agent with RAG",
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
        d: "If the catalog and the vector library do not have enough material, the agent says nothing was retrieved and lists the scope already searched. The lawyer then decides whether to add material or rephrase the question.",
      },
      {
        t: "Lawyer review before use",
        d: "The answer page keeps source links and matter passages. The lawyer checks whether the article is current and whether the matter can be cited, then decides how to use it externally.",
      },
    ],
    envTitle: "Environment rules kept during setup",
    envItems: [
      "Public materials and internal matters are stored separately. The public catalog can be preloaded or updated on a schedule. The internal vector library belongs only to that firm.",
      "The first version can run on the development computer, then be installed on the client machine.",
      "The local model handles search, questions, extraction, and report drafting. When materials and the model stay in the client environment, firm files are not sent to an outside interface by default.",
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
          "¥13 / 1M input tokens, ¥68 / 1M output tokens, ¥1.30 / 1M cached input tokens. Thinking stays on, so output can exceed a short plain answer. Source: Kimi API platform.",
      },
      {
        name: "DeepSeek file parsing",
        detail: "OCR / file parsing is $0.225 per 1,000 pages. Source: DeepSeek official pricing.",
      },
      {
        name: "Tencent Cloud Lighthouse",
        detail:
          "Mainland China entry plan, 2 cores and 4 GB, listed at ¥65 / month. Source: Tencent Cloud Lighthouse price overview, page date 11 November 2026.",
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
        note: "Estimated for 5 lawyers and 2,200 searches a month. Kimi on the same volume is about ¥453 / month. This is the cloud comparison. A private deployment is driven mainly by local machine cost.",
      },
      {
        name: "Internal matter loading",
        value: "Mostly staff time",
        note: "Recognition fees appear only for scans. Markdown conversion, splitting, vector library building, and access checks are counted in working days by actual file volume.",
      },
    ],
    sourceNote:
      "Sources: DeepSeek API Docs Models & Pricing; Kimi API platform; Tencent Cloud Lighthouse price overview. USD and CNY are listed separately, without an exchange-rate conversion.",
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

export default function LegalAgentPreviewPage() {
  const { lang } = useLang();
  const t = lang === "en" ? COPY.en : COPY.zh;

  return (
    <>
      <PortalHeader
        subtitleZh="内部草稿 · 律所智能体搭建说明"
        subtitleEn="Internal draft · Law-firm agent setup"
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
          <h2 className="text-xl font-bold text-ink-900">{t.tocTitle}</h2>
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
          <h2 className="text-xl font-bold text-ink-900">{t.ragTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.ragLead}</p>
          <StepList steps={t.ragSteps} />
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.envTitle}</h2>
          <ul className="mt-3 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
            {t.envItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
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
