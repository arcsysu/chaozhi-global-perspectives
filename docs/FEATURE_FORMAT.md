# 超智全球视野 · 深度专题公开内容格式规范（`FEATURE_FORMAT.md`）

> **格式版本**：`schemaVersion: "1.0"`
> **适用范围**：公开网站（`chaozhi-website` / V4 及后续正式生产版本）静态构建读取的公开深度专题数据包，以及未来 Publisher 导出与 Bot 内容交付的公开接口契约。
> **核心原则**：**公开网站静态展示层与后台研究调度系统严格解耦。** 公开网站不连接 Publisher 数据库、不依赖实时 HTTP 接口，仅在 Astro 静态构建阶段读取经过审核并导出至公开目录的静态专题快照。

---

## 0. 契约边界声明（已实现能力 vs 待后续讨论事项）

为避免跨团队协作产生误解，本文档严格区分以下两部分：

1. **已由前端代码实现并验证的公开数据契约与首批正式专题（本规范第 1–16 节、第 18 节）**：
   - 目录组织结构、Zod Schema 校验（`src/utils/feature-schema.ts`）、静态加载与安全门控（`src/utils/features.ts`）、页面渲染与渐进式展示、首页自动选择与策展对接、普通文章反向关联、站内搜索索引（`/search-index.json`）与正式站点地图（`/sitemap.xml`）收录、以及异常与未审核数据容错，均已在当前仓库实现并通过构建与浏览器回归验证；
   - 当前正式公开目录 `src/content/features/` 已上线**首批两个正式活跃专题**（`ai-reshaping-scientific-computing` 与 `supercomputing-centers-to-ai-infrastructure`，均处于 `publicStatus: "active"`、`published: true`、`visibility: "public"`，具备初始化基线、核心问题、初始观点 `v0-preliminary`、原始证据与前期背景文章关联，暂无后续每日研究记录与结题报告）；
   - 本地候选专题隔离机制（`src/content/_features-preview/` + `CHAOZHI_FEATURE_PREVIEW=1` → `dist-preview/`）完整保留，供未来尚未正式立项的新候选专题做本地视觉预览，绝不进入默认生产构建 `dist/`。
2. **尚待后续 Publisher 与 Bot 团队讨论确认的内部机制（第 17 节中明确标注为「待后续实现」）**：
   - 管理员专题管理 UI、Publisher 后端数据库表结构与迁移、首批两个正式专题的幂等导入、Bot 定时扫描与任务认领协议、日常研究记录/观点迭代/结题报告的审核工作流、自动导出至 GitHub 仓库的同步脚本。上述能力**尚未开发**，本规范仅定义其最终向公开网站交付文件时必须遵守的公开数据出口格式。

---

## 1. 深度专题的产品定位

「深度专题」（**Research Dossiers**，路由 `/features/`）不是普通文章标签聚合（标签分类由 `/topics/` 承担），而是围绕重要科学问题持续开展的主动研究档案：

- 从明确的研究问题与初始研究基线出发；
- 持续积累经审核公开的证据、反例、不同观点与阶段性研究记录（不强制每日产出正式文章）；
- 在核心认识发生实质变化时新增观点版本，完整保留观点演变历史；
- 当研究具备独立发表价值时产出正式专题文章（沿用现有普通文章规范与发布链路）；
- 结题审核通过后发布综合研究报告并归档，作为长期可追溯的科学知识资产留存。

---

## 2. 公开专题与内部研究任务的区别

| 维度 | 内部研究任务（未来 Publisher / Bot 职责） | 公开专题快照（本仓库 `src/content/features/`） |
|---|---|---|
| **数据归属** | Publisher 数据库、审核队列、Bot 内部运行态 | Git 仓库内经审核导出的静态 Markdown / JSON / 图片 |
| **状态集合** | `proposed` / `pending` / `initializing` / `active` / `paused` / `concluding` / `archived` | 仅公开态：`active` / `paused` / `concluding` / `archived`（本地预览模式另含 `candidate`） |
| **时间语义** | 任务调度时间、数据库 `updated_at`、草稿保存时间 | `startedAt`、`lastPublicUpdateAt`（最近公开成果时间）、`concludedAt` |
| **安全要求** | 允许含待审核提议、搜索日志、私有笔记、审核人信息 | **严禁**出现任何未审核内容、内部日志、私有笔记、凭据或内部人员信息 |

