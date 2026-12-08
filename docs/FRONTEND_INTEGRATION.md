# 超智全球视野 · 公开网站前端对接总览（`FRONTEND_INTEGRATION.md`）

> **面向读者**：负责 Publisher 后端、管理员前端、Bot 自动化内容生产系统与公开网站运维的全体研发成员
> **当前状态说明**：本文档汇总公开网站（Astro 静态站点）**已实现并验证的全部静态输入契约**，并清晰标出当前已正式上线的首批专题内容与尚待 T2 阶段开发的 Publisher / Bot 内部协作边界。公开网站不提供也不依赖运行时 HTTP 后端接口，所有公开内容均通过 Git 仓库静态文件驱动构建。
> - **当前首批正式公开专题（已上线 `src/content/features/`）**：`ai-reshaping-scientific-computing`（《AI 正在如何重塑科学计算？》）与 `supercomputing-centers-to-ai-infrastructure`（《超级计算中心正在如何向科学智能基础设施演进？》），均已完成初始化并随默认生产构建正式展示；
> - **保留的本地候选预览机制**：`src/content/_features-preview/` 隔离机制完整保留，供未来尚未立项的新候选专题做本地预览；
> - **待后续开发的后端能力（T2 阶段）**：Publisher 专题管理数据库、首批专题幂等导入、管理员审核后台、首页策展后台与 Bot 持续研究/同步脚本均尚未实现。

---

## 1. 全站公开内容输入对接契约总表（以当前实际源码为准）

| 内容类型 | 数据提供者 | 目标文件或目录 | 数据规范文档 | 前端消费位置 | 更新触发条件 |
|---|---|---|---|---|---|
| **普通文章**（含自由探索与专题产出正式文章） | 现有发布系统（Publisher + Bot） | `src/content/articles/<slug>/index.md` 及 `images/` | [`docs/ARTICLE_FORMAT.md`](./ARTICLE_FORMAT.md)、[`docs/ARTICLE_TAGS.md`](./ARTICLE_TAGS.md)、`src/content.config.ts` | 首页封面/精选/最新观察、`/articles/[id]/`、`/sections/*`、`/topics/*`、`/archive/*`、`/search-index.json` | 文章审核通过并正式发布（`status: approved` + `publishedAt`） |
| **深度专题基本信息与导读** | 当前首批 2 篇已正式入库；未来由 Publisher / Bot 维护 | `src/content/features/<slug>/index.md` 及 `cover.webp` | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md)、`src/utils/feature-schema.ts` | 首页深墨绿专题区、`/features/`、`/features/[slug]/`、`/search-index.json`、`/sitemap.xml`、普通文章反向归属条 | 专题初始化审核通过后公开发布，或状态/元数据发生公开变更（`published: true`、`visibility: "public"`） |
| **专题研究基线** | 未来 Publisher / Bot | `src/content/features/<slug>/baseline.md` | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md) §7 | `/features/[slug]/#baseline` | 专题初始化审核通过（相对稳定，不需每日重写） |
| **专题研究记录** | 未来 Publisher / Bot | `src/content/features/<slug>/records/<id>.md` | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md) §8 | `/features/[slug]/#records`（独立存在，**不进入**最新观察、普通文章列表、搜索索引或 Sitemap） | 单次研究产生实质新证据并审核通过（`published: true`）；无实质进展无需生成 |
| **专题观点版本** | 未来 Publisher / Bot | `src/content/features/<slug>/perspectives/<id>.md`（并更新 `index.md` 的 `currentPerspectiveId`） | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md) §9 | `/features/[slug]/#current-perspective` 与 `#evolution` | 仅当新证据引发核心认识实质修订时追加新版本（只增不删，不覆盖旧版本） |
| **专题研究证据与参考资料** | 未来 Publisher / Bot | `src/content/features/<slug>/evidence.json` | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md) §10 | `/features/[slug]/#evidence` | 经核实的一手论文/报告/反例/背景资料审核通过 |
| **专题结题报告** | 未来 Publisher / Bot | `src/content/features/<slug>/conclusion.md`（并可选填 `conclusionArticleId`） | [`docs/FEATURE_FORMAT.md`](./FEATURE_FORMAT.md) §11 | `/features/[slug]/#conclusion`（归档后自动置顶为第 01 章） | 专题结题审核通过且 `publicStatus: "archived"`、`published: true` |
| **首页策展配置** | 当前仓库维护默认全自动配置；未来由 Publisher / Bot 同步 | `src/data/editorial.json` | [`docs/EDITORIAL_FORMAT.md`](./EDITORIAL_FORMAT.md)、`src/utils/editorial-config.ts` | `src/layouts/HomeLayout.astro`（封面故事、编辑精选上限 4 篇不强行补齐、首页重点专题） | 管理员修改策展配置，或 Bot 在 `auto` 模式下评估需调整编辑精选 |

