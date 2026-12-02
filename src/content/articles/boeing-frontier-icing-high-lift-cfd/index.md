---
title: 波音借助橡树岭超算模拟结冰与着陆气动
summary: 11月10日，橡树岭领导计算设施介绍，波音研究人员借助百亿亿次超算Frontier，提高了对机翼结冰与微湍流如何影响飞行性能的模拟能力，重点针对复杂着陆构型。团队称可将升力系数预测到1%以内，并在数天内得到以往工业级系统往往需要数月才能完成的结果。
tags:
  科学智能体: []
  项目跟踪:
    - 领导计算创新计划 INCITE
  实施主体:
    企业:
      - 波音 Boeing
    超级计算机:
      - Frontier（美国）
    研究机构:
      - 橡树岭领导计算设施 OLCF
      - 橡树岭国家实验室 ORNL
    高校: []
    政府机构:
      - 美国能源部 DOE
    学会: []
  科学领域:
    - 计算流体力学
    - 航空航天
articleSource: agent
status: approved
agent: Grok Bot
generatedAt: 2026-12-01T16:15:00+08:00
publishedAt: 2026-12-02T17:56:31+08:00
eventDate: 2026-11-10
coverImage: images/cover.webp
sourceType: press-release
---

　　11 月 10 日，美国能源部橡树岭领导计算设施（Oak Ridge Leadership Computing Facility，OLCF）介绍，波音研究人员借助该实验室的百亿亿次（exascale）超算 Frontier，提高了空气动力学模拟能力，以便更好地预测结冰积聚与微湍流如何影响飞行性能，尤其是在复杂着陆构型下。[1] 同一篇报道于 11 月 12 日也刊发在橡树岭国家实验室（Oak Ridge National Laboratory，ORNL）的新闻频道。[2]

　　OLCF 把 Frontier 称作面向开放科学、峰值性能达 2 exaflops（每秒 2 百亿亿次运算）的超算，也是世界首台百亿亿次超级计算机。波音通过能源部领导计算创新计划（Innovative and Novel Computational Impact on Theory and Experiment，INCITE）获得机时，并与 OLCF 的计算专家合作，以提高模拟的速度与分辨率。[1]

　　波音空气动力学工程师 Adam Clark 说：「我们希望尽可能长时间地在层流状态下飞行，因为那是最省油的飞行方式，气流平滑而稳定。」「降低油耗有助于降低航空公司的运营成本，也可能转化为乘客更便宜的机票。」[1] 报道转述，波音的研究表明，在巡航条件下把阻力降低 1%，大约可使一次飞行的油耗下降 0.75%。[1]

　　共同研究者、同样来自波音的空气动力学工程师 Konrad Goc 说：「改进气动设计，意味着我们要进一步提升在极密网格上模拟气流的能力。但若没有更强大的计算机，这件事很难同样有效地做成。」[1] OLCF 介绍，这些模拟有望指导气动设计改进、帮助解释飞行试验中发现的问题，并支持研制更省油的飞机。[1]

## 高升力阶段的气动评估

　　评估飞机气动性能的三条主要路径，是风洞试验、飞行试验，以及由高性能计算支撑的计算流体力学（computational fluid dynamics，CFD）模拟。它们提供互补信息，在迭代中相互校验，直至收敛到最终方案。风洞和飞行试验必不可少，但往往耗费资源；CFD 则为部分物理试验提供更快、成本更低、风险更小的补充。[1]

　　Clark 说，过去二三十年里，计算机建模已经使团队不必再对二十多种以上机翼方案做风洞试验，而往往只需做少数几次。「目标并不是取代风洞。但在物理试验里，我们常常看到无法解释的现象——几乎没有任何数据可以对照，而这正是 CFD 模拟能够照亮的地方。」[1]

　　团队的计算工作聚焦高升力气动，也就是起飞与着陆阶段的低速飞行。Goc 解释说，飞机接近机场时，机翼上的部件会前后移动；他们关心迎角增大时，机翼气动特性如何变化。[1]

　　CFD 把网格覆盖到整机或部件上。网格可以包含数亿甚至更多单元格，尺度可细到毫米。模拟在每个单元格上计算速度、压力和温度等量，再综合成部件周围的流动图像，并积分得到全机气动性能。[1]

　　湍流模拟的保真度差异很大。工程上长期使用雷诺平均纳维–斯托克斯（Reynolds-averaged Navier-Stokes）方程，对湍流做统计建模，速度快，适合全机，但难以刻画复杂非定常流动。更高保真的壁面模型大涡模拟（wall-modeled large eddy simulation）能够解析更大的湍流结构，以及边界层附近更细的尺度，计算代价也高得多。最高一层是直接数值模拟，不对湍流做建模，精度最高，但所需算力使它难以用于全尺寸飞机。[1]

　　Clark 说，如果在波音内部系统上运行一次全尺寸壁面模型模拟，仅得到单个解就可能花费数月。「可我们要的不是一个答案。我们需要一组答案，才能理解气流在整个过程中如何变化——例如，不只是起飞瞬间，还包括高度增加、气流逐渐稳定之后。只有这样，我们才会对湍流建模程序的表现有把握。」[1]

