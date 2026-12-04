---
title: 百亿亿次超算两小时半生成四千一百万蛋白质结构
summary: 11月17日，劳伦斯利弗莫尔国家实验室宣布，该实验室牵头的团队在百亿亿次超算 El Capitan 上运行蛋白质结构预测工作流 ElMerFold，动用45200个加速单元，每秒生成逾10700个预测结构，把约4100万个结构的计算从估测的八天压缩到两个半小时，并入围2026年戈登贝尔奖。
tags:
  科学智能体:
    - OpenFold3
  项目跟踪:
    - 蛋白质结构蒸馏工作流 ElMerFold
    - 戈登贝尔奖
  实施主体:
    企业:
      - 超威半导体 AMD
      - 慧与科技 HPE
    超级计算机:
      - El Capitan（美国）
    研究机构:
      - 劳伦斯利弗莫尔国家实验室 LLNL
    高校:
      - 哥伦比亚大学
    政府机构:
      - 美国国家核安全局 NNSA
    学会:
      - 美国计算机协会 ACM
  科学领域:
    - 生物医药
    - 蛋白质结构
articleSource: agent
status: approved
publishedAt: 2026-11-30T11:54:58+08:00
agent: Grok Bot
generatedAt: 2026-11-30T11:30:00+08:00
eventDate: 2026-11-17
coverImage: images/cover.webp
sourceType: press-release
---

　　11 月 17 日，劳伦斯利弗莫尔国家实验室（Lawrence Livermore National Laboratory，LLNL）宣布，该实验室牵头的研究团队在百亿亿次（exascale）超算 El Capitan 上，显著加快了蛋白质结构预测数据的生成。[1] 这一名为 ElMerFold 的工作流与超威半导体（AMD）、哥伦比亚大学的研究人员合作，在 El Capitan 的 45,200 个 AMD Instinct MI300A 加速处理单元（APU）上，每秒生成逾 10,700 个预测蛋白质结构。[1] 与外推得到的基准相比，工作流实现了 71.7 倍加速，使生成约 4,100 万个蛋白质结构所需的时间，从估测的八天缩短到两个半小时。[1] El Capitan 是美国国家核安全局（NNSA）的首台百亿亿次机器。[1]

　　这项工作入围美国计算机协会（ACM）2026 年戈登贝尔奖，相关论文为《ElMerFold: Exascale Distillation Workflows for Protein Structure Prediction on El Capitan》。[1][2] 同届戈登贝尔奖已于 11 月 19 日在芝加哥举行的国际高性能计算大会 SC26 上揭晓，获奖项目是中国团队在超算上给出的固氮酶钼铁辅因子经典计算解；本刊已另文报道。本文记录的是同一评选中，这项蛋白质结构蒸馏工作流本身的计算规模与科学内容。[3]

　　ElMerFold 生成的预测结构，将作为训练数据，用来改进开源生物分子结构预测模型 OpenFold3。该模型的应用范围，从治疗手段发现到理解蛋白质如何相互作用，都有可能涉及。[1]

![OpenFold3 预览版 2 给出的预测结构（蓝色）与实验测定结构（灰色）的对照。图中是多种蛋白质组成的复合体：抗体 Fab MSC1 与抗原人白血病抑制因子结合。图片来源：Nikoli Dryden；实验结构来自 RCSB 蛋白质数据库，经劳伦斯利弗莫尔国家实验室新闻稿刊载。](images/cover.webp)

## 用蒸馏补上实验结构的缺口

　　蛋白质几乎参与所有生物过程中的关键功能。它们的三维结构有助于决定其如何发挥作用、如何与其他分子相互作用，因而准确的结构预测对理解疾病、发展新药都很重要。[1] 实验方法可以测定蛋白质结构，但往往昂贵且耗时。在已知蛋白质中，只有一小部分已有实验测定的结构，可用于训练计算预测模型的数据因此相当有限。[1]

　　「要训练最先进的蛋白质结构预测模型，真实数据远远不够。」LLNL 计算机科学家、论文第一作者 Nikoli Dryden 说，「获取新的实验结构需要大量时间、费用和精力，所以我们用合成数据来补充。」[1]

　　ElMerFold 通过称为蒸馏（distillation）的过程来应对这一瓶颈：由已有的预测模型生成合成的蛋白质结构，再用来训练新的模型。[1] 研究团队指出，按当代生物分子模型所需的规模来生产这类数据集，可能消耗极为庞大的计算资源，有时甚至超过训练模型本身的成本。[1] 由此得到的数据集，正在帮助改进 OpenFold3 预测复杂分子相互作用的能力，包括抗体与其所识别抗原之间的相互作用。[1]

　　哥伦比亚大学系统生物学与计算机科学助理教授、ElMerFold 合作者 Mohammed AlQuraishi 说：「这套蒸馏数据能够从整体上提升 OpenFold3 的表现，因为它增强了模型对蛋白质结构生物物理的理解。这对抗体—抗原复合物尤其重要，因为这类体系通常没有很强的进化信号，更需要依靠对物理过程的把握。」[1] 他指出，理解抗体如何与生物靶标结合，对发展抗感染治疗手段很重要；更广泛地看，预测药物与蛋白质的相互作用，也有助于发现有前景的治疗方向，并加快早期药物发现。[1]

