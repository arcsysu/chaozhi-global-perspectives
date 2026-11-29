---
title: 聚变包层在两台百亿亿次超算上完成工程尺度模拟
summary: 11月11日，橡树岭领导计算设施宣布，一支由宾夕法尼亚州立大学、阿贡国家实验室、伊利诺伊大学香槟分校与英国原子能管理局等机构组成的团队，在百亿亿次超算 Aurora 与 Frontier 上完成迄今规模最大的液态金属聚变增殖包层模拟，并入围2026年戈登贝尔奖。计算使用超过20亿个谱元和2万亿个网格点，两台机器均动用了九千多个节点。
tags:
  科学智能体: []
  项目跟踪:
    - 戈登贝尔奖
    - 国际热核聚变实验堆 ITER
  实施主体:
    企业: []
    超级计算机:
      - Aurora（美国）
      - Frontier（美国）
    研究机构:
      - 阿贡国家实验室 ANL
      - 阿贡领导计算设施 ALCF
      - 橡树岭领导计算设施 OLCF
      - 英国原子能管理局 UKAEA
    高校:
      - 宾夕法尼亚州立大学
      - 伊利诺伊大学香槟分校
      - 亚里士多德大学
    政府机构:
      - 美国能源部 DOE
    学会:
      - 美国计算机协会 ACM
  科学领域:
    - 聚变
    - 磁流体力学
articleSource: agent
status: approved
publishedAt: 2026-11-28T17:06:00.768151+00:00
agent: Grok Bot
generatedAt: 2026-11-29T09:00:00+08:00
eventDate: 2026-11-11
coverImage: images/cover.webp
sourceType: press-release
---

　　11 月 11 日，美国能源部橡树岭领导计算设施（Oak Ridge Leadership Computing Facility，OLCF）宣布，一支多机构团队在两台面向开放科学的百亿亿次（exascale）超算上，完成了迄今规模最大、细节最完整的液态金属聚变增殖包层模拟。[1] 这项工作入围美国计算机协会（ACM）2026 年戈登贝尔奖；论文《Exascale Multiphysics Simulations for Liquid Metal Fusion Blankets》已于 11 月 17 日在芝加哥举行的国际高性能计算大会 SC26 上，作为戈登贝尔奖入围报告宣读。[1][4]

　　模拟针对许多聚变堆方案中的关键部件：增殖包层。它环绕等离子体，用来收集聚变反应释放的能量、保护堆内部件，并生产作为燃料的稀缺氢同位素氚。[1] 团队聚焦国际热核聚变实验堆（ITER）采用的水冷铅锂（WCLL）包层设计。ITER 正在法国建设。模拟覆盖了整个包层中相互耦合的多种过程，包括强磁场下的液态金属流动、传热、浮力、氚输运，以及水冷回路。[1]

　　项目负责人、宾夕法尼亚州立大学核工程与机械工程教授、同时在能源部阿贡国家实验室兼职的 Elia Merzari 说：「我们面对的是一个非常困难的多物理、多尺度问题，其中包含性质差异很大的流体系统。这是第一次在这样的保真度下为包层建模，并把全部物理过程都包括进来。」[1]

![关闭磁场时氚增殖区的近景。该区域呈现复杂湍流，颜色越暖表示归一化流速越高。图片来源：Rupert Eardley-Brunt，英国原子能管理局，经橡树岭领导计算设施新闻稿刊载。](images/cover.webp)

## 在一米尺度里分辨极薄的边界层

　　在 WCLL 包层中，液态铅锂流过增殖区，锂与中子作用生成氚；另外的水路负责把热带走。液态金属能够导电，因而会受到约束等离子体所用强磁场的显著影响。[1] 液态金属与磁场的相互作用，会形成极薄的边界层：流速在很短距离内急剧变化。这些细小结构存在于尺度约一米的包层之中，最大与最小流动尺度相差极大。与此同时，水在系统中的运动速度可以比液态金属快上数百倍，模拟还需要同时处理节奏差异很大的过程。[1]

　　计算在阿贡领导计算设施（ALCF）的 Aurora 和橡树岭领导计算设施的 Frontier 上完成。两台都是能够每秒完成百亿亿次运算的超算，同属能源部科学办公室用户设施，并得到高级科学计算研究计划（ASCR）支持。[1] 团队使用了超过 20 亿个谱元和 2 万亿个网格点，使之成为迄今最大的液态金属磁流体力学（MHD）模拟。谱元把包层几何剖分成较小区域，网格点则是这些区域内计算速度、温度等量的位置。[1]

　　Merzari 说：「对 2 万亿个网格点建模，只有百亿亿次计算才能做到。这样的分辨率其实是物理本身提出的要求。要捕捉磁流体力学造成的极薄边界层，就必须把网格划得很细。」[1]

　　模拟给出的一个关键结果是：磁流体力学会抑制湍流并重组液态金属的流动，从而影响压力、温度和传热。团队还观察到，液体中的温度差可以驱动浮力，并进一步改变流动，尤其是在面向等离子体的壁面附近。理解这些耦合，有助于改进聚变包层设计。[1]

![水冷锂铅氚增殖包层模块（WCLL TBM）中的归一化流速，包含磁流体力学效应。磁场使流动迅速层流化，运动更为平滑有序。图片来源：Rupert Eardley-Brunt，英国原子能管理局，经橡树岭领导计算设施新闻稿刊载。](images/wcll-blanket-mhd.webp)

