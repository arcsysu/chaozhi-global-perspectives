---
schemaVersion: "1.0"
id: "candidate-ai-reshaping-scientific-computing"
slug: "ai-reshaping-scientific-computing"
title: "AI 正在如何重塑科学计算？"
titleEn: "How AI Is Reshaping Scientific Computing"
summary: "从天体物理、蛋白质结构预测、材料电子动力学、气候建模到量子算法发现的真实一线案例出发，检验人工智能究竟改变了科学计算中的哪些关键环节、全链条计算成本如何核算，以及 AI 与传统百亿亿次数值模拟将形成怎样的长期分工。"
publicStatus: "active"
published: true
visibility: "public"
startedAt: "2026-12-07T23:05:00+08:00"
lastPublicUpdateAt: "2026-12-07T23:05:00+08:00"
currentPerspectiveId: "v0-preliminary"
coverImage: "cover.webp"
coverCaption: "ElMerFold / OpenFold3 蛋白质三维结构预测与实验结构叠合对比：在百亿亿次超算 El Capitan 上 2.5 小时生成约 4,100 万个预测结构。"
coverCredit: "劳伦斯利弗莫尔国家实验室 LLNL（SC26 戈登贝尔奖入围工作）"
domainTags:
  - AI for Science
  - 数值模拟
  - 科学智能体
  - 百亿亿次超算
researchQuestions:
  - id: "q1-speed-vs-method"
    question: "AI 改变的是科学计算的速度，还是科学计算的方法本身？"
    detail: "辨析 AI 在不同学科中是作为既有偏微分方程/第一性原理求解器的加速器，还是正在重构问题建模与科学假设生成的方法论。"
    status: "open"
  - id: "q2-substitution-boundaries"
    question: "AI 能够在哪些环节替代或加速传统数值计算？"
    detail: "梳理从多尺度子网格代理模型、机器学习势函数、大规模推理蒸馏到交互式模拟参数标定的实际边界。"
    status: "open"
  - id: "q3-full-lifecycle-cost"
    question: "如何衡量数据生成、模型训练、推理及验证的完整计算成本？"
    detail: "避免只比较单次推理加速比而忽略上游第一性原理数据生成、超算训练及实验/数值复核所需的隐性算力开销。"
    status: "open"
  - id: "q4-accuracy-and-physics"
    question: "AI 方法的精度、泛化能力和物理一致性如何？"
    detail: "考察外推工况、守恒律约束、可解释性及形式验证等手段在保障科学可信度方面的真实表现与局限。"
    status: "open"
  - id: "q5-hpc-ai-relationship"
    question: "HPC 与 AI 在未来科研中更可能形成怎样的关系？"
    detail: "分析百亿亿次精确数值求解与 AI 代理、智能体、自主实验之间是替代竞争，还是长期耦合共生。"
    status: "open"
articleRelations:
  - articleId: "pheasant-star-by-star-milky-way"
    role: "background"
    note: "展示 AI 代理模型嵌入百亿亿次物理模拟（处理超新星爆炸后气体演化、避开过短时间步长）的典型混合路径。"
  - articleId: "el-capitan-elmerfold-protein-structures"
    role: "background"
    note: "体现百亿亿次超算对大规模科学 AI 蒸馏数据生成的算力支撑（45,200 加速单元、2.5 小时生成约 4,100 万蛋白质结构）。"
  - articleId: "dyntrap-tio2-polaron-diffusion"
    role: "background"
    note: "展示机器学习分子动力学框架 DynTrap 将氧化还原材料小极化子模拟从传统 DFT-MD 的数十皮秒拓展至 1 纳秒。"
  - articleId: "gordon-bell-2026-femoco-and-storm"
    role: "background"
    note: "2026 年戈登贝尔双奖并置呈现了传统百亿亿次精确求解（固氮酶 FeMoco）与一步法生成式数据同化（STORM 气候预测）两条前沿主线。"
  - articleId: "gemini-agents-verified-quantum-algorithms"
    role: "background"
    note: "展示智能体参与算法发现并与 Lean 形式验证结合的新范式，同时明确给出了面向早期容错量子硬件的现实边界。"
  - articleId: "kyoto-dem-mcp-live-agents"
    role: "background"
    note: "展示通过 MCP 接口将通用智能体接入运行中的离散元模拟（PFC / YADE），实现文档查阅、运行态监测与参数标定闭环。"
  - articleId: "eth-exclaim-icon-alps-production"
    role: "background"
    note: "关键对照案例：展示非 AI 的领域专用编译重构（GT4Py）在 Alps 超算上直接将传统 ICON 气候动力内核提速最高约 30%，用于校正「只有 AI 能加速科学计算」的单一叙事。"
  - articleId: "draft-1796100083013"
    role: "background"
    note: "反映工业与前沿机构尝试将云端算力、AI 与机器人自主实验室串联于新材料发现流程的趋势（目前为合作启动计划，尚待实际科研产出检验）。"
---

### 研究背景与立项缘由

近年来，「AI for Science」从概念讨论迅速进入大规模科学计算与国家实验室一线实践。在 2026 年超级计算大会（SC26）及近期多篇国际顶刊与预印本成果中，我们既看到了借助机器学习代理模型跨越物理时间尺度障碍的天体物理与材料模拟，也看到了依托百亿亿次超算在数小时内批量生成数千万蛋白质结构的科学模型蒸馏工作流，以及通过形式验证或开放协议直接介入算法设计与运行中数值模拟的科研智能体。

与此同时，领域内也存在明显的认知分歧：一方面，部分叙事倾向于将 AI 视为传统第一性原理与数值求解器的全面替代者；另一方面，许多一线计算科学家指出，高质量训练数据本身仍高度依赖高精度数值计算或精密实验，传统物理内核借助现代领域专用语言（DSL）和异构硬件重构同样在持续提速，且 AI 模型在极端工况外推、物理守恒律保证与端到端算力账本上仍有大量未解问题。

### 研究范围与边界

本专题聚焦**计算驱动的基础科学研究场景**（涵盖天体物理、生命科学、材料科学、气候预测、量子算法与工程数值模拟等），重点基于经同行评审的论文、可核查的预印本、官方技术报告与超算基准数据开展持续跟踪，并刻意纳入非 AI 传统求解器的对照进展与反面局限证据。

- **纳入范围**：AI 代理模型与数值求解器耦合、机器学习势函数与分子动力学、大规模科学模型蒸馏与数据生成、生成式工作流重构、科研智能体介入计算与验证工作流、以及传统数值内核现代化改造的对照案例。
- **暂不纳入范围**：纯商业大模型通用评测、缺乏可复现计算或物理验证的宣传性案例。
