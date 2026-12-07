/**
 * 超智全球视野 — 深度专题公开数据 Schema 与类型定义 (feature-schema.ts)
 *
 * 严格区分内部研究任务与公开出版物数据：
 * - 公开网站仅读取已经审核并导出至公开目录（src/content/features/）的公开快照；
 * - 仅当本地显式开启 CHAOZHI_FEATURE_PREVIEW=1 时，才额外加载本地隔离目录
 *   src/content/_features-preview/ 中的候选专题（标注为 candidate 候选预览）；
 * - 任何 published !== true 或内部状态（proposed / pending / initializing）的条目，
 *   都会在加载层被严格拒收，绝不进入公开静态产物。
 */

import { z } from 'astro/zod';

/** 接受 YYYY-MM-DD 或带时区 ISO 8601 字符串 / YAML Date，统一归一化为 ISO 字符串 */
export const featureDateField = z
  .union([z.string().min(1), z.date()])
  .transform((val) => {
    const d = val instanceof Date ? val : new Date(val);
    if (Number.isNaN(d.getTime())) {
      throw new Error(`无效日期格式: ${String(val)}`);
    }
    return d.toISOString();
  });

/** 公开专题允许的对外研究状态（不包含内部 proposed / pending / initializing） */
export const PUBLIC_FEATURE_STATUSES = ['active', 'paused', 'concluding', 'archived'] as const;
export type PublicFeatureStatus = (typeof PUBLIC_FEATURE_STATUSES)[number];

/** 包含本地候选预览状态的完整展示状态枚举 */
export const ALL_FEATURE_STATUSES = [...PUBLIC_FEATURE_STATUSES, 'candidate'] as const;
export type FeatureDisplayStatus = (typeof ALL_FEATURE_STATUSES)[number];

/** 核心研究问题的定性状态（绝不虚构完成百分比） */
export const QUESTION_STATUSES = ['open', 'exploring', 'partially-addressed', 'addressed'] as const;
export type QuestionStatus = (typeof QUESTION_STATUSES)[number];

/** 文章与专题的关联角色（严格区分历史背景材料 vs 专题研究新产出文章） */
export const ARTICLE_RELATION_ROLES = ['background', 'research'] as const;
export type ArticleRelationRole = (typeof ARTICLE_RELATION_ROLES)[number];

/** 证据资料类别 */
export const EVIDENCE_CATEGORIES = [
  'paper',
  'technical-report',
  'announcement',
  'dataset',
  'experiment',
  'documentation',
  'other',
] as const;
export type EvidenceCategory = (typeof EVIDENCE_CATEGORIES)[number];

/** 证据立场分类（支持 / 反例 / 争议 / 背景） */
export const EVIDENCE_STANCES = ['supporting', 'counter', 'contested', 'contextual'] as const;
export type EvidenceStance = (typeof EVIDENCE_STANCES)[number];

/** 核心研究问题条目 Schema */
export const researchQuestionSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  detail: z.string().optional(),
  status: z.enum(QUESTION_STATUSES).optional(),
  statusNote: z.string().optional(),
});
export type ResearchQuestion = z.infer<typeof researchQuestionSchema>;

/** 专题侧普通文章关联条目 Schema */
export const articleRelationSchema = z.object({
  articleId: z.string().min(1, 'articleId 不能为空'),
  role: z.enum(ARTICLE_RELATION_ROLES),
  note: z.string().optional(),
});
export type ArticleRelation = z.infer<typeof articleRelationSchema>;

