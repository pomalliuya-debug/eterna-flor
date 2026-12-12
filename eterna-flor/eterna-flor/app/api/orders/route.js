import { z } from 'zod';
import crypto from 'node:crypto';
import { getDb, getProductById, getSetting } from '@/lib/db';
import { effectivePrice } from '@/lib/util';
import { rateLimit } from '@/lib/auth';

const clean = (max) => z.string().trim().max(max);

const Item = z.object({
  kind: z.enum(['product', 'custom']),
  productId: z.number().int().optional(),
  qty: z.number().int().min(1).max(50),
  selections: z.array(z.object({ label: clean(80), value: clean(300) })).max(30).default([]),
  dedication: clean(500).optional().default(''),
  referencePhoto: clean(300).optional().default(''),
});

const Body = z.object({
  customer: z.object({
    name: clean(100).min(3, 'Escribe tu nombre completo'),
    phone: clean(30).regex(/^[+\d][\d\s-]{6,}$/, 'Número de celular inválido'),
    district: clean(120).min(2, 'Indica tu distrito o localidad'),
    address: clean(300).min(5, 'Indica la dirección de entrega'),
    date: clean(20).optional().default(''),
    time: clean(60).optional().default(''),
    message: clean(500).optional().default(''),
  }),
  items: z.array(Item).min(1, 'Tu carrito está vacío').max(40),
  zone: clean(200).optional().default(''),
  promo: clean(40).optional().default(''),
  payment: clean(80).optional().default(''),
  receiptUrl: clean(300).optional().default(''),
});

export async function POST(req) {
  const db = getDb();
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'local';
  if (!rateLimit('order:' + ip, 10, 60 * 60 * 1000)) return Response.json({ error: 'Demasiados pedidos desde tu conexión. Intenta más tarde.' }, { status: 429 });

  let parsed;
  try {
    parsed = Body.safeParse(await req.json());
  } catch {
    return Response.json({ error: 'Datos inválidos' }, { status: 400 });
  }
  if (!parsed.success) return Response.json({ error: parsed.error.issues[0]?.message || 'Datos inválidos' }, { status: 400 });
  const b = parsed.data;

  if (b.receiptUrl && !/^\/uploads\/[\w.-]+$/.test(b.receiptUrl)) return Response.json({ error: 'Comprobante inválido' }, { status: 400 });

  // Los precios SIEMPRE se calculan en el servidor
  const items = [];
  for (const it of b.items) {
    if (it.kind === 'product') {
      const p = getProductById(it.productId);
      if (!p || !p.active) return Response.json({ error: 'Un producto del carrito ya no está disponible' }, { status: 400 });
      const price = effectivePrice(p);
      items.push({ productId: p.id, name: p.name, qty: it.qty, price: price ?? null, selections: it.selections, dedication: it.dedication, referencePhoto: '' });
    } else {
      items.push({ productId: null, name: 'Regalo personalizado', qty: it.qty, price: null, selections: it.selections, dedication: it.dedication, referencePhoto: /^\/uploads\/[\w.-]+$/.test(it.referencePhoto) ? it.referencePhoto : '' });
    }
  }

  const subtotal = items.reduce((s, it) => s + (it.price != null ? it.price * it.qty : 0), 0);
  const hasUnpriced = items.some((it) => it.price == null);

  // Promoción
  let discount = 0;
  let promoCode = '';
  if (b.promo) {
    const promo = db.prepare('SELECT * FROM promotions WHERE code = ? COLLATE NOCASE AND active = 1').get(b.promo);
    if (!promo) return Response.json({ error: 'El código de promoción no es válido' }, { status: 400 });
    if (subtotal < (promo.min_total || 0)) return Response.json({ error: `Este código requiere un mínimo de S/ ${promo.min_total}` }, { status: 400 });
    discount = promo.type === 'percent' ? (subtotal * promo.value) / 100 : promo.value;
    discount = Math.min(Math.round(discount * 100) / 100, subtotal);
    promoCode = promo.code;
  }

  // Envío (zonas configurables por el administrador)
  const shipping = getSetting('shipping');
  const zone = shipping.zones.find((z) => z.name === b.zone);
  let fee = null;
  if (zone) {
    fee = zone.fee == null ? null : Number(zone.fee);
    if (shipping.freeFrom != null && shipping.freeFrom > 0 && subtotal >= shipping.freeFrom) fee = 0;
  }
  const total = Math.max(0, subtotal - discount) + (fee || 0);

  const code = 'EF-' + crypto.randomBytes(4).toString('hex').toUpperCase();
  db.prepare(
    `INSERT INTO orders (code, customer_name, phone, district, address, delivery_date, delivery_time, recipient_message, items, subtotal, shipping_zone, shipping_fee, discount, promo_code, total, has_unpriced, payment_method, receipt_url)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(code, b.customer.name, b.customer.phone, b.customer.district, b.customer.address, b.customer.date, b.customer.time, b.customer.message, JSON.stringify(items), subtotal, zone ? zone.name : b.zone, fee, discount, promoCode, total, hasUnpriced ? 1 : 0, b.payment, b.receiptUrl);

  return Response.json({ code });
}
