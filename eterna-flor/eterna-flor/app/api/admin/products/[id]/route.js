import { admin, normalizeProduct } from '@/lib/api';
import { getDb } from '@/lib/db';

export const PUT = admin(async (req, { params }) => {
  const { id } = await params;
  const p = normalizeProduct(await req.json());
  getDb()
    .prepare('UPDATE products SET name=?, description=?, price=?, sale_price=?, category_id=?, occasions=?, images=?, options=?, featured=?, active=? WHERE id=?')
    .run(p.name, p.description, p.price, p.sale_price, p.category_id, p.occasions, p.images, p.options, p.featured, p.active, Number(id));
  return Response.json({ ok: true });
});

export const DELETE = admin(async (_req, { params }) => {
  const { id } = await params;
  getDb().prepare('DELETE FROM products WHERE id = ?').run(Number(id));
  return Response.json({ ok: true });
});
