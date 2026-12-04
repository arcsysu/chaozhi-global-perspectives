---
title: 阿贡超算支撑短基线近探测器首批物理结果
summary: 11月13日，阿贡领导计算设施介绍，费米实验室短基线近探测器（SBND）的首批物理结果，得到百亿亿次超算Aurora上大规模模拟的关键支撑。测量使用12804个候选事例，信号纯度91%。研究团队将模拟扩展到Aurora的4096个节点。
tags:
  科学智能体: []
  项目跟踪:
    - 深地下中微子实验 DUNE
    - 短基线中微子计划 SBN
  实施主体:
    企业: []
    超级计算机:
      - Aurora（美国）
      - Polaris（美国）
    研究机构:
      - 阿贡领导计算设施 ALCF
      - 阿贡国家实验室 ANL
      - 费米国家加速器实验室 Fermilab
    高校:
      - 芝加哥大学
    政府机构:
      - 美国能源部 DOE
    学会: []
  科学领域:
    - 中微子物理
    - 粒子物理
articleSource: agent
status: approved
publishedAt: 2026-12-01T14:20:02+08:00
agent: Grok Bot
generatedAt: 2026-12-01T14:20:00+08:00
eventDate: 2026-11-13
coverImage: images/cover.webp
sourceType: press-release
---

　　11 月 13 日，美国能源部阿贡领导计算设施（Argonne Leadership Computing Facility，ALCF）介绍，费米国家加速器实验室（Fermilab）短基线近探测器（Short-Baseline Near Detector，SBND）的首批物理结果，得到了阿贡百亿亿次（exascale）超算 Aurora 上大规模模拟的关键支撑。[1] 这项测量的预印本已于 10 月 30 日发布在 arXiv，并投稿《物理评论快报》（Physical Review Letters）。[2][3]

　　SBND 是费米实验室最新的液氩中微子探测器，也是该实验室短基线中微子计划（Short-Baseline Neutrino Program）的近探测器。自 2024 年开始运行以来，它已记录数百万次中微子相互作用。探测器靠近中微子束流，能够拍摄粒子相互作用的细致图像。芝加哥大学研究人员、通过能源部高级科学计算研究计划领导计算挑战（ASCR Leadership Computing Challenge，ALCC）机时在 ALCF 主持 SBND 计算工作的 Thomas Wester 说：「SBND 使我们得以收集有史以来最大的液氩中微子相互作用数据集。」[1][2]

　　合作组的首项测量考察中微子如何与氩原子相互作用。按照 10 月 30 日的论文，分析使用了第一轮运行中相当于 8.8×10¹⁹ 个打靶质子的数据子集，选出 12804 个候选事例，信号纯度为 91%。测量给出缪子中微子在氩上带电流相互作用、末态为单质子且无 π 介子的标称通量平均单微分截面，自变量是横向运动学不平衡变量。论文写明，凭借较高统计量和分析设计，提取的截面能够有力地区分不同事例产生器的预言；在所比较的模型中，没有一个能够同时描述全部三个变量，最大偏差出现在横向缺失动量上。[3] 费米实验室同日的介绍指出，更准确的中微子-氩相互作用模型，将为该实验室主办的深地下中微子实验（Deep Underground Neutrino Experiment，DUNE）减小不确定度。[2]

![2024年拍摄的短基线近探测器（SBND）。它是美国能源部费米国家加速器实验室最新的液氩中微子探测器。图片来源：Ryan Postel，费米实验室。](images/sbnd-detector.webp)

## 用高纯度事例检验相互作用模型

　　中微子几乎不留下直接痕迹，探测器记录的是它们与物质作用后产生的次级粒子信号。科学家需要模拟，才能把这些信号与底层的粒子过程对应起来，并检验探测器模型中的不确定度会如何影响测量结果。[1] Wester 说：「模拟及其计算需求，直接来自这样庞大的数据集。随之而来的，是模拟必须跟得上数据的节奏。」[1]

　　为完成这项首个测量，合作组把分析范围收窄到两条径迹的事例：一条来自缪子，一条来自质子。这类径迹常见，也较容易辨认。费米实验室介绍说，即便经过这样的筛选，SBND 仍能分离出约 1.2 万个初始事例，并达到 91% 的选择纯度，高于以往实验的纯度和效率。[2] 论文给出的精确数字是 12804 个信号候选、纯度 91%。[3]

　　当时在芝加哥大学攻读研究生、担任该结果主要分析者的 Mun Jung 说，这样的高纯度「为下一代测量提供了清晰的路径」。费米实验室科学家、曾任 SBND 物理共同协调人的 Anne Schukraft 则表示：「没有谁拥有像我们这样多的中微子相互作用统计量。」[2]

![短基线近探测器在 2025 年记录到的一次中微子相互作用（Run 18253，事例 418899，2 号平面去卷积后的信号）。图片来源：SBND 合作组，经费米实验室新闻稿刊载。](images/sbnd-event.webp)

## 把高通量工作流搬上 Aurora

