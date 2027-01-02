---
title: "波兰Helios超算完成史上最大扩容"
summary: "波兰克拉科夫的ACK Cyfronet AGH于2026年12月21日介绍，Helios超算完成历史上规模最大的一次扩容。系统双精度峰值算力由37 PFLOPS提升至104 PFLOPS，约为原来的2.8倍，并在2026年11月的TOP500榜单中升至第54位。扩容后系统共有869个计算节点、1512块GPU加速器和196544个CPU核心，继续服务于医学、粒子物理、气候与工业模拟等科研任务。"
tags: {"科学智能体": [], "项目跟踪": ["PLGrid（波兰）"], "科学领域": ["高性能计算基础设施", "气候模拟", "生物信息学"], "实施主体": {"企业": ["慧与 HPE", "AMD", "英伟达 NVIDIA"], "超级计算机": ["Helios（波兰）"], "研究机构": ["ACK Cyfronet AGH"], "高校": ["克拉科夫AGH科技大学"], "政府机构": ["波兰科学与高等教育部"], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-30T16:20:00+08:00"
eventDate: "2026-12-21"
sourceType: "press-release"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2027-01-02T16:32:54+08:00
internal: false
---

　　波兰克拉科夫AGH科技大学所属的学术计算机中心ACK Cyfronet AGH于2026年12月21日介绍，该中心的Helios超级计算机完成了历史上规模最大的一次扩容。当天上午11时，中心在克拉科夫总部举行新闻吹风会，介绍扩容后的技术参数、系统在科学和产业中的用途，以及波兰高性能计算基础设施的后续发展。波兰科学与高等教育部国务秘书Maria Mrówczyńska、该部创新与发展司司长Michał Doligalski、国际合作司司长Michał Goszczyński出席。回答记者提问的包括Cyfronet主任Marek Magryś、Mrówczyńska和AGH校长Jerzy Lis。[1]

　　Cyfronet称，Helios的双精度（FP64）计算能力由37 PFLOPS提高到104 PFLOPS，约为原来的2.8倍。扩容后，Helios仍是波兰以及中东欧地区算力最强的超级计算机，并在TOP500榜单中升至第54位。与此同时，它仍位列Green500全球能效榜前十。[1][2]

![扩容新闻发布期间，与会人员在Helios机柜前合影。机柜顶部可见液冷管路，侧面排列着红蓝线缆。摄影：Konrad Kozłowski。图片来源：AGH科技大学。](images/cover.webp)

## 节点、加速器与分区同步扩充

　　这次扩容覆盖了超级计算机的主要组成部分，既增加经典数值模拟能力，也提高人工智能计算能力。Cyfronet给出的对比显示，面向人工智能计算的性能由1.8 EFLOPS提高到5.8 EFLOPS，超过原来的3倍；GPU加速器由552块增加到1512块，约为原来的2.7倍；CPU核心由132544个增加到196544个，约为原来的1.5倍；计算节点由639个增加到869个，约为原来的1.4倍。[1][2]

　　Helios由Cyfronet设计，慧与（HPE）基于HPE Cray EX4000平台建设，采用AMD处理器和NVIDIA加速器。扩容后的系统分为几个分区。CPU分区共有98304个核心、289 TB内存，包括272个标准节点和240个配备更大内存的节点，处理器为AMD EPYC 9654。GPU分区共有1320块加速器，其中880块为新增，分布在330个节点上，其中220个为新增节点，芯片为NVIDIA Grace Hopper GH200。INT分区有6个节点、24块NVIDIA H100 HGX 94 GB加速器。AI推理分区共有168块加速器，其中80块为新增，型号包括NVIDIA RTX PRO 6000 96 GB和NVIDIA H200 141 GB。[1]

　　整个系统合计869个计算节点、1512块GPU加速器和196544个CPU核心。计算节点与Lustre文件系统通过HPE Slingshot网络相连，每个接口的吞吐量为200 Gb/s。Cyfronet指出，Helios采用的方案与El Capitan、Frontier以及欧洲的LUMI等系统所用方案相同。[1]

![Helios机房通道一侧是成排机柜，红蓝冷却管路沿机柜侧面布置，参观人员在机柜旁交流。摄影：Konrad Kozłowski。图片来源：AGH科技大学。](images/helios-racks-aisle.webp)

## 榜单名次与能效

　　在2026年11月公布的榜单中，Cyfronet的三套系统都进入TOP500，波兰共有8套超级计算机上榜。其中Helios-GPU排名第54位，峰值性能（Rpeak）为93.02 PFLOPS；Athena排名第327位，为7.71 PFLOPS；Helios-CPU排名第376位，为4.42 PFLOPS。Helios在2026年6月排名第116位，当时为19.14 PFLOPS，扩容后升至第54位。[1]

　　Cyfronet同时公布的整机双精度峰值算力为104 PFLOPS。这一数字覆盖扩容后的整个系统，与榜单中单独列出的Helios-GPU峰值93.02 PFLOPS不是同一口径，阅读时需要分开看待。[1]

　　在Green500能效榜上，Helios-GPU排名世界第8，能效为66.948 GFLOPS/W，并且是该榜前十名中规模较大的系统之一。Athena排名第100位，Helios-CPU排名第159位。这三套系统也是该榜单中排名最高的波兰超级计算机。Cyfronet将这一能效表现部分归因于Helios的CPU和GPU分区采用直接液冷，从而获得较低的PUE。系统余热可用于供暖。[1]

![Helios机柜侧门打开，内部可见液冷管路和标注SUPPLY、RETURN的冷却接口，现场人员在旁介绍设备。图片来源：ACK Cyfronet AGH。](images/helios-liquid-cooling.webp)

## 面向科研与产业的计算资源

　　Cyfronet介绍，Helios支持波兰语言模型Bielik和PLLuM的训练，也用于医学和生物信息学研究、CERN及波兰Solaris同步辐射装置的数据处理，以及气候和工业模拟。AGH科技大学的介绍进一步列出了相关方向：医学方面支持胶质瘤、前列腺癌和乳腺癌等癌症治疗研究、蛋白质结构建模和大规模医疗数据分析；空间与粒子物理方面处理CERN和Solaris同步辐射实验数据，支持耀变体研究，并参与LIGO/Virgo合作中的引力波搜寻；工业与能源方面用于先进材料设计和工艺过程模拟；气候方面用于大气现象的真实模拟和气候变化建模。[1][2]

　　这次扩容的投资额为83,930,000.78波兰兹罗提，资金主要来自波兰科学与高等教育部。Cyfronet表示，这笔投资用于增强波兰的技术自主能力。系统资源通过波兰国家计算基础设施平台PLGrid向科研人员开放，也越来越多地被开发先进人工智能方案的企业使用。[1][2]

## 参考资料

[1] ACK Cyfronet AGH，“Helios almost three times stronger! Great upgrade of the ACC Cyfronet AGH's supercomputer”，2026年12月21日新闻吹风会，https://www.cyfronet.pl/en/news/2026/helios-niemal-trzykrotnie-mocniejszy-wielka-rozbudowa-superkomputera-ack-cyfronet-agh

[2] 克拉科夫AGH科技大学，“Helios supercomputer upgrade: a major leap forward for Polish science and economy”，2026年12月21日，https://www.agh.edu.pl/en/detail/helios-supercomputer-upgrade-a-major-leap-forward-for-polish-science-and-economy
