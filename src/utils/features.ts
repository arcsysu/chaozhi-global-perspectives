/**
 * 超智全球视野 — 深度专题静态加载与业务编排引擎 (features.ts)
 *
 * 设计原则：
 * 1. 纯静态构建加载（不依赖实时 HTTP API 或 Publisher 数据库）；
 * 2. 严格生产/预览隔离：
 *    - 默认模式只读取 src/content/features/ 中 published=true && visibility='public'
 *      && publicStatus ∈ {active, paused, concluding, archived} 的正式公开专题；
 *    - 本地候选预览模式（CHAOZHI_FEATURE_PREVIEW=1）额外加载 src/content/_features-preview/；
 *    - 临时测试夹具模式（CHAOZHI_FEATURES_FIXTURE_DIR=...）仅读取指定测试目录，不污染生产缓存。
 * 3. 安全容错：
 *    - 未审核数据（published !== true）自动丢弃并输出诊断日志；
 *    - 重复 slug / 重复 id / 失效文章引用 / 缺失可选文件均安全隔离与跳过，绝不中断全站构建；
 *    - 处于 concluding 状态的专题绝不公开未归档结题报告；
 *    - 普通文章可通过 getFeaturesForArticle(articleId) 反向查询所属公开专题。
 */

import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createMarkdownProcessor, parseFrontmatter } from '@astrojs/markdown-remark';
import { withBase } from './site';
import { getPublishedArticles, type ArticleMeta } from './articles';
import {
  featureManifestSchema,
  featureBaselineSchema,
  featurePerspectiveSchema,
  featureRecordSchema,
  featureEvidenceListSchema,
  featureConclusionSchema,
  PUBLIC_FEATURE_STATUSES,
  type FeatureManifest,
  type FeatureBaselineFrontmatter,
  type FeaturePerspectiveFrontmatter,
  type FeatureRecordFrontmatter,
  type EvidenceItem,
  type FeatureConclusionFrontmatter,
  type ArticleRelationRole,
  type FeatureDisplayStatus,
} from './feature-schema';

// ────────────────────────────────────────────────────────────
// 运行模式判定（与 astro.config.mjs 保持完全一致）
// ────────────────────────────────────────────────────────────
export function isFeaturePreviewMode(): boolean {
  return process.env.CHAOZHI_FEATURE_PREVIEW === '1';
}

export function getCustomFixtureDir(): string {
  return process.env.CHAOZHI_FEATURES_FIXTURE_DIR?.trim() || '';
}

/**
 * 可选：人工指定首页重点专题 slug（为空则完全交由自动优先级规则选择）。
 * 若指定 slug 不存在、未公开或已不满足条件，将自动回退。
 */
export const HOMEPAGE_PINNED_FEATURE_SLUG: string | null =
  process.env.CHAOZHI_PINNED_FEATURE_SLUG?.trim() || null;

// ────────────────────────────────────────────────────────────
// 完整渲染模型类型
// ────────────────────────────────────────────────────────────
export interface RenderedBaseline extends FeatureBaselineFrontmatter {
  html: string;
  markdown: string;
}

export interface RenderedPerspective extends FeaturePerspectiveFrontmatter {
  html: string;
  markdown: string;
}

export interface ResolvedRecord extends FeatureRecordFrontmatter {
  html: string;
  markdown: string;
  relatedArticle: ArticleMeta | null;
}

export interface RenderedConclusion extends FeatureConclusionFrontmatter {
  html: string;
  markdown: string;
  linkedArticle: ArticleMeta | null;
}

export interface ResolvedArticleRelation {
  article: ArticleMeta;
  role: ArticleRelationRole;
  note?: string;
}

