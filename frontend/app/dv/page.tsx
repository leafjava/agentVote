"use client";

import { PortalFooter, PortalHeader } from "../_components/PortalHeader";
import { useLang } from "../_components/LanguageContext";

const COPY = {
  zh: {
    eyebrow: "内部预览 · 未列入门户导航",
    title: "企业知识库怎么建：让 AI 找得到、看得懂、答得准",
    lead: "很多公司的资料并不少。设备手册在共享盘，作业指导书在飞书，旧版还留在 SharePoint，维修记录则在业务系统里。以前，熟悉业务的人知道哪份文件已经作废，也知道同一份资料能不能发给客户。接入 AI 后，这些原来靠员工经验做的判断，也得让 AI 做对：哪份资料是最新且已经生效的？哪份只是内部参考？哪些内容可以对外使用？",
    example:
      "比如，新版设备手册刚上传，还没审批；上一版仍然有效；供应商发来的维修说明则标着“仅供内部使用”。如果只把这三份文件都扔进知识库，AI 很可能挑一份看起来最相关的来答。文件上传得晚，不代表已经生效；员工有权读的资料，也不见得能放进给客户的答复里。",
    threeTitle: "先分清三件事",
    threeLead:
      "企业建知识库，可以先分清三件事：公司的规则按哪版执行，AI 到哪里找依据，今天发生的事又到哪里查。",
    three: [
      {
        k: "01",
        t: "规则按哪版执行",
        d: "生效版本、适用范围和是否可对外，要先标清。上传时间不等于已经生效。",
      },
      {
        k: "02",
        t: "AI 到哪里找依据",
        d: "Wiki 整理常用知识和关系，RAG 在有权访问的资料里先检索再回答。",
      },
      {
        k: "03",
        t: "今天的事到哪里查",
        d: "换芯时间、运行时数、排产计划在业务系统里。规则和记录要一起用。",
      },
    ],
    wikiKicker: "Wiki",
    wikiTitle: "把常用知识和它们之间的关系整理出来",
    wiki: [
      "Wiki 可以理解为一本多人维护、各页之间能互相链接的公司手册。比如，打开一台除尘设备的页面，点一下滤芯型号，就能看到对应的更换规范；回到设备页，还能查到它在哪条产线上、平时由哪个班组维护。比起在一层层文件夹里翻找，这种组织方式能让人顺着问题找到下一份资料。",
      "这也是 Wiki 适合用来梳理知识关系的地方。写设备页的人往往最清楚，它和哪份规范、哪种部件有关。如果只是方便员工顺着页面阅读，标清链接通常就够了。如果还想让系统回答“这款滤芯停产了，会影响哪些设备、哪几条产线”，就可以把这些关系整理成知识图谱，让系统沿着“滤芯适用于哪些设备、设备分别属于哪条产线”逐层查询。",
      "Wiki 可以作为构建知识图谱的来源。两张页面之间有一条链接，人点进去看看就能明白它们的关系。要让系统也能顺着这条线索查下去，就得把“适用于”“属于”“由谁维护”这些关系明确地记录下来。",
      "不用一开始就把共享盘重写一遍。先挑几类常被问、答错会返工的问题，在页面上标清生效版本、适用范围、负责人和原文出处。哪些内容能对外，也要有明确标记，实际访问权限则由系统控制。AI 可以帮忙整理，正式口径和对外范围仍由企业确认。",
    ],
    fig1:
      "图 1｜从滤芯型号出发，可以查到适用的除尘设备和现行更换规范；再顺着设备，找到它所在的生产线和负责维护的班组。",
    ragKicker: "RAG",
    ragTitle: "让 AI 回答之前先找资料",
    rag: [
      "如果员工问“这条产线上的滤芯多久换一次”，AI 可以先在它有权访问的手册和规范里找相关段落，再结合资料回答。这种“先检索，再根据查到的内容生成回答”的方式叫 RAG（检索增强生成）。企业更新一份规范后，可以让检索系统用新的有效版本，不必为了这一次更新重新训练大模型。",
      "很多人觉得 AI 笨，其实往往是资料找得不对。举个例子：关于这款滤芯，库里有五份应该找到的资料，系统只找到了其中三份。如果没找到的两份里恰好有一份写着“粉尘较多的产线要缩短更换周期”，AI 就可能把普通工况的答案给到特殊产线。",
      "这跟检索的召回率有关：五份该找到的资料找到了三份，召回率就是 60%。反过来，如果一共找回十份，只有这三份相关，那检索的精确率就是 30%。前一个数字告诉你漏了多少，后一个告诉你混进了多少无关资料。",
      "不过，有时 AI 连手册都找对了，答案还是错的。问题可能出在更早的一步：这本手册入库时，是怎么切成一段一段的？",
      "为了让系统能从几十页的手册里直接找出有用的几句话，通常会在入库时把文档拆成若干小段。这叫分块（Chunking）。",
    ],
    chunkQuote:
      "普通工况下，滤芯每运行 1,000 小时更换一次。高粉尘工况下，更换周期减半。",
    chunkNote:
      "如果按固定字数切分，恰好把这两句话分开了，AI 只拿到前一句，就会漏掉高粉尘工况下的特殊要求；只拿到后一句，连拿多少小时来“减半”都不知道。",
    chunkTest:
      "判断一段资料切得合不合理，有个简单的办法：把这一段单独拿给新同事看，他能看明白说的是哪种滤芯、在什么条件下、多久换一次吗？",
    chunkRule:
      "所以，整理设备手册时，尽量把型号、适用条件、一般规定和例外放在一起。遇到跨页的参数表，别让下一页的数字丢了表头和单位。段落太长、确实需要拆开时，也可以在检索时把相关的上下文一起取回来。",
    recall: "召回率 60%",
    recallHint: "五份该找到的资料，找到了三份。漏掉的那份可能正好写着特殊工况。",
    precision: "精确率 30%",
    precisionHint: "一共找回十份，只有三份相关。无关资料会把答案带偏。",
    agentKicker: "企业智能体",
    agentTitle: "把知识库里的规则和数据库里的记录用到一起",
    agent: [
      "如果数据在企业自己的数据库里，怎么办？比如问“滤芯多久换一次”，查设备手册就能回答。问“这台设备的滤芯上一次是什么时候换的”，就得去翻维保记录了。",
      "到了车间，班组长更可能直接问一句：“这只滤芯能不能等到周五停机检修的时候一起换？”要回答这句话，光知道更换周期还不够。得知道这台设备用的是哪款滤芯、平时的工况怎么样、上次换完以后已经运行了多少小时，还得看一眼接下来几天的排产。",
      "这些数据企业往往已经有了。设备档案里有型号和工况，维保系统里有换芯记录，设备运行台账里有累计运行时数，生产计划里则能查到周五前还要开机多久。平时，班组长得把这几处的数据凑齐，才能算出答案。",
      "问题在于，很多企业正在使用的 ERP、MES 和维保系统，在设计时并没有考虑过如何让 AI 使用它们。如果要在每套软件里分别做 AI 改造，往往得找不同的供应商协同开发、逐一测试。涉及生产流程的改动，还得重新验证会不会影响车间现有的工作。几套系统改下来，成本就高了。",
      "为此，我们在 Vimala 提出了一种方案：保留企业原有的业务系统，通过云端适配的方式接入企业智能体（AI Agent）。以 Vimala 面向智能制造企业的智能体 Zebra 为例。企业在云端适配层授权 Zebra 调用原有业务系统的接口。原系统的功能如何组织、业务流程如何衔接，都可以保持不变，员工也照原来的方式工作。",
    ],
    fig2:
      "图 2｜企业原有系统提供授权和业务记录，知识库提供规则，Zebra 负责组织执行并核验交付。",
    agentDiff: [
      "这跟直接给 AI 一组接口有什么区别？就拿换滤芯来说，查到一张维保工单，并不等于知道滤芯已经换了。企业原来的维保系统早就区分了开单、实际更换和完工确认，每个状态在业务上都有明确含义。",
      "Zebra 接入的是企业已有的业务功能，连同这些功能原有的含义一起带给 AI。因此，原系统已经定义好的业务规则，不用再从头教给智能体。回到班组长的问题，假设企业已经授权 Zebra 查询维保记录、设备运行时数和排产计划，我们看看它会怎么判断。",
      "Zebra 可以先帮班组长弄清楚，现在这只滤芯究竟是从什么时候开始用的。比如，上一次换芯的工单是周一开的，维修人员周三才换完；昨天又开了一张新工单，但还没执行。按车间的维保规则，Zebra 要找的是最近一次已确认的实际更换记录。算这只滤芯用了多久，起点是周三换芯时设备上的累计运行读数。",
      "沿用前面手册里的例子，假设这台设备处于高粉尘工况，滤芯的更换周期就要从 1,000 个运行小时减半到 500 个。上次换芯时，设备累计运行了 5,200 小时，现在的读数是 5,680 小时。再看排产，到周五停机前还要运行 40 小时。",
    ],
    answerLabel: "Zebra 的答复",
    answer:
      "按目前的排产，等到周五就晚了。这只滤芯已经用了 480 小时，再运行 20 小时就到规定的更换时间。周五停机前还计划运行 40 小时，届时会超出规定周期 20 小时。建议提前安排更换。",
    answerEvidence:
      "答复同时附上对应的手册条款、维保单据、设备读数和排产计划，方便核对。",
    calc: [
      { label: "工况", value: "高粉尘，周期减半为 500 小时" },
      { label: "上次换芯读数", value: "5,200 小时" },
      { label: "当前读数", value: "5,680 小时，已用 480 小时" },
      { label: "距更换还剩", value: "20 小时" },
      { label: "周五前计划运行", value: "40 小时，将超出 20 小时" },
    ],
    fitTitle: "哪些企业适合先试 Zebra",
    fit: [
      "如果你的工厂已经有 ERP、MES 或维保系统，但一个日常问题仍得让员工打开几个系统、找人确认哪条记录算数，这类工作就值得先试。拿换芯来说，班组长还是要决定什么时候安排停机，但可以少做一轮翻手册、找工单、核时数和对排产的工作。问一次，拿到判断和能核对的依据。",
      "这就是 Zebra 作为企业 Agent 运行底座的用处：企业不用给每套业务软件分别建一套 AI 功能，可以先选一个场景，把要用的接口和权限接进来。Zebra 负责把几步查询串起来，保存任务进度，并在交付时说明查到了什么、还有什么没查到。原有的维修安排和审批仍照常走。",
      "要判断值不值得，先拿一个每周都在做、至少要查两个系统的问题试一轮。由业务负责人定清楚哪些记录算数、哪些人有权查。再让人工和 Zebra 用同一批数据各做一次，比较找齐依据用了多久、答案对不对，以及缺一条记录时有没有明说。这样的结果，比一场什么都能问的演示更能说明 Zebra 在你厂里有没有用。",
    ],
    nodes: {
      filter: "滤芯型号",
      device: "除尘设备",
      spec: "现行更换规范",
      line: "生产线",
      team: "维护班组",
      applies: "适用于",
      governed: "对应规范",
      belongs: "属于",
      maintained: "由谁维护",
      systems: "原有业务系统",
      systemsHint: "授权与业务记录",
      kb: "知识库",
      kbHint: "规则与生效版本",
      zebra: "Zebra",
      zebraHint: "组织执行并核验交付",
    },
  },
  en: {
    eyebrow: "Internal preview · not listed in portal navigation",
    title:
      "How to build an enterprise knowledge base AI can find, understand, and answer from",
    lead: "Most companies already have plenty of material. Equipment manuals sit on a shared drive, work instructions live in Feishu, older copies remain on SharePoint, and maintenance records stay in business systems. People who know the work used to decide which file was obsolete, and whether the same material could go to a customer. Once AI is connected, those judgments have to be made correctly by the system: which document is current and in force, which is internal reference only, and which content may be used externally?",
    example:
      "A new equipment manual may have just been uploaded and not yet approved, while the previous version is still in force. A supplier’s maintenance note may be marked internal only. If all three files are simply dropped into the knowledge base, the AI is likely to pick whichever looks most relevant. A later upload is not the same as an effective version. A document an employee may read is not automatically safe to put in a customer reply.",
    threeTitle: "Separate three questions first",
    threeLead:
      "When building a knowledge base, separate three things: which version of the company rule applies, where the AI looks for evidence, and where today’s events are checked.",
    three: [
      {
        k: "01",
        t: "Which rule version applies",
        d: "Mark the effective version, scope, and whether it may be used externally. Upload time is not the same as being in force.",
      },
      {
        k: "02",
        t: "Where the AI looks",
        d: "A wiki organizes common knowledge and relationships. RAG retrieves authorized passages before answering.",
      },
      {
        k: "03",
        t: "Where today’s facts live",
        d: "Last replacement, runtime hours, and the production plan sit in business systems. Rules and records have to be used together.",
      },
    ],
    wikiKicker: "Wiki",
    wikiTitle: "Organize common knowledge and the relationships between pages",
    wiki: [
      "A wiki is a company handbook maintained by many people, with pages that link to one another. Open a dust-collector page, click the filter model, and you reach the replacement rule. Back on the equipment page, you can see which production line it sits on and which crew maintains it. Compared with digging through folders, this lets a person follow the question to the next document.",
      "That is also why a wiki is useful for mapping knowledge relationships. The person writing the equipment page usually knows which rule and which part it relates to. If the goal is only to help staff read from page to page, clear links are often enough. If the system also needs to answer “this filter is discontinued — which machines and which lines are affected?”, those relationships can be organized as a knowledge graph, so the system can follow “which equipment this filter applies to, and which line each machine belongs to.”",
      "A wiki can be a source for that graph. A link between two pages is enough for a person to click through and understand the relationship. For the system to follow the same clue, relationships such as “applies to”, “belongs to”, and “maintained by” have to be recorded explicitly.",
      "The shared drive does not need to be rewritten at the start. Pick a few questions that are asked often and costly when answered wrong. On each page, mark the effective version, scope, owner, and source document. Mark clearly what may be used externally; actual access is still enforced by the system. AI can help organize the material. The official wording and the external scope still need company confirmation.",
    ],
    fig1:
      "Figure 1. Starting from a filter model, you can find the dust collectors it applies to and the current replacement rule; from the machine, you can find its production line and the crew that maintains it.",
    ragKicker: "RAG",
    ragTitle: "Have the AI look up the material before it answers",
    rag: [
      "If an employee asks how often the filter on this line should be replaced, the AI can first search the manuals and rules it is allowed to access, then answer from what it found. This “retrieve first, then generate from the retrieved passages” approach is RAG, retrieval-augmented generation. After a rule is updated, retrieval can use the new effective version without retraining the model for that one change.",
      "When AI seems weak, the material was often retrieved incorrectly. Suppose five documents about this filter should have been found, and the system found only three. If one of the two missing documents says dusty lines need a shorter replacement interval, the AI may give the ordinary-condition answer to a special line.",
      "That is recall: three of the five documents that should have been found means 60% recall. If ten documents come back and only those three are relevant, precision is 30%. The first number says how much was missed. The second says how much irrelevant material was mixed in.",
      "Sometimes the AI finds the right manual and still answers wrong. The problem may sit one step earlier: how was the manual split into passages when it was ingested?",
      "To pull a few useful sentences out of a manual dozens of pages long, documents are usually split into smaller passages at ingest. That is chunking.",
    ],
    chunkQuote:
      "Under ordinary conditions, replace the filter every 1,000 operating hours. Under high-dust conditions, the interval is halved.",
    chunkNote:
      "If a fixed character split separates those two sentences, an AI that only sees the first sentence misses the high-dust rule. An AI that only sees the second sentence does not know what number of hours is being halved.",
    chunkTest:
      "A simple check: give that passage alone to a new colleague. Can they tell which filter it is, under what condition, and how often it should be replaced?",
    chunkRule:
      "When preparing equipment manuals, keep the model, applicable conditions, general rule, and exceptions together. For parameter tables that cross pages, do not let the next page lose the header and units. If a passage is truly too long and must be split, retrieval can still bring the surrounding context back with it.",
    recall: "Recall 60%",
    recallHint:
      "Three of the five documents that should have been found. The missing one may be the special-condition rule.",
    precision: "Precision 30%",
    precisionHint:
      "Ten documents came back, and only three were relevant. Irrelevant passages can pull the answer off course.",
    agentKicker: "Enterprise agent",
    agentTitle: "Use knowledge-base rules together with database records",
    agent: [
      "What if the data lives in the company’s own databases? “How often should this filter be replaced?” can be answered from the equipment manual. “When was this machine’s filter last replaced?” requires the maintenance record.",
      "On the shop floor, a team lead is more likely to ask: “Can this filter wait until Friday’s shutdown for maintenance?” Knowing the interval is not enough. You also need which filter this machine uses, its usual operating condition, how many hours it has run since the last replacement, and the production plan for the next few days.",
      "Companies often already have this data. The equipment file has the model and condition, the maintenance system has replacement records, the runtime log has cumulative hours, and the production plan shows how long the machine will still run before Friday. The team lead usually has to gather those sources before the answer can be calculated.",
      "The difficulty is that many ERP, MES, and maintenance systems were not designed for AI use. Adding AI inside each application often means coordinating different vendors and testing one system at a time. Changes that touch production also have to be revalidated against current shop-floor work. Across several systems, the cost adds up.",
      "Vimala’s approach is to keep the existing business systems and connect an enterprise agent through a cloud adaptation layer. Zebra is Vimala’s agent for intelligent manufacturing. The company authorizes Zebra, in that cloud layer, to call the existing system interfaces. How the original functions are organized, and how the business process connects, can stay the same. Staff keep working the way they already do.",
    ],
    fig2:
      "Figure 2. Existing systems provide authorization and business records, the knowledge base provides the rules, and Zebra organizes execution and checks the delivery.",
    agentDiff: [
      "How is this different from simply giving the AI a set of APIs? Finding a maintenance work order does not mean the filter has already been replaced. The existing maintenance system already distinguishes opening a ticket, the actual replacement, and completion confirmation. Each status has a clear business meaning.",
      "Zebra connects to those existing business functions and brings their original meaning to the AI. Rules the source system already defined do not have to be taught to the agent from scratch. Back to the team lead’s question: assume the company has authorized Zebra to query maintenance records, equipment runtime, and the production plan.",
      "Zebra can first establish when the current filter actually started being used. The previous replacement ticket may have been opened on Monday, while the technician finished on Wednesday. A new ticket may have been opened yesterday and not yet executed. Under the shop’s maintenance rules, Zebra looks for the latest confirmed actual replacement. The starting point for how long this filter has been in use is the cumulative runtime reading at Wednesday’s replacement.",
      "Using the earlier manual example, assume this machine runs in high-dust conditions, so the interval is halved from 1,000 operating hours to 500. At the last replacement the machine had run 5,200 hours. The current reading is 5,680 hours. The production plan still has 40 hours of runtime before Friday’s shutdown.",
    ],
    answerLabel: "Zebra’s reply",
    answer:
      "On the current production plan, waiting until Friday is too late. This filter has already run 480 hours, and 20 more hours will reach the required replacement point. Another 40 hours are planned before Friday’s shutdown, which would exceed the interval by 20 hours. Replace it earlier.",
    answerEvidence:
      "The reply also cites the manual clause, the maintenance ticket, the equipment reading, and the production plan, so the team lead can check them.",
    calc: [
      { label: "Condition", value: "High dust; interval halved to 500 hours" },
      { label: "Reading at last replacement", value: "5,200 hours" },
      { label: "Current reading", value: "5,680 hours; 480 hours used" },
      { label: "Hours remaining", value: "20 hours" },
      { label: "Planned runtime before Friday", value: "40 hours; 20 hours over" },
    ],
    fitTitle: "Which companies should try Zebra first",
    fit: [
      "If the plant already has ERP, MES, or a maintenance system, but a routine question still means opening several systems and asking someone which record counts, that work is worth a first trial. For filter replacement, the team lead still decides when to schedule the shutdown, but can skip a round of reading the manual, finding the ticket, checking hours, and comparing the production plan. One question returns a judgment and the evidence behind it.",
      "That is the use of Zebra as an enterprise agent runtime: the company does not need a separate AI feature inside every business application. It can start with one scenario and connect the interfaces and permissions that scenario needs. Zebra chains the queries, keeps task progress, and says what was found and what was not. Existing maintenance arrangements and approvals continue as before.",
      "To judge whether it is worth it, take one question the plant already answers every week and that requires at least two systems. The business owner defines which records count and who may query them. Then have a person and Zebra each work through the same data, and compare how long it took to gather the evidence, whether the answer was right, and whether a missing record was stated plainly. That result says more about Zebra in this plant than a demo that can be asked anything.",
    ],
    nodes: {
      filter: "Filter model",
      device: "Dust collector",
      spec: "Current replacement rule",
      line: "Production line",
      team: "Maintenance crew",
      applies: "applies to",
      governed: "governed by",
      belongs: "belongs to",
      maintained: "maintained by",
      systems: "Existing systems",
      systemsHint: "Authorization and records",
      kb: "Knowledge base",
      kbHint: "Rules and effective versions",
      zebra: "Zebra",
      zebraHint: "Runs the steps and checks delivery",
    },
  },
} as const;

