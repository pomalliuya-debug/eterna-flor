import { admin } from '@/lib/api';
import { getDb } from '@/lib/db';

export const PUT = admin(async (req, { params }) => {
  const { id } = await params;
  const { name, description } = await req.json();
  if (!String(name || '').trim()) return Response.json({ error: 'El nombre es obligatorio' }, { status: 400 });
  getDb().prepare('UPDATE categories SET name = ?, description = ? WHERE id = ?').run(String(name).trim(), String(description || ''), Number(id));
  return Response.json({ ok: true });
});

export const DELETE = admin(async (_req, { params }) => {
  const { id } = await params;
  getDb().prepare('DELETE FROM categories WHERE id = ?').run(Number(id)); // los productos quedan sin categoría
  return Response.json({ ok: true });
});