> **关键规则**：专题是否允许公开由独立的 `published: true` 与 `visibility: "public"` 控制，**不得**仅凭某个内部业务状态字符串决定是否对外发布。

---

## 3. 专题目录结构

正式公开专题统一存放在 `src/content/features/<slug>/`（本地候选预览隔离在被 `.gitignore` 排除的 `src/content/_features-preview/<slug>/`）：

```text
src/content/features/
└── <slug>/
    ├── index.md                # [必填] 专题元数据清单 (Frontmatter) + 专题导读正文 (Markdown)
    ├── baseline.md             # [可选] 研究基线 (Frontmatter + Markdown 正文)
    ├── cover.webp              # [可选] 专题封面图（亦支持 images/cover.webp，支持 webp/png/jpg/avif/svg）
    ├── evidence.json           # [可选] 结构化研究证据与参考资料数组
    ├── records/                # [可选] 经审核公开的研究进展记录（按条独立文件，便于增量提交）
    │   ├── 2026-12-10-xxx.md
    │   └── 2026-12-18-yyy.md
    ├── perspectives/           # [可选] 观点版本目录（只增不删，保留完整演变历史）
    │   ├── v1.md
    │   └── v2.md
    └── conclusion.md           # [可选] 结题综合研究报告（仅 publicStatus="archived" 且 published=true 时公开）
```

**构建资产同步机制**：`astro.config.mjs` 内置 `copyFeatureImages()` 钩子，构建完成后自动将 `src/content/features/<slug>/` 下的根级图片与 `images/` 目录复制到 `<outDir>/features/<slug>/`。默认生产构建只扫描 `src/content/features/`，绝不扫描 `_features-preview/`。

---

## 4. 专题公开数据 Schema（`index.md` Frontmatter）

由 `src/utils/feature-schema.ts` 中的 `featureManifestSchema` 强校验：

### 5. 必填字段与可选字段清单

| 字段名 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `schemaVersion` | `string` | 否（默认 `"1.0"`） | 公开数据格式版本，用于后续平滑升级 |
| `id` | `string` | **是** | 跨系统稳定专题 ID（不可随标题变化，全站唯一） |
| `slug` | `string` | **是** | URL 路由段 `/features/<slug>/`，仅允许小写字母、数字与连字符 `^[a-z0-9]+(?:-[a-z0-9]+)*$` |
| `title` | `string` | **是** | 中文专题名称 |
| `titleEn` | `string` | 否 | 英文专题名称（用于出版物副题） |
| `summary` | `string` | **是** | 专题简介（聚焦研究问题与科学价值，不堆砌后台统计数字） |
| `publicStatus` | `enum` | **是** | 正式公开仅允许：`active` \| `paused` \| `concluding` \| `archived`（仅本地预览目录允许 `candidate`） |
| `published` | `boolean` | **是** | **安全闸门**：必须为 `true` 才允许静态加载；`false` 或缺失将被严格拦截 |
| `visibility` | `enum` | 否（默认 `"public"`） | `"public"`（正式公开）\| `"preview"`（仅本地预览模式可见，生产构建强制拒收） |
| `featured` | `boolean` | 否 | 可选标记首页重点推荐（若专题未公开或状态不符将自动回退） |
| `startedAt` | `ISO 8601 日期/时间` | **是** | 研究开始日期（建议带时区如 `2026-12-07T00:00:00+08:00` 或 `YYYY-MM-DD`） |
| `lastPublicUpdateAt` | `ISO 8601 日期/时间` | **是** | **最近一次公开研究成果更新时间**（严禁填入数据库内部 `updated_at` 或后台任务心跳时间） |
| `concludedAt` | `ISO 8601 日期/时间` | 否 | 研究结题归档日期（`archived` 专题建议填写） |
| `coverImage` | `string` | 否 | 封面相对路径（如 `cover.webp` 或 `images/cover.webp`）；缺失或文件不存在时自动降级至统一兜底视觉 |
| `coverCaption` | `string` | 否 | 真实科研影像说明与背景介绍 |
| `coverCredit` | `string` | 否 | 影像来源署名（如机构/论文出处） |
| `researchQuestions` | `ResearchQuestion[]` | 否（默认 `[]`） | 核心研究问题数组：`{ id, question, detail?, status?, statusNote? }`；`status` 仅允许定性枚举 `open` \| `exploring` \| `partially-addressed` \| `addressed`，**禁止虚构百分比进度** |
| `currentPerspectiveId` | `string` | 否 | 指向 `perspectives/` 下某个已公开观点版本的稳定 `id`；页面直接引用该版本，避免维护多份正文副本 |
| `articleRelations` | `ArticleRelation[]` | 否（默认 `[]`） | 关联普通文章数组：`{ articleId, role: "background" \| "research", note? }` |
| `conclusionSummary` | `string` | 否 | 归档专题在索引页展示的综合结论摘要 |
| `conclusionArticleId` | `string` | 否 | 关联的已发布综合研究文章稳定 ID（支持与 `conclusion.md` 二选一或组合展示） |
| `domainTags` | `string[]` | 否（默认 `[]`） | 研究涉及领域关键词（供详情页侧栏及未来大规模专题筛选使用） |