export default function KnowledgeBasePreviewPage() {
  const { lang } = useLang();
  const t = lang === "en" ? COPY.en : COPY.zh;

  return (
    <>
      <PortalHeader
        subtitleZh="内部预览 · 企业知识库"
        subtitleEn="Internal preview · Enterprise knowledge base"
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
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6">
          <p className="text-sm text-slate-600 leading-relaxed">{t.example}</p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-ink-900">{t.threeTitle}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
            {t.threeLead}
          </p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            {t.three.map((item) => (
              <article
                key={item.k}
                className="bg-white rounded-2xl border border-slate-200 p-5"
              >
                <div className="text-[11px] font-mono text-slate-400">{item.k}</div>
                <h3 className="mt-2 font-semibold text-ink-900">{item.t}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {item.d}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            {t.wikiKicker}
          </p>
          <h2 className="text-xl font-bold text-ink-900">{t.wikiTitle}</h2>
          {t.wiki.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}

          <figure className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] gap-3 items-center">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 text-center">
                <div className="text-xs text-slate-400">{t.nodes.applies}</div>
                <div className="font-semibold text-ink-900 mt-1">{t.nodes.filter}</div>
              </div>
              <div className="hidden sm:block text-slate-400 text-center">→</div>
              <div className="grid grid-cols-1 gap-3">
                <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                  <div className="text-xs text-slate-400">{t.nodes.governed}</div>
                  <div className="font-semibold text-ink-900 mt-1">{t.nodes.device}</div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                  <div className="font-semibold text-ink-900">{t.nodes.spec}</div>
                </div>
              </div>
            </div>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <div className="text-xs text-slate-400">{t.nodes.belongs}</div>
                <div className="font-semibold text-ink-900 mt-1">{t.nodes.line}</div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <div className="text-xs text-slate-400">{t.nodes.maintained}</div>
                <div className="font-semibold text-ink-900 mt-1">{t.nodes.team}</div>
              </div>
            </div>
            <figcaption className="mt-3 text-xs text-slate-500 leading-relaxed">
              {t.fig1}
            </figcaption>
          </figure>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            {t.ragKicker}
          </p>
          <h2 className="text-xl font-bold text-ink-900">{t.ragTitle}</h2>
          {t.rag.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="font-semibold text-ink-900">{t.recall}</div>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {t.recallHint}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="font-semibold text-ink-900">{t.precision}</div>
              <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                {t.precisionHint}
              </p>
            </div>
          </div>

          <blockquote className="rounded-xl border-l-4 border-brand-600 bg-brand-50/60 px-4 py-3 text-sm text-ink-900 leading-relaxed">
            {t.chunkQuote}
          </blockquote>
          <p className="text-sm text-slate-600 leading-relaxed">{t.chunkNote}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{t.chunkTest}</p>
          <p className="text-sm text-slate-600 leading-relaxed">{t.chunkRule}</p>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <p className="text-xs uppercase tracking-widest text-slate-400">
            {t.agentKicker}
          </p>
          <h2 className="text-xl font-bold text-ink-900">{t.agentTitle}</h2>
          {t.agent.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}

          <figure className="rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:p-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <div className="font-semibold text-ink-900">{t.nodes.systems}</div>
                <div className="text-xs text-slate-500 mt-1">{t.nodes.systemsHint}</div>
              </div>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-3">
                <div className="font-semibold text-ink-900">{t.nodes.kb}</div>
                <div className="text-xs text-slate-500 mt-1">{t.nodes.kbHint}</div>
              </div>
              <div className="rounded-xl bg-ink-900 text-white px-4 py-3">
                <div className="font-semibold">{t.nodes.zebra}</div>
                <div className="text-xs text-slate-300 mt-1">{t.nodes.zebraHint}</div>
              </div>
            </div>
            <figcaption className="mt-3 text-xs text-slate-500 leading-relaxed">
              {t.fig2}
            </figcaption>
          </figure>

          {t.agentDiff.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {t.calc.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-3"
              >
                <div className="text-[11px] text-slate-400">{item.label}</div>
                <div className="mt-1 text-sm font-medium text-ink-900 leading-snug">
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-ink-900 text-white p-5">
            <div className="text-[11px] uppercase tracking-widest text-cyan-300">
              {t.answerLabel}
            </div>
            <p className="mt-2 text-sm sm:text-base leading-relaxed">{t.answer}</p>
            <p className="mt-3 text-xs text-slate-300 leading-relaxed">
              {t.answerEvidence}
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 space-y-4">
          <h2 className="text-xl font-bold text-ink-900">{t.fitTitle}</h2>
          {t.fit.map((paragraph) => (
            <p key={paragraph} className="text-sm text-slate-600 leading-relaxed">
              {paragraph}
            </p>
          ))}
        </section>
      </main>

      <PortalFooter />
    </>
  );
}