export interface FeatureDossier {
  manifest: FeatureManifest;
  /** 便捷访问别名 */
  id: string;
  slug: string;
  title: string;
  titleEn?: string;
  summary: string;
  publicStatus: FeatureDisplayStatus;
  visibility: 'public' | 'preview';
  isCandidatePreview: boolean;
  startedAt: string;
  lastPublicUpdateAt: string;
  concludedAt?: string;
  /** 已拼接 BASE_URL 的封面图路径，无图则为 null */
  coverImage: string | null;
  coverCaption?: string;
  coverCredit?: string;
  /** 专题导读（index.md 正文） */
  guideHtml: string;
  guideMarkdown: string;
  /** 研究基线（baseline.md，可选） */
  baseline: RenderedBaseline | null;
  /** 已公开观点版本列表（按 publishedAt 倒序，最新在前） */
  perspectives: RenderedPerspective[];
  /** 当前研究观点（严格引用 manifest.currentPerspectiveId 指向的已公开版本，不重复维护副本） */
  currentPerspective: RenderedPerspective | null;
  /** 经审核公开的研究进展记录（按 date 倒序） */
  records: ResolvedRecord[];
  /** 公开研究证据与参考资料 */
  evidence: EvidenceItem[];
  /** 经审核公开的结题综合研究报告（仅 archived 且 published=true 时生效） */
  conclusion: RenderedConclusion | null;
  /** 关联的已发布综合研究文章（即使无独立 conclusion.md 也可关联） */
  conclusionLinkedArticle: ArticleMeta | null;
  /** 专题研究过程中产出的正式文章（role='research'） */
  researchArticles: ResolvedArticleRelation[];
  /** 专题启动前已有、作为前期研究材料的历史文章（role='background'） */
  backgroundArticles: ResolvedArticleRelation[];
  /** 全部已解析的有效关联文章（去重） */
  allRelatedArticles: ResolvedArticleRelation[];
  /** 加载阶段诊断信息（缺失引用、跳过未审核条目等） */
  diagnostics: string[];
}

export interface ArticleFeatureLink {
  featureId: string;
  slug: string;
  title: string;
  titleEn?: string;
  publicStatus: FeatureDisplayStatus;
  isCandidatePreview: boolean;
  role: ArticleRelationRole;
  note?: string;
}

// ────────────────────────────────────────────────────────────
// Markdown 渲染器（复用 Astro 内置 @astrojs/markdown-remark，零额外依赖）
// ────────────────────────────────────────────────────────────
let mdProcessorPromise: ReturnType<typeof createMarkdownProcessor> | null = null;

function getMarkdownProcessor() {
  if (!mdProcessorPromise) {
    mdProcessorPromise = createMarkdownProcessor({
      gfm: true,
      shikiConfig: { theme: 'github-dark' },
    });
  }
  return mdProcessorPromise;
}

async function renderMarkdown(markdown: string): Promise<string> {
  const trimmed = markdown.trim();
  if (!trimmed) return '';
  const processor = await getMarkdownProcessor();
  const rendered = await processor.render(trimmed);
  return rendered.code;
}

