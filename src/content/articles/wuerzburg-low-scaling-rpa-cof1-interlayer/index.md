---
title: "超算将低标度RPA推进到千原子COF-1双层"
summary: "12月23日，维尔茨堡大学等机构的研究团队在arXiv发布论文，介绍面向有限体系的低标度随机相位近似实现。该方法在JUWELS上强扩展至49152个CPU核心，并在JUPITER Booster上测试GPU加速。团队用非周期COF-1双层模型给出层间相互作用的RPA参照，比较了四种色散校正密度泛函对堆垛能量的描述。"
tags: {"科学智能体": [], "项目跟踪": [], "科学领域": ["材料科学", "计算化学"], "实施主体": {"企业": [], "超级计算机": ["JUPITER Booster（德国）", "JUWELS（德国）", "Noctua 2（德国）", "LUMI（芬兰）"], "研究机构": ["于利希超级计算中心 JSC", "帕德博恩并行计算中心 PC2"], "高校": ["维尔茨堡大学 University of Würzburg", "慕尼黑工业大学 TUM"], "政府机构": ["欧洲高性能计算联合执行体 EuroHPC"], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-25T16:30:00+08:00"
eventDate: "2026-12-23"
sourceType: "research"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-25T20:28:49+08:00
internal: false
---

　　12月23日，一篇题为《Massively Parallel Low-Scaling Random Phase Approximation for Large Finite Systems: Application to Covalent Organic Frameworks》的论文提交至预印本平台arXiv。作者Francisco A. Delesma、Moritz Leucke、Patrick Rinke和Dorothea Golze来自维尔茨堡大学和慕尼黑工业大学。论文介绍了一种面向有限体系的低标度随机相位近似（RPA）实现，并把它用于共价有机框架COF-1双层模型的层间相互作用计算。[1]

　　规范的RPA实现，计算量随体系规模N呈四次方增长，实际计算通常限于数百个原子。论文采用时空方法和实空间分辨率恒等式（RI-RS），把有限体系的低标度RPA建立在数值原子中心轨道框架中。为生成RI-RS所需的实空间网格，作者还建立了一套基于主动学习的自动流程，可为任意局域基组生成紧凑且可迁移的网格。[1]

![用于标度测试的三类有限模型：一维聚丙氨酸链、二维COF-1片层和三维水团簇。图片来源：Delesma等，《Massively Parallel Low-Scaling Random Phase Approximation for Large Finite Systems: Application to Covalent Organic Frameworks》，arXiv:2612.39362。](images/cover.webp)

## 把有限体系RPA扩展到更大的原子数

　　论文指出，对COF-1而言，经验色散校正对层间横向滑移的势能面不仅在数值上不一致，在定性上也不一致。若没有RPA参照，就无法判断哪一种校正能够再现堆垛能量。周期性RPA原则上可行，但除了大基组之外还需要k点采样。用逐渐增大的有限双层片层来模拟层状材料，可以完全避开布里渊区采样，并沿用分子计算中的同一套基组层次来检查收敛。不过，规范RPA通常只能处理大约100到200个原子，这样的COF-1片层此前难以计算。[1]

　　新实现把计算量降到三次方量级。作者用超过1000个原子、三重ζ质量基组的一维、二维和三维有限模型评估性能，确认三种情况下都达到预期的三次方标度。规范实现受计算量和内存限制，大约只能处理250个原子；低标度实现则可用于超过一千个原子的体系。[1]

## 在超算上检验精度、强扩展和GPU加速

　　精度方面，作者用包含28个小有机分子的Thiel测试集，以及最多几百个原子的大有限团簇，比较低标度RPA与规范参考结果。低标度RPA的总能量与规范参考一致，每个电子的平均绝对误差低于0.025毫电子伏；原子化能的平均绝对误差低于1.30毫电子伏。[1]

　　体系规模标度计算在帕德博恩并行计算中心的Noctua 2上进行，最多使用296个计算节点。强扩展计算在于利希超级计算中心的JUWELS Cluster上进行，最多使用1024个节点。CPU与CPU+GPU基准计算在JUPITER Booster上进行，最多使用16个节点，每个节点配备四颗NVIDIA GH200 Grace Hopper超级芯片。[1]

　　强扩展测试覆盖一维、二维和三维模型。对含1003个原子的最长聚丙氨酸链，团队把计算扩展到1024个节点，即49152个CPU核心。节点数从750个（36000个核心）增加到1024个时，墙钟时间从4.6小时降到3.1小时，并行效率约为100%。这条1003原子链在最少配置下需要750个标准节点，合计内存72 TB。[1]

![低标度RPA在一维、二维和三维模型上的强扩展，以及在JUPITER Booster上对聚丙氨酸链的GPU加速。图片来源：Delesma等，arXiv:2612.39362，图6。](images/rpa-scaling-gpu.webp)

　　GPU加速方面，含63个原子的聚丙氨酸链在单节点、四块GPU上计算时，GPU使总墙钟时间缩短到原来的1/3.9。其中，RI-V系数这一步加速10.3倍，极化率加速9.6倍，RI-RS系数加速1.8倍。含253个原子的链在16个节点、64块GPU上计算时，总墙钟时间仍缩短到原来的1/1.8；RI-V系数、RI-RS系数和极化率的加速分别为4.3倍、1.4倍和1.3倍。[1]

## 用RPA参照比较COF-1的层间堆垛

　　应用部分用非周期的COF-1双层模型，给出层间相互作用和堆垛能量的低标度RPA参照，并据此评估色散校正密度泛函。小模型每层102个原子，大模型每层456个原子。AA表示两层上下对齐的重叠构型；AA′表示上层沿六边形孔的锯齿顶点横向移动1.6埃；AB对应移动8.6埃。[1]

![COF-1有限双层模型，以及层间相互作用能随横向滑移距离s的变化。图片来源：Delesma等，arXiv:2612.39362，图7。](images/cof1-interlayer-energies.webp)

　　小模型显示，RPA相互作用能强烈依赖基组。以最大的cc-pVQZ为参照，cc-pVDZ的相互作用能偏高4.6到8.2毫电子伏每原子，cc-pVTZ偏高0.8到2.4毫电子伏每原子。在数值原子中心轨道中，tier1相对cc-pVQZ偏差1.9到5.5毫电子伏每原子，tier2则几乎重现cc-pVQZ，整个横向滑移范围内误差为-0.2到0.9毫电子伏每原子。[1]

　　基组不仅影响数值，也会改变定性结论。使用cc-pVDZ时，重叠AA堆垛的相互作用能为正，即1.93毫电子伏每原子，在滑移0.4埃时仍为正，相当于预言该构型下双层不结合。更大的基组则给出结合的AA堆垛：cc-pVTZ、cc-pVQZ和tier2分别为-3.51、-5.41和-5.39毫电子伏每原子。cc-pVDZ和tier1还把曲线最低点放在4.0埃，而更大基组给出的最低点位于约1.6到2.4埃。因此，描述COF-1堆垛至少需要三重ζ质量的基组。[1]

　　大模型的RPA相互作用能在cc-pVTZ水平计算。与RPA相比，四种色散校正都给出相近的优选堆垛，但层间相互作用能彼此差别很大。除PBE+TS外，各方法的相互作用能都按AA′、AB、AA的顺序升高；PBE+TS则给出AB与AA相等的相互作用能。曲线最低点分别为：PBE+D3为-19.87毫电子伏每原子，PBE+D3(BJ)为-20.15，PBE+MBD为-22.92，PBE+TS为-30.73，RPA为-16.59。两种D3校正最接近RPA，其次是PBE+MBD，PBE+TS则明显高估结合强度。作者指出，TS的成对可加色散处理没有显式计入集体多体屏蔽，而MBD相对TS把结合强度降低了约每原子8毫电子伏。[1]

　　论文致谢写明，作者感谢高斯超级计算中心通过约翰·冯·诺依曼计算研究所，提供于利希超级计算中心JUWELS和JUPITER的计算时间；也感谢欧洲高性能计算联合执行体授予该项目使用LUMI的机会，并感谢Noctua 2上的计算时间。[1]

## 参考资料

[1] Francisco A. Delesma、Moritz Leucke、Patrick Rinke、Dorothea Golze，arXiv预印本，2026年12月23日提交，“Massively Parallel Low-Scaling Random Phase Approximation for Large Finite Systems: Application to Covalent Organic Frameworks”，https://arxiv.org/abs/2612.39362
