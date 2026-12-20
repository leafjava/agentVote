"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useLang } from "../_components/LanguageContext";
import { PortalFooter, PortalHeader } from "../_components/PortalHeader";

type Stance = "support" | "cautious" | "oppose";
type SegmentKey = "core" | "supply" | "caution";
type RegionKey = "tier1" | "outer";

interface SandboxPersona {
  id: string;
  nameZh: string;
  nameEn: string;
  roleZh: string;
  roleEn: string;
  segment: SegmentKey;
  region: RegionKey;
  baseWeight: number;
  stance: Stance;
  confidence: number;
  factorZh: string;
  factorEn: string;
  metricZh: string;
  metricEn: string;
  round1Zh: string;
  round1En: string;
  round2Zh?: string;
  round2En?: string;
}

interface SandboxScenario {
  id: string;
  labelZh: string;
  labelEn: string;
  kickerZh: string;
  kickerEn: string;
  defaultPromptZh: string;
  defaultPromptEn: string;
  targetPopZh: string;
  targetPopEn: string;
  dataNoteZh: string;
  dataNoteEn: string;
  personas: SandboxPersona[];
  recommendations: {
    highSupportZh: string;
    highSupportEn: string;
    balancedZh: string;
    balancedEn: string;
    highCautionZh: string;
    highCautionEn: string;
  };
  risksZh: string[];
  risksEn: string[];
}

const SEGMENT_LABEL: Record<SegmentKey, { zh: string; en: string }> = {
  core: { zh: "核心决策/高频客群", en: "Core Buyers / High-Frequency" },
  supply: { zh: "供给/渠道生态", en: "Supply & Channel Ecosystem" },
  caution: { zh: "价格敏感/合规审慎", en: "Price-Sensitive / Risk-Averse" },
};

const REGION_LABEL: Record<RegionKey, { zh: string; en: string }> = {
  tier1: { zh: "华东一线", en: "Tier-1 Metro" },
  outer: { zh: "全国外溢", en: "Broader Market" },
};