`index.md` 的 Markdown 正文部分作为 **「专题导读」**（Guide & Scope）渲染，用于长文阐述研究背景、核心问题、研究范围与边界。

---

## 6. 专题状态及公开展示规则

| `publicStatus` | 页面中文标识 | 页面英文辅助标识 | 公开行为规则 |
|---|---|---|---|
| `active` | 正在研究 | `ACTIVE RESEARCH` | 首页与索引页最高视觉优先级，持续展示导读、当前观点、基线、问题、进展与文章 |
| `paused` | 暂停研究 | `RESEARCH PAUSED` | 保留全部已公开成果并明确标注暂停状态，**绝不标记为已完成** |
| `concluding` | 研究总结中 | `CONCLUDING` | 保留既有研究成果并提示正在整理总结，**严格禁止提前公开未审核 `conclusion.md` 或标记为已归档** |
| `archived` | 已归档 | `ARCHIVED DOSSIER` | 详情页自动将「结题报告」提升至第 01 章；索引页归入「已归档研究档案」；完整保留历史基线、观点演变、记录与文章 |
| `candidate` | 候选研究方向 · 本地预览 | `CANDIDATE DOSSIER · PREVIEW` | **仅限本地预览模式**（`CHAOZHI_FEATURE_PREVIEW=1`），生产构建强制拦截 |

> 内部状态（`proposed`、`pending`、`initializing`）均不属于 `publicStatus` 合法枚举，若误写入公开目录将在 Schema 校验阶段直接被拦截跳过。

---

## 7. 研究基线格式（`baseline.md`）

研究基线用于固化专题启动时的初始事实、已有案例与认识边界，**与动态演进的「当前研究观点」严格区分**，不需要每日重写。

```yaml
---
title: "研究基线：初始事实与问题边界"   # 可选，默认显示「研究基线」
establishedAt: "2026-12-07T00:00:00+08:00" # 可选
published: true                            # 默认 true；为 false 时不公开
summary: "简要概括基线范围"                # 可选
limitations:                               # 可选：已知局限列表
  - "当前材料局限说明 1"
openHypotheses:                            # 可选：待验证假设列表
  - "待验证研究假设 1"
---
此处为研究基线完整 Markdown 正文（支持多级标题、列表、文献引用、表格、代码块）。
```

---

## 8. 研究记录格式（`records/<file>.md`）

每条经审核公开的研究进展记录为独立 Markdown 文件，可独立存在而无需强绑定正式文章：

```yaml
---
id: "2026-12-12-benchmark-audit"           # [必填] 专题内唯一稳定 ID，生成页面锚点 #record-<id>
date: "2026-12-12T10:00:00+08:00"          # [必填] 公开记录日期（按倒序排列）
title: "补充验证某公开基准测试的训练开销"  # [必填] 记录标题
summary: "一句话概括本次实质性进展。"      # [必填] 默认折叠态展示的简短摘要
published: true                            # [必填安全闸门] 必须为 true 才允许公开
focusQuestionIds:                          # [可选] 对应 index.md 中的 researchQuestions[].id
  - "q3-full-lifecycle-cost"
newFindings:                               # [可选] 新发现材料或证据要点
  - "发现 A 论文附录披露了上游 DFT 数据生成机时占总开销 64%。"
impactOnPerspective: "印证了需纳入全周期算力成本的判断，暂不改变核心观点版本。" # [可选]
nextSteps: "继续核对另外两项机器学习势函数工作的训练成本口径。"                 # [可选]
sources:                                   # [可选] 本条记录直接参考来源
  - title: "原始技术报告标题"
    url: "https://example.org/report"
    note: "见附录 Table S3"
relatedArticleId: "optional-article-slug"  # [可选] 若同步形成了正式发布文章，填写其稳定 ID
---
（可选）展开后展示的补充 Markdown 详细研究笔记。
```

