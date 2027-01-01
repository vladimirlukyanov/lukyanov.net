import path, {dirname} from 'path';
import {fileURLToPath} from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

import {defineConfig} from 'astro/config';
import kompressor from '@nulllogic/astro-kompressor';

import {indexNow} from './src/lib/integration';
import {LOCALE_CODES, DEFAULT_LOCALE} from './src/i18n/locales.ts';

import {unified, rehypeHeadingIds} from '@astrojs/markdown-remark';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  compressHTML: true,
  outDir: './dist/',
  site: 'https://lukyanov.net',
  scopedStyleStrategy: 'where',
  // English at /, other languages at /de/, /ru/ (see src/i18n)
  i18n: {
    locales: LOCALE_CODES,
    defaultLocale: DEFAULT_LOCALE,
    routing: {
      prefixDefaultLocale: false,
    },
  },
  // Pages that moved. S3 can't redirect by itself, so the build writes a small page at the old address
  // that sends the visitor on and names the new address for search engines
  redirects: Object.fromEntries(LOCALE_CODES.flatMap((locale) => {
    const root = locale === DEFAULT_LOCALE ? '' : `/${locale}`;
    return ['experiments', 'open-source'].map((page) => [`${root}/meet-vladimir/${page}`, `${root}/open-source/`]);
  })),
  server: {
    host: true,
  },
  integrations: [
    mdx({
      processor: unified({
        rehypePlugins: [rehypeHeadingIds],
      }),
    }),
    sitemap({
      // hreflang links between the translations of a page
      i18n: {
        defaultLocale: DEFAULT_LOCALE,
        locales: Object.fromEntries(LOCALE_CODES.map((locale) => [locale, locale])),
      },
    }),
    // Images: imgproxy (live in dev; in build, files in _astro/images/, so they get the same
    // one-year cache as the rest of _astro). SVG: SVGO on the SVG files of the build
    kompressor({
      images: {
        imgproxy: {
          url: process.env.IMGPROXY_URL ?? 'http://imgproxy:8080',
          publicUrl: process.env.IMGPROXY_PUBLIC_URL ?? 'http://localhost:8092',
        },
        cdn: {
          url: '/_astro/images',
          outDir: './dist/_astro/images',
        },
      },
      svg: true,
    }),
    // indexNow({
    //   key: process.env.INDEXNOW_KEY,
    //   location: 'indexnow'
    // }),
    // (await import("astro-compress")).default({
    //   Image: false,
    // }),
  ],
  security: {
    checkOrigin: true,
  },
  vite: {
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  }
});