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

export interface InFocusConfig {
  rubricZh: string;
  rubricEn: string;
  titleEn: string;
  titleZh: string;
  lead: string;
  ctaLabel: string;
  ctaPath: string;
  articleIds: string[];
  featuredPlateArticleId: string;
  plateCaption: string;
}

/**
 * 封面故事首选 ID（太阳黑子碰撞与强耀斑：高质量多波段科学模拟可视化）
 * 若该文章不存在或未发布，自动回退为最新带封面图的文章。
 */
export const COVER_STORY_PREFERRED_ID =
  'ncar-derecho-muram-sunspot-collision-flares';

export const COVER_STORY_FIG_CAPTIONS: Record<string, string> = {
  'ncar-derecho-muram-sunspot-collision-flares':
    'FIG. 01 — MURaM 辐射磁流体力学模拟：双太阳黑子碰撞触发日冕强耀斑的多波段极紫外合成视图',
  'aurora-frontier-fusion-blanket-exascale':
    'FIG. 01 — 百亿亿次磁流体力学工程尺度模拟：液态铅锂聚变包层湍流速度场可视化',
  'boeing-frontier-icing-high-lift-cfd':
    'FIG. 01 — 高分辨率计算流体力学模拟：结冰机翼与高升力构型的边界层湍流演化',
};

/**
 * 编辑精选首选 ID 列表（覆盖生命科学、核聚变、量子算法智能体与粒子物理四大方向，
 * 避开最新观察首屏顶部条目，形成错落丰富的内容矩阵）
 */
export const EDITORS_PICKS_PREFERRED_IDS = [
  'el-capitan-elmerfold-protein-structures',
  'aurora-frontier-fusion-blanket-exascale',
  'gemini-agents-verified-quantum-algorithms',
  'alcf-aurora-sbnd-first-physics',
];

/**
 * 深度专题（In Focus）编排：基于站内真实文章构建“下一代超算与自主科研智能体”专题
 */
export const IN_FOCUS_CONFIG: InFocusConfig = {
  rubricZh: '深度专题',
  rubricEn: 'IN FOCUS · DOSSIER 01',
  titleEn: 'Exascale Computing & Autonomous Scientific Discovery',
  titleZh: '下一代超算与自主科研智能体',
  lead: '当百亿亿次算力与科学基础模型、自主实验智能体汇流，科学研究正从离散的数值模拟迈向持续闭环的发现基础设施。本专题汇编近期围绕“创世纪计划”、实时模拟智能体与大规模科学 AI 平台的关键观察。',
  ctaLabel: '进入人工智能与科学智能频道',
  ctaPath: '/sections/ai/',
  articleIds: [
    'lux-ornl-genesis-mission-ai-factory',
    'kyoto-dem-mcp-live-agents',
    'nersc-doudna-berkeley-science-ai-platform',
  ],
  featuredPlateArticleId: 'aurora-frontier-fusion-blanket-exascale',
  plateCaption:
    'PLATE II — 聚变包层磁流体力学模拟截面 · Aurora & Frontier 百亿亿次协同计算',
};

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
 * 编排首页封面故事与编辑精选（带完整回退逻辑）
 */
export function selectHeroEditorial(articles: MergedArticleMeta[]): {
  coverStory: MergedArticleMeta | null;
  editorsPicks: MergedArticleMeta[];
  coverCaption: string;
} {
  if (articles.length === 0) {
    return { coverStory: null, editorsPicks: [], coverCaption: '' };
  }

  const byId = new Map(articles.map((a) => [a.id, a]));
  const coverStory =
    byId.get(COVER_STORY_PREFERRED_ID) ??
    articles.find((a) => a.coverImage !== null) ??
    articles[0];

  const picks: MergedArticleMeta[] = [];
  const used = new Set<string>([coverStory.id]);

  for (const id of EDITORS_PICKS_PREFERRED_IDS) {
    const found = byId.get(id);
    if (found && !used.has(found.id)) {
      picks.push(found);
      used.add(found.id);
    }
  }

  for (const article of articles) {
    if (picks.length >= 4) break;
    if (!used.has(article.id)) {
      picks.push(article);
      used.add(article.id);
    }
  }

  const coverCaption =
    COVER_STORY_FIG_CAPTIONS[coverStory.id] ??
    `FIG. 01 — ${getArticleRubric(coverStory.tags)} · 前沿计算与科学观察`;

  return {
    coverStory,
    editorsPicks: picks.slice(0, 4),
    coverCaption,
  };
}

/**
 * 编排深度专题的真实文章集合与配图
 */
export function selectInFocus(articles: MergedArticleMeta[]): {
  config: InFocusConfig;
  dossierArticles: MergedArticleMeta[];
  plateImage: string | null;
  plateArticle: MergedArticleMeta | null;
} {
  const byId = new Map(articles.map((a) => [a.id, a]));
  const dossierArticles: MergedArticleMeta[] = [];
  const used = new Set<string>();

  for (const id of IN_FOCUS_CONFIG.articleIds) {
    const found = byId.get(id);
    if (found && !used.has(found.id)) {
      dossierArticles.push(found);
      used.add(found.id);
    }
  }

  if (dossierArticles.length < 3) {
    const aiDesk = getSectionBySlug('ai');
    const candidates = aiDesk ? articles.filter(aiDesk.match) : articles;
    for (const a of candidates) {
      if (dossierArticles.length >= 3) break;
      if (!used.has(a.id)) {
        dossierArticles.push(a);
        used.add(a.id);
      }
    }
  }

  const plateArticle =
    byId.get(IN_FOCUS_CONFIG.featuredPlateArticleId) ??
    dossierArticles.find((a) => a.coverImage) ??
    articles.find((a) => a.coverImage) ??
    null;

  return {
    config: IN_FOCUS_CONFIG,
    dossierArticles,
    plateImage: plateArticle?.coverImage ?? null,
    plateArticle,
  };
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
