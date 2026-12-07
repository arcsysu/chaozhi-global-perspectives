/**
 * 超智全球视野 V4 — 文章详情页元数据与相关阅读工具 (article-meta.ts)
 *
 * 迁移自 V2 Academic Modernism (src/utils/domains.ts) 的文章内页辅助函数，
 * 与 V1 首页编排模块 (src/utils/editorial.ts) 保持完全解耦；
 * 领域路径精准对齐 V1 真实频道路由（/sections/hpc/、/sections/ai/、/sections/science/）。
 */

import {
  flattenTags,
  type ArticleMeta,
  type CategorizedTags,
} from './articles';

export type ArticleDomainKey = 'hpc' | 'ai' | 'science';

export interface ArticleDomainInfo {
  key: ArticleDomainKey;
  code: string;
  zh: string;
  en: string;
  path: string;
}

export const ARTICLE_DOMAINS: Record<ArticleDomainKey, ArticleDomainInfo> = {
  hpc: {
    key: 'hpc',
    code: '01 / HPC',
    zh: '高性能计算',
    en: 'HIGH-PERFORMANCE COMPUTING',
    path: '/sections/hpc/',
  },
  ai: {
    key: 'ai',
    code: '02 / AI',
    zh: '人工智能与科学智能',
    en: 'AI FOR SCIENCE & AGENTS',
    path: '/sections/ai/',
  },
  science: {
    key: 'science',
    code: '03 / SCIENCE',
    zh: '科学探索与计算发现',
    en: 'COMPUTATIONAL SCIENCE & DISCOVERY',
    path: '/sections/science/',
  },
};

/** 判定文章归属的全部领域（可多选，用于相关阅读重合度计算） */
export function getArticleDomains(
  article: Pick<ArticleMeta, 'title' | 'summary' | 'tags'>,
): ArticleDomainKey[] {
  const domains: ArticleDomainKey[] = [];
  const combined = `${article.title} ${article.summary} ${flattenTags(article.tags).join(' ')}`;

  const hasSupercomputer = (article.tags.实施主体?.超级计算机?.length ?? 0) > 0;
  const hasScienceAgent = (article.tags.科学智能体?.length ?? 0) > 0;
  const hasScienceField = (article.tags.科学领域?.length ?? 0) > 0;

  if (
    hasSupercomputer ||
    /超算|HPC|百亿亿次|超级计算|TOP500|集群|算力|Frontier|Aurora|El Capitan|Horizon|RIKYU|Kitsune|Riker|Doudna|LUMI|Lux|MUSICA|汉江/.test(
      combined,
    )
  ) {
    domains.push('hpc');
  }

  if (
    hasScienceAgent ||
    /\bAI\b|人工智能|智能体|\bAgent\b|机器学习|深度学习|神经网络|基础模型|大模型|自主实验|AI工厂|AI平台|AI推理|推理服务|Nemotron|Gemini|ElMerFold|OpenFold|Lila Sciences/i.test(
      combined,
    )
  ) {
    domains.push('ai');
  }

  if (
    hasScienceField ||
    /聚变|太阳|耀斑|银河|超新星|宇宙|中微子|粒子|蛋白质|固氮酶|材料|量子|气候|结冰|气动|电子|流体|物理|等离子体/.test(
      combined,
    )
  ) {
    domains.push('science');
  }

  if (domains.length === 0) {
    domains.push('science');
  }

  return domains;
}

/** 确定文章主显示领域（用于文章刊头面包屑，链接至 V1 /sections/* 真实频道） */
export function getPrimaryArticleDomain(
  article: Pick<ArticleMeta, 'title' | 'summary' | 'tags'>,
): ArticleDomainInfo {
  const hasAgent = (article.tags.科学智能体?.length ?? 0) > 0;
  const hasField = (article.tags.科学领域?.length ?? 0) > 0;
  const hasSuper = (article.tags.实施主体?.超级计算机?.length ?? 0) > 0;

  if (hasAgent && !hasField) return ARTICLE_DOMAINS.ai;
  if (hasField) {
    if (hasAgent || /AI|智能体|机器学习/.test(article.title)) return ARTICLE_DOMAINS.ai;
    return ARTICLE_DOMAINS.science;
  }
  if (hasSuper) return ARTICLE_DOMAINS.hpc;
  const list = getArticleDomains(article);
  return ARTICLE_DOMAINS[list[0]];
}