- 默认页面展示日期、标题与摘要，点击展开详细内容；超过 6 条记录时自动折叠早期条目并提供展开按钮，且支持 `#record-<id>` 稳定锚点直达（若目标记录在折叠区会自动展开并定位）。
- **不进入**首页最新观察、普通文章列表、`/search-index.json`、`/sitemap.xml` 或公众号发布链路。

---

## 9. 观点版本格式（`perspectives/<id>.md`）

观点版本遵循**只增不删（Append-only）**原则：当新证据引发核心认识实质性变化时新增版本文件，并更新 `index.md` 的 `currentPerspectiveId` 指向新版本 ID；**绝不覆盖或删除已公开的旧观点**。仅增加研究记录、未改变核心认识时，无需创建新观点版本。

```yaml
---
id: "v2"                                   # [必填] 专题内唯一版本 ID
versionLabel: "V2.0 · 首次修订"            # [必填] 页面展示版本号
publishedAt: "2026-12-20T09:00:00+08:00"   # [必填] 观点公开发布日期
published: true                            # [必填安全闸门] 必须为 true 才允许公开
summary: "修订后观点的核心概括。"          # [必填]
changeSummary: "相较 V1.0，下调了对跨工况零样本泛化能力的乐观估计。" # [可选]
triggerEvidence:                           # [可选] 主要证据依据 / 触发修订的新证据
  - "新发表的跨温区外推误差评测报告"
keyEvidenceIds:                            # [可选] 关联 evidence.json 中的条目 ID
  - "ev-benchmark-2026"
uncertainties:                             # [可选] 尚存不确定性
  - "新一代物理守恒约束架构的长期收益仍待实测"
---
此处为当前/历史研究观点的完整 Markdown 长文正文。
```

---

## 10. 研究证据格式（`evidence.json`）

数组格式，每条记录代表一项独立原始资料（避免将多家媒体对同一篇论文的转述重复计为多条独立科学证据）：

```json
[
  {
    "id": "ev-paper-01",
    "title": "原始论文或技术报告标题",
    "source": "期刊 / 会议 / 科研机构名称",
    "date": "2026-11-09",
    "url": "https://doi.org/10.xxxx/xxxxx",
    "category": "paper",
    "stance": "supporting",
    "relationNote": "说明该资料如何支持、反驳或界定本专题的核心问题。",
    "published": true
  }
]
```

- `category` 枚举：`paper`（科研论文）\| `technical-report`（技术报告）\| `announcement`（机构公告）\| `dataset`（数据集）\| `experiment`（实验结果）\| `documentation`（技术文档）\| `other`（参考资料）。
- `stance` 枚举：`supporting`（支持性证据）\| `counter`（反面/局限证据）\| `contested`（存在争议）\| `contextual`（背景材料）。
- `published` 为 `false` 的条目不会进入公开页面。

---

## 11. 结题报告格式（`conclusion.md`）

**公开门控规则**：仅当专题主清单 `publicStatus === "archived"` **且** `conclusion.md` 中 `published === true` 时才公开渲染；专题处于 `concluding` 状态时，即便存在草稿 `conclusion.md` 也**绝不对外展示**。

```yaml
---
title: "综合研究结题报告"                  # [可选]
publishedAt: "2027-02-01T09:00:00+08:00"   # [必填] 审核发布日期
published: true                            # [必填安全闸门]
summary: "一句话总结最终综合研究结论。"    # [可选]
linkedArticleId: "optional-synthesis-id"   # [可选] 关联已正式发布的综合长文 ID（避免重复维护正文）
limitations:                               # [可选] 研究局限
  - "样本覆盖周期与学科范围限制"
openQuestions:                             # [可选] 尚未解决的问题
  - "待未来硬件代际验证的问题"
futureDirections:                          # [可选] 未来值得继续关注的方向
  - "持续跟踪 2027 年新系统生产运行数据"
---
此处为结题综合研究报告完整 Markdown 正文（若采用 linkedArticleId 关联独立文章，正文可仅保留提要，无需复制全文）。
```

---

## 12. 普通文章关联规则（零侵入现有文章格式）

