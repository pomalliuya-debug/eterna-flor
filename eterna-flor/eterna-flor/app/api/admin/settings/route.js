import { admin } from '@/lib/api';
import { setSetting } from '@/lib/db';

const KEYS = ['business', 'shipping', 'payments', 'customizer', 'about', 'occasions'];

export const PUT = admin(async (req) => {
  const { key, value } = await req.json();
  if (!KEYS.includes(key)) return Response.json({ error: 'Ajuste desconocido' }, { status: 400 });
  if (key === 'business' && value.whatsapp) value.whatsapp = String(value.whatsapp).replace(/\D/g, '');
  if (key === 'shipping') {
    value.zones = (value.zones || [])
      .filter((z) => String(z.name || '').trim())
      .map((z) => ({ name: String(z.name).trim(), fee: z.fee === '' || z.fee == null ? null : Number(z.fee), note: String(z.note || '') }));
    value.freeFrom = value.freeFrom === '' || value.freeFrom == null ? null : Number(value.freeFrom);
  }
  setSetting(key, value);
  return Response.json({ ok: true });
});