/** 提取真实机构与超算系统落款（用于文章右侧元数据档案栏） */
export function getInstitutionCredit(tags: CategorizedTags, max = 3): string {
  const items: string[] = [];
  const add = (list?: string[]) => {
    for (const raw of list ?? []) {
      const clean = raw.replace(/（[^）]+）/g, '').trim();
      if (clean && !items.includes(clean)) items.push(clean);
      if (items.length >= max) return;
    }
  };
  add(tags.实施主体?.研究机构);
  if (items.length < max) add(tags.实施主体?.超级计算机);
  if (items.length < max) add(tags.实施主体?.高校);
  if (items.length < max) add(tags.实施主体?.企业);
  if (items.length < max) add(tags.实施主体?.政府机构);
  return items.join(' · ');
}

/** 格式化 ISO 时间为学术等宽日期 YYYY.MM.DD */
export function formatDateDot(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

/** 估算文章预计阅读时长（中文 420 字/分钟 + 英文 220 词/分钟） */
export function estimateReadingMinutes(markdown: string): number {
  if (!markdown) return 2;
  const plain = markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[#>*_`|~-]/g, ' ');
  const cjk = (plain.match(/[\u4e00-\u9fff]/g) ?? []).length;
  const words = (plain.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) ?? []).length;
  const mins = Math.round(cjk / 420 + words / 220);
  return Math.max(2, mins);
}

/**
 * 标签匹配归一化辅助函数（仅用于相关性计算，绝不改写原始展示标签）：
 * 1. 去除末尾括号国家/地区标注（如「戈登贝尔奖（美国）」与「戈登贝尔奖」归一为同一项目核）；
 * 2. 对已核实的历史命名变体（如「创世纪计划 Genesis Mission」与「创世纪计划」）和紧耦合学科同义词
 *    （如「核聚变」↔「聚变」、「材料模拟」↔「材料科学」）做有限语义对齐。
 */
const DOMAIN_CANONICAL_MAP: Record<string, string> = {
  核聚变: '聚变',
  聚变: '聚变',
  材料模拟: '材料科学',
  材料科学: '材料科学',
  蛋白质结构: '生物医药',
  生物医药: '生物医药',
  天气预报: '气候预测',
  气候预测: '气候预测',
};

const PROJECT_CANONICAL_MAP: Record<string, string> = {
  '创世纪计划 genesis mission': '创世纪计划',
  创世纪计划: '创世纪计划',
};

const INSTITUTION_CANONICAL_MAP: Record<string, string> = {
  '阿贡国家实验室 anl': '阿贡国家实验室',
  '阿贡国家实验室 argonne': '阿贡国家实验室',
};

function normalizeTagCore(raw: string): string {
  return raw
    .replace(/（[^）]+）|\([^)]+\)/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function normalizeProjectKey(raw: string): string {
  const core = normalizeTagCore(raw);
  return PROJECT_CANONICAL_MAP[core] ?? core;
}

function normalizeDomainKey(raw: string): string {
  const core = normalizeTagCore(raw);
  return DOMAIN_CANONICAL_MAP[core] ?? core;
}

function normalizeInstitutionKey(raw: string): string {
  const core = normalizeTagCore(raw);
  return INSTITUTION_CANONICAL_MAP[core] ?? core;
}

export interface RelatedArticleOptions {
  /** 与当前文章同属一个正式公开深度专题的其他文章 ID 集合（仅限正式公开专题） */
  sharedOfficialFeatureArticleIds?: Set<string>;
  /** 最多返回条数，默认 3 */
  count?: number;
  /** 最低相关性门槛（低于此值绝不强行填充无关文章） */
  minScore?: number;
}

export interface ScoredRelatedArticle {
  article: ArticleMeta;
  score: number;
  reasons: string[];
}

/**
 * 相关观察延伸推荐算法（纯前端静态计算，语义加权 + 严格最低相关性门槛）：
 * - 权重设计：
 *   1. 同属一个正式公开深度专题：+10
 *   2. 共同具体项目跟踪（项目核归一）：+9
 *   3. 共同科学智能体/工具平台：+8
 *   4. 共同具体科学领域（有限紧耦合学科对齐）：+7
 *   5. 共同超级计算机系统：+4
 *   6. 共同研究机构/高校（单篇上限 +6）：+3
 *   7. 共同企业/政府机构/学会（辅助信号，单篇上限 +3，不能单独达标）：+1.5
 * - 严禁仅因同属 HPC / AI / Science 宽泛大类而强行推荐；
 * - 最低门槛 minScore = 5；不足 3 篇时仅返回真正相关篇数（0–3 篇），绝不凑数。
 */
export function getRelatedArticlesDetailed(
  current: ArticleMeta,
  allArticles: ArticleMeta[],
  options: RelatedArticleOptions = {},
): ScoredRelatedArticle[] {
  const {
    sharedOfficialFeatureArticleIds = new Set<string>(),
    count = 3,
    minScore = 5,
  } = options;

  const curProjects = new Set((current.tags.项目跟踪 ?? []).map(normalizeProjectKey));
  const curAgents = new Set((current.tags.科学智能体 ?? []).map(normalizeTagCore));
  const curFields = new Set((current.tags.科学领域 ?? []).map(normalizeDomainKey));
  const curSupers = new Set((current.tags.实施主体?.超级计算机 ?? []).map(normalizeTagCore));
  const curResearchInsts = new Set(
    [
      ...(current.tags.实施主体?.研究机构 ?? []),
      ...(current.tags.实施主体?.高校 ?? []),
    ].map(normalizeInstitutionKey),
  );
  const curAuxOrgs = new Set(
    [
      ...(current.tags.实施主体?.企业 ?? []),
      ...(current.tags.实施主体?.政府机构 ?? []),
      ...(current.tags.实施主体?.学会 ?? []),
    ].map(normalizeTagCore),
  );

  const scored: ScoredRelatedArticle[] = [];

  for (const candidate of allArticles) {
    if (candidate.id === current.id) continue;

    let score = 0;
    const reasons: string[] = [];

    if (sharedOfficialFeatureArticleIds.has(candidate.id)) {
      score += 10;
      reasons.push('同属正式深度专题');
    }

    const matchedProjects = new Set<string>();
    for (const raw of candidate.tags.项目跟踪 ?? []) {
      const k = normalizeProjectKey(raw);
      if (k && curProjects.has(k) && !matchedProjects.has(k)) {
        matchedProjects.add(k);
        score += 9;
        reasons.push(`项目:${raw}`);
      }
    }

    const matchedAgents = new Set<string>();
    for (const raw of candidate.tags.科学智能体 ?? []) {
      const k = normalizeTagCore(raw);
      if (k && curAgents.has(k) && !matchedAgents.has(k)) {
        matchedAgents.add(k);
        score += 8;
        reasons.push(`智能体:${raw}`);
      }
    }

    const matchedFields = new Set<string>();
    for (const raw of candidate.tags.科学领域 ?? []) {
      const k = normalizeDomainKey(raw);
      if (k && curFields.has(k) && !matchedFields.has(k)) {
        matchedFields.add(k);
        score += 7;
        reasons.push(`领域:${raw}`);
      }
    }

    const matchedSupers = new Set<string>();
    for (const raw of candidate.tags.实施主体?.超级计算机 ?? []) {
      const k = normalizeTagCore(raw);
      if (k && curSupers.has(k) && !matchedSupers.has(k)) {
        matchedSupers.add(k);
        score += 4;
        reasons.push(`超算:${raw}`);
      }
    }

    let instScore = 0;
    const matchedInsts = new Set<string>();
    for (const raw of [
      ...(candidate.tags.实施主体?.研究机构 ?? []),
      ...(candidate.tags.实施主体?.高校 ?? []),
    ]) {
      const k = normalizeInstitutionKey(raw);
      if (k && curResearchInsts.has(k) && !matchedInsts.has(k)) {
        matchedInsts.add(k);
        if (instScore < 6) {
          instScore += 3;
          reasons.push(`机构:${raw}`);
        }
      }
    }
    score += instScore;

    let auxScore = 0;
    const matchedAux = new Set<string>();
    for (const raw of [
      ...(candidate.tags.实施主体?.企业 ?? []),
      ...(candidate.tags.实施主体?.政府机构 ?? []),
      ...(candidate.tags.实施主体?.学会 ?? []),
    ]) {
      const k = normalizeTagCore(raw);
      if (k && curAuxOrgs.has(k) && !matchedAux.has(k)) {
        matchedAux.add(k);
        if (auxScore < 3) {
          auxScore += 1.5;
          reasons.push(`关联主体:${raw}`);
        }
      }
    }
    score += auxScore;

    if (score >= minScore) {
      scored.push({ article: candidate, score, reasons });
    }
  }

  return scored
    .sort(
      (a, b) =>
        b.score - a.score ||
        (a.article.publishedAt < b.article.publishedAt ? 1 : -1),
    )
    .slice(0, count);
}

/** 相关阅读推荐（仅返回真正具有内容相关性的 0–3 篇文章） */
export function getRelatedArticles(
  current: ArticleMeta,
  allArticles: ArticleMeta[],
  countOrOptions: number | RelatedArticleOptions = 3,
): ArticleMeta[] {
  const opts: RelatedArticleOptions =
    typeof countOrOptions === 'number' ? { count: countOrOptions } : countOrOptions;
  return getRelatedArticlesDetailed(current, allArticles, opts).map((x) => x.article);
}
