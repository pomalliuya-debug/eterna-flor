import bcrypt from 'bcryptjs';
import { getDb } from '@/lib/db';
import { createSession, rateLimit } from '@/lib/auth';

export async function POST(req) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit('login:' + ip, 8, 15 * 60 * 1000)) return Response.json({ error: 'Demasiados intentos. Espera 15 minutos.' }, { status: 429 });
  const { email, password } = await req.json().catch(() => ({}));
  if (typeof email !== 'string' || typeof password !== 'string') return Response.json({ error: 'Datos inválidos' }, { status: 400 });
  const user = getDb().prepare('SELECT * FROM users WHERE email = ?').get(email.trim().toLowerCase());
  // Se compara siempre un hash para no revelar si el correo existe
  const ok = await bcrypt.compare(password, user?.password_hash || '$2a$12$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv');
  if (!user || !ok) return Response.json({ error: 'Correo o contraseña incorrectos' }, { status: 401 });
  await createSession(user);
  return Response.json({ ok: true });
}
