---
schemaVersion: "1.0"
id: "candidate-supercomputing-centers-to-ai-infrastructure"
slug: "supercomputing-centers-to-ai-infrastructure"
title: "超级计算中心正在如何向科学智能基础设施演进？"
titleEn: "The Evolution of Supercomputing Centers into AI for Science Infrastructure"
summary: "从美国能源部创世纪计划（ORNL Lux、ALCF Tara/Minerva/Metis、NERSC Doudna）、NSF 常在线推理与主力学术集群（TACC Sagebrush / Horizon）、日本理研 RIKYU 到欧洲 LUMI 与中国前沿观察计划的真实布局出发，考察全球超算中心如何从批处理算力中心演进为融合 HPC、AI 训练推理与科研智能体的新型基础设施。"
publicStatus: "active"
published: true
visibility: "public"
startedAt: "2026-12-07T23:00:00+08:00"
lastPublicUpdateAt: "2026-12-07T23:00:00+08:00"
currentPerspectiveId: "v0-preliminary"
coverImage: "cover.webp"
coverCaption: "日本理化学研究所计算科学研究中心（R-CCS）人工智能科学研究开发用超算「理究」（RIKYU），配备 1,600 块 Blackwell GPU 并已投入生产运行。"
coverCredit: "理化学研究所计算科学研究中心 RIKEN R-CCS"
domainTags:
  - 超级计算中心
  - 科学智能基础设施
  - 国家算力战略
  - AI 推理服务
researchQuestions:
  - id: "q1-new-demands"
    question: "AI for Science 对传统超级计算中心提出了哪些新的需求？"
    detail: "梳理从离线批处理排队转向低延迟常在线推理、交互式智能体调用、科学数据治理与开放模型托管所引发的体系挑战。"
    status: "open"
  - id: "q2-hw-sw-shifts"
    question: "新一代科研计算平台在硬件架构及软件体系上发生了怎样的变化？"
    detail: "对比 GPU 密集型科学 AI 集群（如 GB200/Blackwell 节点、专用推理加速器）与传统双精度超算在架构配置、节点共享及编程助手上的演进。"
    status: "open"
  - id: "q3-workload-convergence"
    question: "科学数据、模型训练、推理和传统数值计算如何融合？"
    detail: "观察同一套设施内部或相邻并行系统之间，如何统筹调度大规模物理仿真、模型训练与常在线科学推理服务。"
    status: "open"
  - id: "q4-national-pathways"
    question: "不同国家和科研机构正在采用怎样的发展路径？"
    detail: "比较美国 DOE / NSF、日本 RIKEN / MEXT、欧洲 EuroHPC / CSC 以及中国国家超算体系在资助机制、开放共享与商业计费模式上的差异。"
    status: "open"
  - id: "q5-service-model-shift"
    question: "超级计算中心的职责和服务模式是否正在发生变化？"
    detail: "探讨超算中心是否正从「机时分配与运维方」扩展为「科学模型、知识库、智能体接口与跨学科工作流的长期运营平台」。"
    status: "open"
articleRelations:
  - articleId: "alcf-tara-minerva-inference-service"
    role: "background"
    note: "阿贡领导计算设施大幅扩充推理服务（新增 Tara 2,688 块 GH200、Minerva 64 块 B200 并扩建 Metis SambaNova），直接支撑 50+ 开放与科学模型、ChemGraph 及 SYNAPS-I 自主实验演示。"
  - articleId: "lux-ornl-genesis-mission-ai-factory"
    role: "background"
    note: "美国能源部「创世纪计划」首个重大新增系统 Lux，定位为把 AI 训练、推理与传统建模仿真调度到同一套资源上的科学 AI 工厂（同步采用 Slurm 与 Kubernetes 并实行 50/50 公私合作分配）。"
  - articleId: "nersc-doudna-berkeley-science-ai-platform"
    role: "background"
    note: "UC Berkeley、LBNL 与施密特科学计算网络合作，依托 NERSC 下一代旗舰超算 Doudna 建设伯克利科学 AI 平台（计划 2027 部署、2028 开放）。"
  - articleId: "tacc-sagebrush-ai-inference"
    role: "background"
    note: "NSF 资助 TACC 建设常在线科学 AI 推理服务 Sagebrush，直接回应超算从传统「排队批处理」向「常在线推理与智能体服务」延展的需求。"
  - articleId: "riken-rikyu-production-operation"
    role: "background"
    note: "日本理研 R-CCS 专门面向 AI for Science 开发的超算「理究」（RIKYU，1,600 块 Blackwell GPU）投入生产运行，面向文部科学省入选课题与理研合作者开放并实行外部按时计费。"
  - articleId: "tacc-horizon-opens-early-users"
    role: "background"
    note: "NSF 领导级计算设施核心系统 Horizon 向早期用户开放（首阶段 4,000 GPU、132 PFlop/s），与 Sagebrush 并行构成学术算力底座。"
  - articleId: "amd-hpc-assistant-lumi-frontier"
    role: "background"
    note: "展示超算中心开始将现场文档、作业调度与性能分析接入 AI 编程助手（当前官方产品页标明仅正式支持欧洲 LUMI，正推进引入 Frontier）。"
  - articleId: "nemotron-for-science-agents"
    role: "background"
    note: "记录 Argonne、Jülich、RIKEN 等国家级超算中心将开放科学智能体模型与推理工具链接入超算平台的动向。"
  - articleId: "hpc-ai-for-science-observation-plan-launched"
    role: "background"
    note: "记录中国 CCF HPC2026 启动「HPC+AI for Science 前沿观察计划」并发布典型应用案例的产业与学术生态进展。"
---

### 研究背景与立项缘由

过去数十年里，国家级超级计算中心的核心职责高度明确：建设世界领先的峰值双精度浮点算力系统，通过竞争性评审向科研团队分配批处理作业机时，并保障大规模并行数值模拟的稳定运行。

然而，2026 年末全球主要超算中心释放的一系列信号显示，超算中心的功能边界正在发生深刻变化。从美国能源部「创世纪计划」下的橡树岭 Lux、阿贡 ALCF 多架构推理服务集群（Tara / Minerva / Metis）与伯克利 Doudna 科学 AI 平台，到得克萨斯高级计算中心（TACC）与 Horizon 并行建设的常在线推理服务 Sagebrush，再到日本理研专为 AI for Science 打造的「理究」（RIKYU）以及欧洲 LUMI 接入开源 HPC 智能编程助手，超算中心正面临从「批处理算力中心」向「科学智能基础设施」转型的结构性命题。

### 研究范围与边界

本专题聚焦**国家级与大型学术超级计算中心**的体系结构、服务模式、治理边界与政策演进，依托各国超算中心官方公告、政府资助记录、TOP500/HPCG 公开数据、用户文档及独立行业与学术分析开展跨区域长期比较研究。

- **纳入范围**：国家级/学术级超算系统的 AI+HPC 混合架构、常在线科学推理与智能体服务、超算软件栈与知识库智能化、不同国家的设施建设、资助机制、开放共享与运维治理模式。
- **暂不纳入范围**：纯商业云厂商的通用消费级 AI 数据中心扩建（除非与公共科研超算中心形成直接共建、公私合作或协同调度机制）。