![波音在Frontier上的模拟显示着陆阶段机翼周围的湍流。特写依次给出前缘附近从不稳定流动、湍流爆发到充分发展湍流的过程。图片来源：Boeing，Jill Hemman/ORNL，美国能源部。](images/wing-turbulence.webp)

## 在Frontier上推进结冰与转捩模拟

　　为了提高保真度，研究团队把重点放在两项挑战上：考察结冰如何影响机翼性能，以及在把湍流按完整复杂性建模时，机翼对气流如何响应。OLCF 介绍，这项工作帮助解释了某些高升力机翼设计在风洞中此前难以说明的结果。[1]

　　Clark 说：「我们所有飞机都已通过认证，能够在那些条件下安全运行。借助 Frontier，我们得以模拟在寒冷、多冰云中的飞行，从而理解不同冰形、尺寸和纹理会如何影响性能。」[1] 机翼温度也会影响表面气流。图形处理器加速的模拟，使团队可以用新的方式评估防除冰技术——既包括防止结冰，也包括冰层形成后如何除去。[1]

　　Goc 把层流到湍流的转捩，包括壁面加热对湍流边界层的影响，视为流体力学的核心难题之一。他说，这是一个「看不见的问题」，在风洞里看不到，飞行试验中向窗外看也看不到。「Frontier 在这一点上至关重要，因为直接数值模拟在计算和成本上都非常昂贵，限制了它在飞机产品开发中的使用。」[1]

　　研究人员表示，模拟的精度使他们能够把升力系数——也就是作用在飞机上的向上的力——预测到 1% 以内，从而有把握让某些原型更快进入生产。[1] Goc 说：「Frontier 不仅让我们跑成了过去做不了的模拟，还能在数天内得到结果；若使用典型的工业级计算系统，这样的结果往往需要数月。」[1]

![美国能源部橡树岭国家实验室的百亿亿次超算Frontier。图片来源：橡树岭国家实验室（Flickr，CC BY 2.0）。](images/frontier.webp)

　　更具体的网格规模，出现在 Clark 2025 年 8 月 5 日于 OLCF 用户会议上的报告里。报告介绍，波音在 2016 年发展了美国国家航空航天局（NASA）通用研究模型的高升力构型（High-Lift Common Research Model，CRM-HL），并把它作为完全开源的飞机构型，供国际合作者获取高质量风洞数据，用于校验 CFD。[3] 在获得 2024 年 INCITE 机时之前，他们的最佳实践主要受内部高性能计算资源限制：名义网格大约为 4 亿个单元格，在自有硬件上单个状态大约要跑 3 天，虽然精度看起来合理，但无法对网格收敛建立信心。[3] 借助 Frontier，网格可以显著加密；报告写明，网格收敛可以做到工程容差 0.03 以内——升力系数上的 0.03 相当于 1 节进近速度——所用网格大约为 60 亿个单元格，单个解约需 2.5 万节点小时，在典型工业级资源上往往要许多个月。[3]

　　报告还指出，他们通常需要理解整条升力曲线的变化趋势，而不是单个数据点，因此需要一组模拟，而不是仅仅一次超大规模计算。在 CRM-HL 构型上，结果凸显了两个关键不足：前缘转捩，以及对襟翼分离的低估。[3]

![报告中展示的机翼与发动机短舱附近高保真流动模拟。图片来源：Adam Clark，波音，2025年8月5日橡树岭领导计算设施用户会议报告。](images/wing-engine-cfd.webp)

　　与这项工作相关的一篇论文，是 Goc 与 J. D. Crouch 发表于 2026 年《流体力学杂志》（Journal of Fluid Mechanics）的《壁面加热对准线转捩与再层流化的影响》。[1][4] 研究得到能源部高级科学计算研究计划（Advanced Scientific Computing Research，ASCR）的支持。[1]

　　团队表示，受益的不会只是波音。由于使用了被广泛研究的高升力模型，更广泛的航空航天界也更容易在此基础上推进，从而帮助整个行业改进气动设计，使飞机更安全、更经济。[1] Goc 说：「作为一家航空航天公司，我们正处在气动理论、科学计算和物理试验的交汇处。这项工作有助于把基础科学进展转化成真实的工程应用。」[1]

## 参考资料

- [1] Jeremy Rumsey，橡树岭领导计算设施，2026 年 11 月 10 日，《Aircraft Simulations Scale New Heights with Frontier Supercomputer》，https://www.olcf.ornl.gov/2026/11/10/aircraft-simulations-scale-new-heights-with-frontier-supercomputer/
- [2] Jeremy P. Rumsey，橡树岭国家实验室，2026 年 11 月 12 日，《Aircraft simulations scale new heights with Frontier supercomputer》，https://www.ornl.gov/news/aircraft-simulations-scale-new-heights-with-frontier-supercomputer/
- [3] Adam Clark，波音商用飞机飞行科学，2025 年 8 月 5 日，橡树岭领导计算设施用户会议报告《Computational Fluid Dynamics at the Edges of the Flight Envelope》，https://www.olcf.ornl.gov/wp-content/uploads/1.4_Boeing_Clark_Contributed-Talk.pdf
- [4] K. A. Goc、J. D. Crouch，2026 年，《Surface heating effects on attachment-line transition and relaminarisation》，《Journal of Fluid Mechanics》，DOI: https://doi.org/10.1017/jfm.2026.11949
