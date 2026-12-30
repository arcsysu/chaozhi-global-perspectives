---
title: "澳大利亚新地球系统模式开放，Gadi承载CMIP7模拟"
summary: "澳大利亚国家计算基础设施（NCI）于2026年12月17日宣布，面向CMIP7的地球系统模式ACCESS-ESM1.6已向本国科研界开放。该模式在Gadi超算上运行，每天可模拟约25年，较前一版本的约16年提升超过50%。快速通道阶段约80 TB数据已通过ESGF发布，模型还更新了海洋生物地球化学和澳大利亚本土植被的表示。"
tags: {"科学智能体": [], "项目跟踪": ["国家环境科学计划气候系统中心（澳大利亚）"], "科学领域": ["气候模拟", "碳循环", "海洋生物地球化学"], "实施主体": {"企业": [], "超级计算机": ["Gadi（澳大利亚）"], "研究机构": ["澳大利亚国家计算基础设施 NCI", "澳大利亚联邦科学与工业研究组织 CSIRO", "澳大利亚气候模拟基础设施 ACCESS-NRI"], "高校": ["莫纳什大学", "墨尔本大学"], "政府机构": ["澳大利亚气象局", "澳大利亚教育部"], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-29T16:19:09+08:00"
eventDate: "2026-12-17"
sourceType: "press-release"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-30T08:19:40+08:00
internal: false
---

　　澳大利亚国家计算基础设施（NCI）于2026年12月17日宣布，澳大利亚最新的地球系统模式ACCESS-ESM1.6已向本国科研界开放。该模式用于第七阶段耦合模式比较计划（CMIP7），相关模拟将为政府间气候变化专门委员会（IPCC）的下一份评估报告提供依据。NCI承载模式运行，并设有发布模拟数据的地球系统网格联盟（ESGF）节点。与模式一同开放的还有可供研究人员运行和修改的配置、可重复的实验及说明文档。[1]

　　ACCESS-ESM1.6在ACCESS-ESM1.5的基础上更新，专为CMIP7快速通道（Fast Track）开发。它通过耦合器连接大气、陆地、海洋、海冰，以及海洋和陆地生物地球化学等分量，同时模拟物理气候和全球生物地球化学循环，尤其是碳循环。[2]

![ACCESS-ESM1.6中的风场示踪可视化，画面中心为澳大利亚及其周边海域。图片来源：Owen Kaluza，ACCESS-NRI。](images/cover.webp)

## Gadi超算支持长时间气候与碳循环模拟

　　据澳大利亚联邦科学与工业研究组织（CSIRO）首席研究员、该模式科学负责人及共同开发者Tilo Ziehn介绍，新版模式更新了软件基础设施，每天可模拟约25年。前一版本使用相近的计算资源，每天可模拟约16年，新版计算吞吐量提高了50%以上。[1]

　　澳大利亚气候模拟基础设施ACCESS-NRI在2026年8月发布首个受支持版本时，另外给出了一组性能测试记录：使用5个Sapphire Rapids节点，每天可模拟26个模式年。[3]

　　所有标准配置均为全球配置，名义分辨率为1度。每套配置组合了UM7大气模式、MOM5海洋模式、CICE5海冰模式、包含陆地生物地球化学模块CASA-CNP的CABLE陆面模式，以及WOMBAT-lite海洋生物地球化学模式。研究人员使用Payu工作流管理工具和NCI上预先编译的可执行程序运行这些配置。[4]

　　ACCESS-NRI使用面向高性能计算的软件包管理工具Spack构建模式。仓库中的环境定义文件列出各核心分量及其确切版本，Spack负责构建这些分量及其依赖。模式自动构建并部署到NCI的Gadi超级计算机。每次部署同时发布GitHub版本，附带的锁定文件记录各分量、依赖、版本、编译器、编译选项和构建架构，便于追溯某次计算所用的软件环境。[2]

　　截至2026年7月28日，团队公布的实验状态表记录了两项各运行1000年的工业化前对照实验，分别预先指定大气二氧化碳浓度和二氧化碳排放量。历史实验覆盖1850年至2021年：浓度驱动的历史实验有10个集合成员，排放驱动的历史实验有27个集合成员，每个成员为172年。将二氧化碳浓度瞬时提高到四倍的实验运行了300年。[5]

## 更新海洋碳循环和澳大利亚植被

　　Ziehn将新版本相对于ACCESS-ESM1.5的改进归纳为三个方面：新版海洋生物地球化学模式WOMBAT-lite、增强版CABLE陆面模式，以及提高性能、易用性和可重复性的软件基础设施。[1]

　　WOMBAT-lite更新了铁循环，加入了浮游植物的光适应过程，使颗粒有机物的沉降速率随空间变化，并改进了二氧化碳通量。CABLE升级至第3版，新增了两种澳大利亚树木类型，大致代表桉树和金合欢生态系统，并加入了林木疏伐过程。CICE5海冰模式改进了诊断输出和冰山融水向海洋扩散的处理。MOM5海洋模式吸收了ACCESS-OM2开发过程中的改进，耦合器也更新为新版OASIS3-MCT。[1][3]

　　此次发布同时提供可重复运行的实验。配置文件保存运行模式所需的设置，随版本发布的实验结果则由这些未修改的配置生成。首批受支持配置包括工业化前对照实验和1850年至2021年的历史实验，并区分了不同的二氧化碳驱动方式。研究人员可以重新运行这些实验，或在此基础上调整配置。[1][3]

　　在排放驱动的历史实验中，模式由化石燃料碳排放驱动，大气二氧化碳浓度取决于这些排放，以及陆地生物圈和海洋对碳的吸收。土地利用变化的影响，则通过预先指定各网格单元中不同植被类型比例的变化来模拟。[5]

## 理想化实验区分温升与碳吸收的影响

　　2026年5月，团队在ACCESS-Hive社区论坛公布了一组浓度驱动的理想化实验结果。在维持1850年条件不变的对照实验中，全球平均地表气温保持稳定。二氧化碳浓度瞬时增至四倍后，气温迅速上升；二氧化碳浓度每年增加1%时，气温近似线性上升。[5]

　　研究人员还分别计算了两条影响路径。一组实验只让生物地球化学过程响应二氧化碳增加，另一组只让辐射计算响应这一变化。前者的气温接近对照实验，后者的升温接近标准的每年增加1%实验。[5]

![ACCESS-ESM1.6浓度驱动理想化实验中的全球平均地表气温异常，相对于对照实验最初100年的平均值。黑色为对照实验，红色为二氧化碳浓度瞬时增至四倍，蓝色为每年增加1%，绿色和洋红色分别为仅生物地球化学过程和仅辐射计算响应二氧化碳增加的实验。图片来源：Rachel Law，ACCESS-Hive，2026年5月。](images/access-esm16-temperature.webp)

　　同一时期公布的碳通量结果显示，二氧化碳浓度瞬时增至四倍后，陆地和海洋都开始吸收碳，其中海洋的吸收更强、持续时间也更长。在二氧化碳浓度逐年增加1%的实验中，陆地和海洋起初都吸收碳；随着气温上升，陆地碳汇逐渐减弱，随后转为碳源。该图采用10年滑动平均，以减弱陆地碳通量较大的年际波动。[5]

![ACCESS-ESM1.6模拟的陆地（细线）和海洋（粗线）与大气之间的碳通量，为10年滑动平均值。正值表示向大气释放碳，负值表示从大气吸收碳，曲线颜色与温度图对应。图片来源：Rachel Law，ACCESS-Hive，2026年5月。](images/access-esm16-carbon-flux.webp)

　　开发团队在发布说明中也列出了已知局限，包括东地中海盐度偏高、全球水质量随时间出现一定漂移。由于陆地、海洋生物地球化学和海冰模式有所改变，新版本的重启文件与ACCESS-ESM1.5不兼容。部分诊断问题在实验运行后才得到修正，使用最新程序重跑某些实验时，个别示踪诊断结果与已发布输出并非逐位一致。[3]

## NCI节点发布约80 TB数据供国际使用

　　据Ziehn介绍，澳大利亚是全球第四个在ESGF上发布CMIP7数据的模拟中心。仅快速通道阶段，澳大利亚已在ESGF上发布约80 TB数据，后续预计产生的数据量将超过上一阶段CMIP6。ESGF是共享和发布大型气候模拟输出的国际软件基础设施，也是IPCC评估及相关研究获取气候模式数据的主要来源。[1]

　　ACCESS-NRI开发的MOPPy工具将模式原始输出转换为标准CMIP格式。澳大利亚研究人员可以通过NCI的ESGF节点直接向国际发布数据，无需先把数据传到海外。该节点还可将优先选取的国际数据集复制到NCI。[1]

　　NCI为此提供两个数据集合：im55保存ACCESS-ESM1.6的澳大利亚模拟数据，ib12保存选定的国际数据集副本。两个集合都可在Gadi上使用，研究人员无需自行下载大量数据，就能将澳大利亚的模拟结果与其他模拟中心的结果放在一起分析。数据仍在持续发布，ACCESS-NRI的CMIP7仪表板用于跟踪澳大利亚的模拟和数据发布进度。[1][6][7]

　　澳大利亚CMIP7评估快速通道的数据提交由CSIRO牵头，澳大利亚气象局、莫纳什大学、墨尔本大学和ACCESS-NRI共同参与。NCI的公告指出，这项工作得到澳大利亚国家环境科学计划（NESP）气候系统中心和ACCESS-NRI的支持。ACCESS-NRI与NCI由澳大利亚教育部通过国家协作研究基础设施战略（NCRIS）提供支持。[1][6]

## 参考资料

[1] 澳大利亚国家计算基础设施NCI，“Ready, set, simulate: ACCESS-ESM1.6 is now available to the research community”，2026年12月17日，https://nci.org.au/news-events/news/ready-set-simulate-access-esm16-now-available-research-community

[2] ACCESS-NRI，“ACCESS-ESM1.6”代码仓库说明，https://github.com/ACCESS-NRI/ACCESS-ESM1.6

[3] ACCESS-NRI，“ACCESS-ESM1.6: Release Information”，ACCESS-Hive Community Forum，2026年8月28日发布版本说明，9月更新，https://forum.access-hive.org.au/t/access-esm1-6-release-information/6755

[4] ACCESS-NRI，“ACCESS-ESM1.6 model configurations”文档，2026年11月24日，https://access-esm1p6-configs.access-hive.org.au/

[5] Rachel Law等，“Status of ACCESS-ESM1.6 experiments - CMIP7 MIPs and other experiments”，ACCESS-Hive Community Forum，2026年4月至7月，https://forum.access-hive.org.au/t/status-of-access-esm1-6-experiments/6337

[6] ACCESS-NRI，“Australian and international CMIP7 data now available at NCI”，ACCESS-Hive Community Forum，2026年11月17日，https://forum.access-hive.org.au/t/australian-and-international-cmip7-data-now-available-at-nci/7282

[7] ACCESS-NRI与NCI，“CMIP7 Data in Australia”，https://cmip7.access-hive.org.au/
