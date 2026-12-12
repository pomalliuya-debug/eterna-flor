import { admin } from '@/lib/api';
import { getDb } from '@/lib/db';

// kind: gallery | testimonials
export const POST = admin(async (req, { params }) => {
  const { kind } = await params;
  const b = await req.json();
  const db = getDb();
  if (kind === 'gallery') {
    if (!b.image) return Response.json({ error: 'Sube una imagen' }, { status: 400 });
    const sort = db.prepare('SELECT COALESCE(MAX(sort), 0) + 1 AS n FROM gallery').get().n;
    db.prepare('INSERT INTO gallery (image, caption, is_demo, sort) VALUES (?, ?, 0, ?)').run(b.image, String(b.caption || ''), sort);
  } else if (kind === 'testimonials') {
    if (!String(b.name || '').trim() || !String(b.comment || '').trim()) return Response.json({ error: 'Nombre y comentario son obligatorios' }, { status: 400 });
    const rating = Math.min(5, Math.max(1, Number(b.rating) || 5));
    db.prepare('INSERT INTO testimonials (name, comment, rating, photo, is_demo) VALUES (?, ?, ?, ?, 0)').run(String(b.name).trim(), String(b.comment).trim(), rating, String(b.photo || ''));
  } else return Response.json({ error: 'No encontrado' }, { status: 404 });
  return Response.json({ ok: true });
});
