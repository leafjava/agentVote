"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "../../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../../_components/PortalHeader";

interface BuildCard {
  id: string;
  k: string;
  titleZh: string;
  titleEn: string;
  flowZh: string[];
  flowEn: string[];
  detailsZh: { t: string; d: string }[];
  detailsEn: { t: string; d: string }[];
}

const CAPABILITIES = [
  {
    k: "01",
    icon: "fa-filter",
    titleZh: "案件筛选与前置接待",
    titleEn: "Case Triage & Client Intake",
    descZh:
      "对接客户基础咨询，判断案件类型和复杂程度，过滤无效咨询，专注实际需求优质案源",
    descEn:
      "Handles initial client inquiries, assesses case type and complexity, filters out unqualified requests, and focuses lawyers on high-value matters.",
  },
  {
    k: "02",
    icon: "fa-search",
    titleZh: "法律检索与案例分析",
    titleEn: "Legal Research & Case Analysis",
    descZh:
      "法规与判例检索，智能体理解并输出类案分析报告，且每条结论可溯源至原始文件",
    descEn:
      "Retrieves statutes and precedents, synthesizes similar-case analysis reports, and traces every conclusion back to primary source files.",
  },
  {
    k: "03",
    icon: "fa-database",
    titleZh: "知识沉淀与经验复用",
    titleEn: "Knowledge Capture & Experience Reuse",
    descZh:
      "脱敏清洗聊天、会议、邮件等记录及合同条款，存入知识库，复用经验及专业逻辑，提升效率及精准度",
    descEn:
      "Redacts and cleans chats, meetings, emails, and contract clauses into a private knowledge base to reuse firm expertise and legal reasoning with higher precision.",
  },
  {
    k: "04",
    icon: "fa-file-text-o",
    titleZh: "预审及基础文书起草",
    titleEn: "Pre-Review & Base Document Drafting",
    descZh:
      "进行案件文书起草，标注高风险及缺失条款及与现行法规冲突处，并附修改建议和参考法条",
    descEn:
      "Drafts baseline legal documents, flags high-risk, missing, or conflicting clauses against current statutes, and attaches revision suggestions with legal citations.",
  },
];

