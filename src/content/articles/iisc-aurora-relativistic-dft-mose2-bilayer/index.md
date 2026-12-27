---
title: "Aurora用9600块GPU完成近8万电子磁性模拟"
summary: "印度科学理工学院介绍了面向非共线磁性和自旋轨道耦合的GPU加速有限元密度泛函方法。团队与密歇根大学、阿贡国家实验室合作，在Aurora的800个节点、9600块GPU上计算扭转角1.5度的MoSe2双层，体系含9114个原子和78988个电子。混合精度配置下，代表性自洽迭代约403秒。同一框架的强扩展也在Frontier上得到检验。"
tags: {"科学智能体": [], "项目跟踪": [], "科学领域": ["材料科学", "计算材料"], "实施主体": {"企业": [], "超级计算机": ["Aurora（美国）", "Frontier（美国）"], "研究机构": ["阿贡国家实验室 ANL", "橡树岭国家实验室 ORNL"], "高校": ["印度科学理工学院 IISc", "密歇根大学 University of Michigan"], "政府机构": [], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-26T16:25:00+08:00"
eventDate: "2026-12-25"
sourceType: "research"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-27T19:50:32+08:00
internal: false
---

　　印度科学理工学院（IISc）介绍了该校计算与数据科学系MATRIX实验室的一项工作。研究人员与密歇根大学、阿贡国家实验室合作，发展了面向复杂磁性材料的GPU加速计算方法，并在百亿亿次超算Aurora和Frontier上完成演示。相关论文收入SC26会议论文集；预印本于2026年5月28日提交arXiv，9月10日修订。[1][2]

　　复杂磁性材料中，磁化方向可以随空间变化，形成非共线磁性。若材料还含有重元素，电子自旋与轨道运动之间的耦合会进一步增加计算难度。这类完全相对论计算需要二分量旋量，代价明显高于常规的标量密度泛函理论。论文指出，现有先进密度泛函程序中的非共线磁性与自旋轨道耦合计算，通常限于大约500到2000个电子。[2]

![扭转双层MoSe2、计算方法、Aurora上的9600块GPU，以及电子规模对比。图片来源：印度科学理工学院。](images/cover.webp)

## 用残差型本征求解降低精度和通信量

　　团队在开源软件DFT-FE中实现这一框架。方法结合自适应高阶有限元离散、无矩阵泊松求解，以及基于残差的切比雪夫过滤子空间迭代（R-ChFSI）。这一本征求解方法跟踪中间解的残差，而不是只跟踪解本身，因此最昂贵的计算可以用较低精度近似完成。[1][2]

　　在过滤步骤中，批量矩阵乘法主要使用单精度。在Aurora的Intel GPU上，这些矩阵乘法调用TF32张量运算；在Frontier的AMD GPU上则使用FP32。本征问题的残差和特征值递推仍保留双精度，以保持双精度意义下的稳健性。节点间交换的数据采用块浮点压缩。论文摘要写明，相对双精度，通信量可压缩4倍到6.4倍。[2]

　　为改善极大节点数下的强扩展，作者还把能带划分到不同的GPU组，减少过滤阶段的组间通信。论文称，这一策略把切比雪夫过滤的强扩展效率从Aurora上的48%提高到98%，从Frontier上的61%提高到103%。[2]

![Aurora上按能带划分前后，切比雪夫过滤和每次自洽迭代时间的强扩展。图片来源：Kodali等，arXiv:2605.30128，图8。](images/aurora-band-partition-scaling.webp)

## 在Aurora上计算扭转MoSe2双层

　　演示体系包括扭转双层Fe3GeTe2，以及重元素过渡金属二硫属化物MoSe2的扭转双层。最大算例是扭转角1.5度的MoSe2双层，含9114个原子和78988个价电子。[2]

　　这一最大算例在Aurora的800个节点上运行，共使用9600块GPU。论文表III给出代表性的第二次自洽迭代墙钟时间：双精度基线为628秒，其中过滤275秒、瑞利-里兹步骤338秒；单精度（TF32）计算加BFP12压缩通信的配置为403秒，其中过滤97秒、瑞利-里兹步骤290秒。403秒不到7分钟。论文写道，对这一约7.9万电子的体系，混合精度配置使过滤加快2.85倍，并使每次自洽迭代的墙钟时间降为双精度基线的约1/1.56。[1][2]

　　较小的MoSe2算例扭转角为2.1度，含4326个原子和37492个电子，在256个Aurora节点、3072块GPU上运行。同一张表中，该体系的双精度基线每次自洽迭代为315秒，混合精度配置为191秒。[2]

![研究团队在SC26展示该论文。屏幕显示报告日期为2026年11月18日。图片来源：印度科学理工学院。](images/sc26-presentation.webp)

## 适用范围

　　论文结论指出，这些策略的收益取决于问题规模、硬件和扩展区间。在大约200到1000个电子的较小规模上，双精度方法和更简单的并行方式可能已经够用；在CPU上，混合精度带来的收益也会减弱。作者认为，R-ChFSI对基组的依赖较弱，其混合精度过滤可以迁移到其他实空间和平面波密度泛函程序。[2]

　　印度科学理工学院的介绍还提到，这类计算有助于研究此前难以触及的磁性材料，并可为材料发现生成高保真数据。[1]

## 参考资料

[1] 印度科学理工学院，“Breaking Computational Barriers: Enabling Exascale Simulations of Advanced Magnetic Materials”，https://www.iisc.ac.in/breaking-computational-barriers-enabling-exascale-simulations-of-advanced-magnetic-materials/

[2] Nikhil Kodali、Gourab Panigrahi、Nishant Gupta、Sundaresan Gourishanker、Kartick Ramakrishnan、Rudra Panch、Sambit Das、Vishwas Rao、Phani Motamarri，arXiv:2605.30128，“Towards exascale fully relativistic pseudopotential density functional theory calculations enabled by mixed-precision computation and compressed-communication using residual based subspace iteration”，https://arxiv.org/abs/2605.30128
