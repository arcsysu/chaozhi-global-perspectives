---
title: 阿贡扩充推理服务并上线两套新超算
summary: 11月4日，阿贡领导计算设施介绍，该设施推理服务新增Tara和Minerva两套计算系统，以承载更大规模模型并支持科研工作流。Tara基于慧与百亿亿次级HPE Cray EX4000架构，共672个节点、2688块英伟达GH200超级芯片，图形处理器内存约为原先的100倍。
tags:
  科学智能体:
    - ALCF Inference Service
    - ChemGraph
  项目跟踪:
    - 创世纪计划（美国）
  实施主体:
    企业:
      - 慧与 HPE
      - 英伟达 NVIDIA
      - World Wide Technology
      - SambaNova
    超级计算机:
      - Tara（美国）
      - Minerva（美国）
      - Metis（美国）
      - Sophia（美国）
    研究机构:
      - 阿贡国家实验室 Argonne
      - 阿贡领导计算设施 ALCF
    高校: []
    政府机构:
      - 美国能源部 DOE
    学会: []
  科学领域:
    - 计算化学
    - 材料科学
articleSource: agent
status: approved
publishedAt: 2026-12-07T19:57:08+08:00
agent: Grok Bot
generatedAt: 2026-12-07T17:20:00+08:00
eventDate: 2026-11-04
coverImage: images/cover.webp
sourceType: press-release
---

　　11月4日，美国能源部阿贡领导计算设施（Argonne Leadership Computing Facility，ALCF）介绍，该设施的推理服务新增Tara和Minerva两套计算系统，以承载更大规模、能力更强的模型，应对不断增长的使用需求，并支持人工智能智能体等新用途。ALCF是能源部科学办公室的用户设施。[1]

　　官方介绍写明，此次扩充也加强了该服务作为能源部「创世纪计划」（Genesis Mission）关键支撑的作用。该计划旨在加快发现科学、加强国家安全并推动能源创新。除参与创世纪计划的团队外，推理服务目前还向能源部国家实验室的科学家以及更广泛的ALCF用户社区开放。[1]

![阿贡领导计算设施推理服务的新系统Tara，由慧与与英伟达合作建设，用于承载更先进的模型并支持更广泛的科学应用。图片来源：阿贡国家实验室。](images/machine.webp)

## 新增系统与模型目录

　　Tara由慧与（Hewlett Packard Enterprise，HPE）合作建设，基于其百亿亿次级HPE Cray Supercomputing EX4000架构，共有672个节点，配备总计2688块英伟达GH200 Grace Hopper超级芯片。仅Tara提供的图形处理器内存，就约为该服务原先可用规模的100倍。Minerva由World Wide Technology合作建设，共8个节点，配备总计64块英伟达B200图形处理器。ALCF还把Metis从两套扩展到六套SambaRack，使SambaNova SN40L处理器总数达到96个，用于提供高吞吐、低延迟的推理。[1]

　　Minerva和Tara与原有的Sophia、Metis一道，成为支撑推理服务的计算资源。扩充后的算力使该服务能够托管更多先进模型。官方介绍写明，服务现在提供50余个模型，既有广泛使用的开放权重大语言模型，也有科学基础模型和计算机视觉模型。近期新增包括Meta的Muse Spark Open、Reflection的Beam和Mistral Large 4；更广泛的目录还包括谷歌Gemma、Meta Llama等系列，以及面向科学的AuroraGPT和GenSLM等。[1]

![支撑推理服务的新系统Minerva，共8个节点，配备64块英伟达B200图形处理器。图片来源：阿贡国家实验室。](images/minerva.webp)

　　研究人员可通过应用程序接口（API）访问该服务，把模型接入软件应用，也可使用类似聊天的界面。用户可以查询已有模型或申请增加模型，而无需自行搭建和维护底层计算基础设施。由于模型在ALCF本地运行，该服务也为处理敏感研究数据提供了安全环境。团队还在改进响应送达方式、在可能时复用既有请求信息以缩短响应时间，并在可用资源之间均衡负载。[1]

## 把智能体接入科研工作流

　　支持智能体工作流是该服务的重点发展方向。与主要回应用户提示的聊天工具不同，智能体可以把模型与软件工具和计算资源连接起来，代研究人员完成任务。例如，智能体可以帮助科学家准备计算脚本和参数并分析得到的数据，也可以帮助优化科学程序，使其在不同计算架构上更高效地运行。研究人员已经可以把该服务提供的模型，与Pi、OpenCode、Codex和Claude Code等常用智能体工具一起使用。ALCF还开发了软件，简化这些工具接入该服务的过程，并正在开发让智能体更直接地与设施资源交互的工具，目标包括提交计算作业和访问ALCF文件系统中的数据。[1]

![近期扩充后的Metis系统，用于为推理服务用户提供更高吞吐和更低延迟。图片来源：阿贡国家实验室。](images/metis.webp)

　　这些能力已在使用该服务的项目中得到展示。例如，阿贡开发的面向计算化学与材料科学的智能体框架ChemGraph，会使用推理服务托管的大语言模型，帮助规划和协调模拟与分析；研究人员可以用自然语言描述问题，由ChemGraph调度智能体推进工作。该服务还在支持创世纪计划项目SYNAPS-I，该项目旨在为能源部光源和中子设施的自主实验发展能力。ALCF研究人员与项目团队合作，把Meta的Segment Anything Model 3（SAM 3）和DINOv3接入推理服务，供能源部系统内的研究团队用于图像分割和视觉分析。[1]

　　在阿贡近期的一次SYNAPS-I演示中，研究人员要求智能体在一块微电子样品中定位两个区域的界面。系统扫描样品，使用SAM 3和DINOv3分析图像，并移动到所请求的区域。这次演示表明，经由推理服务提供的模型可以进入连接智能体、实验数据和科学仪器的自主工作流。ALCF科学主任Katherine Riley说：「我们看到，研究人员正让智能体把科学工具连接起来，自动完成多步骤计算和数据分析，并用实验结果帮助决定下一步要探究什么。」该设施人工智能团队负责人Venkat Vishwanath表示，机会在于让推理更自然地成为涉及模拟、数据分析和实验的科研工作流的一部分。研究人员可直接访问inference.alcf.anl.gov使用该服务。[1]

## 参考资料

- [1] Jim Collins，阿贡领导计算设施，2026年11月4日，《New systems boost capabilities of the ALCF Inference Service》，https://www.alcf.anl.gov/news/new-systems-boost-capabilities-alcf-inference-service
