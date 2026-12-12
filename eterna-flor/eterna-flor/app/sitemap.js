export const dynamic = 'force-dynamic';

import { listProducts } from '@/lib/db';
import { SITE_URL } from '@/lib/util';

export default function sitemap() {
  const pages = ['', '/catalogo', '/personaliza', '/galeria', '/pedido', '/nosotros'].map((p) => ({ url: SITE_URL + p, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.8 }));
  const products = listProducts().map((p) => ({ url: `${SITE_URL}/producto/${p.slug}`, changeFrequency: 'weekly', priority: 0.7 }));
  return [...pages, ...products];
}
