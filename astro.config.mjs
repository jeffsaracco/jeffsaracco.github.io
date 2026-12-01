import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { hexoHeadingIds } from './src/hexo-heading-ids.mjs';

export default defineConfig({
  site: 'https://jeffsaracco.com',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: { theme: 'github-light' },
    processor: satteri({ hastPlugins: [hexoHeadingIds] }),
  },
  redirects: {
    '/archives': '/writing/',
    '/archives/2014': '/writing/',
    '/archives/2014/06': '/writing/',
    '/archives/2014/10': '/writing/',
    '/archives/2014/12': '/writing/',
    '/archives/2015': '/writing/',
    '/archives/2015/09': '/writing/',
    '/archives/2020': '/writing/',
    '/archives/2020/04': '/writing/',
    '/about': '/',
  },
});
