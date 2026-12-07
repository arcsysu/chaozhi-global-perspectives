/**
 * 超智全球视野 — 首页内容策展配置加载与校验引擎 (editorial-config.ts)
 *
 * 统一静态数据契约：src/data/editorial.json
 * 未来由 Publisher 管理员后台生成、Bot 同步至网站仓库；Astro 构建期静态读取，零运行时后端依赖。
 *
 * 三大策展栏目完全独立运作：
 * 1. coverStory（封面故事）：auto（最新正式发布文章）| manual（人工固定指定，新文章发布不自动覆盖）
 * 2. editorsPicks（编辑精选，上限 4 条）：
 *    - manual：严格按管理员指定的有效文章及顺序展示，不强制补齐至 4 条；
 *    - auto + 已完成策展（articleIds 非空，或显式 curated: true）：严格按有效列表展示，不强制补齐至 4 条；
 *    - auto + 尚未初始化自动策展（articleIds 为空且 curated 未设为 true）：保留初次上线临时兼容回退（compat-fallback）。
 * 3. featuredTopic（首页重点专题）：auto（沿用 T1 优先级自动回退）| manual（人工指定有效公开专题）
 *
 * 严格区分「配置结构错误」与「普通引用失效」：
 * - 结构错误（文件缺失/空文件/非法 JSON/Schema 校验失败）：记录 [STRUCTURAL] 诊断并回退为全自动默认配置；
 * - 引用失效（文章不存在/草稿/撤回/候选专题误入生产/重复引用）：记录 [REF] 诊断并安全降级当前栏目，绝不阻断全站构建。
 */

import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'astro/zod';
import type { MergedArticleMeta } from './articles';
import {
  COVER_STORY_FIG_CAPTIONS,
  EDITORS_PICKS_PREFERRED_IDS,
  getArticleRubric,
} from './editorial';
import {
  selectHomepageFeatures,
  isFeaturePreviewMode,
  type FeatureDossier,
  type HomepageFeatureSelection,
} from './features';

export const EDITORIAL_PICKS_LIMIT = 4;

export const curationModeSchema = z.enum(['auto', 'manual']);
export type CurationMode = z.infer<typeof curationModeSchema>;

export const editorialConfigSchema = z.object({
  schemaVersion: z.literal(1),
  version: z.number().int().min(1).default(1),
  updatedAt: z.string().optional(),
  coverStory: z
    .object({
      mode: curationModeSchema.default('auto'),
      articleId: z.string().min(1).nullable().default(null),
    })
    .default({ mode: 'auto', articleId: null }),
  editorsPicks: z
    .object({
      mode: curationModeSchema.default('auto'),
      articleIds: z.array(z.string().min(1)).default([]),
      /**
       * 可选向后兼容字段，用于明确区分「auto 模式下尚未初始化自动策展」与
       * 「Bot 已完成策展但有效列表为空（curated: true, articleIds: []）」：
       * - mode="manual" 始终视为已完成人工策展，绝不用未策展文章补齐；
       * - mode="auto" 且 articleIds 非空，或 curated===true 时视为已完成自动策展，绝不补齐至 4 篇；
       * - mode="auto" 且 articleIds 为空且 curated!==true 时，视为尚未初始化自动策展，启用临时兼容回退。
       */
      curated: z.boolean().optional(),
    })
    .default({ mode: 'auto', articleIds: [] }),
  featuredTopic: z
    .object({
      mode: curationModeSchema.default('auto'),
      topicId: z.string().min(1).nullable().default(null),
    })
    .default({ mode: 'auto', topicId: null }),
});

export type EditorialConfig = z.infer<typeof editorialConfigSchema>;

export const DEFAULT_EDITORIAL_CONFIG: EditorialConfig = {
  schemaVersion: 1,
  version: 1,
  coverStory: { mode: 'auto', articleId: null },
  editorsPicks: { mode: 'auto', articleIds: [] },
  featuredTopic: { mode: 'auto', topicId: null },
};

export interface LoadedEditorialConfig {
  config: EditorialConfig;
  source: 'file' | 'default-fallback';
  diagnostics: string[];
}

