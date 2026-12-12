import { admin, normalizeProduct } from '@/lib/api';
import { getDb, slugify } from '@/lib/db';


export const POST = admin(async (req) => {
  const p = normalizeProduct(await req.json());
  const db = getDb();
  let slug = slugify(p.name) || 'producto';
  if (db.prepare('SELECT 1 FROM products WHERE slug = ?').get(slug)) slug += '-' + Date.now().toString(36).slice(-4);
  const sort = (db.prepare('SELECT COALESCE(MAX(sort), 0) + 1 AS n FROM products').get().n);
  const r = db
    .prepare('INSERT INTO products (slug, name, description, price, sale_price, category_id, occasions, images, options, featured, active, sort) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(slug, p.name, p.description, p.price, p.sale_price, p.category_id, p.occasions, p.images, p.options, p.featured, p.active, sort);
  return Response.json({ id: r.lastInsertRowid });
});