- **不修改普通文章任何 Frontmatter、Schema、标签规范或发布协议**；所有关联关系均由专题侧 `index.md` 的 `articleRelations` 维护。
- **稳定关联键**：使用现有文章的稳定 `id`（即 `src/content/articles/<slug>/` 的目录名 `slug`），绝不使用可能修改的文章标题。
- **两类严格区分的角色**：
  - `role: "background"`：专题启动前已有的相关历史报道，作为前期研究材料；页面明确标注为「前期背景材料」，**绝不追溯性标注为专题新产出成果**。
  - `role: "research"`：专题研究过程中实际产出的正式文章（走现有文章审核发布流程）；页面标注为「专题研究产出」，同时正常出现在首页最新观察、领域频道、主题索引、时间归档与站内搜索中。
- **双向联动**：普通文章详情页通过 `getFeaturesForArticle(articleId)` 自动反向查询所属公开专题并展示克制的归属入口（无关联专题的普通文章不渲染该区域）；一篇文章可关联多个专题，加载层自动去重。

---

## 13. 首页自动展示与回退逻辑

首页深墨绿色专题区域由 `src/data/editorial.json`（`featuredTopic`）与 `src/utils/editorial-config.ts` → `selectHomepageFeatures()` 协同驱动，详规范见 [`docs/EDITORIAL_FORMAT.md`](./EDITORIAL_FORMAT.md)：

1. **人工指定重点专题**：当 `src/data/editorial.json` 中 `featuredTopic.mode === "manual"` 且 `topicId` 指向有效公开专题（支持稳定 `id` 或 `slug`）时优先展示；若指定目标不存在、未公开或属于不可在生产公开的候选专题，自动记录 `[editorial-config][REF]` 警告并回退（同样兼容可选 `manifest.featured === true`）；
2. **正在研究的专题**（`publicStatus === "active"`），按 `lastPublicUpdateAt` 倒序取最新；
3. **正在结题的公开专题**（`publicStatus === "concluding"`），按 `lastPublicUpdateAt` 倒序；
4. **最近完成并归档的专题**（`publicStatus === "archived"`），按 `concludedAt || lastPublicUpdateAt` 倒序；
5. **暂停研究的公开专题**（`publicStatus === "paused"`）；
6. **本地预览模式候选专题**（仅 `CHAOZHI_FEATURE_PREVIEW=1` 下生效）；
7. **零专题筹备态**：若无任何专题，保留深墨绿色专题区域，展示「从前沿观察，走向深度研究。」与「首期专题筹备中」，同时保留「探索全部专题 →」入口。

当同时存在多个正在研究（或候选预览）的专题时，主视觉位展示 1 个主专题，其余专题以克制的文字索引列于其下（最多 3 条），不破坏 V1 首页的视觉中心。

---

## 14. 专题不同阶段的页面自适应展示逻辑

详情页所有章节与侧边目录均根据真实数据动态生成，**绝不出现空白模块框或无意义的「暂无数据」**：

- **初始化完成，尚无研究记录**：展示封面、专题导读、研究基线、核心问题、前期材料与参考资料；若尚无 `currentPerspectiveId`，不渲染空的当前观点卡片，并在研究基线处平静提示当前处于基线阶段。
- **正在研究，尚无正式文章**：正常展示当前观点、研究进展与证据资料，隐藏空的专题文章区块。
- **正在研究，已有正式文章**：专题文章与前期背景材料分栏清晰展示。
- **暂停研究**：顶部提示暂停状态，完整保留全部已公开内容。
- **研究总结中**：顶部提示正在整理结题报告，严格屏蔽未审核 `conclusion.md`。
- **已归档**：自动将「结题报告」提升为第 01 章优先呈现，完整保留历史导读、观点演变、基线、问题、记录、文章与证据。

---

## 15. 数据缺失与错误引用的容错规则

| 异常场景 | 实际前端容错行为（已在 `src/utils/features.ts` 实现） |
|---|---|
| 缺少可选文件（`baseline.md`、`evidence.json`、`records/`、`perspectives/`、`conclusion.md`） | 正常跳过，对应页面模块与目录项自动隐藏 |
| `coverImage` 缺失或指向的文件不存在 | 自动回退至 `FeatureCoverFallback` 纯几何排版兜底视觉，不出现破图 |
| `articleRelations` 或 `relatedArticleId` / `conclusionArticleId` 指向不存在或未发布文章 | 记录诊断日志并安全跳过该条关联，不中断全站构建 |
| `currentPerspectiveId` 指向不存在或未公开观点版本 | 记录诊断日志并降级为不展示当前观点，不报错崩溃 |
| 同一专题内 `records` 或 `perspectives` ID 重复，或跨目录专题 `slug`/`id` 重复 | 保留首个合法条目，跳过重复项并输出警告日志，防止 `getStaticPaths()` 冲突 |
| 人工指定首页重点专题 slug 失效或未公开 | 自动按 §13 优先级回退 |
| 未审核内容（`published: false`、内部状态 `proposed`/`pending`/`initializing`、`visibility: "preview"` 误入正式目录） | 加载层直接拦截丢弃，绝不进入静态构建产物或搜索索引 |

