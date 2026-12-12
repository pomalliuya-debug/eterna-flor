import { admin, normalizePromo } from '@/lib/api';
import { getDb } from '@/lib/db';


export const POST = admin(async (req) => {
  const p = normalizePromo(await req.json());
  getDb().prepare('INSERT INTO promotions (code, title, type, value, min_total, active) VALUES (?, ?, ?, ?, ?, ?)').run(p.code, p.title, p.type, p.value, p.min_total, p.active);
  return Response.json({ ok: true });
});
