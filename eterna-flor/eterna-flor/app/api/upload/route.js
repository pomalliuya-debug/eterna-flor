import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { UPLOAD_DIR, getDb } from '@/lib/db';
import { rateLimit } from '@/lib/auth';

const MAX = 6 * 1024 * 1024;

// Se valida el tipo real por firma del archivo (no solo por extensión)
function sniff(buf) {
  if (buf.length > 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return '.jpg';
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return '.png';
  if (buf.length > 12 && buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') return '.webp';
  if (buf.length > 4 && buf.subarray(0, 4).toString() === '%PDF') return '.pdf';
  return null;
}

export async function POST(req) {
  getDb();
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit('upload:' + ip, 20, 10 * 60 * 1000)) return Response.json({ error: 'Demasiados envíos. Intenta en unos minutos.' }, { status: 429 });

  let file;
  try {
    file = (await req.formData()).get('file');
  } catch {
    return Response.json({ error: 'Archivo inválido' }, { status: 400 });
  }
  if (!file || typeof file === 'string') return Response.json({ error: 'Falta el archivo' }, { status: 400 });
  if (file.size > MAX) return Response.json({ error: 'El archivo supera 6 MB' }, { status: 413 });

  const buf = Buffer.from(await file.arrayBuffer());
  const ext = sniff(buf);
  if (!ext) return Response.json({ error: 'Formato no permitido (usa JPG, PNG, WEBP o PDF)' }, { status: 415 });

  const name = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  fs.writeFileSync(path.join(UPLOAD_DIR, name), buf);
  return Response.json({ url: `/uploads/${name}` });
}