---

## 2. 职责划分：前端全自动维护 vs 外部系统提供内容

### 2.1 完全由公开网站前端静态构建自动维护（无需 Bot / Publisher 干预）

- **全站导航与路由高亮**：基于稳定 `data-nav-id` / `data-match-prefix` 自动匹配（桌面端、移动端、ClientRouter 无刷新切换与浏览器前进后退）。
- **普通文章配图**：首页和有图卡片优先显示指定封面，仅在未指定时沿用正文首张 Markdown 图片（跳过围栏代码块）。本地文件不存在、图片加载失败或文章无图时，前端按详情页主领域与稳定 slug 生成 SVG 编辑插图。HPC 使用计算网格，AI 使用信息流，Science 使用连续轨道。slug 控制疏密、角度、偏移与配色。插图由前端维护，Bot 和 Publisher 无需生成占位图；详情页可直接展示正文。
- **首页「最新观察」与分页**（`/`、`/page/[page]/`）：自动按 `publishedAt` 倒序生成，除首屏封面故事 1 篇外涵盖全部正式文章。
- **三大领域频道**（`/sections/hpc/`、`/sections/ai/`、`/sections/science/`）：根据四类标签与领域规则自动归类。
- **主题索引与分类目录**（`/topics/`、`/topics/[tag]/`）：依据 `TAG_CATEGORY_ORDER` 自动聚合统计、生成左侧分类目录与实时筛选。
- **时间归档**（`/archive/`、`/archive/[year]/[month]/`）：按发布时间自动生成。
- **文章底部「相关观察延伸」**：由 `src/utils/article-meta.ts`（`getRelatedArticles`）基于正式深度专题关联、具体项目跟踪、科学智能体、具体科学领域、超算系统与研究机构做语义加权静态计算，低于相关性门槛（`minScore = 5`）绝不强行填充无关文章，零相关时自动隐藏模块。
- **普通文章反向专题归属**：`src/pages/articles/[id]/index.astro` 自动反查 `getFeaturesForArticle(id)`，精确区分「本文属于深度专题」（`research`）与「本文为深度专题前期研究材料」（`background`）；普通文章 Frontmatter **零改动**。
- **站内静态搜索索引（`/search-index.json`）与正式站点地图（`/sitemap.xml`）**：自动收录正式已发布文章与正式公开深度专题（严格排除草稿、本地 Demo、候选预览专题与专题研究记录）。

### 2.2 需要外部系统（Publisher / Bot）按契约提供内容

1. **普通文章**（现有链路不变）：继续遵守 `docs/ARTICLE_FORMAT.md` 与 `docs/ARTICLE_TAGS.md`。**本次及 T1/V4 升级均未修改普通文章格式或 Schema，现有 Bot 写稿逻辑 100% 兼容。**
2. **正式公开深度专题快照**：按 `docs/FEATURE_FORMAT.md` 导出至 `src/content/features/<slug>/`。
3. **首页策展配置**：按 `docs/EDITORIAL_FORMAT.md` 同步至 `src/data/editorial.json`。

---

## 3. 文件间稳定引用关系

```text
src/data/editorial.json
  ├── coverStory.articleId      ──▶ src/content/articles/<articleId>/index.md
  ├── editorsPicks.articleIds[] ──▶ src/content/articles/<articleId>/index.md
  └── featuredTopic.topicId     ──▶ src/content/features/<slug>/index.md (匹配 id 或 slug)

src/content/features/<slug>/index.md
  ├── currentPerspectiveId      ──▶ perspectives/<id>.md (frontmatter.id)
  ├── conclusionArticleId       ──▶ src/content/articles/<articleId>/index.md
  └── articleRelations[].articleId ──▶ src/content/articles/<articleId>/index.md

src/content/features/<slug>/records/*.md
  ├── focusQuestionIds[]        ──▶ index.md researchQuestions[].id
  └── relatedArticleId          ──▶ src/content/articles/<articleId>/index.md
```

