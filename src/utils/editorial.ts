/**
 * 超智全球视野 — 前端编辑编排配置 (editorial.ts)
 *
 * 独立于文章 Frontmatter 与 Content Collections Schema 的前端视觉编排层：
 * - 封面故事（Cover Story）精选与自动回退
 * - 编辑精选（Editors' Picks）精选与自动回退
 * - 深度专题（In Focus）真实文章合集编排与自动回退
 * - 领域频道（高性能计算 / 人工智能 / 科学探索）筛选规则
 * - 栏目小标（Rubric）与日期格式化工具
 *
 * 所有编排项均引用真实已发布文章；若配置 ID 不存在，自动回退到最新真实文章。
 */

import {
  flattenTags,
  type CategorizedTags,
  type MergedArticleMeta,
} from './articles';

export interface SectionDefinition {
  slug: 'hpc' | 'ai' | 'science';
  code: string;
  name: string;
  nameEn: string;
  kicker: string;
  description: string;
  match: (article: MergedArticleMeta) => boolean;
}

/**
 * 封面故事精选图注映射（用于首页封面图下方出版物图注，不干预封面选篇逻辑；
 * 封面故事选篇由 src/data/editorial.json + src/utils/editorial-config.ts 统一控制）
 */
export const COVER_STORY_FIG_CAPTIONS: Record<string, string> = {
  'ncar-derecho-muram-sunspot-collision-flares':
    'FIG. 01 — MURaM 辐射磁流体力学模拟：双太阳黑子碰撞触发日冕强耀斑的多波段极紫外合成视图',
  'aurora-frontier-fusion-blanket-exascale':
    'FIG. 01 — 百亿亿次磁流体力学工程尺度模拟：液态铅锂聚变包层湍流速度场可视化',
  'boeing-frontier-icing-high-lift-cfd':
    'FIG. 01 — 高分辨率计算流体力学模拟：结冰机翼与高升力构型的边界层湍流演化',
};

/**
 * 编辑精选临时兼容回退 ID 列表（仅当 src/data/editorial.json 的 editorsPicks 处于
 * auto 模式且尚未初始化自动策展——即 articleIds 为空且 curated 未设为 true——时启用；
 * 正式策展列表启用后不再以此列表补齐至 4 篇）
 */
export const EDITORS_PICKS_PREFERRED_IDS = [
  'el-capitan-elmerfold-protein-structures',
  'aurora-frontier-fusion-blanket-exascale',
  'gemini-agents-verified-quantum-algorithms',
  'alcf-aurora-sbnd-first-physics',
];

/**
 * 三大领域频道定义（严格基于现有四类标签体系与真实文章关键词）
 */
export const EDITORIAL_SECTIONS: SectionDefinition[] = [
  {
    slug: 'hpc',
    code: 'DESK 01',
    name: '高性能计算',
    nameEn: 'High-Performance Computing',
    kicker: 'SUPERCOMPUTING & ARCHITECTURE',
    description:
      '追踪全球百亿亿次超级计算机、领导级计算设施、异构计算架构与国家算力基础设施的演进脉络。',
    match: (article) => {
      const supercomputers = article.tags.实施主体?.超级计算机 ?? [];
      if (supercomputers.length > 0) return true;
      const flat = flattenTags(article.tags).join(' ');
      return /超算|HPC|TOP500|戈登贝尔|LCCF|EuroHPC|ACCESS|算力/i.test(
        `${flat} ${article.title}`,
      );
    },
  },
  {
    slug: 'ai',
    code: 'DESK 02',
    name: '人工智能',
    nameEn: 'Artificial Intelligence & Agents',
    kicker: 'AI FOR SCIENCE & SCIENTIFIC AGENTS',
    description:
      '关注科学基础模型、自主科研智能体、AI 推理基础设施以及机器学习加速科学发现的前沿方法。',
    match: (article) => {
      const agents = article.tags.科学智能体 ?? [];
      if (agents.length > 0) return true;
      const flat = flattenTags(article.tags).join(' ');
      return /AI|智能体|模型|OpenFold|Gemini|Nemotron|Sagebrush|创世纪|AGIS|ARiSE|推理/i.test(
        `${flat} ${article.title} ${article.summary}`,
      );
    },
  },
  {
    slug: 'science',
    code: 'DESK 03',
    name: '科学探索',
    nameEn: 'Scientific Discovery',
    kicker: 'PHYSICS · BIOLOGY · MATERIALS · ASTROPHYSICS',
    description:
      '聚焦天体物理、核聚变、粒子物理、生物医药、材料模拟与流体力学等由计算驱动的前沿科学突破。',
    match: (article) => {
      const domains = article.tags.科学领域 ?? [];
      return domains.length > 0;
    },
  },
];

export function getSectionBySlug(slug: string): SectionDefinition | undefined {
  return EDITORIAL_SECTIONS.find((s) => s.slug === slug);
}

/**
 * 提取文章的主要编辑栏目名称（用于文章卡片与精选列表的朱砂红小标）
 */
export function getArticleRubric(tags: CategorizedTags): string {
  if (tags.科学领域 && tags.科学领域.length > 0) {
    return tags.科学领域[0];
  }
  if (tags.科学智能体 && tags.科学智能体.length > 0) {
    return '科学智能体';
  }
  if (tags.实施主体?.超级计算机 && tags.实施主体.超级计算机.length > 0) {
    return '超级计算';
  }
  if (tags.项目跟踪 && tags.项目跟踪.length > 0) {
    return '前沿项目';
  }
  const all = flattenTags(tags);
  return all[0] ?? '前沿观察';
}

/**
 * 提取文章的次级实体标签（例如关键超算或研究机构，最多 1 项，用于克制的副元信息）
 */
export function getArticleSecondaryMeta(tags: CategorizedTags): string | null {
  const sc = tags.实施主体?.超级计算机 ?? [];
  if (sc.length > 0) {
    return sc[0].replace(/（[^）]*）/g, '');
  }
  const agents = tags.科学智能体 ?? [];
  if (agents.length > 0) {
    return agents[0];
  }
  const inst = tags.实施主体?.研究机构 ?? [];
  if (inst.length > 0) {
    return inst[0].split(/\s+/)[0];
  }
  return null;
}

/**
 * 格式化日期为出版物等宽格式（如 2026.12.05）
 */
export function formatMonoDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

/**
 * 格式化日期为中文出版物格式（如 2026年12月5日）
 */
export function formatZhDate(iso: string): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}