/** 专题主清单（index.md frontmatter）Schema */
export const featureManifestSchema = z.object({
  /** 公开数据格式版本，便于未来兼容升级 */
  schemaVersion: z.string().default('1.0'),
  /** 稳定专题 ID（跨系统唯一标识） */
  id: z.string().min(1, '专题 id 不能为空'),
  /** 路由 slug（/features/<slug>/） */
  slug: z
    .string()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'slug 仅允许小写字母、数字和连字符'),
  /** 中文专题名称 */
  title: z.string().min(1, '专题 title 不能为空'),
  /** 可选英文名称 */
  titleEn: z.string().min(1).optional(),
  /** 专题简介（聚焦研究问题及其科学价值） */
  summary: z.string().min(1, '专题 summary 不能为空'),
  /** 公开展示状态（候选预览模式允许 candidate） */
  publicStatus: z.enum(ALL_FEATURE_STATUSES),
  /** 是否允许公开构建（必须为 true 才允许加载，防止未审核数据误上线） */
  published: z.boolean().default(false),
  /** 可见性：public 为正式公开专题；preview 仅在本地候选预览模式下可见 */
  visibility: z.enum(['public', 'preview']).default('public'),
  /** 可选人工指定首页重点推荐（若专题无效或未公开将自动回退） */
  featured: z.boolean().optional(),
  /** 研究开始日期（候选专题为筹备日期） */
  startedAt: featureDateField,
  /** 最近一次公开研究成果更新日期（非数据库内部修改时间） */
  lastPublicUpdateAt: featureDateField,
  /** 可选研究结束 / 归档日期 */
  concludedAt: featureDateField.optional(),
  /** 可选专题封面图路径（相对专题目录，如 cover.webp 或 images/cover.webp） */
  coverImage: z.string().min(1).optional(),
  /** 可选封面说明（真实科研影像来源与图注） */
  coverCaption: z.string().optional(),
  /** 可选封面署名 */
  coverCredit: z.string().optional(),
  /** 核心研究问题列表 */
  researchQuestions: z.array(researchQuestionSchema).default([]),
  /** 当前研究观点引用的已公开观点版本 ID（避免观点正文多副本不一致） */
  currentPerspectiveId: z.string().min(1).optional(),
  /** 与普通文章的明确关联关系（background / research） */
  articleRelations: z.array(articleRelationSchema).default([]),
  /** 归档后的综合研究结论摘要（用于索引页归档档案卡片） */
  conclusionSummary: z.string().optional(),
  /** 可选关联的已发布综合研究文章 ID（避免重复维护正文） */
  conclusionArticleId: z.string().min(1).optional(),
  /** 可选研究领域标签（用于未来大量专题扩展时的分类与检索） */
  domainTags: z.array(z.string().min(1)).default([]),
});
export type FeatureManifest = z.infer<typeof featureManifestSchema>;

/** 研究基线（baseline.md frontmatter）Schema */
export const featureBaselineSchema = z.object({
  title: z.string().optional(),
  establishedAt: featureDateField.optional(),
  published: z.boolean().default(true),
  summary: z.string().optional(),
  limitations: z.array(z.string().min(1)).default([]),
  openHypotheses: z.array(z.string().min(1)).default([]),
});
export type FeatureBaselineFrontmatter = z.infer<typeof featureBaselineSchema>;

/** 观点版本（perspectives/*.md frontmatter）Schema */
export const featurePerspectiveSchema = z.object({
  id: z.string().min(1, '观点版本 id 不能为空'),
  versionLabel: z.string().min(1, 'versionLabel 不能为空'),
  publishedAt: featureDateField,
  published: z.boolean().default(false),
  summary: z.string().min(1, '观点摘要不能为空'),
  changeSummary: z.string().optional(),
  triggerEvidence: z.array(z.string().min(1)).default([]),
  keyEvidenceIds: z.array(z.string().min(1)).default([]),
  uncertainties: z.array(z.string().min(1)).default([]),
});
export type FeaturePerspectiveFrontmatter = z.infer<typeof featurePerspectiveSchema>;

/** 研究记录引用来源 Schema */
export const recordSourceSchema = z.object({
  title: z.string().min(1),
  url: z.string().url().optional(),
  note: z.string().optional(),
});

/** 公开研究进展记录（records/*.md frontmatter）Schema */
export const featureRecordSchema = z.object({
  id: z.string().min(1, '研究记录 id 不能为空'),
  date: featureDateField,
  title: z.string().min(1, '研究记录 title 不能为空'),
  summary: z.string().min(1, '研究记录 summary 不能为空'),
  published: z.boolean().default(false),
  focusQuestionIds: z.array(z.string().min(1)).default([]),
  newFindings: z.array(z.string().min(1)).default([]),
  impactOnPerspective: z.string().optional(),
  nextSteps: z.string().optional(),
  sources: z.array(recordSourceSchema).default([]),
  relatedArticleId: z.string().min(1).optional(),
});
export type FeatureRecordFrontmatter = z.infer<typeof featureRecordSchema>;