- **唯一引用键纪律**：跨文件引用一律使用稳定的目录 slug / 稳定 `id`，**严禁使用文章或专题标题作为关联键**。
- **断链容错**：任何单条失效引用均在构建日志输出明确警告并安全跳过/回退，绝不导致全站构建崩溃。

---

## 4. 公开数据与内部数据安全边界

| 允许进入公开仓库（`chaozhi-website`） | 严禁进入公开仓库或静态构建产物 |
|---|---|
| 已审核 `status: approved` 且含 `publishedAt` 的普通文章 | 未审核草稿、待审核专题提议（`proposed`/`pending`/`initializing`） |
| 已审核 `published: true` 且 `visibility: "public"` 的专题快照 | Bot 内部研究问题池、原始搜索日志、私有思考笔记 |
| 经审核归档（`archived` + `published: true`）的结题报告 | 未审核的结题报告、未审核观点草稿、审核评语与管理员身份 |
| 面向公开首页的 `src/data/editorial.json` 引用配置 | SQLite 数据库文件、`.env` 凭据、OAuth/API 密钥、内部任务状态 |

---

## 5. 正式生产构建 vs 本地候选预览隔离机制

| 模式 | 命令 | 读取专题目录 | 输出目录 | 收录内容与隔离边界 |
|---|---|---|---|---|
| **默认生产构建（GitHub Pages 部署使用）** | `npm run build` | 仅 `src/content/features/` | `dist/` | **正常包含正式公开专题（当前首批 2 个）**，同时**严格排除**所有候选预览、草稿与测试数据（`dist/search-index.json` 与 `dist/sitemap.xml` 亦 0 候选） |
| **默认生产预览** | `npm run preview` | — | 读取 `dist/` | 与正式生产构建一致（仅含正式公开专题） |
| **本地候选专题构建** | `npm run build:features-preview` | `src/content/features/` + `src/content/_features-preview/` | `dist-preview/` | 在正式专题之外额外预览未来尚未立项的本地候选专题（明确标注「候选研究方向 · 本地预览」，且不进入 `/search-index.json` 与 `/sitemap.xml`） |
| **本地候选专题预览** | `npm run preview:features` | — | 读取 `dist-preview/`（`:4404`） | 用于未来新候选专题本地预览 |

- `src/content/_features-preview/`、`dist-preview/`、`dist-test/` 均已写入 `.gitignore`，与生产 `dist/` 物理分离，杜绝缓存污染与误提交。

---

## 6. 未来 Publisher 与 Bot 协同背景（尚未开发，仅供后续对接参考）

> 本节记录团队已讨论确认的未来跨系统协作架构背景；相关数据库表、管理员界面与 Bot 轮询脚本属于后续独立任务，**当前尚未在代码库中实现**：

1. **Bot 每日任务流（规划）**：开放式自由探索（不受已有专题或内部问题池限制）→ 按需生成前沿观察文章 → 固定执行研究机会检查（允许无发现）→ 维护内部研究问题池（不展示在管理员后台）→ 最多推进 1 个活跃专题研究任务 → 按周期/资源按需提交新专题提议 → 评估是否更新 `editorsPicks`（仅 `auto` 模式）→ 提交审核成果。
2. **Publisher 统一变更通知（规划）**：计划新增轻量级 `bot_sync_channels` 表，划分 `publication`（文章与专题公开成果）、`editorial`（首页策展配置）、`research`（专题立项与研究控制状态）三个逻辑通道；Bot 维持每 15 分钟 SSH 巡检但优先读取变更通知表，仅在有实质业务变化时拉取对应数据，普通草稿编辑不产生通知；实际专题研究仍按每日作业调度执行。
3. **暂缓事项**：不可变发布快照、Bot 本地文章文件复用、Revision 一致性、文件传输优化与既有发布任务协议改造，留待后续专门的发布链路任务讨论。

---

## 7. 后续系统接入公开网站的验收清单

未来 Publisher / Bot 首次向公开网站仓库同步专题或策展文件时，须满足以下验收条件：
1. `npm run check` 返回 `0 errors, 0 warnings`；
2. `npm run build` 成功构建且控制台无预期之外的 `[editorial-config][STRUCTURAL]` 或 `[features]` 校验失败警告；
3. 核查 `dist/`、`dist/search-index.json` 与 `dist/sitemap.xml` 不含任何未审核数据、候选预览数据或内部敏感字段；
4. 首页三大策展栏目（`coverStory` / `editorsPicks` / `featuredTopic`）、`/features/` 索引、`/features/[slug]/` 详情与关联普通文章页双向跳转全部正常。
