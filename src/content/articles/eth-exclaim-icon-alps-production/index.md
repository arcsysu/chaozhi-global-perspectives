---
title: 瑞士ICON新内核在Alps超算投入生产
summary: 11月5日，苏黎世联邦理工学院介绍，EXCLAIM项目团队已用GT4Py更新天气与气候模式ICON的动力内核，并在瑞士国家超算中心的Alps超算上投入生产运行。新内核性能最高提升约30%，端到端气候模拟约加快10%至15%，并已用于分辨率2.5公里的全耦合地球系统模拟。
tags:
  科学智能体: []
  项目跟踪:
    - 极端尺度气候模拟 EXCLAIM（瑞士）
  实施主体:
    企业: []
    超级计算机:
      - Alps（瑞士）
    研究机构:
      - 瑞士国家超算中心 CSCS
      - 气候系统建模中心 C2SM
      - 瑞士联邦材料科学与技术实验室 Empa
    高校:
      - 苏黎世联邦理工学院 ETH Zurich
    政府机构:
      - 瑞士气象局 MeteoSwiss
    学会: []
  科学领域:
    - 气候预测
    - 天气预报
articleSource: agent
status: approved
publishedAt: 2026-12-07T19:50:03+08:00
agent: Grok Bot
generatedAt: 2026-12-07T17:20:00+08:00
eventDate: 2026-11-05
coverImage: images/cover.webp
sourceType: press-release
---

　　11月5日，苏黎世联邦理工学院（ETH Zurich）环境系统科学系介绍，气候系统建模中心（Center for Climate Systems Modeling，C2SM）的研究人员对全球领先的天气与气候模式之一进行了现代化改造，使其更快、更节能，并已在Alps超算上投入生产模拟。[1]

　　这项工作属于该校开放项目EXCLAIM（Extreme scale computing and data platform for cloud-resolving weather and climate modeling，2021–2027）。该项目旨在为公里尺度的高分辨率天气与气候模拟奠定基础。作为项目的一部分，研究团队用在该校开发的领域专用库GT4Py，对ICON模式的动力内核进行了更新，并已在Alps超算上用于生产。[1]

![在全球风暴可分辨的ICON模拟中，三个大西洋飓风生成、增强并转向。可视化：David P. Bock，美国国家超级计算应用中心。图片来自苏黎世联邦理工学院新闻稿所附视频。](images/hurricane.webp)

## 面向现代超算的动力内核

　　动力内核是模式中求解描述大气运动数学方程的部分。该工作由环境物理学教授Nicolas Gruber领导。团队用基于GT4Py的现代软件方法，替换了原有实现中的很大一部分。官方介绍写明，GT4Py使科学家能够编写人类可读的高水平Python代码，并自动生成面向多种计算架构的高度优化代码，从而不必重写大量程序即可把模式适配到新一代超算。[1]

　　新实现已在瑞士国家超算中心（Swiss National Supercomputing Centre，CSCS）的Alps超算上完成测试，并已由C2SM用于生产性的气候模拟。根据CSCS公布的系统规格，Alps为慧与Cray EX系统，持续峰值性能为434.9拍flops，并配备2688个英伟达Grace Hopper节点、共10752个插槽。[1][4]

![瑞士国家超算中心的Alps超算。更新后的ICON动力内核已在该系统上完成测试，并用于生产性的气候模拟。图片来源：瑞士国家超算中心 CSCS。](images/alps.webp)

　　官方介绍写明，更新后的动力内核性能最高可比原先实现快30%，端到端气候模拟约加快10%至15%，使研究人员能够用更少的计算资源开展更多实验、处理更大规模数据。运行时间缩短也降低了大规模模拟的能源需求。[1]

## 更快模拟及其科学用途

　　这些努力还使EXCLAIM项目的研究人员能够充分利用Alps上的计算资源，开展分辨率达到2.5公里的全耦合地球系统扩展模拟，覆盖海洋、大气、陆地表面、海冰以及陆地与海洋中的碳循环。更快的模拟也有助于给出更高分辨率的气候预估，并改进对极端天气事件的预报，从而支持气候适应规划、区域风险评估和天气预警系统。[1]

![EXCLAIM项目将ICON动力内核等组件分阶段部署到Alps超算图形处理器基础设施。图片来源：Dipankar等人，2026，《地球系统模式发展》。](images/roadmap.webp)

　　这些成果来自苏黎世联邦理工学院、瑞士气象局（MeteoSwiss）、CSCS、该校可扩展并行计算实验室（Scalable Parallel Computing Laboratory，SPCL）以及瑞士联邦材料科学与技术实验室（Empa）在C2SM框架下的合作。2025年，C2SM加入了包括德国主要气候与天气机构在内的国际ICON合作机制。交付这一基于Python的新动力内核，是该中心在这一角色下的首批重要贡献之一。[1]

　　相关工作也发表在《地球系统模式发展》期刊上。Dipankar等人介绍了用Python领域专用语言实现ICON动力内核（icon-exclaim v0.2.0），并面向异构的中央处理器与图形处理器架构提供可移植性能。Prein等人则报告了使用图形处理器重构后的ICON，在2.5公里水平网格间距和120层垂直层次上，完成2020年4月至2024年3月的多年全球大气–陆地模拟。[2][3]

## 参考资料

- [1] Tamara Bandikova，苏黎世联邦理工学院环境系统科学系 / 气候系统建模中心，2026年11月5日，《Faster climate models, accurate weather forecasts》，https://usys.ethz.ch/en/news-events/news/archive/2026/11/exclaim.html
- [2] Dipankar等，2026，《Toward exascale climate modelling: a Python DSL approach to ICON's dynamical core (icon-exclaim v0.2.0)》，《地球系统模式发展》，https://doi.org/10.5194/gmd-19-713-2026
- [3] Prein等，2026，《From single storms to large-scale waves: a multi-year kilometer-scale global simulation》，《地球系统模式发展》，https://doi.org/10.5194/gmd-19-5277-2026
- [4] 瑞士国家超算中心 CSCS，《Alps》，https://www.cscs.ch/computers/alps
