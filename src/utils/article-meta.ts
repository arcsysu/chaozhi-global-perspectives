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

/** 相关阅读推荐（依据共同标签与领域重合度，零虚构数据） */
export function getRelatedArticles(
  current: ArticleMeta,
  allArticles: ArticleMeta[],
  count = 3,
): ArticleMeta[] {
  const curFields = new Set(current.tags.科学领域 ?? []);
  const curAgents = new Set(current.tags.科学智能体 ?? []);
  const curProjects = new Set(current.tags.项目跟踪 ?? []);
  const curSupers = new Set(current.tags.实施主体?.超级计算机 ?? []);
  const curInsts = new Set([
    ...(current.tags.实施主体?.研究机构 ?? []),
    ...(current.tags.实施主体?.高校 ?? []),
    ...(current.tags.实施主体?.企业 ?? []),
  ]);
  const currentPrimary = getPrimaryArticleDomain(current).key;
  const currentDomains = new Set(getArticleDomains(current));

  return allArticles
    .filter((a) => a.id !== current.id)
    .map((a) => {
      let score = 0;
      for (const t of a.tags.科学领域 ?? []) if (curFields.has(t)) score += 6;
      for (const t of a.tags.科学智能体 ?? []) if (curAgents.has(t)) score += 5;
      for (const t of a.tags.项目跟踪 ?? []) if (curProjects.has(t)) score += 4;
      for (const t of a.tags.实施主体?.超级计算机 ?? []) if (curSupers.has(t)) score += 3;
      for (const t of [
        ...(a.tags.实施主体?.研究机构 ?? []),
        ...(a.tags.实施主体?.高校 ?? []),
        ...(a.tags.实施主体?.企业 ?? []),
      ]) {
        if (curInsts.has(t)) score += 2;
      }
      if (getPrimaryArticleDomain(a).key === currentPrimary) score += 2.5;
      for (const d of getArticleDomains(a)) if (currentDomains.has(d)) score += 1;
      return { article: a, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        (a.article.publishedAt < b.article.publishedAt ? 1 : -1),
    )
    .slice(0, count)
    .map((x) => x.article);
}