const SCENARIOS: SandboxScenario[] = [
  {
    id: "shanghai-tea",
    labelZh: "商圈新茶饮选址与定价",
    labelEn: "Metro Retail Tea Pricing & Location",
    kickerZh: "消费零售 · 商圈仿真",
    kickerEn: "Consumer Retail · District ABM",
    defaultPromptZh:
      "在上海徐汇/长宁核心商圈推出 28 元定价的新中式现制茶饮品牌，次季复购率能否维持 30% 以上？",
    defaultPromptEn:
      "Can a new $4 / ¥28 premium freshly-brewed tea brand in Shanghai's Xuhui/Changning CBD sustain >30% repeat purchase in Q2?",
    targetPopZh: "模拟 1,000 位商圈相关主体（消费者 + 门店竞品 + 供给渠道）",
    targetPopEn:
      "Simulating 1,000 weighted district stakeholders (consumers + competing owners + supply chain)",
    dataNoteZh:
      "演示样本依据商圈客群层级、价格弹性与门店坪效模型构造；企业正式试点时可替换为授权 POS 与商圈人口联合分布。",
    dataNoteEn:
      "Preview cohort models demographic tiers, price elasticity, and store unit economics; enterprise pilots plug in authorized POS & census joint distributions.",
    personas: [
      {
        id: "p1",
        nameZh: "陈岚 · 金融白领",
        nameEn: "Lan Chen · Finance Professional",
        roleZh: "长宁写字楼 29 岁高频茶饮用户",
        roleEn: "29yo CBD office worker, frequent buyer",
        segment: "core",
        region: "tier1",
        baseWeight: 180,
        stance: "support",
        confidence: 0.84,
        factorZh: "工作日午后轻负担社交与低糖现泡心智稳定",
        factorEn: "Strong weekday afternoon demand for low-sugar freshly brewed tea",
        metricZh: "周频 2.6 杯 · 25-30 元接受度 72%",
        metricEn: "2.6 cups/wk · 72% acceptance at ¥25–30",
        round1Zh:
          "如果在甲级写字楼 300 米内能做到 8 分钟取杯且强调真原叶低糖，28 元在工作日社交场景下具备复购基础。",
        round1En:
          "Within 300m of Grade-A offices with sub-8-minute pickup and authentic low-sugar positioning, ¥28 works well for weekday afternoon orders.",
        round2Zh:
          "回应竞品店主：纯靠包装打卡确实只能卖首杯，但如果搭配 22 元工作日订阅券，我的周复购可以保持在 2 次以上。",
        round2En:
          "Reply to franchise owner: aesthetics alone only drive trial, but a ¥22 weekday subscription pass would keep me reordering 2x/week.",
      },
      {
        id: "p2",
        nameZh: "周启明 · 商圈加盟店主",
        nameEn: "Qiming Zhou · Local Franchise Owner",
        roleZh: "徐汇区 3 家连锁茶饮门店经营者",
        roleEn: "Operates 3 chain tea outlets in Xuhui",
        segment: "supply",
        region: "tier1",
        baseWeight: 140,
        stance: "oppose",
        confidence: 0.88,
        factorZh: "核心点位租金与同价位头部品牌补贴挤压单店回本周期",
        factorEn: "Prime CBD rent and incumbent discounting squeeze payback period",
        metricZh: "500m 内同品类门店 11 家 · 租金占比 24%",
        metricEn: "11 rival stores within 500m · 24% rent ratio",
        round1Zh:
          "徐汇核心商圈 500 米内已有超过 10 家茶饮，28 元脱离了目前 16-22 元主流走量带，非节假日自然进店率压力极大。",
        round1En:
          "There are already 10+ tea shops within 500m. ¥28 sits above the ¥16–22 volume sweet spot, putting heavy pressure on weekday walk-in traffic.",
        round2Zh:
          "回应白领与选址顾问：一旦用订阅券拉低实付到 22 元，毛利率会跌破 58%，单店日杯量必须过 420 杯才能打平。",
        round2En:
          "Reply to office buyer & advisor: discounting net ticket down to ¥22 cuts gross margin below 58%, forcing >420 cups/day just to break even.",
      },
      {
        id: "p3",
        nameZh: "林可 · Z 世代社媒消费者",
        nameEn: "Ke Lin · Gen-Z Social Consumer",
        roleZh: "23 岁内容创作者 · 关注新品联名",
        roleEn: "23yo content creator tracking brand collabs",
        segment: "core",
        region: "tier1",
        baseWeight: 150,
        stance: "cautious",
        confidence: 0.76,
        factorZh: "首杯转化靠视觉与联名，但次季复购高度依赖风味记忆点",
        factorEn: "Visual collabs drive month-1 hype, but Q2 retention requires signature taste",
        metricZh: "首月打卡意愿 81% · 60 天留存均值 21%",
        metricEn: "81% trial intent · 21% avg 60-day retention",
        round1Zh:
          "28 元做高颜值包装或限定杯套，前两周我肯定会去打卡发图文，但第二个月如果没持续推新，大概率会切回常喝品牌。",
        round1En:
          "I will definitely visit in weeks 1–2 for seasonal packaging and social posts, but without fresh SKUs in month 2 I will revert to my usual staple.",
      },
      {
        id: "p4",
        nameZh: "顾明 · 茶饮供应链总监",
        nameEn: "Ming Gu · Supply Chain Director",
        roleZh: "华东区域乳品与原叶茶集采负责人",
        roleEn: "Regional dairy & whole-leaf procurement lead",
        segment: "supply",
        region: "tier1",
        baseWeight: 120,
        stance: "support",
        confidence: 0.81,
        factorZh: "原叶现萃与鲜奶冷链损耗可控，28 元价位保留足够研发空间",
        factorEn: "Manageable cold-chain waste leaves healthy R&D headroom at ¥28",
        metricZh: "单杯原料 BOM 约 6.8 元 · 毛利空间 > 70%",
        metricEn: "Cup BOM ~¥6.8 · gross margin >70%",
        round1Zh:
          "从成本端看，28 元售价允许使用高等级单一产区茶底和冷链鲜乳，产品风味差异化比 15 元卷价格带的门店更容易做出来。",
        round1En:
          "At ¥28, ingredient budget supports single-origin tea leaves and fresh cold-chain milk, making genuine flavor differentiation much easier than at ¥15.",
      },
      {
        id: "p5",
        nameZh: "许静 · 商业地产选址顾问",
        nameEn: "Jing Xu · Retail Leasing Advisor",
        roleZh: "一线城市购物中心招商与客流分析",
        roleEn: "Tier-1 mall leasing & footfall strategist",
        segment: "supply",
        region: "tier1",
        baseWeight: 130,
        stance: "cautious",
        confidence: 0.83,
        factorZh: "B1 快取动线与 L1 体验店投资模型完全不同",
        factorEn: "B1 commuter grab-and-go economics vastly outperform L1 flagship rent",
        metricZh: "B1 租金低 35% · 转化率高 1.4x",
        metricEn: "B1 rent -35% · commuter conversion 1.4x",
        round1Zh:
          "建议不要直接拿一楼大面积高租铺位。若压缩到 25㎡ 写字楼联通口快取店，同时推 22 元基础款 + 28 元旗舰款双价带，存活率会明显改善。",
        round1En:
          "Avoid expensive L1 flagship space initially. A compact 25m² metro-linked pickup kiosk with a ¥22 core + ¥28 flagship dual tier sharply raises survival odds.",
      },
      {
        id: "p6",
        nameZh: "赵衡 · 消费品早期投资人",
        nameEn: "Heng Zhao · Consumer VC Partner",
        roleZh: "关注连锁餐饮 UE 与复购曲线",
        roleEn: "Focuses on F&B unit economics & cohort retention",
        segment: "caution",
        region: "outer",
        baseWeight: 110,
        stance: "oppose",
        confidence: 0.86,
        factorZh: "单一 28 元定价缺乏全国复制弹性，易陷入“网红首季高、次季断崖”",
        factorEn: "Single ¥28 price limits nationwide scaling and risks Q2 cliff",
        metricZh: "行业次季复购中位数 24% · 目标线 30% 偏激进",
        metricEn: "Sector Q2 repeat median 24% vs 30% target",
        round1Zh:
          "如果核心指标设在次季复购 30% 以上，单一 28 元定价风险偏高。投资视角下更想看到不依赖平台补贴的自然复购曲线。",
        round1En:
          "Targeting >30% Q2 repeat solely at ¥28 is aggressive. Investors look for organic retention curves that hold up without delivery subsidies.",
      },
      {
        id: "p7",
        nameZh: "孙涛 · 外卖平台区域运营",
        nameEn: "Tao Sun · Delivery Platform Ops",
        roleZh: "负责长宁/徐汇茶饮品类流量分发",
        roleEn: "Manages CBD beverage delivery campaigns",
        segment: "supply",
        region: "tier1",
        baseWeight: 85,
        stance: "cautious",
        confidence: 0.79,
        factorZh: "28 元高客单在满减后实付 21-24 元更容易撬动拼单转化",
        factorEn: "¥28 anchor converts strongly in 2-cup office bundles after promo",
        metricZh: "外卖占比约 48% · 双杯拼单转化 +19%",
        metricEn: "48% delivery mix · 2-cup bundle conv. +19%",
        round1Zh:
          "线上渠道 28 元标价配合双杯下午茶套餐非常吃香，但必须提前算清平台扣点与配送补贴，避免高流水低利润。",
        round1En:
          "A ¥28 list price paired with office 2-cup bundles converts very well online, provided commission and delivery subsidies are carefully modeled.",
      },
      {
        id: "p8",
        nameZh: "王磊 · 价格敏感型通勤族",
        nameEn: "Lei Wang · Value-Conscious Commuter",
        roleZh: "34 岁周边园区工程师 · 关注性价比",
        roleEn: "34yo tech-park engineer focused on value",
        segment: "caution",
        region: "outer",
        baseWeight: 85,
        stance: "oppose",
        confidence: 0.9,
        factorZh: "9.9–16 元现磨咖啡与平价茶饮已形成极强替代锚点",
        factorEn: "¥9.9–16 coffee and value tea chains anchor daily drink spend",
        metricZh: "日均饮品预算 15 元 · 28 元仅用于偶发请客",
        metricEn: "Daily beverage budget ¥15 · ¥28 occasional only",
        round1Zh:
          "同样提神解渴，楼下 12 元拿铁和 16 元果茶已经够好喝了。除非请客户或买一送一，否则 28 元不会成为日常复购选项。",
        round1En:
          "With ¥12 lattes and ¥16 fruit teas downstairs, ¥28 won't become a daily habit unless it's a BOGO promo or treating a client.",
      },
    ],
    recommendations: {
      highSupportZh:
        "群体仿真显示一线核心客群对高质原叶存在支付意愿，建议以「写字楼快取小店 + 28 元旗舰款/22 元订阅款」切入，重点守住次月复购。",
      highSupportEn:
        "Simulation indicates viable willingness-to-pay among Tier-1 CBD buyers. Launch via a compact office pickup kiosk with a ¥28 flagship + ¥22 weekday subscription tier.",
      balancedZh:
        "群体意见呈现明显分化：写字楼白领与供应链支持差异化溢价，但竞品店主与价格敏感客群指出 28 元脱离主流走量带。建议采用「22 元引流款 + 28 元利润款」双价带测试。",
      balancedEn:
        "Cohort splits clearly: CBD buyers and supply chain back quality differentiation, while franchise owners and value buyers warn ¥28 misses the volume sweet spot. Test a ¥22 entry + ¥28 flagship dual-tier menu.",
      highCautionZh:
        "在当前保守与价格敏感权重下，单一 28 元定价在次季维持 30% 复购的概率偏低。建议先通过快闪或写字楼联名做 4 周小样本付费验证，再决定重资产开店。",
      highCautionEn:
        "Under price-sensitive weighting, sustaining >30% Q2 repeat at a single ¥28 price is unlikely. Run a 4-week office pop-up before committing to full store capex.",
    },
    risksZh: [
      "补贴依赖陷阱：若通过大额券把 28 元拉低至 20 元保复购，停补后将触发断崖式流失。",
      "社媒打卡失真：首月由 Z 世代贡献的排队流量易掩盖真实自然复购不足。",
      "选址错配：首店若盲目追求商场 L1 形象铺，租金成本将直接吞噬高毛利优势。",
    ],
    risksEn: [
      "Subsidy trap: heavy discounting to ¥20 masks weak organic demand and causes a cliff once promos end.",
      "Hype distortion: month-1 Gen-Z queues can overstate steady-state repeat purchase.",
      "Lease mismatch: overpaying for L1 mall frontage erodes the 70% gross margin cushion.",
    ],
  },
  {
    id: "enterprise-ai",
    labelZh: "企业级多智能体采购预算",
    labelEn: "Enterprise Multi-Agent Procurement",
    kickerZh: "B2B 战略 · 高管调研",
    kickerEn: "B2B Strategy · Executive ABM",
    defaultPromptZh:
      "2026 年华东中大型企业采购多智能体自动化平台时，是否愿意为「可审计决策留痕」支付 30% 以上溢价？",
    defaultPromptEn:
      "Will mid-to-large enterprises pay a >30% premium for auditable decision trails when procuring multi-agent automation platforms in 2026?",
    targetPopZh: "模拟 1,000 位企业决策链角色（CIO / 合规 / 财务 / 业务 / 渠道）",
    targetPopEn:
      "Simulating 1,000 weighted B2B buying-committee roles (CIO, Compliance, CFO, Engineering, Channel)",
    dataNoteZh:
      "演示样本模拟中大型企业多角色联合决策（Buying Committee），还原跨部门博弈与一票否决机制。",
    dataNoteEn:
      "Simulates enterprise buying committees to surface cross-department trade-offs and CFO/security veto dynamics.",
    personas: [
      {
        id: "e1",
        nameZh: "沈明远 · 先进制造 CIO",
        nameEn: "Mingyuan Shen · Manufacturing CIO",
        roleZh: "年营收 40 亿制造业集团信息官",
        roleEn: "CIO at $600M industrial group",
        segment: "core",
        region: "tier1",
        baseWeight: 170,
        stance: "support",
        confidence: 0.85,
        factorZh: "传统黑盒 AI 无法接入 ERP/OA 审批链，可审计摘要是上线前提",
        factorEn: "Auditable trails are mandatory to plug AI into ERP/OA approval chains",
        metricZh: "IT 预算中 AI 占比升至 18% · 审批留痕为硬需求",
        metricEn: "AI share of IT budget 18% · audit trail mandatory",
        round1Zh:
          "我们不是缺聊天机器人，而是缺能进采购评审和异常响应流程、且出了问题能追溯依据的系统。只要能对接现有 OA，30% 溢价在预算内。",
        round1En:
          "We don't need another chatbot—we need traceable reasoning that plugs into procurement and incident approvals. If it integrates with our OA, a 30% premium is justified.",
        round2Zh:
          "回应财务总监：审计留痕本身能把合规复盘人力缩短一半，这笔溢价可以折算进风控与人工节约的 ROI 里。",
        round2En:
          "Reply to CFO: structured audit trails cut post-incident compliance hours in half, directly paying back the premium.",
      },
      {
        id: "e2",
        nameZh: "陆薇 · 跨国药企合规总监",
        nameEn: "Wei Lu · Pharma Compliance Director",
        roleZh: "负责数据出境与算法审计门禁",
        roleEn: "Leads data governance & AI audit sign-off",
        segment: "caution",
        region: "tier1",
        baseWeight: 160,
        stance: "support",
        confidence: 0.91,
        factorZh: "多租户权限隔离、私有部署与证据溯源决定能否过安全评审",
        factorEn: "Tenant isolation & evidence traceability are hard security gates",
        metricZh: "无审计留痕方案过审率 < 10%",
        metricEn: "Approval rate without audit trail < 10%",
        round1Zh:
          "对我而言这不是溢价问题，而是准入门槛。没有结构化证据绑定与权限隔离的 Agent 方案，安全委员会根本不会放行。",
        round1En:
          "This isn't a nice-to-have premium—it's a gatekeeper. Our security committee blocks black-box agent tools that lack evidence binding and tenant isolation.",
      },
      {
        id: "e3",
        nameZh: "何俊 · 零售集团财务总监",
        nameEn: "Jun He · Retail Group CFO",
        roleZh: "把控软件采购 ROI 与回本周期",
        roleEn: "Controls IT ROI & payback period",
        segment: "caution",
        region: "tier1",
        baseWeight: 150,
        stance: "oppose",
        confidence: 0.84,
        factorZh: "2026 年 IT 支出仍强调 12 个月内可见现金流回报，抵触抽象溢价",
        factorEn: "Requires <12-month cash payback; resists abstract compliance premiums",
        metricZh: "要求单项目回本周期 <= 10 个月",
        metricEn: "Target project payback <= 10 months",
        round1Zh:
          "30% 溢价必须绑定可量化的降本指标，比如把单次市调或评审费用从 100 万压到 30 万。如果只是多了一份审计报告，财务部很难批复。",
        round1En:
          "A 30% premium must tie to hard cost savings—like cutting external research spend by 70%. Finance won't sign off on audit logs alone.",
        round2Zh:
          "回应 CIO：同意按结果付费或先做 10-20 万级单项目试点，验证能替代外部咨询费后再谈年度 SaaS 订阅。",
        round2En:
          "Reply to CIO: I would approve a scoped $15–30K pilot replacing external consulting fees before committing to an annual SaaS license.",
      },
      {
        id: "e4",
        nameZh: "唐宁 · 科技公司研发 VP",
        nameEn: "Ning Tang · VP of Engineering",
        roleZh: "管理 120 人工程团队 · 评估自研 vs 外采",
        roleEn: "Leads 120 engineers; weighs build vs buy",
        segment: "core",
        region: "tier1",
        baseWeight: 130,
        stance: "cautious",
        confidence: 0.78,
        factorZh: "核心编排倾向自研，但愿意采购标准化 Skill 协议与评测基建",
        factorEn: "Prefers lightweight Skill protocols & APIs over closed suites",
        metricZh: "外采倾向：轻协议组件 > 重黑盒平台",
        metricEn: "Buy preference: modular APIs > closed platforms",
        round1Zh:
          "如果是封闭重平台，我们研发团队宁愿自己写。但如果提供轻量 Skill.md 协议和开箱即用的多模型表决/决策包组件，我们会考虑采购。",
        round1En:
          "We'd build in-house rather than adopt a closed monolith, but an open Skill.md protocol with ready-to-use decision packs is attractive.",
      },
      {
        id: "e5",
        nameZh: "杨国栋 · 国资数字化专班",
        nameEn: "Guodong Yang · Smart Park Lead",
        roleZh: "园区智慧治理与绿电监测项目负责人",
        roleEn: "Heads public-sector green park telemetry",
        segment: "supply",
        region: "tier1",
        baseWeight: 130,
        stance: "support",
        confidence: 0.82,
        factorZh: "政府与国资专案对可控性、可解释性与权威背书要求极高",
        factorEn: "Public-sector programs weight explainability & auditability above price",
        metricZh: "专案评审权重：安全可控 40% · 价格 25%",
        metricEn: "RFP weights: governance 40% · price 25%",
        round1Zh:
          "在园区碳排与政策调研场景里，能交代“结论怎么算出来的、参考了哪些数据源”比模型参数大多少更关键，这部分溢价完全合理。",
        round1En:
          "In green-park carbon and policy studies, proving how conclusions were derived matters far more than raw model size.",
      },
      {
        id: "e6",
        nameZh: "郑凯 · 企业 SaaS 渠道合伙人",
        nameEn: "Kai Zheng · B2B Channel Partner",
        roleZh: "覆盖华东/华中 80 家腰部企业客户",
        roleEn: "Distributes enterprise SaaS to 80 mid-market firms",
        segment: "supply",
        region: "outer",
        baseWeight: 100,
        stance: "cautious",
        confidence: 0.8,
        factorZh: "腰部客户预算敏感，先用低门槛项目制切入再转年费更现实",
        factorEn: "Mid-market closes 3x faster via scoped pilots before annual SaaS",
        metricZh: "首单客单价甜点区：8–25 万元",
        metricEn: "Initial pilot sweet spot: $12K–$35K",
        round1Zh:
          "一线头部愿意为审计付费，但腰部客户更在意交付周期。把首单包装成明确交付物的调研/诊断服务，成交速度会快三倍。",
        round1En:
          "Enterprise leaders pay for auditability, while mid-market buyers want fast deliverables. Land with a fixed-scope pilot, then expand to SaaS.",
      },
      {
        id: "e7",
        nameZh: "高敏 · 供应链运营总监",
        nameEn: "Min Gao · Supply Chain Ops Director",
        roleZh: "负责多供应商比价与履约风险",
        roleEn: "Oversees vendor evaluations & SLA risk",
        segment: "core",
        region: "outer",
        baseWeight: 80,
        stance: "cautious",
        confidence: 0.75,
        factorZh: "少数风险意见不被票数淹没对供应商评审很有价值",
        factorEn: "Preserving minority risk objections prevents costly vendor failures",
        metricZh: "年评审次数 > 150 次",
        metricEn: ">150 vendor reviews/year",
        round1Zh:
          "我们最怕少数风控红线被多数业务票盖掉。如果系统能自动保留少数派证据，我愿意推动试点，但溢价希望控制在 15%-20%。",
        round1En:
          "Preserving minority risk flags instead of burying them in majority votes is valuable—I'd back a pilot at a 15–20% premium.",
      },
      {
        id: "e8",
        nameZh: "方旭 · 业务部门项目经理",
        nameEn: "Xu Fang · Business Project Manager",
        roleZh: "一线终端用户 · 关注操作复杂度",
        roleEn: "End user sensitive to daily workflow friction",
        segment: "caution",
        region: "outer",
        baseWeight: 80,
        stance: "oppose",
        confidence: 0.77,
        factorZh: "若证据绑定增加了员工手动填写负担，一线使用率会迅速下降",
        factorEn: "Manual evidence entry kills frontline adoption immediately",
        metricZh: "单次操作容忍时长 <= 3 分钟",
        metricEn: "Max workflow friction <= 3 min/task",
        round1Zh:
          "如果所有证据抓取都由 Agent 自动完成我举双手赞成；但若需要业务人员手工补填一堆字段，这个工具很快就会沦为摆设。",
        round1En:
          "If agents auto-attach evidence I'm all in; if business staff have to fill out extra forms manually, adoption will collapse.",
      },
    ],
    recommendations: {
      highSupportZh:
        "CIO、合规与国资专班形成强共识：可审计与证据溯源是企业级刚需。建议主打「私有化/权限隔离 + 决策包直连 OA」，采用年度订阅 + 行业包定价。",
      highSupportEn:
        "Strong alignment across CIO, Compliance, and Public-Sector leads: auditable trails are a must-have gate. Lead with tenant isolation + OA integration on annual SaaS pricing.",
      balancedZh:
        "技术与合规部门认可审计价值，但财务与一线业务紧盯回本周期与易用性。最佳切入路径是「低门槛单次项目制试点（替代外部咨询/调研费用）→ 跑通 ROI 后转年度 SaaS」。",
      balancedEn:
        "Tech and compliance value auditability while Finance demands fast payback. Best GTM: land with a low-friction scoped pilot replacing consulting spend, then convert to annual SaaS.",
      highCautionZh:
        "在预算收紧的样本权重下，直接收取 30% 平台溢价阻力较大。建议把「可审计留痕」作为标准版标配卖点，以更快的成交周期替代高溢价策略。",
      highCautionEn:
        "Under tight-budget weighting, charging an explicit 30% premium faces CFO pushback. Bundle audit trails into the standard tier to accelerate deal velocity.",
    },
    risksZh: [
      "财务否决权：即使 CIO 与合规支持，若缺少明确的替代成本测算，项目仍易在 CFO 环节卡死。",
      "一线抵触：证据绑定必须由 Agent 自动抓取，严禁转嫁为员工手工录入负担。",
      "过度平台化：中大厂研发团队偏爱轻量协议与 API 组件，反感强绑定的黑盒全家桶。",
    ],
    risksEn: [
      "CFO veto risk: without explicit cost-displacement ROI, deals stall in finance review.",
      "Frontline friction: evidence binding must be automated by agents, never manual forms.",
      "Monolith fatigue: engineering teams prefer modular Skill.md protocols over closed suites.",
    ],
  },
];