async function fileExists(filePath: string): Promise<boolean> {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

function resolveFeatureAssetPath(slug: string, rawPath?: string): string | null {
  if (!rawPath) return null;
  const cleaned = rawPath.trim();
  if (!cleaned) return null;
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  if (cleaned.startsWith('/')) return withBase(cleaned);
  const rel = cleaned.replace(/^\.\//, '');
  return withBase(`/features/${encodeURIComponent(slug)}/${rel}`);
}

/** 从目录中安全读取单个 Markdown 文件并分离 frontmatter 与正文 */
async function readMarkdownFile(filePath: string): Promise<{
  frontmatter: Record<string, unknown>;
  content: string;
} | null> {
  if (!(await fileExists(filePath))) return null;
  const raw = await readFile(filePath, 'utf-8');
  const parsed = parseFrontmatter(raw, { frontmatter: 'remove' });
  return {
    frontmatter: (parsed.frontmatter ?? {}) as Record<string, unknown>,
    content: parsed.content ?? '',
  };
}

function compareIsoDesc(a: string, b: string): number {
  return new Date(b).getTime() - new Date(a).getTime();
}

// ────────────────────────────────────────────────────────────
// 单专题解析器（含完整安全校验与容错）
// ────────────────────────────────────────────────────────────
async function loadSingleFeature(
  featureDir: string,
  dirName: string,
  sourceKind: 'official' | 'preview' | 'fixture',
  articlesById: Map<string, ArticleMeta>,
): Promise<FeatureDossier | null> {
  const diagnostics: string[] = [];
  const indexPath = path.join(featureDir, 'index.md');
  const indexFile = await readMarkdownFile(indexPath);
  if (!indexFile) {
    console.warn(`[features] 跳过目录 "${dirName}"：缺少 index.md`);
    return null;
  }

  // 安全闸门 1：校验公开 Schema（含拒绝内部状态 proposed / pending / initializing）
  const manifestResult = featureManifestSchema.safeParse(indexFile.frontmatter);
  if (!manifestResult.success) {
    const reasons = manifestResult.error.issues
      .map((i) => `${i.path.join('.') || 'root'}: ${i.message}`)
      .join('; ');
    console.warn(`[features] 跳过专题 "${dirName}"（Schema 校验未通过或含非法内部状态）：${reasons}`);
    return null;
  }

  const manifest = manifestResult.data;

  // 安全闸门 2：published 必须为 true，防止未审核专题进入公开产物
  if (!manifest.published) {
    console.warn(`[features] 已拦截未发布专题 "${manifest.slug}"（published !== true）`);
    return null;
  }

  // 安全闸门 3：生产官方目录严格拒绝 preview 可见性及 candidate 状态
  if (sourceKind === 'official') {
    const isPublicStatus = (PUBLIC_FEATURE_STATUSES as readonly string[]).includes(
      manifest.publicStatus,
    );
    if (manifest.visibility !== 'public' || !isPublicStatus) {
      console.warn(
        `[features] 生产模式已拦截非正式公开专题 "${manifest.slug}"（visibility=${manifest.visibility}, status=${manifest.publicStatus}）`,
      );
      return null;
    }
  }

  // 安全闸门 4：封面图文件存在性检查（缺失则回退为 null，启用优雅无图兜底）
  let coverImage: string | null = null;
  if (manifest.coverImage) {
    if (/^https?:\/\//i.test(manifest.coverImage) || manifest.coverImage.startsWith('/')) {
      coverImage = resolveFeatureAssetPath(manifest.slug, manifest.coverImage);
    } else {
      const localCover = path.join(featureDir, manifest.coverImage.replace(/^\.\//, ''));
      if (await fileExists(localCover)) {
        coverImage = resolveFeatureAssetPath(manifest.slug, manifest.coverImage);
      } else {
        diagnostics.push(`封面文件不存在，已回退至兜底视觉：${manifest.coverImage}`);
        console.warn(`[features:${manifest.slug}] 封面文件不存在：${manifest.coverImage}`);
      }
    }
  }

  // 1. 专题导读正文
  const guideHtml = await renderMarkdown(indexFile.content);

  // 2. 研究基线（baseline.md，可选）
  let baseline: RenderedBaseline | null = null;
  const baselineFile = await readMarkdownFile(path.join(featureDir, 'baseline.md'));
  if (baselineFile) {
    const parsed = featureBaselineSchema.safeParse(baselineFile.frontmatter);
    if (!parsed.success) {
      diagnostics.push(`baseline.md 校验失败，已跳过`);
      console.warn(`[features:${manifest.slug}] baseline.md 校验失败`);
    } else if (!parsed.data.published) {
      diagnostics.push(`baseline.md 未审核公开（published=false），已屏蔽`);
    } else {
      const html = await renderMarkdown(baselineFile.content);
      if (html || parsed.data.summary) {
        baseline = {
          ...parsed.data,
          html,
          markdown: baselineFile.content,
        };
      }
    }
  }

  // 3. 观点版本（perspectives/*.md，只加载 published=true，去重 ID）
  const perspectives: RenderedPerspective[] = [];
  const seenPerspectiveIds = new Set<string>();
  const perspectivesDir = path.join(featureDir, 'perspectives');
  if (await fileExists(perspectivesDir)) {
    const files = (await readdir(perspectivesDir))
      .filter((f) => f.endsWith('.md') && !f.startsWith('.'))
      .sort();
    for (const file of files) {
      const pf = await readMarkdownFile(path.join(perspectivesDir, file));
      if (!pf) continue;
      const parsed = featurePerspectiveSchema.safeParse(pf.frontmatter);
      if (!parsed.success) {
        diagnostics.push(`perspectives/${file} 校验失败，已跳过`);
        console.warn(`[features:${manifest.slug}] perspectives/${file} 校验失败`);
        continue;
      }
      if (!parsed.data.published) {
        diagnostics.push(`已拦截未公开观点版本 ${parsed.data.id}（published=false）`);
        continue;
      }
      if (seenPerspectiveIds.has(parsed.data.id)) {
        diagnostics.push(`检测到重复观点版本 ID "${parsed.data.id}"，已跳过重复文件 ${file}`);
        console.warn(`[features:${manifest.slug}] 重复观点 ID "${parsed.data.id}" (${file})`);
        continue;
      }
      seenPerspectiveIds.add(parsed.data.id);
      perspectives.push({
        ...parsed.data,
        html: await renderMarkdown(pf.content),
        markdown: pf.content,
      });
    }
  }
  perspectives.sort((a, b) => compareIsoDesc(a.publishedAt, b.publishedAt));

  // 当前观点严格引用 manifest.currentPerspectiveId（不维护重复副本）
  let currentPerspective: RenderedPerspective | null = null;
  if (manifest.currentPerspectiveId) {
    currentPerspective =
      perspectives.find((p) => p.id === manifest.currentPerspectiveId) ?? null;
    if (!currentPerspective) {
      diagnostics.push(
        `currentPerspectiveId="${manifest.currentPerspectiveId}" 未匹配到已公开观点版本，已安全降级`,
      );
      console.warn(
        `[features:${manifest.slug}] currentPerspectiveId="${manifest.currentPerspectiveId}" 无对应已公开版本`,
      );
    }
  }

  // 4. 公开研究记录（records/*.md，只加载 published=true，去重 ID）
  const records: ResolvedRecord[] = [];
  const seenRecordIds = new Set<string>();
  const recordsDir = path.join(featureDir, 'records');
  if (await fileExists(recordsDir)) {
    const files = (await readdir(recordsDir))
      .filter((f) => f.endsWith('.md') && !f.startsWith('.'))
      .sort();
    for (const file of files) {
      const rf = await readMarkdownFile(path.join(recordsDir, file));
      if (!rf) continue;
      const parsed = featureRecordSchema.safeParse(rf.frontmatter);
      if (!parsed.success) {
        diagnostics.push(`records/${file} 校验失败，已跳过`);
        console.warn(`[features:${manifest.slug}] records/${file} 校验失败`);
        continue;
      }
      if (!parsed.data.published) {
        diagnostics.push(`已拦截未审核研究记录 ${parsed.data.id}（published=false）`);
        continue;
      }
      if (seenRecordIds.has(parsed.data.id)) {
        diagnostics.push(`检测到重复研究记录 ID "${parsed.data.id}"，已跳过重复文件 ${file}`);
        console.warn(`[features:${manifest.slug}] 重复研究记录 ID "${parsed.data.id}" (${file})`);
        continue;
      }
      seenRecordIds.add(parsed.data.id);

      let relatedArticle: ArticleMeta | null = null;
      if (parsed.data.relatedArticleId) {
        relatedArticle = articlesById.get(parsed.data.relatedArticleId) ?? null;
        if (!relatedArticle) {
          diagnostics.push(
            `研究记录 ${parsed.data.id} 引用了不存在或未发布的文章 "${parsed.data.relatedArticleId}"，已安全忽略`,
          );
        }
      }

      records.push({
        ...parsed.data,
        html: await renderMarkdown(rf.content),
        markdown: rf.content,
        relatedArticle,
      });
    }
  }
  records.sort((a, b) => compareIsoDesc(a.date, b.date));

  // 5. 研究证据与参考资料（evidence.json，仅保留 published=true，去重 ID）
  const evidence: EvidenceItem[] = [];
  const evidencePath = path.join(featureDir, 'evidence.json');
  if (await fileExists(evidencePath)) {
    try {
      const rawJson = JSON.parse(await readFile(evidencePath, 'utf-8'));
      const parsed = featureEvidenceListSchema.safeParse(rawJson);
      if (!parsed.success) {
        diagnostics.push(`evidence.json 校验失败，已跳过`);
        console.warn(`[features:${manifest.slug}] evidence.json 校验失败`);
      } else {
        const seenEv = new Set<string>();
        for (const item of parsed.data) {
          if (!item.published) {
            diagnostics.push(`已拦截未公开证据条目 ${item.id}`);
            continue;
          }
          if (seenEv.has(item.id)) {
            diagnostics.push(`检测到重复证据 ID "${item.id}"，已跳过`);
            continue;
          }
          seenEv.add(item.id);
          evidence.push(item);
        }
      }
    } catch (err) {
      diagnostics.push(`evidence.json 解析错误：${String(err)}`);
      console.warn(`[features:${manifest.slug}] evidence.json JSON 解析失败`);
    }
  }

  // 6. 结题综合研究报告（严格门控：仅 archived 且 published=true 时才允许公开）
  let conclusion: RenderedConclusion | null = null;
  let conclusionLinkedArticle: ArticleMeta | null = null;

  if (manifest.publicStatus === 'archived') {
    if (manifest.conclusionArticleId) {
      conclusionLinkedArticle = articlesById.get(manifest.conclusionArticleId) ?? null;
      if (!conclusionLinkedArticle) {
        diagnostics.push(
          `conclusionArticleId="${manifest.conclusionArticleId}" 未找到已发布文章，已忽略`,
        );
      }
    }
    const conclusionFile = await readMarkdownFile(path.join(featureDir, 'conclusion.md'));
    if (conclusionFile) {
      const parsed = featureConclusionSchema.safeParse(conclusionFile.frontmatter);
      if (!parsed.success) {
        diagnostics.push(`conclusion.md 校验失败，已跳过`);
      } else if (!parsed.data.published) {
        diagnostics.push(`已拦截未审核结题报告（published=false）`);
      } else {
        const linked = parsed.data.linkedArticleId
          ? (articlesById.get(parsed.data.linkedArticleId) ?? null)
          : conclusionLinkedArticle;
        conclusion = {
          ...parsed.data,
          html: await renderMarkdown(conclusionFile.content),
          markdown: conclusionFile.content,
          linkedArticle: linked,
        };
        if (linked && !conclusionLinkedArticle) {
          conclusionLinkedArticle = linked;
        }
      }
    }
  } else {
    // 非 archived 状态（尤其是 concluding）：即便目录内存在未审核 conclusion.md，也绝不公开
    if (await fileExists(path.join(featureDir, 'conclusion.md'))) {
      diagnostics.push(
        `专题当前为 ${manifest.publicStatus} 状态，conclusion.md 在正式归档前不予公开`,
      );
    }
  }

  // 7. 普通文章关联解析（校验稳定 ID，去重，失效引用安全跳过）
  const researchArticles: ResolvedArticleRelation[] = [];
  const backgroundArticles: ResolvedArticleRelation[] = [];
  const seenArticleIds = new Set<string>();

  for (const rel of manifest.articleRelations) {
    if (seenArticleIds.has(rel.articleId)) {
      diagnostics.push(`articleRelations 中存在重复文章 ID "${rel.articleId}"，已去重`);
      continue;
    }
    const article = articlesById.get(rel.articleId);
    if (!article) {
      diagnostics.push(`关联文章 "${rel.articleId}" 不存在或尚未公开发布，已安全跳过`);
      console.warn(`[features:${manifest.slug}] 跳过失效文章引用 "${rel.articleId}"`);
      continue;
    }
    seenArticleIds.add(rel.articleId);
    const resolved: ResolvedArticleRelation = {
      article,
      role: rel.role,
      note: rel.note,
    };
    if (rel.role === 'research') {
      researchArticles.push(resolved);
    } else {
      backgroundArticles.push(resolved);
    }
  }

  researchArticles.sort((a, b) => compareIsoDesc(a.article.publishedAt, b.article.publishedAt));
  backgroundArticles.sort((a, b) => compareIsoDesc(a.article.publishedAt, b.article.publishedAt));

  return {
    manifest,
    id: manifest.id,
    slug: manifest.slug,
    title: manifest.title,
    titleEn: manifest.titleEn,
    summary: manifest.summary,
    publicStatus: manifest.publicStatus,
    visibility: sourceKind === 'preview' ? 'preview' : manifest.visibility,
    isCandidatePreview: sourceKind === 'preview' || manifest.publicStatus === 'candidate',
    startedAt: manifest.startedAt,
    lastPublicUpdateAt: manifest.lastPublicUpdateAt,
    concludedAt: manifest.concludedAt,
    coverImage,
    coverCaption: manifest.coverCaption,
    coverCredit: manifest.coverCredit,
    guideHtml,
    guideMarkdown: indexFile.content,
    baseline,
    perspectives,
    currentPerspective,
    records,
    evidence,
    conclusion,
    conclusionLinkedArticle,
    researchArticles,
    backgroundArticles,
    allRelatedArticles: [...researchArticles, ...backgroundArticles],
    diagnostics,
  };
}

// ────────────────────────────────────────────────────────────
// 全量加载入口（支持多源隔离、重复 slug/id 保护）
// ────────────────────────────────────────────────────────────
async function scanFeaturesRoot(
  rootDir: string,
  sourceKind: 'official' | 'preview' | 'fixture',
  articlesById: Map<string, ArticleMeta>,
  seenSlugs: Set<string>,
  seenIds: Set<string>,
): Promise<FeatureDossier[]> {
  if (!(await fileExists(rootDir))) return [];
  const entries = (await readdir(rootDir, { withFileTypes: true }))
    .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
    .sort((a, b) => a.name.localeCompare(b.name));

  const loaded: FeatureDossier[] = [];
  for (const entry of entries) {
    const dossier = await loadSingleFeature(
      path.join(rootDir, entry.name),
      entry.name,
      sourceKind,
      articlesById,
    );
    if (!dossier) continue;

    if (seenSlugs.has(dossier.slug)) {
      console.warn(`[features] 检测到重复专题 slug "${dossier.slug}"（目录 ${entry.name}），已跳过`);
      continue;
    }
    if (seenIds.has(dossier.id)) {
      console.warn(`[features] 检测到重复专题 id "${dossier.id}"（目录 ${entry.name}），已跳过`);
      continue;
    }

    seenSlugs.add(dossier.slug);
    seenIds.add(dossier.id);
    loaded.push(dossier);
  }
  return loaded;
}

/**
 * 获取当前构建模式下全部可公开展示的深度专题。
 * - 默认生产构建：仅加载 src/content/features/ 中已审核公开专题；
 * - 本地候选预览模式（CHAOZHI_FEATURE_PREVIEW=1）：额外加载 src/content/_features-preview/；
 * - 测试夹具模式（CHAOZHI_FEATURES_FIXTURE_DIR）：仅加载指定测试夹具目录。
 */
export async function getAllVisibleFeatures(): Promise<FeatureDossier[]> {
  const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
  const publishedArticles = await getPublishedArticles();
  const articlesById = new Map(publishedArticles.map((a) => [a.id, a]));

  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();
  const results: FeatureDossier[] = [];

  const fixtureDir = getCustomFixtureDir();
  if (fixtureDir) {
    const resolvedFixture = path.resolve(projectRoot, fixtureDir);
    results.push(
      ...(await scanFeaturesRoot(resolvedFixture, 'fixture', articlesById, seenSlugs, seenIds)),
    );
  } else {
    const officialRoot = path.join(projectRoot, 'src/content/features');
    results.push(
      ...(await scanFeaturesRoot(officialRoot, 'official', articlesById, seenSlugs, seenIds)),
    );

    if (isFeaturePreviewMode()) {
      const previewRoot = path.join(projectRoot, 'src/content/_features-preview');
      results.push(
        ...(await scanFeaturesRoot(previewRoot, 'preview', articlesById, seenSlugs, seenIds)),
      );
    }
  }

  return results.sort((a, b) => compareIsoDesc(a.lastPublicUpdateAt, b.lastPublicUpdateAt));
}

/** 获取仅限正式公开的专题（用于搜索索引等严格正式产物，绝不包含候选预览专题） */
export async function getOfficialPublicFeatures(): Promise<FeatureDossier[]> {
  const all = await getAllVisibleFeatures();
  return all.filter((f) => f.visibility === 'public' && !f.isCandidatePreview);
}

/** 按 slug 获取单个专题详情 */
export async function getFeatureBySlug(slug: string): Promise<FeatureDossier | undefined> {
  const all = await getAllVisibleFeatures();
  return all.find((f) => f.slug === slug);
}

/**
 * 反向查询：根据普通文章稳定 ID，返回其关联的全部可见专题（按 role='research' 优先）。
 * 无关联专题时返回空数组，不改变普通文章原有阅读体验。
 */
export async function getFeaturesForArticle(articleId: string): Promise<ArticleFeatureLink[]> {
  const all = await getAllVisibleFeatures();
  const links: ArticleFeatureLink[] = [];
  const seenFeatureIds = new Set<string>();

  for (const feature of all) {
    if (seenFeatureIds.has(feature.id)) continue;
    const rel = feature.allRelatedArticles.find((r) => r.article.id === articleId);
    if (!rel) continue;
    seenFeatureIds.add(feature.id);
    links.push({
      featureId: feature.id,
      slug: feature.slug,
      title: feature.title,
      titleEn: feature.titleEn,
      publicStatus: feature.publicStatus,
      isCandidatePreview: feature.isCandidatePreview,
      role: rel.role,
      note: rel.note,
    });
  }

  return links.sort((a, b) => {
    if (a.role === b.role) return 0;
    return a.role === 'research' ? -1 : 1;
  });
}

// ────────────────────────────────────────────────────────────
// 首页深度专题自动选择逻辑（严格按规范 §7.4 优先级执行并自动回退）
// ────────────────────────────────────────────────────────────
export interface HomepageFeatureSelection {
  /** 首页重点展示的主专题；无任何专题时为 null（触发零专题筹备态） */
  primary: FeatureDossier | null;
  /** 同步展示在主专题下方的其他专题索引（克制展示，不破坏视觉重心） */
  secondary: FeatureDossier[];
  /** 全部可见专题总数 */
  totalCount: number;
}

export function selectHomepageFeatures(
  features: FeatureDossier[],
  pinnedSlug: string | null = HOMEPAGE_PINNED_FEATURE_SLUG,
): HomepageFeatureSelection {
  if (features.length === 0) {
    return { primary: null, secondary: [], totalCount: 0 };
  }

  const byUpdateDesc = (list: FeatureDossier[]) =>
    [...list].sort((a, b) => compareIsoDesc(a.lastPublicUpdateAt, b.lastPublicUpdateAt));

  const active = byUpdateDesc(features.filter((f) => f.publicStatus === 'active'));
  const concluding = byUpdateDesc(features.filter((f) => f.publicStatus === 'concluding'));
  const paused = byUpdateDesc(features.filter((f) => f.publicStatus === 'paused'));
  const archived = [...features.filter((f) => f.publicStatus === 'archived')].sort((a, b) =>
    compareIsoDesc(a.concludedAt ?? a.lastPublicUpdateAt, b.concludedAt ?? b.lastPublicUpdateAt),
  );
  const candidates = byUpdateDesc(features.filter((f) => f.publicStatus === 'candidate'));

  // 1. 优先检查有效且已公开的人工指定重点专题（环境变量/配置指定 slug 或 manifest.featured）
  let primary: FeatureDossier | null = null;
  if (pinnedSlug) {
    const pinned = features.find((f) => f.slug === pinnedSlug);
    if (pinned) {
      primary = pinned;
    } else {
      console.warn(`[features] 指定首页重点专题 slug="${pinnedSlug}" 不存在或未公开，已自动回退`);
    }
  }
  if (!primary) {
    const manifestFeatured = byUpdateDesc(
      features.filter(
        (f) =>
          f.manifest.featured === true &&
          (f.publicStatus === 'active' ||
            f.publicStatus === 'concluding' ||
            f.publicStatus === 'candidate'),
      ),
    );
    if (manifestFeatured.length > 0) {
      primary = manifestFeatured[0];
    }
  }

  // 2. 正在研究的专题（按最近一次公开研究成果更新时间倒序）
  if (!primary && active.length > 0) primary = active[0];
  // 3. 正在结题的公开专题
  if (!primary && concluding.length > 0) primary = concluding[0];
  // 4. 最近完成并归档的专题
  if (!primary && archived.length > 0) primary = archived[0];
  // 5. 暂停中的公开专题（若有）
  if (!primary && paused.length > 0) primary = paused[0];
  // 6. 本地预览模式下的候选研究方向
  if (!primary && candidates.length > 0) primary = candidates[0];

  // 次级索引：优先展示其余正在研究的专题，其次候选/结题专题，最多 3 条保持克制
  const secondaryPool = [...active, ...candidates, ...concluding].filter(
    (f) => f.id !== primary?.id,
  );
  const secondary = secondaryPool.slice(0, 3);

  return {
    primary,
    secondary,
    totalCount: features.length,
  };
}

/** 专题索引页按阶段分组（保证各状态语义严谨分离） */
export function groupFeaturesForIndex(features: FeatureDossier[]) {
  const byUpdateDesc = (list: FeatureDossier[]) =>
    [...list].sort((a, b) => compareIsoDesc(a.lastPublicUpdateAt, b.lastPublicUpdateAt));

  return {
    active: byUpdateDesc(features.filter((f) => f.publicStatus === 'active')),
    candidates: byUpdateDesc(features.filter((f) => f.publicStatus === 'candidate')),
    concludingOrPaused: byUpdateDesc(
      features.filter((f) => f.publicStatus === 'concluding' || f.publicStatus === 'paused'),
    ),
    archived: [...features.filter((f) => f.publicStatus === 'archived')].sort((a, b) =>
      compareIsoDesc(a.concludedAt ?? a.lastPublicUpdateAt, b.concludedAt ?? b.lastPublicUpdateAt),
    ),
  };
}
