import { admin, normalizePromo } from '@/lib/api';
import { getDb } from '@/lib/db';

export const PUT = admin(async (req, { params }) => {
  const { id } = await params;
  const p = normalizePromo(await req.json());
  getDb().prepare('UPDATE promotions SET code=?, title=?, type=?, value=?, min_total=?, active=? WHERE id=?').run(p.code, p.title, p.type, p.value, p.min_total, p.active, Number(id));
  return Response.json({ ok: true });
});

export const DELETE = admin(async (_req, { params }) => {
  const { id } = await params;
  getDb().prepare('DELETE FROM promotions WHERE id = ?').run(Number(id));
  return Response.json({ ok: true });
});
