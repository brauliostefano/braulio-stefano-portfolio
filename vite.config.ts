import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const SITE_URL = 'https://brauliostefano.netlify.app';

const seo = (): Plugin => ({
  name: 'seo-urls',
  apply: 'build',
  transformIndexHtml() {
    if (!SITE_URL) return [];
    return [
      { tag: 'link', attrs: { rel: 'canonical', href: `${SITE_URL}/` } },
      { tag: 'meta', attrs: { property: 'og:url', content: `${SITE_URL}/` } },
      { tag: 'meta', attrs: { property: 'og:image', content: `${SITE_URL}/og.png` } },
      { tag: 'meta', attrs: { name: 'twitter:image', content: `${SITE_URL}/og.png` } },
    ];
  },
  generateBundle() {
    if (!SITE_URL) return;
    this.emitFile({
      type: 'asset',
      fileName: 'sitemap.xml',
      source: `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE_URL}/</loc></url></urlset>`,
    });
  },
});

export default defineConfig({
  plugins: [react(), seo()],
  base: '',
  ssr: { noExternal: ['gsap', '@gsap/react'] },
});