const BUILD_SERVICES: BuildCard[] = [
  {
    id: "setup",
    k: "01",
    titleZh: "搭建法律服务 Agent",
    titleEn: "Build the Legal Service Agent",
    flowZh: [
      "确认部署环境",
      "安装运行组件",
      "设定 Agent 职责",
      "接上资料入口",
      "部署配置",
    ],
    flowEn: [
      "Confirm deployment environment",
      "Install runtime components",
      "Define agent duties",
      "Connect data entries",
      "Deployment configuration",
    ],
    detailsZh: [
      {
        t: "确认部署环境",
        d: "和律所确认安装位置（所内服务器、指定主机或私有云），合同、案卷和客户档案全程留在律所可控环境内。",
      },
      {
        t: "安装运行组件",
        d: "部署 Agent 服务、本地知识库与本地推理模型（如 Ollama 等私有方案），问答与文书整理均在客户环境完成。",
      },
      {
        t: "设定 Agent 职责与接上资料入口",
        d: "配置检索工具、身份授权、任务流程与输出模板，按权限分别接入公开法规检索目录与本所私有向量库。",
      },
      {
        t: "部署配置与试运行交付",
        d: "交付可运行的 Agent、部署配置、所内文档导入入口及操作说明，以主办律师选定的典型场景完成验收。",
      },
    ],
    detailsEn: [
      {
        t: "Confirm deployment environment",
        d: "Agree on on-premises hardware or designated servers so contracts, case files, and client records stay inside the firm's boundary.",
      },
      {
        t: "Install runtime components",
        d: "Install the agent service, local knowledge store, and private model runtime (e.g. Ollama) so QA and drafting run internally.",
      },
      {
        t: "Define duties & connect entries",
        d: "Configure search tools, identity permissions, task workflows, and output templates across public legal catalogs and the internal vector store.",
      },
      {
        t: "Deployment configuration & pilot delivery",
        d: "Deliver the runnable agent, configuration, document import portal, and operating manual validated on lawyer-selected pilot scenarios.",
      },
    ],
  },
  {
    id: "public",
    k: "02",
    titleZh: "外部资料接入及检索、查询",
    titleEn: "External Data Ingestion & Search",
    flowZh: [
      "选定公开来源与更新机制",
      "采集并整理文本",
      "建立 Wiki 检索目录",
      "Agent 执行",
    ],
    flowEn: [
      "Select public sources & updates",
      "Collect & clean text",
      "Build Wiki search catalog",
      "Agent execution",
    ],
    detailsZh: [
      {
        t: "选定公开来源与更新机制",
        d: "确认官方法律法规、公开裁判文书与监管文件来源，通过授权接口或公开文档定期增量同步，记录发布机关、生效日期与现行状态。",
      },
      {
        t: "采集并整理文本",
        d: "将公开网页与法规文件转为结构化可检索文本，拆分法规名称、条款号与关键词，单独标记修订及废止文本。",
      },
      {
        t: "建立 Wiki 检索目录",
        d: "按法规、条款与主题建立可跳转的 Wiki 检索目录及全文索引，保留条文之间的引用、修订与上下位关系。",
      },
      {
        t: "Agent 执行检索",
        d: "向 Agent 提供关键词、条文号与语义查询工具，按案件适用时间筛选现行有效文本并返回原文出处。",
      },
    ],
    detailsEn: [
      {
        t: "Select public sources & update schedule",
        d: "Confirm official statutes, published judgments, and regulatory feeds with incremental sync tracking issuer, date, and effective status.",
      },
      {
        t: "Collect & structure text",
        d: "Convert public regulations into structured text separating statute title, article numbers, keywords, and repealed/amended flags.",
      },
      {
        t: "Build navigable Wiki search catalog",
        d: "Organize regulations, articles, and topics into a linked Wiki catalog preserving citation, amendment, and hierarchy graphs.",
      },
      {
        t: "Agent search execution",
        d: "Expose keyword, article-number, and semantic tools that filter by applicable effective date and return primary source citations.",
      },
    ],
  },
  {
    id: "vector",
    k: "03",
    titleZh: "内部文件脱敏导入向量化资料库",
    titleEn: "Internal Document Redaction & Vector DB",
    flowZh: [
      "清点内部文件",
      "向量化文本",
      "分段及标注权限",
      "生成向量库文件",
      "入库后抽查更新",
    ],
    flowEn: [
      "Inventory internal files",
      "Redact & parse text",
      "Chunk & label permissions",
      "Generate vector DB files",
      "Spot-check & update",
    ],
    detailsZh: [
      {
        t: "清点内部文件与脱敏清洗",
        d: "梳理案例、合同、邮件对话、客户档案及扫描件，按律所规则脱敏姓名与敏感信息，未授权卷宗不入库。",
      },
      {
        t: "分段及标注权限",
        d: "按案由、争点、事实与处理结果结构化切分，保留案号、页码、日期与可访问权限标签，确保跨团队/跨客户严格隔离。",
      },
      {
        t: "生成向量库文件",
        d: "使用本地 Embedding 模型生成向量库并同步建立关键词索引，在律所本地环境持久化保存，支持按文档 ID 增量更新。",
      },
      {
        t: "入库后抽查更新",
        d: "以律师标注的典型问题抽查召回率、原文页码定位及越权拦截效果，持续维护索引一致性。",
      },
    ],
    detailsEn: [
      {
        t: "Inventory & redact internal files",
        d: "Audit matters, contracts, email logs, client records, and scans; apply firm redaction rules and exclude unauthorized files.",
      },
      {
        t: "Structure-aware chunking & access tags",
        d: "Split by legal issue, facts, and outcomes while preserving matter ID, page numbers, dates, and role-based access scopes.",
      },
      {
        t: "Generate local vector DB files",
        d: "Encode chunks with a local embedding model alongside keyword indexes, persisted on-premises with incremental per-document rebuilds.",
      },
      {
        t: "Post-load spot checks & updates",
        d: "Benchmark recall, page citations, and permission-denial accuracy against lawyer-labeled queries.",
      },
    ],
  },
  {
    id: "rag",
    k: "04",
    titleZh: "支持智能体执行 RAG 检索优化",
    titleEn: "RAG Retrieval & Generation Optimization",
    flowZh: [
      "接收问题",
      "混合检索重排",
      "提示词结构检索",
      "检索结果生成",
      "审核使用",
    ],
    flowEn: [
      "Receive query",
      "Hybrid retrieval & rerank",
      "Structured prompt assembly",
      "Cited answer generation",
      "Lawyer review & use",
    ],
    detailsZh: [
      {
        t: "接收问题与权限校验",
        d: "解析律师提问中的案由、争点与适用时间，核验当前用户身份、案卷访问权限及对外引用边界。",
      },
      {
        t: "混合检索与重排",
        d: "结合关键词与向量相似度同步召回公开法规与授权本所旧案，按相关性、适用版本及权限执行重排（Rerank）。",
      },
      {
        t: "提示词结构组装与结果生成",
        d: "将重排片段、原文定位及输出规范组装为结构化提示词，由本地模型生成带逐条出处的答复；材料不足时明确提示已查范围与缺失项。",
      },
      {
        t: "律师审核后使用",
        d: "回答页保留原文链接与案卷页码，由承办律师核验条文现行性与引用口径后再正式对外交付。",
      },
    ],
    detailsEn: [
      {
        t: "Receive query & verify access",
        d: "Extract legal issues, articles, and effective dates while enforcing user identity, matter permissions, and citation rules.",
      },
      {
        t: "Hybrid retrieval & reranking",
        d: "Combine keyword and vector search across public regulations and authorized firm files, reranking by relevance and version.",
      },
      {
        t: "Structured prompt & cited generation",
        d: "Assemble reranked passages with source anchors into structured prompts; explicitly report missing materials and searched scope.",
      },
      {
        t: "Lawyer review before delivery",
        d: "Preserve primary links and file page numbers so handling lawyers verify currency and wording before external use.",
      },
    ],
  },
];

