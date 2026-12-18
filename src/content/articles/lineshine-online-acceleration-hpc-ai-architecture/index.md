---
title: "LineShine论文介绍在线加速架构与科学应用"
summary: "12月17日，高等教育出版社通过EurekAlert发布消息，介绍深圳国家超级计算中心研制的LineShine百亿亿次超算及其“在线加速”架构。相关论文发表于Frontiers of Computer Science。LineShine把矩阵计算引擎直接嵌入通用CPU核心，使高精度模拟、低精度AI、不规则计算、通信和数据处理能在连续的科研工作流中组合，并已在流体力学、计算神经科学、药物发现和地球观测等应用中投入全系统规模的生产运行。"
tags: {"科学智能体": [], "项目跟踪": [], "科学领域": ["超算体系结构", "计算流体力学", "计算神经科学", "药物发现", "地球观测"], "实施主体": {"企业": [], "超级计算机": ["灵晟 LineShine（中国）"], "研究机构": ["深圳国家超级计算中心 NSCC-SZ"], "高校": ["中山大学"], "政府机构": [], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-18T16:30:00+08:00"
eventDate: "2026-12-17"
sourceType: "press-release"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-18T17:45:29+08:00
internal: false
---

　　12月17日，高等教育出版社通过EurekAlert发布消息，介绍由深圳国家超级计算中心（NSCC-SZ）研制的百亿亿次超级计算机LineShine，以及它所采用的“在线加速”（online acceleration）架构。研究人员借助这一架构，把高性能计算（HPC）与人工智能（AI）纳入统一的计算环境。LineShine在2026年6月的排名中，高性能Linpack（HPL）和高性能共轭梯度（HPCG）两项基准测试均排名第一：HPL持续性能为2.1984 EFlops，计算效率为80.37%，系统能效为52.07 GFlops/W；HPCG成绩为22.0049 PFlops。[1]

　　相关论文题为《LineShine: online acceleration for HPC-AI converged scientific computing》，发表于高等教育出版社与施普林格·自然（Springer Nature）合作出版的Frontiers of Computer Science。[1]

![LineShine超级计算机系统。图片来源：高等教育出版社，经EurekAlert!发布。](images/cover.webp)

## 为什么需要在线加速

　　现代科学计算越来越多地混合不同类型的工作负载。一个科研工作流可能在传统数值模拟、AI推理或训练、稀疏和不规则计算、大规模通信以及密集数据处理之间交替进行。传统的“CPU+加速器”系统在许多工作负载上非常高效，但当模拟和AI阶段频繁交互时，反复的数据传输、内核启动、同步以及相互分离的软件环境，可能带来额外的协调开销。[1]

　　LineShine的总设计师、深圳和广州国家超级计算中心主任、中山大学卢宇彤教授带领团队，为LineShine采用了在线加速方案，为HPC与AI紧密耦合的计算确立了一个与传统方案互补的设计取向。[1]

## 把矩阵引擎放进通用CPU核心

　　LineShine的在线加速架构围绕基于芯粒（chiplet）的LX2处理器构建。LX2是一款304核的众核CPU，其通用核心集成了用于矩阵计算的Arm可扩展矩阵扩展（SME）引擎，以及用于向量处理的可扩展向量扩展（SVE）。该处理器原生支持多种精度，从用于科学模拟的FP64和FP32，到用于AI训练和推理的FP16、BF16和INT8。[1]

　　由于标量、向量、矩阵、控制流、通信和输入输出操作共享CPU的执行环境、存储层次和软件栈，应用程序可以在细粒度上组合这些操作，而不必反复跨越相互分离的主机与加速器。每颗LX2把32 GB封装内高带宽内存（HBM）与256 GB DDR5内存结合在一起，兼顾带宽与容量；专门的SDMA引擎则在两级存储之间异步搬运数据。[1]

![LineShine系统架构，包括LX2处理器的芯粒布局、SME与SVE引擎、计算节点与机柜，以及软件栈。图片来源：高等教育出版社，经EurekAlert!发布。](images/lineshine-system-architecture.webp)

## 从互连到软件栈的系统设计

　　在系统层面，Lingqi互连以“2平面×4轨道”的胖树拓扑连接计算节点，支持扩展到超过10万个节点，同时提供冗余。其封装集成的网络接口可以直接访问HBM和DDR以实现远程直接内存访问；该网络提供超过3.5 Pbps的全系统对分带宽，单跳延迟为1.07微秒。[1]

　　分层存储系统和对称分布式并行文件系统，支持性能与容量的均衡扩展，以及融合科研工作流之间的高效数据共享。一套HPC-AI融合软件栈覆盖系统软件、编译器、优化库和资源管理，其中STAR-Lance、STAR-Flux和STAR-Helix分别为计算、通信和HPC-AI工作流提供协同支持。在物理实现上，系统采用380伏直流供电和基于冷板的全液冷方案。[1]

## 四类代表性科学应用

　　LineShine已通过众多生产级科学应用展现了价值。论文重点介绍了四个代表性案例。[1]

　　在计算流体力学方面，PowerLLEL代表以高精度数值模拟为中心的传统HPC应用。它完成了摩擦雷诺数约为21000的壁湍流直接数值模拟生产计算，在同类已公开记录的生产级模拟中创下最高雷诺数纪录，目前正向约43000推进。[1]

　　在计算神经科学方面，CerebroSim代表以稀疏内存访问和不规则通信为特征、对带宽敏感的应用。它是首个达到百万亿突触规模的脉冲神经网络全脑模拟器，能够在带有生物学约束和分层皮层组织的全脑模型中，模拟860亿个神经元和100万亿个突触。[1]

　　在计算药物发现方面，GLARE-Exa代表把HPC与AI紧密耦合的闭环工作流。它把基于AI的分子生成与高保真的基于物理的分子对接结合起来，在22.6小时内遍历了包含10万亿个化合物的可合成化学空间。[1]

　　在地球观测方面，D2AR代表生成式AI与大规模科学数据处理的结合。它训练了一个拥有63亿参数的生成式地球观测重建模型，持续性能达到1.54 EFlops，并支持最高10000倍的数据压缩比。[1]

![LineShine上的代表性科学应用与结果。图片来源：高等教育出版社，经EurekAlert!发布。](images/lineshine-scientific-applications.webp)

## 参考资料

- [1] 高等教育出版社，EurekAlert!，2026年12月17日，“LineShine supercomputer tops global rankings with pioneering 'online acceleration' architecture”，https://www.eurekalert.org/news-releases/1156463
- [2] Yutong Lu, Guangnan Feng, Haohuan Fu 等，“LineShine: online acceleration for HPC-AI converged scientific computing”，Frontiers of Computer Science 20(10) (2026)，https://doi.org/10.1007/s11704-026-61591-w
