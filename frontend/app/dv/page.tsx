"use client";

import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import { useLang } from "../_components/LanguageContext";

const COPY = {
  zh: {
    eyebrow: "内部草稿 · 未列入门户导航 · 先不上主页",
    title: "律所法律服务 Agent",
    lead: "律师分析案件、接待客户时，先要查清这件事相关的法条，再对照自己过去办过的案例。这些检索和整理，原先大量落在助理身上。这个模块先帮律所把这两步接起来：公开法规可以检索，所内案例可以对照，结果带来源，方便律师核对。交付上按企业私有助手来做：合同、案卷和客户档案留在律所自己的环境里，本地建库，再用本地模型做搜索、问答、信息提取和报告整理。",
    draftNote:
      "这是讨论用草稿。首页、导航和现有三个产业应用都不放这个入口。完善并确认后，再考虑把它做成第四个产业应用。",
    jobTitle: "律师问一次，系统先找齐依据",
    jobs: [
      {
        k: "01",
        t: "相关法条是什么",
        d: "按国家公开法规和通行法律名词检索。先回答现行有效的条文，并标出出处，不把过期文本当成现行依据。",
      },
      {
        k: "02",
        t: "所里过去怎么处理",
        d: "在本所授权范围内检索过去案例。只使用该所自己的材料，不把甲所的卷宗拿去回答乙所。",
      },
      {
        k: "03",
        t: "助理原先做的整理",
        d: "把法条、相关案例和待核对点收成一页。律师仍负责判断和对外口径，系统负责先把材料找齐。",
      },
    ],
    whyTitle: "为什么先做律所",
    why: [
      "国家法规和判例的名词比较统一，同一类案件通常使用同一套说法。公开资料适合先做成可检索的 Wiki，内部案例再转成 RAG。",
      "基金和外贸的用词往往各说各话，后面还要先清洗名词，才能稳定检索。律所这一块做成后，同一套方法再拿去和基金投资谈：把过往投资案例放进 RAG。",
      "参考文章讲的是同一条逻辑：公开资料负责检索，内部文档负责入库。那篇文章里的工厂例子只用来说明方法，不是这个模块要交付的内容。",
      "律所的合同、案卷和客户档案不适合随便离开本所环境。所以这个模块按私有助手交付：资料留在客户电脑或客户指定的机器上，不把案卷默认送到外部接口。",
    ],
    privateTitle: "交付方式：资料留在客户环境",
    privateLead:
      "企业私有 AI 助手补上的是交付方式。第一版可以先在开发电脑上跑通，再按客户机器安装。公开法规可以预装或定期更新；所内材料只进入该客户自己的库。",
    privateSteps: [
      { t: "律所内部资料", d: "合同、案卷、客户档案、法规摘录和所内说明，先收进本所环境。" },
      { t: "本地知识库", d: "公开法规做成可检索目录，内部案例转成 Markdown 后分段入库。" },
      { t: "本地模型", d: "用 Ollama 一类本地模型做搜索、问答、信息提取和报告整理。" },
      { t: "律师核对", d: "回答带来源。律师仍负责判断和对外口径。" },
    ],
    flowTitle: "两层资料，分开接入",
    flows: [
      {
        t: "公开法规 · Wiki 检索",
        d: "接入国家法规等公开网站。按法规名称、条款和案件关键词查找，页面之间保留引用关系。律师能顺着一条法条看到相关条款和出处。",
      },
      {
        t: "所内案例 · RAG",
        d: "律所自己的历史案例先转成 Markdown，再分段入库。提问时先检索有权查看的片段，再根据这些片段整理回答，并附上案例来源。",
      },
    ],
    sellTitle: "对外怎么开始",
    sell: [
      "不先报一个很高的总价。第一步只帮律所建一个能用的 Agent，接上国家法规公开网站，让所里先有检索法条的基础。",
      "第二步再看内部资料：过去有多少案例，文件有多大，是扫描件还是已经可复制的文本。确认后再转成 Markdown，进入 RAG，并按实际体量单独报价。",
      "有了可演示的雏形，再去找正在谈合作的律所。先让对方用起来，再决定内部资料要不要接入。",
      "安装、定制和后续维护可以按部署深度分开谈。下面的定价构想只放在这张隐藏页里，用来验证市场，主站不展示。",
    ],
    pricePlanTitle: "产品定价构想",
    pricePlanLead:
      "这些是用来验证市场的尝试报价，不是后面技术成本的加总。个人安装、工作室知识库、企业定制和月维护，对应的是部署深度。",
    pricePlans: [
      { name: "个人私有 AI 安装", value: "¥299～999" },
      { name: "小型工作室知识库", value: "¥1,999～4,999" },
      { name: "企业定制部署", value: "¥5,000～30,000" },
      { name: "后续维护", value: "¥199～999 / 月" },
    ],
    laterTitle: "现在做到哪一步",
    later:
      "当前只出草稿，供下午或电话讨论后继续改。有人提到争取周五前整合一版，也可以先把草稿做稳，不急着上主页。基金投资是后一步，不在这一版展开。",
    costTitle: "技术成本草稿",
    costLead:
      "下面只估技术成本，不含对外售价。云端接口按 2026 年 12 月 23 日查阅的公开价目估算。若改在客户电脑上用 Ollama 本地运行，模型调用费可以接近 0，成本转到本机配置、安装调试和售后。正式报价前要再核对官网。隐藏页可以讨论这些数字，主站不展示。",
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
          "输入 ¥13 / 百万 tokens，输出 ¥68 / 百万 tokens，缓存命中输入 ¥1.30 / 百万 tokens。该模型始终开启思考，输出量会高于普通短答。来源：Kimi 开放平台。K2 系列官方计划在 2026 年 12 月底下线，不作为新接入默认模型。",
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
    assumeTitle: "测算假设",
    assumes: [
      "一家试点所 5 名律师，每人每个工作日 20 次检索，每月 22 个工作日，合计 2,200 次。",
      "每次问答带入约 8,000 个输入 tokens，回答约 1,500 个输出 tokens。月输入 1,760 万，月输出 330 万。",
      "内部资料按 1,000 个案例、每案 15 页估算，共 15,000 页。这是讨论用假设，要等律所提供真实文件后再改。",
      "向量检索若使用开源模型并跑在自己的服务器上，不另计模型 API 费用。Kimi 目前没有在公开价目里给出可直接引用的 embedding 单价，这里不编造。",
    ],
    runTitle: "按上面假设，每月模型费用大约是",
    runs: [
      {
        name: "DeepSeek Flash，按闲时",
        value: "约 $4.62 / 月",
        note: "输入 17.6 × $0.15 = $2.64；输出 3.3 × $0.60 = $1.98。若都落在高峰，大约翻倍。",
      },
      {
        name: "Kimi K3.1 Pro，未计缓存折扣",
        value: "约 ¥453 / 月",
        note: "输入 17.6 × ¥13 = ¥228.80；输出 3.3 × ¥68 = ¥224.40。思考过程会增加输出 tokens，实际可能更高。",
      },
      {
        name: "服务器",
        value: "¥0 或约 ¥65 / 月",
        note: "先复用现有演示机则增量为 0。容量不够时，再加一台 2 核 4GB，按公开价约 ¥65 / 月。",
      },
      {
        name: "本地 Ollama",
        value: "模型调用约 ¥0",
        note: "资料和模型都留在客户环境时，不按云端 token 计费。需要另计的是电脑配置、安装、知识库整理和后续维护。",
      },
    ],
    onceTitle: "1,000 个内部案例的一次性技术费用",
    once: [
      "若 15,000 页都要 OCR，DeepSeek 文件解析约 $3.38。已是可复制文本的，这项可以接近 0。",
      "转成 Markdown、核对生效状态和访问权限，主要是人工时间，不是模型账单。",
      "案例入库后的日常提问，计入上面的每月模型费用，不按案例数再收一笔模型费。",
    ],
    laborTitle: "人工时间，先按工作日估",
    labor: [
      "第一阶段，公开法规接入、检索、引用和权限：约 10 个工作日。",
      "第二阶段，所内案例清洗、转 Markdown 并进入 RAG：约 8 到 20 个工作日，取决于扫描件比例和文件是否规范。",
      "模型调用费在这个用量下不高。真正要单列的是接入、清洗、核对和后续服务时间。",
    ],
    talkTitle: "和对外报价分开",
    talk: "录音里提到先用大约 3 万的起步口径去谈，那是商务讨论，不是技术成本加总。上面的定价构想是另一套市场验证口径。币种、是否含税、含多少服务时间，都还没定。内部案例接入后再单独报价。",
    sourceNote:
      "价目来源：DeepSeek API Docs Models & Pricing；Kimi 开放平台首页及 K3.1 Pro 缓存说明；腾讯云轻量应用服务器价格总览。汇率未折算，美元和人民币分开列。",
  },
  en: {
    eyebrow: "Internal draft · not in portal navigation · not on the homepage",
    title: "Legal Service Agent for Law Firms",
    lead: "When a lawyer analyzes a matter or meets a client, the first work is to find the relevant statutes and then compare the firm’s own past matters. Much of that retrieval used to sit with assistants. This module connects those two steps: public law can be searched, internal matters can be compared, and every answer keeps its sources for the lawyer to check. Delivery follows a private assistant: contracts, case files, and client records stay in the firm’s own environment, the knowledge base is built locally, and a local model handles search, questions, extraction, and report drafting.",
    draftNote:
      "This is a discussion draft. It is not linked from the homepage, navigation, or the three current industry applications. After review, it can be considered as a fourth vertical.",
    jobTitle: "One question, sources gathered first",
    jobs: [
      {
        k: "01",
        t: "Which statutes apply",
        d: "Search public national regulations and standard legal terms. Prefer texts currently in force, and cite the source. An outdated text is not treated as current authority.",
      },
      {
        k: "02",
        t: "How this firm handled it before",
        d: "Search past matters only inside the firm’s authorized materials. One firm’s files are not used to answer another firm.",
      },
      {
        k: "03",
        t: "The assistant’s former prep work",
        d: "Collect statutes, related matters, and points to verify on one page. The lawyer still owns the judgment and the external wording. The system gathers the material first.",
      },
    ],
    whyTitle: "Why start with law firms",
    why: [
      "National regulations and case materials use relatively stable terms. The same kind of matter is usually described in the same language. Public materials can become a searchable wiki first; internal matters can then enter RAG.",
      "Funds and trade businesses often use different words for similar facts, so terms need cleaning before retrieval is stable. After the law-firm module works, the same method can be taken to investment funds, with past investment cases placed in RAG.",
      "The reference article describes the same logic: public materials are searched, internal documents are ingested. The factory example in that article only explains the method. It is not what this module delivers.",
      "A firm’s contracts, case files, and client records should not leave the firm by default. This module is delivered as a private assistant: materials stay on the client computer or a machine the client designates, and case files are not sent to an outside API by default.",
    ],
    privateTitle: "Delivery: materials stay in the client environment",
    privateLead:
      "The private AI assistant adds the delivery method. The first version can run on the development computer, then be installed on the client machine. Public regulations can be preloaded or updated on a schedule. Internal materials enter only that client’s own store.",
    privateSteps: [
      { t: "Firm materials", d: "Contracts, case files, client records, regulation excerpts, and internal notes are collected inside the firm." },
      { t: "Local knowledge base", d: "Public regulations become a searchable catalog. Internal matters are converted to Markdown and stored in passages." },
      { t: "Local model", d: "A local model such as Ollama handles search, questions, extraction, and report drafting." },
      { t: "Lawyer review", d: "Answers keep their sources. The lawyer still owns the judgment and the external wording." },
    ],
    flowTitle: "Two bodies of material, connected separately",
    flows: [
      {
        t: "Public law · wiki search",
        d: "Connect public sources such as national regulation sites. Search by regulation name, article, and matter keywords, and keep citation links between pages.",
      },
      {
        t: "Internal matters · RAG",
        d: "Convert the firm’s past matters to Markdown, then store them in passages. A question first retrieves passages the user may see, then drafts an answer from those passages with case sources attached.",
      },
    ],
    sellTitle: "How to start with a firm",
    sell: [
      "Do not open with a large total price. First build a usable agent and connect public national regulations, so the firm has a working statute search.",
      "Then look at internal material: how many past matters, how large the files are, and whether they are scans or already selectable text. Convert to Markdown and RAG only after that, and quote that step separately by actual volume.",
      "Once a prototype can be shown, take it to firms already in cooperation talks. Let them use the public-law base first, then decide whether internal files should be added.",
      "Installation, customization, and later maintenance can be discussed by deployment depth. The price ideas below stay on this hidden page for market testing. They are not shown on the main site.",
    ],
    pricePlanTitle: "Product price ideas",
    pricePlanLead:
      "These are trial prices for market testing, not the sum of the technical costs below. Personal installation, a studio knowledge base, enterprise deployment, and monthly maintenance correspond to deployment depth.",
    pricePlans: [
      { name: "Personal private AI install", value: "¥299–999" },
      { name: "Small studio knowledge base", value: "¥1,999–4,999" },
      { name: "Enterprise custom deployment", value: "¥5,000–30,000" },
      { name: "Ongoing maintenance", value: "¥199–999 / month" },
    ],
    laterTitle: "Where this draft stands",
    later:
      "This version is a draft for discussion this afternoon or by phone. A Friday integrated version was mentioned; the draft can also be stabilized first without rushing onto the homepage. Fund investment is a later step and is not expanded here.",
    costTitle: "Technical cost draft",
    costLead:
      "The figures below are technical cost only, not a client price. Cloud API estimates use public prices checked on 23 December 2026. If the model runs locally with Ollama on the client computer, model call cost can be near zero, and the cost moves to machine setup, installation, and support. Recheck official pages before any quote. These figures can be discussed on this hidden page. They are not shown on the main site.",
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
          "¥13 / 1M input tokens, ¥68 / 1M output tokens, ¥1.30 / 1M cached input tokens. Thinking stays on, so output can exceed a short plain answer. Source: Kimi API platform. The K2 series is scheduled to go offline at the end of December 2026 and is not the default for a new connection.",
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
    assumeTitle: "Assumptions",
    assumes: [
      "A pilot firm with 5 lawyers, 20 retrieval questions each per working day, 22 working days: 2,200 questions a month.",
      "Each question brings in about 8,000 input tokens and 1,500 output tokens. Monthly input is 17.6 million tokens; monthly output is 3.3 million.",
      "Internal material is estimated as 1,000 matters, 15 pages each, 15,000 pages in total. This is a discussion assumption and should be replaced with the firm’s real files.",
      "If embedding runs locally with an open-source model, no separate model API fee is counted. Kimi’s public price list does not give an embedding rate that can be cited here, so none is invented.",
    ],
    runTitle: "Monthly model cost under those assumptions",
    runs: [
      {
        name: "DeepSeek Flash, off-peak",
        value: "About $4.62 / month",
        note: "Input 17.6 × $0.15 = $2.64; output 3.3 × $0.60 = $1.98. If all usage falls in peak hours, the figure roughly doubles.",
      },
      {
        name: "Kimi K3.1 Pro, without cache discount",
        value: "About ¥453 / month",
        note: "Input 17.6 × ¥13 = ¥228.80; output 3.3 × ¥68 = ¥224.40. Thinking tokens can push the real bill higher.",
      },
      {
        name: "Server",
        value: "¥0 or about ¥65 / month",
        note: "Reuse the current demo server and the increment is 0. If capacity is short, add one 2-core 4 GB instance at the listed ¥65 / month.",
      },
      {
        name: "Local Ollama",
        value: "Model calls about ¥0",
        note: "When materials and the model stay in the client environment, there is no cloud token bill. Machine setup, installation, knowledge-base preparation, and later maintenance are counted separately.",
      },
    ],
    onceTitle: "One-time technical cost for 1,000 internal matters",
    once: [
      "If all 15,000 pages need OCR, DeepSeek file parsing is about $3.38. If the files are already selectable text, this line can be near zero.",
      "Converting to Markdown and checking effective status and access rights is mainly staff time, not a model bill.",
      "After matters are stored, daily questions fall into the monthly model cost above. There is no second model fee charged per matter.",
    ],
    laborTitle: "Staff time, estimated in working days",
    labor: [
      "Phase one, public-law connection, search, citation, and access control: about 10 working days.",
      "Phase two, cleaning internal matters, converting to Markdown, and loading RAG: about 8 to 20 working days, depending on scans and file quality.",
      "At this volume, model fees are small. The items to price separately are connection, cleaning, review, and ongoing service time.",
    ],
    talkTitle: "Keep this separate from the client price",
    talk: "The recording mentioned opening around 30,000. That is a commercial discussion point, not the sum of the technical costs. The price ideas above are a separate market-test range. Currency, tax, and included service time are not decided. Internal matters are quoted later, as a separate step.",
    sourceNote:
      "Sources: DeepSeek API Docs Models & Pricing; Kimi API platform homepage and K3.1 Pro cache notes; Tencent Cloud Lighthouse price overview. USD and CNY are listed separately, without an exchange-rate conversion.",
  },
} as const;