const ARCHITECTURE = {
  zh: {
    title: "律所 Agent 的运行架构",
    intro:
      "在律所授权的环境中接入现有资料与业务接口，由 Agent 统一组织检索、生成和核验。",
    sources: [
      {
        title: "外部公开知识",
        detail: "法规 · 公开裁判文书 · 监管文件",
      },
      {
        title: "内部系统文件",
        detail: "案例、合同、邮件对话、客户档案、业务记录",
      },
    ],
    layers: [
      {
        title: "授权与数据接入",
        detail: "核验身份、访问权限、资料版本及引用范围",
      },
      {
        title: "私有知识库",
        detail: "公开法规目录 + 本所关键词索引与向量库",
      },
      {
        title: "Agent 组织执行",
        detail: "任务编排 · 混合检索 · 重排 · 本地模型生成 · 任务恢复",
      },
      {
        title: "核验后交付",
        detail: "结论与依据 · 原文引用 · 缺失资料 · 律师审核",
      },
    ],
    pipelines: [
      {
        title: "离线入库",
        note: "首次导入及资料变更时执行",
        steps: ["文档加载", "清洗脱敏", "结构化切分", "向量化", "写入本地索引"],
      },
      {
        title: "在线问答",
        note: "每次律师提问时执行",
        steps: [
          "问题向量化",
          "混合检索召回",
          "候选重排",
          "组装提示词",
          "生成带出处的答案",
        ],
      },
    ],
    caseLabel: "案例：",
    questionLabel: "提问：",
    question:
      "“这类合同争议有哪些公开法律依据？本所过去如何处理？还需要核对哪些事实？”",
    actionLabel: "操作：",
    action:
      "Agent 先检索适用时间的公开法规，再查授权范围内的旧案，将相关条文、案例争点及处理结果汇总。答复逐条附原文链接或案卷页码，列出缺失的事实或材料，供承办律师审核。",
  },
  en: {
    title: "Law-Firm Agent Runtime Architecture",
    intro:
      "Connects external legal sources and internal firm repositories inside the firm's authorized environment, with the agent orchestrating retrieval, generation, and verification.",
    sources: [
      {
        title: "Public Legal Knowledge",
        detail: "Statutes · Published Judgments · Regulatory Filings",
      },
      {
        title: "Internal System Files",
        detail: "Cases, Contracts, Email Threads, Client Records, Business Logs",
      },
    ],
    layers: [
      {
        title: "Authorization & Data Ingestion",
        detail:
          "Verifies user identity, access permissions, effective versions, and citation boundaries",
      },
      {
        title: "Private Knowledge Base",
        detail: "Public statutory catalog + firm keyword & vector indexes",
      },
      {
        title: "Agent Orchestration",
        detail:
          "Workflow · Hybrid Retrieval · Reranking · Local Model Generation · Task Resumption",
      },
      {
        title: "Verified Delivery",
        detail:
          "Findings & Evidence · Primary Citations · Missing Facts · Lawyer Review",
      },
    ],
    pipelines: [
      {
        title: "Offline Indexing",
        note: "Initial import and incremental updates",
        steps: [
          "Load Docs",
          "Clean & Redact",
          "Structure Chunking",
          "Embed",
          "Persist Local Index",
        ],
      },
      {
        title: "Online QA",
        note: "Executed per lawyer query",
        steps: [
          "Embed Query",
          "Hybrid Recall",
          "Rerank",
          "Assemble Prompt",
          "Generate Cited Answer",
        ],
      },
    ],
    caseLabel: "Case Example:",
    questionLabel: "Query:",
    question:
      "“What public legal grounds apply to this contract dispute? How has our firm handled similar cases? What facts still need verification?”",
    actionLabel: "Workflow:",
    action:
      "The agent first retrieves public regulations effective for the relevant date, then searches authorized internal matters to summarize applicable articles, key dispute issues, and prior outcomes. Each point includes source links or case-file page numbers and flags missing facts or documents for lawyer review.",
  },
} as const;

