import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://artighar.com',
  trailingSlash: 'always',
  integrations: [sitemap({
    filter: (page) => !page.includes('/admin') && !page.endsWith('/404/') && !page.includes('/pujas/'),
    changefreq: 'weekly',
    serialize(item) {
      const u = item.url;
      if (u === 'https://artighar.com/') item.priority = 1.0;
      else if (/\/yatra\/|\/temples\/(in|of)\/|\/temples\/$|\/aarti-lyrics\/$|\/schedule\/$/.test(u)) item.priority = 0.9;
      else if (/\/temples\/[^/]+\/$|\/puja-vidhi\//.test(u)) item.priority = 0.8;
      else item.priority = 0.6;
      if (/\/schedule\/$|^https:\/\/artighar\.com\/$/.test(u)) item.changefreq = 'daily';
      return item;
    },
  })],
});
