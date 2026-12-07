/**
 * 超智全球视野 — 站点元数据与导航配置
 *
 * 独立科学媒体品牌体系：
 * - 中文名称：超智全球视野
 * - 英文名称：Chaozhi Global Perspectives
 *
 * 集中管理站点信息与导航项，Header / Nav / Footer 共享同一数据源。
 */

export interface SiteMeta {
  /** 中文品牌名称 */
  name: string;
  /** 英文品牌名称 */
  nameEn: string;
  /** 英文领域标识 */
  taglineEn: string;
  /** 刊头副标 */
  slogan: string;
  /** 领域方向 */
  direction: string;
  /** 简短品牌定位 */
  brief: string;
  /** 微信公众号（关于页展示） */
  wechatAccount: string;
  /** 站点公开描述（用于 SEO / Open Graph） */
  description: string;
}

export interface NavItem {
  /** 稳定导航标识（与数组顺序解耦，用于客户端路由高亮与测试定位） */
  id: string;
  /** 显示名称 */
  label: string;
  /** 英文副标（用于移动端抽屉或辅助语义） */
  labelEn: string;
  /** 路径（相对根，不含 base，运行时拼接 BASE_URL） */
  path: string;
  /** 匹配当前页面的前缀（用于高亮判断），默认同 path */
  matchPrefix?: string;
}

export const site: SiteMeta = {
  name: '超智全球视野',
  nameEn: 'Chaozhi Global Perspectives',
  taglineEn: 'COMPUTING · AI · SCIENCE',
  slogan: '以理性与全球视野，观察计算驱动的科学前沿',
  direction: 'HPC · AI · Science',
  brief: '高性能计算、人工智能与科学探索前沿观察',
  wechatAccount: '超智全球视野',
  description:
    '超智全球视野（Chaozhi Global Perspectives）是一份聚焦高性能计算（HPC）、人工智能（AI）与全球科学探索前沿的独立科技观察出版物。',
};

/**
 * 主导航栏目（均指向真实静态生成页面，无虚假入口）
 * 保留原有 /topics/、/archive/、/about/ 路由，新增三大领域频道 /sections/{hpc,ai,science}/
 */
export const navItems: NavItem[] = [
  { id: 'home', label: '首页', labelEn: 'Front Page', path: '/', matchPrefix: '/' },
  { id: 'hpc', label: '高性能计算', labelEn: 'Computing', path: '/sections/hpc/', matchPrefix: '/sections/hpc' },
  { id: 'ai', label: '人工智能', labelEn: 'AI & Agents', path: '/sections/ai/', matchPrefix: '/sections/ai' },
  { id: 'science', label: '科学探索', labelEn: 'Science', path: '/sections/science/', matchPrefix: '/sections/science' },
  { id: 'features', label: '深度专题', labelEn: 'Research Dossiers', path: '/features/', matchPrefix: '/features' },
  { id: 'topics', label: '主题索引', labelEn: 'Topics', path: '/topics/', matchPrefix: '/topics' },
  { id: 'archive', label: '时间归档', labelEn: 'Archive', path: '/archive/', matchPrefix: '/archive' },
  { id: 'about', label: '关于', labelEn: 'About', path: '/about/', matchPrefix: '/about' },
];

/**
 * 拼接 BASE_URL 兼容路径。
 * 本地开发 base 为 '/'，生产部署到子路径时通过 astro.config.mjs 的 base 自动生效。
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
