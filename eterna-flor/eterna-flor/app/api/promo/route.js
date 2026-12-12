import { getDb } from '@/lib/db';
import { rateLimit } from '@/lib/auth';

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit('promo:' + ip, 30, 10 * 60 * 1000)) return Response.json({ error: 'Demasiados intentos' }, { status: 429 });
  const { code } = await req.json().catch(() => ({}));
  if (typeof code !== 'string' || !code.trim()) return Response.json({ error: 'Escribe un código' }, { status: 400 });
  const p = getDb().prepare('SELECT code, title, type, value, min_total FROM promotions WHERE code = ? COLLATE NOCASE AND active = 1').get(code.trim());
  if (!p) return Response.json({ error: 'El código no es válido o ya no está activo' }, { status: 404 });
  return Response.json(p);
}
