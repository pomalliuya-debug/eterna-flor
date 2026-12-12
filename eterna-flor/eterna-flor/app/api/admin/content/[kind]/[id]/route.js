import { admin } from '@/lib/api';
import { getDb } from '@/lib/db';

const TABLES = { gallery: 'gallery', testimonials: 'testimonials' };

export const PUT = admin(async (req, { params }) => {
  const { kind, id } = await params;
  const b = await req.json();
  const db = getDb();
  if (kind === 'testimonials') {
    db.prepare('UPDATE testimonials SET name=?, comment=?, rating=?, photo=?, active=?, is_demo=0 WHERE id=?').run(
      String(b.name || '').trim(), String(b.comment || '').trim(), Math.min(5, Math.max(1, Number(b.rating) || 5)), String(b.photo || ''), b.active === false ? 0 : 1, Number(id)
    );
  } else if (kind === 'gallery') {
    db.prepare('UPDATE gallery SET caption=? WHERE id=?').run(String(b.caption || ''), Number(id));
  } else return Response.json({ error: 'No encontrado' }, { status: 404 });
  return Response.json({ ok: true });
});

export const DELETE = admin(async (_req, { params }) => {
  const { kind, id } = await params;
  const t = TABLES[kind];
  if (!t) return Response.json({ error: 'No encontrado' }, { status: 404 });
  getDb().prepare(`DELETE FROM ${t} WHERE id = ?`).run(Number(id));
  return Response.json({ ok: true });
});
