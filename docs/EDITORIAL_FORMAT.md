# 超智全球视野 · 首页内容策展配置规范（`EDITORIAL_FORMAT.md`）

> **格式版本**：`schemaVersion: 1`
> **正式配置文件路径**：`src/data/editorial.json`
> **校验与消费源码**：`src/utils/editorial-config.ts` → `src/layouts/HomeLayout.astro`
> **协作定位**：本规范定义公开网站首页三大策展栏目（封面故事、编辑精选、首页重点专题）的静态 JSON 配置契约。未来由 Publisher 管理员后台维护并经由 Bot 同步至公开网站 GitHub 仓库；Astro 在静态构建阶段直接读取该文件，**不依赖运行时 HTTP 接口或数据库直连**。

---

## 1. 配置文件路径与完整 Schema

正式配置文件位于公开网站仓库：

```text
src/data/editorial.json
```

对应 Zod 校验 Schema 定义在 `src/utils/editorial-config.ts`（`editorialConfigSchema`）：

| 字段路径 | 类型 | 必填 | 默认值 | 说明 |
|---|---|---|---|---|
| `schemaVersion` | `1`（字面量） | **是** | `1` | 策展配置结构版本号，用于未来升级兼容 |
| `version` | `integer >= 1` | 否 | `1` | 配置内容修订版本号（每次有效策展修改建议递增，便于审计追踪） |
| `updatedAt` | `string` (ISO 8601) | 否 | — | 可选，记录策展配置最后导出时间 |
| `coverStory.mode` | `"auto"` \| `"manual"` | 否 | `"auto"` | 封面故事维护模式 |
| `coverStory.articleId` | `string \| null` | 否 | `null` | `mode="manual"` 时指定的已发布文章稳定 `id`（即 `src/content/articles/<id>/` 目录名） |
| `editorsPicks.mode` | `"auto"` \| `"manual"` | 否 | `"auto"` | 编辑精选维护模式 |
| `editorsPicks.articleIds` | `string[]` | 否 | `[]` | 编辑精选文章稳定 `id` 有序数组（最多展示 **4** 篇，上限而非强制补齐数量，严格按数组顺序渲染） |
| `editorsPicks.curated` | `boolean` | 否 | — | 可选向后兼容标记，用于区分 `mode="auto"` 下「尚未初始化自动策展（未设置或 `false` 且 `articleIds=[]`）」与「Bot 已完成策展但有效列表为空（`curated: true, articleIds: []`）」 |
| `featuredTopic.mode` | `"auto"` \| `"manual"` | 否 | `"auto"` | 首页重点专题维护模式 |
| `featuredTopic.topicId` | `string \| null` | 否 | `null` | `mode="manual"` 时指定的已公开专题稳定 `id` 或 `slug` |

> **核心约束**：
> 1. 配置文件**只保存内容稳定标识、顺序、维护模式与版本信息**，严禁重复保存文章标题、图片 URL、摘要等派生内容（均由 Astro 从内容源实时读取，避免数据漂移）。
> 2. 三个栏目的 `mode` **彼此完全独立**：将 `coverStory` 设为 `manual` 不会阻塞 `editorsPicks` 或 `featuredTopic` 的 `auto` 自动运行，反之亦然。

---

## 2. 三大策展栏目的运行模式与规则

### 2.1 封面故事（`coverStory`）

- **`mode: "auto"`**：每次静态构建时自动选取**最新正式发布的文章**（按 `publishedAt` 倒序取第 1 篇），无需 Bot 专门改动配置。
- **`mode: "manual"`**：固定展示 `coverStory.articleId` 指定的已发布文章。**只要人工模式持续有效，即使后续有新文章发布，封面故事也不会被自动替换。** 管理员取消人工指定（改回 `"mode": "auto"`）后恢复自动展示最新文章。
- **引用失效回退**：若 `articleId` 为 `null`、不存在、处于草稿状态或已撤回，前端输出 `[editorial-config][REF]` 警告日志并安全回退至自动模式（最新正式文章），绝不崩溃。