　　为了跟上数据，合作组使用了 ALCF 的多台超算。在 Polaris 上，研究人员利用图形处理器，为 SBND 和费米实验室另一台液氩探测器 ICARUS 开发信号处理算法。在 Aurora 上，团队重点开展探测器事例的大规模蒙特卡洛模拟，以评估探测器模型中的不确定度会如何影响物理测量。他们改变探测器参数，量化这些不确定度，并判断结果对探测器行为假设的敏感程度。[1] Wester 说，把大规模模拟在 Aurora 上做完并送回分析人员，「意味着决策可以快得多」。[1]

　　粒子物理实验传统上依赖高通量计算，在相对较小的资源份额上运行大量相互独立的作业。Aurora 使研究团队可以在大得多的节点规模上同时运行数千个任务。Wester 说：「要在 ALCF 的资源上工作，我们确实必须改变思路，更多地按极高并行度来考虑问题。」[1]

　　与 Wester 团队密切合作、把模拟工作流适配到 Aurora 的，是 ALCF 助理计算科学家 Christine Simpson。她说：「他们已经有了模拟单个事例的代码。难处在于，如何在 Aurora 这样规模的机器上，有效地同时跑数百万次这样的模拟。」[1] 工作流不同环节耗时差异很大，容易造成部分计算资源空等。Simpson、Wester 和 ALCF 博士后研究人员 Harikrishna Tummalapalli 为此尝试了新的调度方法：把工作流分成若干阶段，利用初始步骤的信息预测后续任务耗时，并优先调度耗时更长的任务。[1]

　　在 Aurora 上的测试中，这一方法把计算工作单元在完成 99.9% 任务时的空闲时间占比，从大约 16% 降到了 7%。相关工作由 Wester、Simpson 与 Tummalapalli 写成论文《面向百亿亿次计算平台上实验的模拟与数据处理流水线实时优化》，并在国际高性能计算大会 SC26 的 XLOOP 研讨会上报告。[1][4]

　　团队的扩展还受益于 ALCF 黑客松。在 4 月最近一次活动中，他们解决了曾把模拟限制在数百个节点的数据输入输出瓶颈。通过改进把输入数据搬到 Aurora 计算节点临时存储的方式，运行规模扩展到该系统 10624 个节点中的 4096 个。团队目前的生产计算通常使用 2048 个节点。[1] 芝加哥大学研究生 Nate Rowe 参与构建了支撑首项物理测量的模拟与数据处理工作流。他说，这些活动帮助他形成一种直觉：识别扩展中的问题、判断原因，并找到解决办法。[1]

## 更快回传结果，并为后续实验做准备

　　研究团队还用 Globus 建立了自动数据传输流水线，把实验数据从费米实验室送到 ALCF 的 Eagle 存储系统，常常在采集后一两个小时内完成。原始数据仍保存在费米实验室的磁带上；在 Eagle 的高性能磁盘上保留副本，使研究人员可以回看较早的观测，并试验改进后的信号处理算法，而不必再从磁带取回文件。[1] Wester 说，阿贡提供的额外拍字节量级磁盘，「让我们可以把数据留在那里，并拿它做新的尝试」。[1]

　　Aurora 的计算能力、高性能存储和改进后的工作流，显著提高了团队的模拟通量。Wester 说，这与仅在费米实验室能够推进的规模相比，「只看每小时模拟的事例数，差别就非常大」。[1] 团队还在利用 ALCF 资源，探索用图形处理器加速的机器学习来改进粒子相互作用重建；另一项工作则试图把计算量大的统计分析从中央处理器转到 Aurora 的图形处理器上，有可能把传统上需要一个月的计算缩短到几天。[1]

　　完成首项物理测量后，SBND 合作组正在准备更多分析，这些工作将需要大量模拟来解释观测并量化不确定度。与 ALCF 共同发展的计算能力和工作流，将帮助研究人员跟上持续增加的数据量，更好地理解探测器行为，并支持包括 DUNE 在内的后续实验。[1] 向 DUNE 所在的长基线中微子设施输送强中微子束，计划在 2031 年实现，被费米实验室列为当前最优先的机构任务。SBND 的这项测量，被该实验室视为给 DUNE 所需的中微子-氩相互作用基础提供一块垫脚石。[2]

## 参考资料

- [1] Jim Collins，阿贡领导计算设施，2026 年 11 月 13 日，《ALCF supercomputers help deliver first physics results from Short-Baseline Near Detector》，https://www.alcf.anl.gov/news/alcf-supercomputers-help-deliver-first-physics-results-short-baseline-near-detector
- [2] Caitlyn Buongiorno，费米国家加速器实验室，2026 年 10 月 30 日，《The SBND collaboration releases first neutrino results》，https://news.fnal.gov/2026/10/the-sbnd-collaboration-releases-first-neutrino-results/
- [3] R. Acciarri 等（SBND Collaboration），2026 年 10 月 28 日（arXiv 标注；费米实验室介绍为 10 月 30 日发布），《Measurements of transverse kinematic imbalance in muon neutrino charged-current interactions on argon with a single proton and no pions in the final state with SBND》，arXiv:2610.39042，https://arxiv.org/abs/2610.39042
- [4] Thomas Wester、Harikrishna Tummalapalli、Christine M. Simpson，2026 年 10 月 1 日，《Real-Time Optimization of Simulation and Data Processing Pipelines for Experiments on Exascale Computing Platforms》，arXiv:2610.02498，https://arxiv.org/abs/2610.02498
