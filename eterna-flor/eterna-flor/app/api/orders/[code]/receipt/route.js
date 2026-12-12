import { getDb } from '@/lib/db';

// El cliente puede adjuntar su comprobante de pago después de crear el pedido.
export async function POST(req, { params }) {
  const { code } = await params;
  const { url } = await req.json().catch(() => ({}));
  if (typeof url !== 'string' || !/^\/uploads\/[\w.-]+$/.test(url)) return Response.json({ error: 'Comprobante inválido' }, { status: 400 });
  const r = getDb().prepare("UPDATE orders SET receipt_url = ?, updated_at = CURRENT_TIMESTAMP WHERE code = ? AND status != 'Cancelado'").run(url, code);
  if (!r.changes) return Response.json({ error: 'Pedido no encontrado' }, { status: 404 });
  return Response.json({ ok: true });
}