### 2.2 编辑精选（`editorsPicks`，展示上限 4 篇，不强制补齐）

结合 V4 首页右侧 `01`–`04` 编号式编辑精选版式，**`EDITORIAL_PICKS_LIMIT = 4` 是展示上限，而不是正式策展后必须补足的下限**：

- **`mode: "manual"`（管理员人工指定）**：
  - 前端**严格尊重管理员指定的有效文章及 `articleIds` 数组顺序，绝不按发布日期重新排序**；
  - 重复项、与当前 `coverStory` 重复项、不存在或未发布项均安全跳过并记录 `[editorial-config][REF]` 诊断；
  - **绝不使用未经策展的普通最新文章补齐至 4 篇**（若有效文章为 1–3 篇则按实际数量展示；若为 0 篇则展示克制的正式空态提示）；
  - 未来 Bot 在每日任务评估编辑精选时，**不得覆盖 `mode: "manual"` 的配置**。
- **`mode: "auto"`（Bot 自动策展，严格区分「未初始化」与「已完成策展」）**：
  - **已完成自动策展（`articleIds` 非空且 `curated !== false`，或显式 `curated: true`）**：视为 Bot 已给出正式精选结果（`picksSource: "auto-curated"`）。前端按数组顺序过滤有效项（上限 4 篇），跳过重复、与封面故事重合或已撤回条目，**绝不偷偷用未经策展的普通最新文章补齐至 4 篇**；当 Bot 经评估认为本期无合适精选时，可写入 `{ "mode": "auto", "curated": true, "articleIds": [] }` 明确表达「已策展但为空」。
  - **尚未初始化自动策展（`articleIds` 为 `[]` 且 `curated !== true`）**：例如系统初次上线、Bot 自动策展尚未开发接入前，或配置文件结构损坏触发整体回退时，保留临时兼容回退（`picksSource: "compat-fallback"`，参考既有兼容列表与最新文章填充最多 4 篇），避免上线初期首屏右侧空白。
- **数量不足 4 篇时的排版与留白**：
  - 有效精选为 4 篇时，右侧 4 条均分首屏高度与左侧封面故事对齐；
  - 有效精选为 1–3 篇时，前端取消纵向强制等分拉伸，保持舒适的阅读间距，并在底部呈现克制的索引栏尾（`SELECTED 0X / MAX 04` 及快捷导航入口），避免出现不协调的大片空洞；
  - 有效精选为 0 篇时，渲染克制的出版物空态说明卡并引导至「最新观察」与「深度专题」。

> **新增 `editorsPicks.curated` 字段的向后兼容说明**：既有不包含 `curated` 字段的 `schemaVersion: 1` 配置 100% 兼容——`articleIds` 非空时自动识别为已策展，`articleIds` 为空且未设 `curated` 时自动识别为未初始化兼容回退；仅当 Bot 需在 `auto` 模式下显式表达「已完成评估且刻意保留空精选列表」时才需写入 `"curated": true`。

### 2.3 首页重点专题（`featuredTopic`）

- **`mode: "auto"`**：沿用 `docs/FEATURE_FORMAT.md` §13 的自动优先级选择：
  1. 正在研究的正式公开专题（`active`，按 `lastPublicUpdateAt` 倒序）；
  2. 研究总结中的公开专题（`concluding`）；
  3. 最近归档的公开专题（`archived`，按 `concludedAt || lastPublicUpdateAt` 倒序）；
  4. 暂停研究的公开专题（`paused`）；
  5. 仅在本地预览模式（`CHAOZHI_FEATURE_PREVIEW=1`）下展示候选专题（`candidate`）；
  6. 无任何公开专题时，呈现深墨绿色「首期专题筹备中」真实空态。
- **`mode: "manual"`**：固定展示 `featuredTopic.topicId`（支持匹配专题稳定 `id` 或 `slug`）对应的已公开专题。
- **生产安全门控**：默认生产构建中，**即便 `editorial.json` 误填了未审核专题或本地候选预览专题（`_features-preview`）的 ID/slug，前端也会严格拒绝并输出 `[editorial-config][REF]` 警告后回退至自动模式**，绝不会将候选专题泄露到正式生产网站。