export async function loadEditorialConfig(): Promise<LoadedEditorialConfig> {
  const diagnostics: string[] = [];
  const projectRoot = fileURLToPath(new URL('../../', import.meta.url));
  const overridePath = process.env.CHAOZHI_EDITORIAL_CONFIG_PATH?.trim();
  const configPath = overridePath
    ? path.resolve(projectRoot, overridePath)
    : path.join(projectRoot, 'src/data/editorial.json');

  let rawText: string;
  try {
    rawText = await readFile(configPath, 'utf-8');
  } catch {
    const msg = `[editorial-config][STRUCTURAL] 策展配置文件不存在 (${path.relative(projectRoot, configPath)})，已回退至全自动默认配置`;
    console.warn(msg);
    diagnostics.push(msg);
    return { config: DEFAULT_EDITORIAL_CONFIG, source: 'default-fallback', diagnostics };
  }

  if (!rawText.trim()) {
    const msg = `[editorial-config][STRUCTURAL] 策展配置文件为空，已回退至全自动默认配置`;
    console.warn(msg);
    diagnostics.push(msg);
    return { config: DEFAULT_EDITORIAL_CONFIG, source: 'default-fallback', diagnostics };
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch (err) {
    const msg = `[editorial-config][STRUCTURAL] 策展配置 JSON 解析失败 (${String(err)})，已回退至全自动默认配置`;
    console.warn(msg);
    diagnostics.push(msg);
    return { config: DEFAULT_EDITORIAL_CONFIG, source: 'default-fallback', diagnostics };
  }

  const result = editorialConfigSchema.safeParse(parsedJson);
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `${i.path.join('.') || 'root'}: ${i.message}`)
      .join('; ');
    const msg = `[editorial-config][STRUCTURAL] 策展配置 Schema 校验失败 (${issues})，已回退至全自动默认配置`;
    console.warn(msg);
    diagnostics.push(msg);
    return { config: DEFAULT_EDITORIAL_CONFIG, source: 'default-fallback', diagnostics };
  }

  return { config: result.data, source: 'file', diagnostics };
}

export interface ResolvedHomepageCuration {
  config: EditorialConfig;
  coverStory: MergedArticleMeta | null;
  coverCaption: string;
  coverSource: 'manual' | 'auto' | 'manual-fallback-auto';
  editorsPicks: MergedArticleMeta[];
  picksSource: 'manual' | 'auto-curated' | 'compat-fallback';
  featureSelection: HomepageFeatureSelection;
  featuredTopicSource: 'manual' | 'auto' | 'manual-fallback-auto';
  diagnostics: string[];
}

/**
 * 解析首页全部三大策展栏目（封面故事、编辑精选、首页重点专题），
 * 三个栏目的 auto / manual 模式彼此独立，绝不互相干扰。
 */