/** 证据与参考资料条目（evidence.json）Schema */
export const evidenceItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  source: z.string().min(1),
  date: z.string().optional(),
  url: z.string().url().optional(),
  category: z.enum(EVIDENCE_CATEGORIES).default('other'),
  stance: z.enum(EVIDENCE_STANCES).default('contextual'),
  relationNote: z.string().optional(),
  published: z.boolean().default(true),
});
export const featureEvidenceListSchema = z.array(evidenceItemSchema);
export type EvidenceItem = z.infer<typeof evidenceItemSchema>;

/** 结题综合研究报告（conclusion.md frontmatter）Schema */
export const featureConclusionSchema = z.object({
  title: z.string().optional(),
  publishedAt: featureDateField,
  published: z.boolean().default(false),
  summary: z.string().optional(),
  linkedArticleId: z.string().min(1).optional(),
  limitations: z.array(z.string().min(1)).default([]),
  openQuestions: z.array(z.string().min(1)).default([]),
  futureDirections: z.array(z.string().min(1)).default([]),
});
export type FeatureConclusionFrontmatter = z.infer<typeof featureConclusionSchema>;

/** 状态展示元数据（严格保证中文出版物语义准确，不混淆暂停/结题/归档/候选） */
export interface StatusMeta {
  code: FeatureDisplayStatus;
  labelZh: string;
  labelEn: string;
  description: string;
  tone: 'active' | 'paused' | 'concluding' | 'archived' | 'candidate';
}

export const FEATURE_STATUS_META: Record<FeatureDisplayStatus, StatusMeta> = {
  active: {
    code: 'active',
    labelZh: '正在研究',
    labelEn: 'ACTIVE RESEARCH',
    description: '围绕核心问题持续收集证据、记录进展并修订认识。',
    tone: 'active',
  },
  paused: {
    code: 'paused',
    labelZh: '暂停研究',
    labelEn: 'RESEARCH PAUSED',
    description: '该专题当前暂停新增日常研究投入，已公开的既有证据与认识完整保留。',
    tone: 'paused',
  },
  concluding: {
    code: 'concluding',
    labelZh: '研究总结中',
    labelEn: 'CONCLUDING',
    description: '该专题正在整理与审核最终综合研究报告，未审核结题内容尚未公开。',
    tone: 'concluding',
  },
  archived: {
    code: 'archived',
    labelZh: '已归档',
    labelEn: 'ARCHIVED DOSSIER',
    description: '该专题已完成综合研究报告并归档，作为长期可追溯的科学观察档案保留。',
    tone: 'archived',
  },
  candidate: {
    code: 'candidate',
    labelZh: '候选研究方向 · 本地预览',
    labelEn: 'CANDIDATE DOSSIER · PREVIEW',
    description: '该专题为设计验证阶段的真实候选研究方向，尚未通过正式专题立项流程启动研究。',
    tone: 'candidate',
  },
};

export const QUESTION_STATUS_LABEL: Record<QuestionStatus, { zh: string; en: string }> = {
  open: { zh: '待验证', en: 'OPEN' },
  exploring: { zh: '持续探索', en: 'EXPLORING' },
  'partially-addressed': { zh: '已有部分证据', en: 'PARTIAL EVIDENCE' },
  addressed: { zh: '阶段性回应', en: 'ADDRESSED' },
};

export const EVIDENCE_CATEGORY_LABEL: Record<EvidenceCategory, string> = {
  paper: '科研论文',
  'technical-report': '技术报告',
  announcement: '机构公告',
  dataset: '数据集',
  experiment: '实验结果',
  documentation: '技术文档',
  other: '参考资料',
};

export const EVIDENCE_STANCE_LABEL: Record<EvidenceStance, { zh: string; tone: string }> = {
  supporting: { zh: '支持性证据', tone: 'supporting' },
  counter: { zh: '反面/局限证据', tone: 'counter' },
  contested: { zh: '存在争议', tone: 'contested' },
  contextual: { zh: '背景材料', tone: 'contextual' },
};
