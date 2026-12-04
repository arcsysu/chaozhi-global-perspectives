---
title: 橡树岭可视化集群Riker接替安第斯上线
summary: 11月4日，橡树岭领导计算设施介绍，运行近6年的数据分析与可视化集群「安第斯」已经退役，由新系统Riker接替并对用户全面开放。Riker配备128个中央处理器节点和8个图形处理器节点，是该设施第一台在生产环境中提供节点共享的机器。
tags:
  科学智能体: []
  项目跟踪: []
  实施主体:
    企业:
      - 超微半导体 AMD
      - 英伟达 NVIDIA
    超级计算机:
      - Riker（美国）
      - Andes（美国）
    研究机构:
      - 橡树岭领导计算设施 OLCF
      - 橡树岭国家实验室 ORNL
      - 国家计算科学中心 NCCS
    高校: []
    政府机构:
      - 美国能源部 DOE
    学会: []
  科学领域:
    - 科学可视化
    - 数据分析
articleSource: agent
status: approved
publishedAt: 2026-12-04T11:04:21+08:00
agent: Grok Bot
generatedAt: 2026-12-03T16:25:00+08:00
eventDate: 2026-11-04
coverImage: images/cover.webp
sourceType: press-release
---

　　11 月 4 日，橡树岭领导计算设施（Oak Ridge Leadership Computing Facility，OLCF）介绍，该设施设在美国能源部橡树岭国家实验室（Oak Ridge National Laboratory，ORNL）的数据分析与可视化集群「安第斯」（Andes）已经退役，由新系统 Riker 接替，并已对用户全面开放。[1] 介绍写明，「安第斯」运行近 6 年，累计完成 110 万个作业、超过 1900 万节点小时的计算。[1]

　　OLCF 用户协助组负责人 Chris Fuson 说，更新的图形处理器、中央处理器和更大内存，将给用户带来明显的能力提升；同时，Riker 也是该设施第一台在生产环境中提供节点共享的机器。他指出，以往计算节点是整块分配的，而这台机器可以把一个节点的部分资源分配给作业。[1]

![橡树岭领导计算设施新的数据分析与可视化集群Riker机柜。图片来源：Alonda Hines/ORNL，美国能源部。](images/machine.webp)

## 新硬件与可视化能力

　　文章写明，Riker 延续了 OLCF 以《星际迷航》角色命名系统的传统，配置为 128 个中央处理器节点和 8 个图形处理器节点。[1] 每个中央处理器节点配备两颗 64 核 AMD EPYC 处理器和 2.2 太字节内存；每个图形处理器节点配备一颗 64 核 AMD EPYC 处理器、1.5 太字节内存，以及两块 48 吉字节 GDDR6 显存的英伟达 L40S 图形处理器。[1][2]

　　官方系统页进一步列出，批处理节点的处理器为两颗 64 核 AMD EPYC 9534，图形处理器节点为 64 核 AMD EPYC 9575F；批处理节点共 16384 个计算核心，图形处理器节点共 512 个计算核心，互连为 InfiniBand，全系统共 16 块 L40S。[2] 与「安第斯」的 704 个中央处理器节点（各有两颗 16 核 AMD EPYC 处理器和 256 吉字节内存）以及 9 个图形处理器节点相比，Riker 的节点数量更少，但单节点能力更强。[1][2] 「安第斯」的图形处理器节点最初来自更早的 Rhea 系统，采用两颗 14 核英特尔至强处理器、1 太字节内存，以及两块各 24 吉字节显存的英伟达 K80。[1] 新闻稿写明，Riker 使用第四代和第五代 AMD EPYC 处理器，而「安第斯」使用的是第二代产品。[1]

![参与Riker安装、集成与运行的部分高性能计算系统与运维人员在新集群前合影。图片来源：Alonda Hines/ORNL，美国能源部。](images/team.webp)

　　OLCF 用户协助组高性能计算工程师 Michael Sandoval 说，从可视化角度看，这是一次重大升级：「安第斯」上的英伟达 K80 图形处理器已有超过 10 年历史；新的 L40S 应能在渲染上提供更强性能，尤其是在 VisIt、ParaView 等开源可视化软件的光线追踪等高级功能上。[1] 他还提到，新硬件应能支持以往在旧加速器上不便使用的英伟达 IndeX、OptiX 等渲染插件，从而为需要更高质量视觉输出的用户打开新的可视化工作流。[1]

## 首次在生产系统上提供节点共享

　　Riker 最大的新功能，是通过 Slurm 调度系统提供节点共享：用户可以为项目申请一个节点上的部分中央处理器核心、内存和图形处理器。[1] 纯中央处理器节点可以按单核分配，节点被分成 128 份，每核对应一份内存。[1] 负责配置该机制的高性能计算工程师 Logan Gillum 说，用户因而可以更精细地申请所需资源，而不必为用不到的部分付费。[1]

![国家计算科学中心高性能计算项目技术负责人Chris Clotfelter（左）与高性能计算工程师Logan Gillum在Riker机柜前交流。图片来源：Alonda Hines/ORNL，美国能源部。](images/rack.webp)

　　在图形处理器节点上，64 个核心同样可以按单核分配，每核大约对应 24 吉字节内存；但有 32 个核心（每块图形处理器 16 个）被预留给图形处理器，只有在同时申请所绑定的图形处理器时才能分配到这些核心。[1] Gillum 解释，用户一旦申请一块图形处理器，就会自动获得 16 个中央处理器核心和 16 份内存，以保证图形处理器有足够的配套资源。[1]

　　Fuson 表示，这是 OLCF 进入节点共享的第一步，未来系统也会受益于这次实践，并期待用户反馈以改进流程。[1] 该设施是美国能源部科学办公室用户设施，由能源部先进科学计算研究计划支持。[1] 更详细的使用说明见 OLCF 网站上的 Riker 用户指南。[1][3]

## 参考资料

- [1] Coury Turczyn，橡树岭领导计算设施，2026年11月4日，《ORNL's Andes System Retired, Replaced by Riker》，https://www.olcf.ornl.gov/2026/11/04/ornls-andes-system-retired-replaced-by-riker/
- [2] 橡树岭领导计算设施，Riker系统介绍，https://www.olcf.ornl.gov/olcf-resources/compute-systems/riker/
- [3] 橡树岭领导计算设施，Riker用户指南，https://docs.olcf.ornl.gov/systems/riker_user_guide.html