export async function resolveHomepageCuration(
  articles: MergedArticleMeta[],
  visibleFeatures: FeatureDossier[],
): Promise<ResolvedHomepageCuration> {
  const loaded = await loadEditorialConfig();
  const { config } = loaded;
  const diagnostics = [...loaded.diagnostics];

  // 仅允许正式已发布文章参与策展（过滤掉本地 demo）
  const officialArticles = articles.filter((a) => !a.isDemo);
  const pool = officialArticles.length > 0 ? officialArticles : articles;
  const byId = new Map(pool.map((a) => [a.id, a]));

  // ── 1. 封面故事（Cover Story） ──
  let coverStory: MergedArticleMeta | null = null;
  let coverSource: ResolvedHomepageCuration['coverSource'] = 'auto';

  if (pool.length > 0) {
    if (config.coverStory.mode === 'manual') {
      const targetId = config.coverStory.articleId;
      if (targetId && byId.has(targetId)) {
        coverStory = byId.get(targetId)!;
        coverSource = 'manual';
      } else {
        const msg = `[editorial-config][REF] 封面故事人工指定 articleId="${targetId ?? 'null'}" 无效、未发布或已撤回，已回退至自动模式（最新正式文章）`;
        console.warn(msg);
        diagnostics.push(msg);
        coverStory = pool[0];
        coverSource = 'manual-fallback-auto';
      }
    } else {
      // 自动模式：默认展示最近正式发布的文章
      coverStory = pool[0];
      coverSource = 'auto';
    }
  }

  const coverCaption = coverStory
    ? (COVER_STORY_FIG_CAPTIONS[coverStory.id] ??
      `FIG. 01 — ${getArticleRubric(coverStory.tags)} · 前沿计算与科学观察`)
    : '';

  // ── 2. 编辑精选（Editors' Picks，上限 4 篇，严格保序，绝不按日期重排） ──
  // 语义边界：
  // - 人工指定模式（manual）：严格按管理员指定的有效文章及顺序展示，绝不使用未策展最新文章补齐；
  // - 自动模式且已完成策展（curated === true 或 articleIds.length > 0 且 curated !== false）：
  //   严格按 Bot 提供的有效列表展示（0–4 篇），跳过失效/与封面重复项，绝不强行补齐至 4 篇；
  // - 自动模式且尚未初始化自动策展（articleIds 为空且 curated !== true）：
  //   保留初次上线临时兼容回退（compat-fallback），避免自动策展尚未接入前首屏空缺。
  const picks: MergedArticleMeta[] = [];
  const usedIds = new Set<string>(coverStory ? [coverStory.id] : []);
  let picksSource: ResolvedHomepageCuration['picksSource'] = 'compat-fallback';

  const configuredPickIds = config.editorsPicks.articleIds ?? [];
  const isManualPicks = config.editorsPicks.mode === 'manual';
  const isAutoCurated =
    config.editorsPicks.mode === 'auto' &&
    (config.editorsPicks.curated === true ||
      (configuredPickIds.length > 0 && config.editorsPicks.curated !== false));

  if (isManualPicks || isAutoCurated) {
    picksSource = isManualPicks ? 'manual' : 'auto-curated';
    const seenConfig = new Set<string>();

    for (const rawId of configuredPickIds) {
      if (picks.length >= EDITORIAL_PICKS_LIMIT) {
        diagnostics.push(
          `[editorial-config][REF] 编辑精选超过上限 ${EDITORIAL_PICKS_LIMIT} 条，已截断多余条目 "${rawId}"`,
        );
        break;
      }
      if (seenConfig.has(rawId)) {
        diagnostics.push(`[editorial-config][REF] 编辑精选存在重复引用 "${rawId}"，已自动去重`);
        continue;
      }
      seenConfig.add(rawId);

      if (coverStory && rawId === coverStory.id) {
        diagnostics.push(
          `[editorial-config][REF] 编辑精选 "${rawId}" 与当前封面故事重复，已自动跳过避免首屏重复展示`,
        );
        continue;
      }

      const found = byId.get(rawId);
      if (!found) {
        const msg = `[editorial-config][REF] 编辑精选引用 "${rawId}" 不存在或未发布，已安全跳过`;
        console.warn(msg);
        diagnostics.push(msg);
        continue;
      }

      picks.push(found);
      usedIds.add(found.id);
    }

    if (picks.length === 0 && configuredPickIds.length > 0) {
      diagnostics.push(
        `[editorial-config][REF] 编辑精选正式策展列表中无可用有效条目（均失效或与封面故事重复），按规范不自动补齐未策展文章`,
      );
    }
  } else {
    // 仅限「auto 模式且尚未初始化自动策展」时启用临时兼容回退（最多 4 篇）
    picksSource = 'compat-fallback';
    for (const fallbackId of EDITORS_PICKS_PREFERRED_IDS) {
      if (picks.length >= EDITORIAL_PICKS_LIMIT) break;
      const found = byId.get(fallbackId);
      if (found && !usedIds.has(found.id)) {
        picks.push(found);
        usedIds.add(found.id);
      }
    }
    for (const article of pool) {
      if (picks.length >= EDITORIAL_PICKS_LIMIT) break;
      if (!usedIds.has(article.id)) {
        picks.push(article);
        usedIds.add(article.id);
      }
    }
  }

  // ── 3. 首页重点专题（Featured Topic） ──
  let featureSelection: HomepageFeatureSelection;
  let featuredTopicSource: ResolvedHomepageCuration['featuredTopicSource'] = 'auto';

  if (config.featuredTopic.mode === 'manual') {
    const target = config.featuredTopic.topicId;
    const allowPreview = isFeaturePreviewMode();
    const matched = target
      ? visibleFeatures.find(
          (f) =>
            (f.id === target || f.slug === target) &&
            (allowPreview || (f.visibility === 'public' && !f.isCandidatePreview)),
        )
      : undefined;

    if (matched) {
      featureSelection = selectHomepageFeatures(visibleFeatures, matched.slug);
      featuredTopicSource = 'manual';
    } else {
      const msg = `[editorial-config][REF] 首页重点专题人工指定 topicId="${target ?? 'null'}" 不存在、未公开或属于不可在生产公开的候选专题，已回退至自动模式`;
      console.warn(msg);
      diagnostics.push(msg);
      featureSelection = selectHomepageFeatures(visibleFeatures, null);
      featuredTopicSource = 'manual-fallback-auto';
    }
  } else {
    featureSelection = selectHomepageFeatures(visibleFeatures, null);
    featuredTopicSource = 'auto';
  }

  return {
    config,
    coverStory,
    coverCaption,
    coverSource,
    editorsPicks: picks.slice(0, EDITORIAL_PICKS_LIMIT),
    picksSource,
    featureSelection,
    featuredTopicSource,
    diagnostics,
  };
}
