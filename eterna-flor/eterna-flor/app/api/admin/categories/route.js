import { admin } from '@/lib/api';
import { getDb, slugify } from '@/lib/db';

export const POST = admin(async (req) => {
  const { name, description } = await req.json();
  const n = String(name || '').trim();
  if (!n) return Response.json({ error: 'El nombre es obligatorio' }, { status: 400 });
  const db = getDb();
  const sort = db.prepare('SELECT COALESCE(MAX(sort), 0) + 1 AS n FROM categories').get().n;
  let slug = slugify(n) || 'categoria';
  if (db.prepare('SELECT 1 FROM categories WHERE slug = ?').get(slug)) slug += '-' + Date.now().toString(36).slice(-4);
  db.prepare('INSERT INTO categories (slug, name, description, sort) VALUES (?, ?, ?, ?)').run(slug, n, String(description || ''), sort);
  return Response.json({ ok: true });
});
