/**
 * 搜索索引静态 JSON 端点 (/search-index.json)
 *
 * 构建时生成静态 JSON 文件，供前端 SearchPanel 原生 JS 实时防抖检索。
 * - 包含全部已发布普通文章（type='article'，默认兼容旧格式）；
 * - 额外收录已正式公开的深度专题（type='feature'，仅 visibility='public' && published=true）；
 * - 严格隔离：本地候选预览专题（_features-preview）、未审核专题与专题研究记录绝不进入正式搜索索引。
 */
import type { APIRoute } from 'astro';
import { getSearchIndex } from '@/utils/articles';
import { getOfficialPublicFeatures } from '@/utils/features';

export const GET: APIRoute = async () => {
  const articles = await getSearchIndex();
  const officialFeatures = await getOfficialPublicFeatures();

  const featureEntries = officialFeatures.map((f) => ({
    id: f.slug,
    title: f.title,
    summary: f.summary,
    publishedAt: f.lastPublicUpdateAt,
    coverImage: f.coverImage,
    type: 'feature' as const,
  }));

  const index = [...featureEntries, ...articles];

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
