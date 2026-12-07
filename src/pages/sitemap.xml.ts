/**
 * 正式公开站点地图 (/sitemap.xml)
 *
 * 零外部依赖静态生成标准 XML Sitemap：
 * - 收录首页、三大领域频道、深度专题索引、全部正式公开深度专题（visibility='public' && published=true）、
 *   全部正式已发布文章、主题索引、时间归档与关于页；
 * - 严格隔离：草稿文章、本地 Demo、本地候选预览专题（_features-preview）及内部测试数据绝不进入 Sitemap。
 */
import type { APIRoute } from 'astro';
import { getPublishedArticles } from '@/utils/articles';
import { getOfficialPublicFeatures } from '@/utils/features';
import { EDITORIAL_SECTIONS } from '@/utils/editorial';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function toIsoDate(iso?: string): string | undefined {
  if (!iso) return undefined;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return undefined;
  return d.toISOString();
}

export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() || 'https://insight.yatcc-ai.com').replace(/\/+$/, '');
  const articles = await getPublishedArticles();
  const officialFeatures = await getOfficialPublicFeatures();

  const latestArticleDate = toIsoDate(articles[0]?.publishedAt);
  const latestFeatureDate = toIsoDate(officialFeatures[0]?.lastPublicUpdateAt);

  const entries: SitemapEntry[] = [
    { loc: `${origin}/`, lastmod: latestArticleDate },
    ...EDITORIAL_SECTIONS.map((s) => ({
      loc: `${origin}/sections/${s.slug}/`,
      lastmod: latestArticleDate,
    })),
    { loc: `${origin}/features/`, lastmod: latestFeatureDate },
    ...officialFeatures.map((f) => ({
      loc: `${origin}/features/${encodeURIComponent(f.slug)}/`,
      lastmod: toIsoDate(f.lastPublicUpdateAt),
    })),
    { loc: `${origin}/topics/`, lastmod: latestArticleDate },
    { loc: `${origin}/archive/`, lastmod: latestArticleDate },
    { loc: `${origin}/about/` },
    ...articles.map((a) => ({
      loc: `${origin}/articles/${encodeURIComponent(a.id)}/`,
      lastmod: toIsoDate(a.publishedAt),
    })),
  ];

  const body = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod ? `\n    <lastmod>${escapeXml(entry.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>${lastmodTag}\n  </url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