export default function LegalAgentPreviewPage() {
  const { lang } = useLang();
  const t = lang === "en" ? COPY.en : COPY.zh;

  return (
    <>
      <PortalHeader
        subtitleZh="内部草稿 · 律所法律服务 Agent"
        subtitleEn="Internal draft · Legal service agent"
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
          <h2 className="text-xl font-bold text-ink-900">{t.jobTitle}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.jobs.map((item) => (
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

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-3">
          <h2 className="text-xl font-bold text-ink-900">{t.whyTitle}</h2>
          {t.why.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.privateTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">{t.privateLead}</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-4 gap-3">
            {t.privateSteps.map((item, index) => (
              <article
                key={item.t}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="text-[11px] font-mono text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-2 font-semibold text-ink-900">{item.t}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink-900">{t.flowTitle}</h2>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {t.flows.map((item) => (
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

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-3">
          <h2 className="text-xl font-bold text-ink-900">{t.sellTitle}</h2>
          {t.sell.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}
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

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <h2 className="text-xl font-bold text-ink-900">{t.laterTitle}</h2>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">{t.later}</p>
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
            <h3 className="font-semibold text-ink-900">{t.assumeTitle}</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {t.assumes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900">{t.runTitle}</h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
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

          <div>
            <h3 className="font-semibold text-ink-900">{t.onceTitle}</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {t.once.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-ink-900">{t.laborTitle}</h3>
            <ul className="mt-2 space-y-2 text-sm text-slate-600 leading-relaxed list-disc pl-5">
              {t.labor.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl bg-ink-900 text-white p-5">
            <h3 className="font-semibold">{t.talkTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">{t.talk}</p>
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">{t.sourceNote}</p>
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
