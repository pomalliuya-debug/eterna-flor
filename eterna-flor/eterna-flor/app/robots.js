import { SITE_URL } from '@/lib/util';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/gracias/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