---

## 16. 公开数据安全边界

- 公开仓库 `src/content/features/` **只允许存放经人工/管理员审核批准公开的快照文件**。
- **严禁写入本仓库的内容**：原始检索日志、Bot 私有思考/草稿笔记、未审核的研究结论或观点、后台任务调度状态、数据库文件、API 密钥、管理员身份与审核评语。
- 静态网站中的隐藏 DOM 或未链接 URL 不构成访问控制；因此安全过滤在构建加载阶段执行，未审核内容**根本不会生成任何 HTML 或 JSON 文件**。
- 本地候选预览数据存放在被 `.gitignore` 忽略的 `src/content/_features-preview/`，并输出到独立的 `dist-preview/`，与正式生产 `dist/`、`dist/search-index.json` 及 `dist/sitemap.xml` 物理隔离。默认生产构建正常包含 `src/content/features/` 中的正式公开专题（当前为首批 2 个），同时严格排除所有候选预览与测试数据。

---

## 17. 后续 Publisher 导出与 Bot 交付要求（待后续阶段开发对接）

> 本节描述未来 Publisher 与 Bot 系统接入时需要满足的交付约定；相关数据库表、审核后台与任务调度逻辑属于后续任务范围，**当前尚未实现**。

1. **文件交付契约**：Publisher 审核通过某一专题的初始化、研究记录、观点版本或结题报告后，应将**已审核公开快照**按本文档第 3–11 节结构写入网站仓库 `src/content/features/<slug>/`，并保证每个公开文件显式写入 `published: true`、`visibility: "public"`。
2. **增量提交友好**：新增研究记录只需向 `records/` 添加单个 `.md` 文件并更新 `index.md` 的 `lastPublicUpdateAt`；修订观点只需向 `perspectives/` 新增新版本 `.md` 并更新 `index.md` 的 `currentPerspectiveId` 与 `lastPublicUpdateAt`，便于 Git 清晰追踪变更历史。
3. **时间戳纪律**：仅在有新的公开成果通过审核时才更新 `lastPublicUpdateAt`，不要因后台巡检或数据库内部字段变更触发无意义的日期变动。
4. **普通文章双轨兼容**：Bot 在专题研究中产出的正式文章继续走现有 `src/content/articles/<slug>/` 审核与发布流程（普通文章格式完全不变）；发布完成后，在对应专题的 `index.md` 中添加 `{ articleId: "<slug>", role: "research" }` 即可自动完成双向关联。
5. **待后续共同敲定的内部协议**：Publisher 专题状态机表结构、Bot 任务扫描间隔、审核驳回与二次修改流程、与 GitHub PR/提交自动同步机制，留待后续后端开发任务专题设计。

---

## 18. 可通过 Schema 校验的最小公开专题示例

以下为只需一个文件（`src/content/features/minimal-sample/index.md`）即可通过 `featureManifestSchema` 校验并完整渲染的最小合法公开专题示例：

```markdown
---
schemaVersion: "1.0"
id: "dossier-minimal-sample"
slug: "minimal-sample"
title: "最小公开专题示例：百亿亿次计算与科学建模边界"
titleEn: "Minimal Public Dossier Example"
summary: "围绕明确科学问题建立的最小合法公开专题示例，验证仅含核心元数据与导读时页面即可完整呈现。"
publicStatus: "active"
published: true
visibility: "public"
startedAt: "2026-12-07T00:00:00+08:00"
lastPublicUpdateAt: "2026-12-07T09:00:00+08:00"
researchQuestions:
  - id: "q1"
    question: "该科学问题在当前计算条件下最核心的瓶颈是什么？"
    status: "open"
---

本示例展示了公开专题的最小可发布形态。随着后续研究基线（`baseline.md`）、公开研究记录（`records/`）、观点版本（`perspectives/`）、证据清单（`evidence.json`）与结题报告（`conclusion.md`）逐步审核上线，专题页面将自动渐进扩展对应章节，无需修改前端代码。
```
