---
title: "橡树岭Frontier刷新Graph500图搜索纪录"
summary: "12月7日，美国能源部橡树岭国家实验室发布，Frontier超级计算机在2026年11月Graph500榜单上排名第一，图搜索速度达到757616 GTEPS，约为此前榜首的近两倍。橡树岭团队用近两年开发的新算法，让这一面向数据密集型问题的基准在近万个节点上高效运行。"
tags: {"科学智能体": [], "项目跟踪": [], "科学领域": [], "实施主体": {"企业": ["慧与 HPE", "超威半导体 AMD"], "超级计算机": ["Frontier（美国）", "Lux（美国）"], "研究机构": ["橡树岭国家实验室 ORNL", "橡树岭领导计算设施 OLCF"], "高校": [], "政府机构": ["美国能源部 DOE"], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-08T16:20:00+08:00"
eventDate: "2026-12-07"
sourceType: "press-release"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-10T20:41:00+08:00
internal: false
---

　　12月7日，美国能源部橡树岭国家实验室（Oak Ridge National Laboratory，ORNL）发布，该实验室的Frontier超级计算机在最新一期Graph500榜单上排名第一。Graph500是衡量超级计算机搜索巨大数据网络速度的国际排名。Frontier每秒处理超过750万亿次连接，即757616吉遍历边每秒（GTEPS），是迄今记录到的最快速度。[1]

　　国际Graph500委员会审核这些成绩，并于11月15日公布全球超级计算机排名。橡树岭国家实验室称，Frontier的GTEPS数值约为此前榜首的近两倍。委员会公布的2026年11月广度优先搜索榜单显示，Frontier为此次新上榜并位列第一，成绩为757616 GTEPS；位列第二的eos-dfw为410266.553 GTEPS。[1][2]

　　Frontier位于ORNL的橡树岭领导计算设施（Oak Ridge Leadership Computing Facility，OLCF）。它在2022年5月突破百亿亿次门槛，成为首台性能超过1.1百亿亿次浮点运算每秒的计算机。此后它一直位居全球最快超级计算机前三，并且仍是面向开放科学的最快超级计算机。[1]

　　ORNL计算与计算科学副主任吉娜·图拉西（Gina Tourassi）说：「这一结果代表了高性能计算的一项历史性成就。Frontier的能力表明，它仍有很大潜力，可以为超级智能、网络安全和科学发现打开新的可能。」[1]

![橡树岭国家实验室的Frontier超级计算机。该系统在2026年11月Graph500广度优先搜索榜单上排名第一。图片来源：橡树岭国家实验室，Wikimedia Commons。](images/frontier.webp)

## 面向数据密集型问题的基准

　　Graph500基准衡量超级计算机处理复杂、数据密集型问题的速度。测试会构建一个巨大的合成网络，也就是图，并计时机器从64个随机起点搜索该图的速度。这一过程更考验内存访问和处理器之间的通信，而不是单纯的原始计算能力。Frontier的创纪录运行使用了Scale 40图，这是同类机器最难的级别，约有1.1万亿个顶点（点）和17.6万亿条边（连接）。[1]

## 为近万个节点重写搜索算法

　　以往用于GTEPS的算法版本，往往在传统的中央处理器架构上运行良好，但在加入图形处理器以加速计算的新架构上表现不佳。Frontier由近1万个中央处理器和近4万个图形处理器混合组成。中央处理器协调计算任务并管理数据，图形处理器承担大量计算密集的工作。[1]

　　由ORNL研究科学家Piyush Sao、Hao Lu和Mike Matheson领导的团队，用了近两年时间开发一种新算法，使其能在Frontier近1万个节点上高效运行，并满足Graph500委员会的详尽要求。Graph500榜单列出，Frontier使用9856个节点、630784个核心。[1][2]

　　Sao说：「要让这一过程运转起来，需要一种新的思路。Graph500规定的是目标——正确追踪这些巨大而复杂的图——而不是方法。这让我们得以重新思考搜索本身。我们的算法从一个连接良好的枢纽出发，只构建一次图的映射，之后每一次搜索都复用它，只在存在更短路径的地方做新的计算。」[1]

　　新算法更有效地利用内存、网络带宽和其他关键计算资源。团队预计，算法的进一步改进不仅会提升Frontier的性能，也会惠及后续机器，例如计划于2028年交付的ORNL Discovery超级计算机，以及由ORNL、超威半导体（AMD）和慧与（Hewlett Packard Enterprise，HPE）通过公私合作建设、专为超级智能设计的Lux超级计算机。[1]

　　Lu说：「关键在于，ORNL开发的实质上是一种新算法，它让这一过程更高效，并将帮助下一代超级计算机获得更快、更好的性能。这不是终点，而是起点。」[1]

![Frontier的计算机柜侧面。新的图搜索算法面向该系统近1万个节点上的中央处理器与图形处理器混合架构。图片来源：橡树岭国家实验室，Wikimedia Commons。](images/cabinets.webp)

## 图搜索与科学研究

　　Graph500基准核心的这类图搜索，支持广泛的科学研究和模拟，例如为疾病的潜在治疗和治愈方法建模，以及识别电网中的潜在薄弱环节。[1]

　　Sao说：「这就是把各个点连接起来。我们用这类图追踪联系、描绘关系，并在从生物系统到公用事业网络等许多对象中发现模式。更好的性能意味着对科学发现有更好的洞察，使我们所有人受益。」[1]

　　团队计划发表相关论文，并公开代码。这项研究得到美国能源部科学办公室先进科学计算研究计划的支持。OLCF是由该计划资助的能源部科学办公室用户设施。[1]

## 参考资料

- [1] Matt N Lakin，橡树岭国家实验室，2026年12月7日，《DOE’s Frontier supercomputer sets record with new algorithm for data-intensive problems》，https://www.ornl.gov/news/does-frontier-supercomputer-sets-record-with-new-algorithm-for-data-intensive-problems/
- [2] Graph500 Committee，2026年11月，《November 2026 BFS》，https://graph500.org/?page_id=1477