---

## 3. 跨栏目去重与「最新观察」独立性规则

1. **最新观察（Latest Perspectives）**：始终按正式文章 `publishedAt` 倒序组织，专题研究产出的正式文章（`role: "research"`）与自由探索文章享有完全平等的展示资格。
2. **首页唯一去重规则**：最新观察流仅排除当前处于首屏封面故事位的 **1 篇文章**（因其已在首屏完整展示），**不再排除编辑精选中的文章或任何专题文章**。由此保证全站 `100%` 已发布文章均可直接经由首页（封面故事 1 篇 + 最新观察及 `/page/2/`、`/page/3/`… 其余全部文章）完整访问，绝无文章被隐藏或丢失分页覆盖。
3. 人工策展绝不改写任何文章的 `publishedAt`、`url`、标签、归档或站内搜索收录。

---

## 4. 配置校验与容错分级

| 错误级别 | 触发条件 | 前端处理策略 |
|---|---|---|
| **配置结构错误 (`[STRUCTURAL]`)** | `src/data/editorial.json` 不存在、文件为空、JSON 语法错误、`schemaVersion !== 1` 或字段类型不合法 | 记录 `[editorial-config][STRUCTURAL]` 诊断日志，整体安全回退为全自动默认配置，保障全站正常静态构建 |
| **普通引用失效 (`[REF]`)** | 单个 `articleId` 不存在/草稿/撤回、重复引用、与封面故事重合、超额截断、`topicId` 不存在/未公开/候选误入生产 | 仅对失效项或当前栏目输出 `[editorial-config][REF]` 诊断日志并安全跳过/回退，**不影响另外两个栏目的正常运行** |

---

## 5. 可通过 Schema 校验的配置示例

### 5.1 最小全自动配置（当前仓库默认配置）

```json
{
  "schemaVersion": 1,
  "version": 1,
  "coverStory": {
    "mode": "auto",
    "articleId": null
  },
  "editorsPicks": {
    "mode": "auto",
    "articleIds": []
  },
  "featuredTopic": {
    "mode": "auto",
    "topicId": null
  }
}
```

### 5.2 独立混合模式示例（封面人工固定 + 精选自动且不足 4 篇不补齐 + 专题人工指定）

```json
{
  "schemaVersion": 1,
  "version": 4,
  "updatedAt": "2026-12-07T23:00:00+08:00",
  "coverStory": {
    "mode": "manual",
    "articleId": "ncar-derecho-muram-sunspot-collision-flares"
  },
  "editorsPicks": {
    "mode": "auto",
    "curated": true,
    "articleIds": [
      "alcf-tara-minerva-inference-service",
      "eth-exclaim-icon-alps-production"
    ]
  },
  "featuredTopic": {
    "mode": "manual",
    "topicId": "ai-reshaping-scientific-computing"
  }
}
```

---

## 6. 未来跨系统协作流程（规划边界，待后端开发实现）

> 以下流程描述未来 Publisher 后台与 Bot 对接时的协作分工；数据库表与同步脚本属于后续后端任务，**当前尚未开发**。

1. **Publisher 管理员后台（待实现）**：提供「首页策展」管理界面，维护三栏目模式与有序引用，变更后写入逻辑通道 `editorial`（计划中的 `bot_sync_channels` 变更通知表）。
2. **Bot 同步流程（待实现）**：
   - 当检测到 `editorial` 通道有变更，或在每日任务结束后评估需要更新 `editorsPicks`（仅当 `editorsPicks.mode === "auto"` 时允许调整，严禁覆盖 `manual`），生成符合本规范的 `src/data/editorial.json` 并提交同步至公开网站 GitHub 仓库 `main` 分支。
3. **Astro 静态构建（已实现并验证）**：GitHub Actions 触发 `npm run build`，`src/utils/editorial-config.ts` 读取并校验 `src/data/editorial.json`，输出静态 HTML。
