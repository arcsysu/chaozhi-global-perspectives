import { defineConfig } from 'astro/config';
import { cp, mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const isFeaturePreview = process.env.CHAOZHI_FEATURE_PREVIEW === '1';
const customFixtureDir = process.env.CHAOZHI_FEATURES_FIXTURE_DIR?.trim() || '';
const outDir = customFixtureDir
  ? './dist-test'
  : isFeaturePreview
    ? './dist-preview'
    : './dist';

// ────────────────────────────────────────────────────────────
// 文章图片复制集成（零第三方依赖）
// ────────────────────────────────────────────────────────────
function copyArticleImages() {
  return {
    name: 'copy-article-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const articlesRoot = new URL('./src/content/articles/', import.meta.url);
        const outDirUrl = dir.href.endsWith('/') ? dir : new URL(`${dir.href}/`);
        let copied = 0;
        for (const entry of await readdir(articlesRoot, { withFileTypes: true })) {
          if (!entry.isDirectory()) continue;
          try {
            await cp(
              new URL(`./${entry.name}/images/`, articlesRoot),
              new URL(`./articles/${entry.name}/images/`, outDirUrl),
              { recursive: true },
            );
            copied++;
          } catch (err) {
            if (err.code !== 'ENOENT') throw err;
          }
        }
        logger.info(`Copied images for ${copied} article(s) into dist/articles/`);
      },
    },
  };
}

// ────────────────────────────────────────────────────────────
// 深度专题图片复制集成（严格遵守生产/预览数据隔离）
//
// 默认生产构建仅复制 src/content/features/<slug>/ 内的公开图片资源；
// 仅当显式开启 CHAOZHI_FEATURE_PREVIEW=1 时，才额外复制
// src/content/_features-preview/<slug>/ 的本地候选预览图片至 dist-preview/。
// ────────────────────────────────────────────────────────────
const IMAGE_EXTENSIONS = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif', '.svg', '.gif']);

async function copyFeatureDirAssets(rootPath, outFeaturesRoot) {
  let copiedCount = 0;
  let entries = [];
  try {
    entries = await readdir(rootPath, { withFileTypes: true });
  } catch (err) {
    if (err.code === 'ENOENT') return 0;
    throw err;
  }

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
    const featureSrcDir = path.join(rootPath, entry.name);
    const featureOutDir = path.join(outFeaturesRoot, entry.name);
    let copiedAny = false;

    const children = await readdir(featureSrcDir, { withFileTypes: true });
    for (const child of children) {
      const childPath = path.join(featureSrcDir, child.name);
      if (child.isFile() && IMAGE_EXTENSIONS.has(path.extname(child.name).toLowerCase())) {
        await mkdir(featureOutDir, { recursive: true });
        await cp(childPath, path.join(featureOutDir, child.name));
        copiedAny = true;
      } else if (child.isDirectory() && child.name === 'images') {
        const s = await stat(childPath);
        if (s.isDirectory()) {
          await mkdir(featureOutDir, { recursive: true });
          await cp(childPath, path.join(featureOutDir, 'images'), { recursive: true });
          copiedAny = true;
        }
      }
    }
    if (copiedAny) copiedCount++;
  }
  return copiedCount;
}

function copyFeatureImages() {
  return {
    name: 'copy-feature-images',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const projectRoot = fileURLToPath(new URL('.', import.meta.url));
        const outDirPath = fileURLToPath(dir);
        const outFeaturesRoot = path.join(outDirPath, 'features');

        const roots = customFixtureDir
          ? [path.resolve(projectRoot, customFixtureDir)]
          : [
              path.join(projectRoot, 'src/content/features'),
              ...(isFeaturePreview ? [path.join(projectRoot, 'src/content/_features-preview')] : []),
            ];

        let copied = 0;
        for (const root of roots) {
          copied += await copyFeatureDirAssets(root, outFeaturesRoot);
        }
        logger.info(`Copied visual assets for ${copied} feature dossier(s) into ${path.relative(projectRoot, outFeaturesRoot)}/`);
      },
    },
  };
}

export default defineConfig({
  output: 'static',
  outDir,
  integrations: [copyArticleImages(), copyFeatureImages()],
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  devToolbar: {
    enabled: true,
  },
  site: 'https://insight.yatcc-ai.com',
  base: '/',
});
