import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, loadEnv, Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const DEFAULT_ORIGIN = 'https://digital-quetta.pages.dev';

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function digitalQuettaSeoPlugin(env: Record<string, string>): Plugin {
  const rawSiteUrl = (env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');
  const siteUrl = /^https?:\/\//i.test(rawSiteUrl) ? rawSiteUrl : DEFAULT_ORIGIN;
  const verificationToken = (env.VITE_GOOGLE_SITE_VERIFICATION ?? '').trim();

  return {
    name: 'digital-quetta-seo-plugin',
    transformIndexHtml(html) {
      let updated = html;
      if (siteUrl !== DEFAULT_ORIGIN) {
        updated = updated.split(DEFAULT_ORIGIN).join(siteUrl);
      }
      if (verificationToken) {
        const metaTag = `    <meta name="google-site-verification" content="${escapeHtmlAttr(verificationToken)}" />\n`;
        updated = updated.replace('</head>', `${metaTag}  </head>`);
      }
      return updated;
    },
    closeBundle() {
      if (siteUrl === DEFAULT_ORIGIN) return;
      const distDir = path.resolve(__dirname, 'dist');
      for (const fileName of ['sitemap.xml', 'robots.txt']) {
        const filePath = path.join(distDir, fileName);
        if (fs.existsSync(filePath)) {
          const content = fs.readFileSync(filePath, 'utf-8');
          fs.writeFileSync(filePath, content.split(DEFAULT_ORIGIN).join(siteUrl), 'utf-8');
        }
      }
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');

  return {
    plugins: [react(), digitalQuettaSeoPlugin(env)],
    build: {
      outDir: 'dist',
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            icons: ['lucide-react'],
            supabase: ['@supabase/supabase-js'],
          },
        },
      },
    },
  };
});