## 代码如何在两台不同的机器上跑到近满载

　　要把这样的计算跑起来，需要多年的代码研制与校验。高保真多物理模拟使用阿贡开发的开源计算流体力学程序 NekRS。它建立在 Nek5000 的长期积累之上；Nek5000 曾支持过以往的戈登贝尔奖研究，并在基于 CPU 的超算上展现出不可压缩流动模拟的高性能与可扩展性。NekRS 把这一基础扩展到图形处理器，并改进了相应算法。[1] 中子输运则使用开源程序 OpenMC，为 NekRS 提供加热、氚产额和水活化等输入。[1]

　　为这次百亿亿次计算做准备，研究团队为 NekRS 增加了磁流体力学效应，并针对这一规模做了优化。这项工作由伊利诺伊大学香槟分校博士生 Yu-Hsiang Lan 主导，并与两位长期参与 NekRS 开发的导师密切合作：同在香槟分校与阿贡任职的 Paul Fischer，以及阿贡的 Misun Min。[1] Lan 说，他的工作是把磁流体力学求解器引入 NekRS，并对照文献中的相近问题做校验，确认无误后再推向更大规模。[1] 他还在 NekRS 中实现了全局网格细化，使团队可以从较低分辨率起步，再逐步增加细节，而不必一开始就搭建最大模型。Merzari 评价这一工作流「非常关键」，「帮助我们在短得多的时间里完成了这项工作。」[1]

　　NekRS 能够运行在不同类型的图形处理器上，使同一套模拟可以在 Frontier 和 Aurora 上扩展。团队在两台系统上各自使用了九千多个节点，接近满载，并在两边都展示了强扩展性：增加节点后，模拟时间继续缩短。[1] Frontier 是代码研制、测试和校验的主要平台，还用开源软件 Ascent 做了原位可视化，从而在计算进行时高频记录数据，观察瞬态流动，并生成高质量的流动演化影像。[1] 规模最大的一次模拟放在 Aurora 上：该系统较大的内存容量，使团队能够在包含磁流体力学的完整多物理模型上，以 2 万亿个网格点运行。[1]

　　计算时间由能源部「理论与实验中创新且新颖的计算影响」（INCITE）计划提供。Nek5000 与 NekRS 的研制得到 ASCR 应用数学计划，以及能源部核能先进建模与模拟计划的支持。[1]

## 从工程尺度模拟到后续设计工具

　　高保真模拟为聚变实验提供补充，使研究人员能够在极端条件下预测系统行为。Lan 指出，这类实验既困难又昂贵，模拟是重要的设计工具，也有助于降低实际实验的成本。[1] 一个更长远的目标，是利用不同设计和运行条件的模拟结果，发展计算量更小、速度更快的模型。他说，既然已经证明这件事可以做，其他人就可以用这些结果或代码去校验低保真模型；低保真模型将来有可能用于设计优化或数字孪生。[1] Lan 已经参与阿贡牵头的另一项后续工作，用这次包层模拟的数据，为聚变应用发展更简化的系统分析工具。[1]

　　论文作者除 Merzari 与 Lan 外，还包括阿贡的 Misun Min、Haomin Yuan、Patrick Shriwise、Stefan Kerkemeier、Kristopher Rowe 和 Ramesh Balakrishnan，阿贡与伊利诺伊大学香槟分校的 Paul Fischer，宾夕法尼亚州立大学的 Tri Nguyen、Maximiliano Dalinger 和 Luiz Aldeia Machado，亚里士多德大学的 Ananias Tomboulides，以及英国原子能管理局的 Andrew Davis、Aleksander Dubas 和 Rupert Eardley-Brunt。[1] 同届戈登贝尔奖已于 11 月 19 日在 SC26 揭晓，获奖项目是中国团队在超算上给出的固氮酶钼铁辅因子经典计算解；本刊已另文报道。本文记录的是同一评选中，这项聚变包层模拟本身的计算规模与科学内容。[2][3]

## 参考资料

- [1] Jim Collins（阿贡国家实验室撰稿），Coury Turczyn 发布，橡树岭领导计算设施，2026 年 11 月 11 日，《Exascale Fusion Simulation Team Named Finalist for 2026 Gordon Bell Prize》，https://www.olcf.ornl.gov/2026/11/11/exascale-fusion-simulation-team-named-finalist-for-2026-gordon-bell-prize/
- [2] ACM，2026 年 11 月 19 日，《Gordon Bell Prizes Awarded at SC26 Conference》，https://www.acm.org/articles/bulletins/2026/november/gordon-bell-prizes-2026
- [3] ACM，2026 年 11 月 19 日，《10-Member Team Drawn from Chinese Institutions Wins 2026 Gordon Bell Prize》，https://www.acm.org/media-center/2026/november/gordon-bell-prize-2026
- [4] 论文将于 SC26「ACM Gordon Bell Finalists Presentations」宣读：Elia Merzari 等，《Exascale Multiphysics Simulations for Liquid Metal Fusion Blankets》，见 OLCF 新闻稿转述，https://www.olcf.ornl.gov/2026/11/11/exascale-fusion-simulation-team-named-finalist-for-2026-gordon-bell-prize/
