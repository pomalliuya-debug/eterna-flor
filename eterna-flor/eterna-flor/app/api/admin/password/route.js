import bcrypt from 'bcryptjs';
import { admin } from '@/lib/api';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';

export const POST = admin(async (req) => {
  const { current, next, email } = await req.json();
  const s = await getSession();
  const db = getDb();
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(s.uid);
  if (!user || !(await bcrypt.compare(String(current || ''), user.password_hash))) return Response.json({ error: 'La contraseña actual no es correcta' }, { status: 400 });
  if (next) {
    if (String(next).length < 10) return Response.json({ error: 'La nueva contraseña debe tener al menos 10 caracteres' }, { status: 400 });
    db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(await bcrypt.hash(String(next), 12), user.id);
  }
  if (email && /^\S+@\S+\.\S+$/.test(email)) db.prepare('UPDATE users SET email = ? WHERE id = ?').run(String(email).trim().toLowerCase(), user.id);
  return Response.json({ ok: true });
});
