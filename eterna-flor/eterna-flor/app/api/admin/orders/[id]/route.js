import { admin } from '@/lib/api';
import { getDb } from '@/lib/db';
import { ORDER_STATUSES } from '@/lib/defaults';

export const PATCH = admin(async (req, { params }) => {
  const { id } = await params;
  const { status, notes } = await req.json();
  const db = getDb();
  if (status !== undefined) {
    if (!ORDER_STATUSES.includes(status)) return Response.json({ error: 'Estado inválido' }, { status: 400 });
    db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, Number(id));
  }
  if (notes !== undefined) db.prepare('UPDATE orders SET notes = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(String(notes).slice(0, 2000), Number(id));
  return Response.json({ ok: true });
});

export const DELETE = admin(async (_req, { params }) => {
  const { id } = await params;
  getDb().prepare('DELETE FROM orders WHERE id = ?').run(Number(id));
  return Response.json({ ok: true });
});