export default function LegalSolutionPage() {
  const { lang, localizePath } = useLang();
  const isEn = lang === "en";
  const a = isEn ? ARCHITECTURE.en : ARCHITECTURE.zh;
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <>
      <PortalHeader
        subtitleZh="Legal Service · 法律智能体搭建与运营服务"
        subtitleEn="Legal Service · Legal AI Agent Setup & Operations"
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* 面包屑 */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Link href={localizePath("/")} className="hover:text-ink-900">
              {isEn ? "Portal" : "总览"}
            </Link>
            <span>/</span>
            <Link
              href={localizePath("/solutions")}
              className="hover:text-ink-900"
            >
              {isEn ? "Verticals" : "垂类应用"}
            </Link>
            <span>/</span>
            <span className="text-ink-900 font-medium">
              {isEn ? "Legal Service" : "Legal Service 法律服务"}
            </span>
          </div>
          <Link
            href={localizePath("/solutions")}
            className="text-brand-700 hover:underline font-medium"
          >
            ← {isEn ? "All Verticals" : "返回垂类目录"}
          </Link>
        </div>

        {/* Hero 顶部标题卡 */}
        <section className="bg-ink-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-3xl">
            <span className="text-[11px] font-mono uppercase tracking-widest text-teal-300">
              VERTICAL 02 · LEGAL SERVICE · PILOT BLUEPRINT
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold mt-2 leading-tight">
              {isEn
                ? "Legal AI Agent: Professional Setup & Operations Service"
                : "法律智能体 Legal AI Agent：专业搭建与运营服务"}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 mt-3.5 leading-relaxed">
              {isEn
                ? "Legal AI Agent empowers law firms to accelerate external statutory research, internal case analysis, and document drafting—turning tacit legal expertise into reusable knowledge assets while improving client conversion, delivery standardization, and proactive risk control."
                : "法务智能体（Legal AI Agent）提供律所提升对外法规及内部案例检索、梳理及起草的办案效率，将隐形的专业知识与经验资产化，高效响应客户及客源转化，及确保交付质量标准化与前置风控。"}
            </p>
          </div>
          <div className="shrink-0">
            <span className="inline-flex items-center gap-2 text-xs font-medium bg-teal-500/15 border border-teal-400/30 text-teal-200 px-3.5 py-2 rounded-full">
              <i className="fa fa-balance-scale" />
              {isEn ? "Private On-Premises Legal SaaS" : "联合试点架构 · 私有化部署"}
            </span>
          </div>
        </section>

        {/* 专业 Agent 智能体法律服务（四列核心能力，严格按 PPT 批注顺序） */}
        <section className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">
              {isEn ? "Core Capabilities" : "核心能力矩阵"}
            </p>
            <h2 className="text-2xl font-bold text-ink-900">
              {isEn
                ? "Specialized Legal AI Agent Services"
                : "专业 Agent 智能体法律服务"}
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-4xl leading-relaxed">
              {isEn
                ? "Agentic AI applications are reshaping legal services across research, drafting, due diligence, client consultation, and knowledge management—freeing lawyers from repetitive tasks to focus on professional judgment and service."
                : "智能体应用正在从检索、文书、尽调、咨询和知识管理几个层面重塑律师服务，协助律师从重复性事务中解放并聚焦专业判断和服务"}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap) => (
              <article
                key={cap.k}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-teal-600/50 transition"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                    <i className={`fa ${cap.icon}`} />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    {cap.k}
                  </span>
                </div>
                <h3 className="font-bold text-ink-900 text-base">
                  {isEn ? cap.titleEn : cap.titleZh}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {isEn ? cap.descEn : cap.descZh}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* 四项搭建服务（流程卡片 + 可展开实施细则） */}
        <section className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">
              {isEn ? "Implementation Methodology" : "四项搭建服务"}
            </p>
            <h2 className="text-2xl font-bold text-ink-900">
              {isEn
                ? "How We Build Your Legal AI Agent"
                : "我们怎么帮律所把这套 Agent 建起来"}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {isEn
                ? "Legal Agent provides four structured implementation services covering deployment environment, public data ingestion, internal vector databases, and RAG retrieval optimization."
                : "法律 Agent 从部署环境、公开资料接入、内部向量库到 RAG 问答，提供四项搭建服务。"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {BUILD_SERVICES.map((svc) => {
              const isOpen = expandedId === svc.id;
              const flow = isEn ? svc.flowEn : svc.flowZh;
              const details = isEn ? svc.detailsEn : svc.detailsZh;

              return (
                <article
                  key={svc.id}
                  id={svc.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between scroll-mt-24"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">
                        {svc.k}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedId(isOpen ? null : svc.id)
                        }
                        className="text-xs text-slate-500 hover:text-teal-700 font-medium transition"
                      >
                        {isOpen
                          ? isEn
                            ? "Hide details ▲"
                            : "收起实施细则 ▲"
                          : isEn
                            ? "View details ▼"
                            : "展开实施细则 ▼"}
                      </button>
                    </div>

                    <h3 className="mt-3 font-bold text-ink-900 text-base">
                      {svc.k} {isEn ? svc.titleEn : svc.titleZh}
                    </h3>

                    {/* 流程步骤节点 */}
                    <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                      {flow.map((step, idx) => (
                        <div
                          key={step}
                          className="inline-flex items-center gap-1.5"
                        >
                          <span className="text-xs bg-slate-50 border border-slate-200 text-slate-700 rounded-lg px-2.5 py-1.5 font-medium">
                            {step}
                          </span>
                          {idx < flow.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="text-xs text-teal-600 font-bold"
                            >
                              →
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {isOpen && (
                      <ol className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
                        {details.map((item, idx) => (
                          <li
                            key={item.t}
                            className="rounded-xl bg-slate-50 border border-slate-200/80 p-3"
                          >
                            <div className="text-xs font-semibold text-ink-900">
                              {idx + 1}. {item.t}
                            </div>
                            <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                              {item.d}
                            </p>
                          </li>
                        ))}
                      </ol>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 律所 Agent 的运行架构 + 典型问答案例 */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 mb-1">
              {isEn ? "System Architecture" : "系统运行架构"}
            </p>
            <h2 className="text-2xl font-bold text-ink-900">{a.title}</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {a.intro}
            </p>
          </div>

          <div className="rounded-2xl bg-slate-50 p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl mx-auto">
              {a.sources.map((node) => (
                <div
                  key={node.title}
                  className="rounded-xl border border-teal-700 bg-white p-4 text-center"
                >
                  <h3 className="font-semibold text-teal-900">{node.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{node.detail}</p>
                </div>
              ))}
            </div>
            {a.layers.map((node, index) => (
              <div key={node.title} className="max-w-2xl mx-auto">
                <div
                  aria-hidden="true"
                  className="text-center text-2xl font-bold text-teal-700 leading-8"
                >
                  ↓
                </div>
                <div
                  className={
                    index === 2
                      ? "rounded-xl bg-teal-800 text-white p-4 text-center shadow-sm"
                      : "rounded-xl border border-teal-700 bg-white p-4 text-center"
                  }
                >
                  <h3 className="font-bold">{node.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed">{node.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {a.pipelines.map((pipeline) => (
              <div
                key={pipeline.title}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-bold text-ink-900">{pipeline.title}</h3>
                  <span className="text-xs text-slate-500">{pipeline.note}</span>
                </div>
                <ol className="mt-3 grid grid-cols-1 sm:grid-cols-5 gap-2">
                  {pipeline.steps.map((step, index) => (
                    <li
                      key={step}
                      className="rounded-lg bg-teal-50 px-3 py-2.5 text-xs sm:text-sm text-teal-900 font-medium flex items-center gap-2"
                    >
                      <span className="text-xs font-mono text-teal-700">
                        {index + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          {/* 案例：提问与操作 */}
          <div className="rounded-xl bg-slate-100 border border-slate-200 p-5 space-y-2.5">
            <h3 className="font-bold text-ink-900 text-base">{a.caseLabel}</h3>
            <p className="text-sm sm:text-base font-medium text-teal-900 leading-relaxed">
              <span className="font-bold text-ink-900">{a.questionLabel}</span>
              {a.question}
            </p>
            <p className="text-sm text-slate-700 leading-relaxed">
              <span className="font-semibold text-ink-900">{a.actionLabel}</span>
              {a.action}
            </p>
          </div>
        </section>

        {/* 试点联络栏 */}
        <section className="rounded-2xl bg-ink-900 text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-bold text-base sm:text-lg">
              {isEn
                ? "Ready to Pilot a Private Legal AI Agent?"
                : "预约律所私有 Legal AI Agent 联合试点"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              {isEn
                ? "Start with one real weekly legal research & precedent scenario inside your own environment."
                : "可从一个真实高频的法规检索与类案梳理场景起步，在律所本地环境完成试运行与验收。"}
            </p>
          </div>
          <a
            href="mailto:Service@a-rtimax.com"
            className="inline-flex items-center gap-2 bg-white text-ink-900 hover:bg-slate-100 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold shrink-0 transition"
          >
            <i className="fa fa-envelope-o" />
            <span>Service@a-rtimax.com</span>
          </a>
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