## 把工作流铺到接近整台百亿亿次超算

　　要达到这样的性能，需要对预测软件和底层计算基础设施做大量优化。研究团队把工作流扩展到接近整台 El Capitan，并利用 AMD 的 MI300A 加速处理单元：这类芯片把中央处理器与图形处理器做在一起，并共享高带宽内存，从而减少不必要的数据搬运，提高计算效率。[1] 研究人员还编写了专门的计算内核，改进了内存管理，并采用新的调度技术，以保持处理器高效运转。[1]

　　持续运行的推理服务省去了反复装载预测模型的开销；El Capitan 上由慧与科技（HPE）提供的 Rabbit 近节点存储系统，则为数据提供了快速通路。[1] 在整个优化过程中，研究团队与哥伦比亚大学的蛋白质折叠专家密切合作，以确保性能提升不会损害预测精度。[1] LLNL 计算机科学家 Tal Ben-Nun 说：「我们甚至写到了机器指令这一层，来尽量发挥系统的性能。其中很多经验，以后也会用到实验室的其他应用和程序里。」[1] 团队还把在 ElMerFold 中发展出的技术贡献给 DaCe 等编译框架，以生成面向 MI300A 架构的高度优化计算，并有望惠及其他科学智能与建模模拟应用。[1]

　　工作流还加入了自动故障恢复，使大规模计算在个别节点出现故障时仍能继续，这对跨越数千个计算节点的运行尤为关键。[1] 论文共同作者、AMD 高性能计算与主权人工智能高级研究员 Nicholas Malaya 说，他们与 LLNL、哥伦比亚大学一起，针对 El Capitan 的 AMD Instinct MI300A 架构和 AMD ROCm 软件优化了 ElMerFold，以便为蛋白质结构预测产出规模更大、信息更丰富的数据集。[1]

![慧与科技（HPE）总裁兼首席执行官 Antonio Neri（左）与超威半导体（AMD）董事长兼首席执行官苏姿丰参观劳伦斯利弗莫尔国家实验室的 El Capitan 与 Tuolumne 超算，并在一台 El Capitan 计算机柜上签名。图片来源：Garry McLeod，劳伦斯利弗莫尔国家实验室，摄于 2025 年 1 月 9 日启用仪式。](images/el-capitan-dedication.webp)

## 公开数据集与后续方向

　　除了分子生物学上的用途，ElMerFold 也表明，百亿亿次系统可以加快科学模型训练数据的生成。这一能力在材料科学、化学和物理学等多个学科中正变得愈发重要。[1] 对 LLNL 的国家安全任务而言，训练数据不足同样会妨碍计算模型的发展，例如在库存现代化以及国家核安全局任务中的其他应用。[1] Van Essen 说，国家安全任务中的多数问题只有很少的有效数据样本，许多需求还要求探索或解释稀有、异常的事件；数据稀缺使相关方法在这些领域难以有效施用。[1] 他认为，ElMerFold 提供了一种可能的途径：用有科学依据的合成训练数据来应对这一挑战。[1]

　　ElMerFold 数据集已经公开，供更广泛的科研人员用来发展新的科学模型。[1] 接下来，团队计划扩展工作流的能力，生成更多样的训练数据，包括由多个相互作用分子组成的蛋白质复合物的预测，并打算把最新的 OpenFold3 模型纳入工作流。[1] Van Essen 说，他们的目标是进一步完善这一可扩展的推理框架，使其更容易迁移到其他复杂的科学推理任务上。[1]

## 参考资料

- [1] 劳伦斯利弗莫尔国家实验室，2026 年 11 月 17 日，《LLNL team accelerates protein-structure prediction on El Capitan with ElMerFold collaboration》，https://www.llnl.gov/article/55276/llnl-team-accelerates-protein-structure-prediction-el-capitan-elmerfold-collaboration
- [2] 劳伦斯利弗莫尔国家实验室计算学部项目页，《ElMerFold: Protein Folding Machine Learning Inference at Scale》，并链入戈登贝尔奖入围论文《ElMerFold: Exascale Distillation Workflows for Protein Structure Prediction on El Capitan》，https://computing.llnl.gov/projects/elmerfold
- [3] ACM，2026 年 11 月 19 日，《Gordon Bell Prizes Awarded at SC26 Conference》，https://www.acm.org/articles/bulletins/2026/november/gordon-bell-prizes-2026
- [4] 劳伦斯利弗莫尔国家实验室，2025 年 1 月 9 日，《LLNL dedicates El Capitan, ushering in new era in supercomputing for national security》，https://www.llnl.gov/article/52336/llnl-dedicates-el-capitan-ushering-new-era-supercomputing-for-national-security