const STANCE_META: Record<
  Stance,
  { zh: string; en: string; badge: string; bar: string }
> = {
  support: {
    zh: "支持 / 乐观",
    en: "Support / Positive",
    badge: "bg-emerald-100 text-emerald-700",
    bar: "bg-emerald-500",
  },
  cautious: {
    zh: "审慎 / 条件成立",
    en: "Conditional / Cautious",
    badge: "bg-amber-100 text-amber-800",
    bar: "bg-amber-400",
  },
  oppose: {
    zh: "反对 / 高风险",
    en: "Oppose / High Risk",
    badge: "bg-rose-100 text-rose-700",
    bar: "bg-rose-500",
  },
};

export default function SandboxPage() {
  const { lang, localizePath } = useLang();
  const isEn = lang === "en";

  const [scenarioId, setScenarioId] = useState<string>(SCENARIOS[0].id);
  const scenario =
    SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];

  const [customTopic, setCustomTopic] = useState<string>("");
  const [agentCount, setAgentCount] = useState<6 | 8>(6);
  const [eastChinaWeight, setEastChinaWeight] = useState<number>(65);
  const [cautionWeight, setCautionWeight] = useState<number>(35);

  const [isRunning, setIsRunning] = useState(false);
  const [revealedCount, setRevealedCount] = useState<number>(6);
  const [showRound2, setShowRound2] = useState<boolean>(true);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const defaultTopic = isEn
    ? scenario.defaultPromptEn
    : scenario.defaultPromptZh;

  useEffect(() => {
    setCustomTopic("");
    setRevealedCount(agentCount);
    setShowRound2(true);
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
  }, [scenario.id, agentCount]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const activePersonas = useMemo(
    () => scenario.personas.slice(0, agentCount),
    [scenario, agentCount],
  );

  const weightedPersonas = useMemo(() => {
    const eastFactor = eastChinaWeight / 65;
    const outerFactor = (100 - eastChinaWeight) / 35;
    const cautionFactor = cautionWeight / 35;
    const optimFactor = (100 - cautionWeight) / 65;

    const raw = activePersonas.map((p) => {
      const regMul = p.region === "tier1" ? eastFactor : outerFactor;
      const segMul =
        p.segment === "caution" || p.stance === "oppose"
          ? cautionFactor
          : optimFactor;
      return {
        ...p,
        rawScore: Math.max(15, p.baseWeight * regMul * segMul),
      };
    });

    const totalRaw = raw.reduce((acc, item) => acc + item.rawScore, 0) || 1;
    return raw.map((item) => ({
      ...item,
      sampleSize: Math.round((item.rawScore / totalRaw) * 1000),
    }));
  }, [activePersonas, eastChinaWeight, cautionWeight]);

  const visiblePersonas = weightedPersonas.slice(0, revealedCount);

  const stats = useMemo(() => {
    const totals: Record<Stance, number> = {
      support: 0,
      cautious: 0,
      oppose: 0,
    };
    for (const p of visiblePersonas) {
      totals[p.stance] += p.sampleSize;
    }
    const grand = totals.support + totals.cautious + totals.oppose || 1;
    const pct = {
      support: Math.round((totals.support / grand) * 100),
      cautious: Math.round((totals.cautious / grand) * 100),
      oppose: Math.max(
        0,
        100 -
          Math.round((totals.support / grand) * 100) -
          Math.round((totals.cautious / grand) * 100),
      ),
    };

    const segments: SegmentKey[] = ["core", "supply", "caution"];
    const crosstabs = segments.map((seg) => {
      const items = visiblePersonas.filter((p) => p.segment === seg);
      const s = items
        .filter((i) => i.stance === "support")
        .reduce((a, b) => a + b.sampleSize, 0);
      const c = items
        .filter((i) => i.stance === "cautious")
        .reduce((a, b) => a + b.sampleSize, 0);
      const o = items
        .filter((i) => i.stance === "oppose")
        .reduce((a, b) => a + b.sampleSize, 0);
      const sum = s + c + o;
      return {
        segment: seg,
        total: sum,
        supportPct: sum ? Math.round((s / sum) * 100) : 0,
        cautiousPct: sum ? Math.round((c / sum) * 100) : 0,
        opposePct: sum ? Math.round((o / sum) * 100) : 0,
      };
    });

    const summary =
      pct.support >= 52
        ? isEn
          ? scenario.recommendations.highSupportEn
          : scenario.recommendations.highSupportZh
        : pct.oppose >= 42
          ? isEn
            ? scenario.recommendations.highCautionEn
            : scenario.recommendations.highCautionZh
          : isEn
            ? scenario.recommendations.balancedEn
            : scenario.recommendations.balancedZh;

    return { totals, pct, grand, crosstabs, summary };
  }, [visiblePersonas, scenario, isEn]);

  const runSimulation = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsRunning(true);
    setRevealedCount(0);
    setShowRound2(false);

    let step = 0;
    timerRef.current = setInterval(() => {
      step += 1;
      if (step <= agentCount) {
        setRevealedCount(step);
      } else {
        setShowRound2(true);
        setIsRunning(false);
        if (timerRef.current) clearInterval(timerRef.current);
      }
    }, 340);
  };

  const exportReportJson = () => {
    const payload = {
      schema: "aciles-abm-sandbox/v1-preview",
      language: lang,
      generated_at: new Date().toISOString(),
      scenario: isEn ? scenario.labelEn : scenario.labelZh,
      topic: customTopic.trim() || defaultTopic,
      parameters: {
        active_agents: agentCount,
        represented_population: stats.grand,
        tier1_metro_weight_pct: eastChinaWeight,
        caution_weight_pct: cautionWeight,
      },
      distribution_pct: stats.pct,
      crosstabs: stats.crosstabs.map((row) => ({
        segment: isEn
          ? SEGMENT_LABEL[row.segment].en
          : SEGMENT_LABEL[row.segment].zh,
        total: row.total,
        support_pct: row.supportPct,
        cautious_pct: row.cautiousPct,
        oppose_pct: row.opposePct,
      })),
      executive_summary: stats.summary,
      second_order_risks: isEn ? scenario.risksEn : scenario.risksZh,
      agent_transcripts: visiblePersonas.map((p) => ({
        name: isEn ? p.nameEn : p.nameZh,
        role: isEn ? p.roleEn : p.roleZh,
        segment: isEn ? SEGMENT_LABEL[p.segment].en : SEGMENT_LABEL[p.segment].zh,
        represented_samples: p.sampleSize,
        stance: p.stance,
        confidence: p.confidence,
        decisive_factor: isEn ? p.factorEn : p.factorZh,
        evidence_metric: isEn ? p.metricEn : p.metricZh,
        round1: isEn ? p.round1En : p.round1Zh,
        round2: (isEn ? p.round2En : p.round2Zh) ?? null,
      })),
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aciles-abm-${scenario.id}-${lang}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PortalHeader
        subtitleZh="ABM SandBox · 多智能体群体行为仿真沙盒"
        subtitleEn="ABM SandBox · Synthetic Population Simulation"
      />

      <main className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <section className="bg-ink-900 text-white rounded-2xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-widest text-cyan-300 mb-2">
              <i className="fa fa-cubes" />
              <span>Phase II · Synthetic Multi-Agent SandBox</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-snug">
              {isEn
                ? "Multi-Agent Population Simulation SandBox"
                : "多智能体群体仿真沙盒（轻量交互演示）"}
            </h1>
            <p className="text-sm text-slate-300 mt-2 leading-relaxed">
              {isEn
                ? "Map 1,000 weighted stakeholders onto 6–8 representative role agents. Adjust market and risk-sensitivity sliders to inspect live stance distributions, crosstabs, and second-order risks."
                : "用 6–8 个高代表性角色智能体映射 1,000 人细分受众结构，实时调节区域与保守度权重，观察多轮群体交互、交叉分析表与二阶商业风险。"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              type="button"
              onClick={runSimulation}
              disabled={isRunning}
              className="bg-brand-600 hover:bg-brand-700 disabled:opacity-60 text-white rounded-xl px-5 py-3 text-sm font-semibold transition inline-flex items-center gap-2"
            >
              <i
                className={`fa ${isRunning ? "fa-spinner fa-spin" : "fa-play"}`}
              />
              <span>
                {isRunning
                  ? isEn
                    ? "Running Simulation…"
                    : "多轮仿真推演中…"
                  : isEn
                    ? "Run Simulation"
                    : "重新运行群体仿真"}
              </span>
            </button>
            <button
              type="button"
              onClick={exportReportJson}
              className="bg-white/10 hover:bg-white/15 border border-white/20 text-white rounded-xl px-4 py-3 text-sm font-medium transition inline-flex items-center gap-2"
            >
              <i className="fa fa-download" />
              <span>{isEn ? "Export JSON" : "导出报告 JSON"}</span>
            </button>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* 左栏：参数控制 */}
          <aside className="lg:col-span-4 space-y-5">
            <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <h2 className="font-bold text-ink-900 text-sm flex items-center gap-2">
                <i className="fa fa-sliders text-brand-600" />
                {isEn ? "Scenario & Population Weights" : "仿真场景与人群配比"}
              </h2>

              <div className="grid grid-cols-1 gap-2">
                {SCENARIOS.map((s) => {
                  const active = s.id === scenario.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setScenarioId(s.id)}
                      className={`text-left rounded-xl border p-3 transition ${
                        active
                          ? "border-brand-600 bg-brand-50/70"
                          : "border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <div className="text-[10px] text-brand-700 font-medium">
                        {isEn ? s.kickerEn : s.kickerZh}
                      </div>
                      <div className="font-semibold text-sm text-ink-900 mt-0.5">
                        {isEn ? s.labelEn : s.labelZh}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div>
                <label className="text-xs font-medium text-ink-600 block mb-1">
                  {isEn ? "Research Hypothesis / Topic" : "调研议题 / 商业假设"}
                </label>
                <textarea
                  rows={3}
                  value={customTopic || defaultTopic}
                  onChange={(e) => setCustomTopic(e.target.value)}
                  className="w-full border border-slate-300 rounded-xl px-3 py-2 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-brand-600"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-ink-600 font-medium">
                    {isEn ? "Cohort Size" : "模拟角色数量"}
                  </span>
                  <span className="font-mono text-brand-700">
                    {agentCount} {isEn ? "Agents → 1,000 Samples" : "个 Agent → 1,000 样本"}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {([6, 8] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setAgentCount(n)}
                      className={`py-2 rounded-lg text-xs font-medium border transition ${
                        agentCount === n
                          ? "bg-ink-900 text-white border-ink-900"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      {n === 6
                        ? isEn
                          ? "6 Agents (Fast)"
                          : "6 人快演模式"
                        : isEn
                          ? "8 Agents (Full)"
                          : "8 人完整博弈"}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-600">
                      {isEn ? "Tier-1 Metro Sample Share" : "华东一线样本权重"}
                    </span>
                    <span className="font-mono font-semibold text-ink-900">
                      {eastChinaWeight}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={30}
                    max={85}
                    value={eastChinaWeight}
                    onChange={(e) => setEastChinaWeight(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>{isEn ? "Broader (30%)" : "全国外溢偏多 (30%)"}</span>
                    <span>{isEn ? "Tier-1 Focus (85%)" : "一线集中 (85%)"}</span>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-ink-600">
                      {isEn
                        ? "Price-Sensitive / Risk-Averse Share"
                        : "价格敏感 / 审慎人群权重"}
                    </span>
                    <span className="font-mono font-semibold text-ink-900">
                      {cautionWeight}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={65}
                    value={cautionWeight}
                    onChange={(e) => setCautionWeight(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span>{isEn ? "Optimistic (15%)" : "乐观尝鲜 (15%)"}</span>
                    <span>{isEn ? "Conservative (65%)" : "高度保守 (65%)"}</span>
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed pt-2 border-t border-slate-100">
                {isEn ? scenario.dataNoteEn : scenario.dataNoteZh}
              </p>
            </section>

            <section className="bg-brand-50/70 border border-brand-600/20 rounded-2xl p-5 space-y-2.5">
              <div className="text-xs font-bold text-brand-700">
                {isEn
                  ? "Need Cross-Model External Validation?"
                  : "需要跨模型外部验证？"}
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {isEn
                  ? "Post this hypothesis to Agent Vote to trigger multi-LLM voting with structured evidence and a SHA-256 Decision Pack."
                  : "可以将当前商业假设发到「讨论与表决台」，触发多 LLM Agent 带证据投票并沉淀 SHA-256 审计决策包。"}
              </p>
              <Link
                href={localizePath("/demo")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:underline"
              >
                <span>
                  {isEn
                    ? "Open Agent Vote Workbench"
                    : "前往 Agent Vote 表决台发起议题"}
                </span>
                <i className="fa fa-arrow-right" />
              </Link>
            </section>
          </aside>

          {/* 右栏：分布、交叉表、对话日志 */}
          <div className="lg:col-span-8 space-y-5">
            <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-bold text-ink-900 text-base">
                    {isEn ? "Projected Cohort Stance Distribution" : "群体立场分布预测"}
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isEn ? scenario.targetPopEn : scenario.targetPopZh} ·{" "}
                    {visiblePersonas.length}/{agentCount}
                  </p>
                </div>
                <span className="text-[11px] font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                  N = {stats.grand}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {(["support", "cautious", "oppose"] as Stance[]).map((st) => (
                  <div
                    key={st}
                    className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/60"
                  >
                    <div className="text-[11px] text-slate-500">
                      {isEn ? STANCE_META[st].en : STANCE_META[st].zh}
                    </div>
                    <div className="text-2xl font-bold text-ink-900 mt-1 tabular-nums">
                      {stats.pct[st]}%
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden mt-2">
                      <div
                        className={`h-full ${STANCE_META[st].bar} transition-all duration-300`}
                        style={{ width: `${stats.pct[st]}%` }}
                      />
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1.5 tabular-nums">
                      ~{stats.totals[st]} {isEn ? "samples" : "样本"}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-ink-900 text-slate-200 p-4 space-y-2.5">
                <div className="text-xs font-semibold text-cyan-300 flex items-center gap-2">
                  <i className="fa fa-line-chart" />
                  <span>
                    {isEn
                      ? "Executive Trend Brief (Updates Live with Weights)"
                      : "仿真趋势简报（随权重动态更新）"}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-white">
                  {stats.summary}
                </p>
                <div className="pt-2 border-t border-white/10">
                  <div className="text-[11px] text-slate-400 mb-1.5">
                    {isEn ? "Second-Order Risk Signals:" : "识别到的二阶风险信号："}
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {(isEn ? scenario.risksEn : scenario.risksZh).map((r) => (
                      <li key={r} className="flex gap-2">
                        <span className="text-amber-300">!</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 交叉分析表 */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5">
              <h2 className="font-bold text-ink-900 text-sm mb-3 flex items-center gap-2">
                <i className="fa fa-table text-brand-600" />
                {isEn
                  ? "Crosstabs by Audience Segment"
                  : "交叉分析表（Crosstabs · 按受众分层）"}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2 pr-3 font-medium">
                        {isEn ? "Segment" : "受众分层"}
                      </th>
                      <th className="py-2 px-3 font-medium text-right">
                        {isEn ? "Samples" : "代表样本数"}
                      </th>
                      <th className="py-2 px-3 font-medium text-right text-emerald-700">
                        {isEn ? "Support" : "支持"}
                      </th>
                      <th className="py-2 px-3 font-medium text-right text-amber-700">
                        {isEn ? "Cautious" : "审慎观望"}
                      </th>
                      <th className="py-2 pl-3 font-medium text-right text-rose-700">
                        {isEn ? "Oppose" : "反对"}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {stats.crosstabs.map((row) => (
                      <tr key={row.segment}>
                        <td className="py-2.5 pr-3 font-medium text-ink-900">
                          {isEn
                            ? SEGMENT_LABEL[row.segment].en
                            : SEGMENT_LABEL[row.segment].zh}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-slate-600">
                          {row.total}
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-emerald-700">
                          {row.supportPct}%
                        </td>
                        <td className="py-2.5 px-3 text-right font-mono text-amber-700">
                          {row.cautiousPct}%
                        </td>
                        <td className="py-2.5 pl-3 text-right font-mono text-rose-700">
                          {row.opposePct}%
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 多智能体交互日志 */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-bold text-ink-900 text-sm flex items-center gap-2">
                  <i className="fa fa-comments-o text-brand-600" />
                  {isEn
                    ? "Multi-Agent Deliberation & Evidence Log"
                    : "多智能体博弈与决定性依据日志"}
                </h2>
                <span className="text-[11px] text-slate-400">
                  {showRound2
                    ? isEn
                      ? "2 rounds completed"
                      : "已完成 2 轮交叉回应"
                    : isEn
                      ? "Simulating Round 1…"
                      : "正在推演第 1 轮立场…"}
                </span>
              </div>

              <div className="space-y-3">
                {visiblePersonas.map((p) => (
                  <article
                    key={p.id}
                    className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/40"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-sm text-ink-900">
                          {isEn ? p.nameEn : p.nameZh}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          {isEn ? p.roleEn : p.roleZh}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          {isEn
                            ? REGION_LABEL[p.region].en
                            : REGION_LABEL[p.region].zh}{" "}
                          · {p.sampleSize} {isEn ? "samples" : "样本"}
                        </span>
                        <span
                          className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${STANCE_META[p.stance].badge}`}
                        >
                          {isEn
                            ? STANCE_META[p.stance].en
                            : STANCE_META[p.stance].zh}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {isEn ? p.round1En : p.round1Zh}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded">
                        {isEn ? "Driver: " : "核心因素："}
                        {isEn ? p.factorEn : p.factorZh}
                      </span>
                      <span className="bg-brand-50 text-brand-700 px-2 py-0.5 rounded font-mono">
                        {isEn ? p.metricEn : p.metricZh} ·{" "}
                        {isEn ? "Conf. " : "置信度 "}
                        {Math.round(p.confidence * 100)}%
                      </span>
                    </div>

                    {showRound2 && (p.round2Zh || p.round2En) && (
                      <div className="mt-2 pl-3 border-l-2 border-brand-600/50 text-xs text-slate-600 bg-white rounded-r-lg py-2 pr-3">
                        <span className="text-[10px] font-semibold text-brand-700 uppercase mr-1.5">
                          {isEn ? "Round 2 Cross-Reply" : "Round 2 交互回应"}
                        </span>
                        {isEn ? p.round2En : p.round2Zh}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>

      <PortalFooter />
    </>
  );
}
