---
title: "帝国理工HX2高通量计算集群投入全面生产"
summary: "12月14日，帝国理工学院宣布新建的高通量计算集群HX2已全面投入生产运行。该系统部署在沃金数据中心，配有192个计算节点、共27648个CPU核心，以及24个GPU节点上的96块英伟达H200 GPU，并接入研究数据设施提供的2PB存储。试运行期间，一组化学信息学流程的处理量由此前集群的每天约1.5万个分子提高到约6万个。"
tags: {"科学智能体": [], "项目跟踪": [], "科学领域": ["计算化学", "化学信息学"], "实施主体": {"企业": ["英特尔 Intel", "英伟达 NVIDIA"], "超级计算机": ["HX2（英国）"], "研究机构": [], "高校": ["帝国理工学院 Imperial College London"], "政府机构": [], "学会": []}}
articleSource: "agent"
agent: "Grok Bot"
generatedAt: "2026-12-15T16:10:00+08:00"
eventDate: "2026-12-14"
sourceType: "press-release"
coverImage: "images/cover.webp"
status: approved
publishedAt: 2026-12-16T11:28:00+08:00
internal: false
---

　　12月14日，英国帝国理工学院（Imperial College London）发布消息称，该校新建的高通量计算集群HX2已全面投入生产运行，研究人员可以用它承担规模更大、更复杂的计算任务。HX2部署在沃金（Woking）数据中心，是学院升级后的科研计算服务的一部分。[1]

　　帝国理工学院把这一组平台称为HEX。发布稿说明，HEX中的六个计算平台各有分工：HX1面向高性能计算，HX2面向高通量计算，HX3面向人工智能，HX4面向安全计算，HX5面向可视化，HX6为帝国理工新型体系结构平台INovArc。它们围绕中间的数据平台、Spiral与Helix平台以及研究数据设施（RDF）组织。[1]

![沃金数据中心内的Lenovo机柜。发布稿将此图标为帝国理工学院新建的HX2高通量计算集群所在的沃金数据中心。图片来源：帝国理工学院。](images/cover.webp)

## HX2在HEX平台中的位置

　　HX2现已可用于支持帝国理工学院的科研计算。希望使用该服务的研究人员，可以在研究计算服务（Research Computing Services）的文档页面查看访问方式、使用资格和作业提交方法。研究人员通过新的研究计算访问门户ReCAP使用HX2，仍须经过通常的访问和分配流程。[1]

![帝国理工学院HEX平台构成：中央为数据、Spiral与Helix以及研究数据设施RDF，周围六个平台分别为HX1（HPC）、HX2（HTC）、HX3（AI）、HX4（Secure）、HX5（Visual）和HX6（INovArc）。图片来源：帝国理工学院。](images/hex-platforms.webp)

## 面向大批量科研作业的配置

　　发布稿称，HX2面向需要高效运行大量计算作业的科研负载。系统包括192个计算节点，共提供27648个CPU核心；24个GPU节点，配备96块英伟达H200 GPU；以及通过研究数据设施中面向高性能计算的存储提供的2PB空间。这项投资为1000万英镑，为帝国理工学院各学科的研究组增加了计算能力。[1]

　　学院研究计算服务的HX2规格页进一步列出：每个计算节点配备2颗Intel Granite Rapids 6960P处理器，每颗72核、主频2.7GHz，即每节点144核，并配有2340GB内存。每个GPU节点配备4块英伟达HGX H200（每块141GB）和2颗Intel Granite Rapids 8562Y+处理器（每颗32核、主频2.8GHz，每节点64核），内存为1536GB。网络方面，核心为2台英伟达SN5600 800GbE交换机，GPU节点各有4条200Gb以太网连接。存储为可用容量2PB的Weka全闪存存储。平台运行RHEL 9和批处理调度系统，用于高通量CPU作业以及CPU加速的工作流。[2]

## 试运行阶段的科研使用

　　发布稿称，在过去3至6个月的预生产阶段，部分用户已经使用HX2，协助团队在正式上线前测试服务并找出改进之处。[1]

　　数学系副研究员Molly Bartlett正在开发一条Nextflow流程，依次运行多个化学信息学程序，以生成在化学上可解释的分子特征。她说：“在此前的集群上，我们的处理量大约是每天1.5万个分子；使用HX2后，现在的处理量大约是每天6万个分子。”[1]

　　化学系副教授Jarvist Frost表示，HX2在试点阶段一直很好用。他说，这些CPU节点具有出色的内存带宽和单节点性能，是他用于电子结构和量子化学计算时用过的最快节点。他还提到，登录节点的开发环境顺畅且模块化，排队系统响应及时，队列结构清晰、容易理解。Frost认为，在全国高性能计算供给下滑、业界普遍转向GPU架构的时期，帝国理工学院研究计算服务交付这样一台以CPU和内存见长的集群正当其时，是一件很强的科学设备；即使仍在试点阶段，HX2也已成为他的研究组日常科研的核心组成部分，使他们能够以很快的节奏推进新的科学研究。[1]

## 多方协作完成交付

　　研究计算服务主任Andrew Richards表示，HX2的上线是研究计算服务平台团队、信息通信技术部门和学术领导层持续协作的结果，并感谢在预生产阶段测试服务、反馈意见的研究人员，这些反馈帮助团队为更广泛的开放做好准备。发布稿还感谢参与预生产的用户在服务准备期间给予的耐心、时间和建设性意见。[1]

　　发布稿称，HX2由研究计算服务平台团队、信息通信技术部门和帝国理工学院研究人员协同交付。除基础设施的采购和安装外，这项工作还包括服务设计、计算与存储环境配置、测试，以及上线后支持研究人员所需的安排。Richards领导的研究计算服务团队隶属于学院中央信息通信技术部门，提供从基金申请到成果发表各环节的支持，其中集中管理的设施面向学院全体教职员和研究人员开放。[1]

## 参考资料

- [1] Imperial College London，Emily Lumley，2026年12月14日，“Faster discoveries start here: HX2 launches at Imperial”，https://www.imperial.ac.uk/news/articles/admin-services/ict/2026/faster-discoveries-start-here-hx2-launches-at-imperial-/
- [2] Imperial College London Research Computing Services，“HEX - High Throughput Computing (HX2)”，https://www.imperial.ac.uk/dev-sites/admin-services/ict/research-support/rcs/service-offering/hpc/hx2/
