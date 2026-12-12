import { notFound } from 'next/navigation';
import { headers } from 'next/headers';
import OrderDone from '@/components/OrderDone';
import { getOrderByCode, getSetting } from '@/lib/db';
import { buildOrderMessage } from '@/lib/order';
import { waLink, SITE_URL } from '@/lib/util';

export const metadata = { title: 'Pedido registrado', robots: { index: false, follow: false } };

export default async function Gracias({ params }) {
  const { code } = await params;
  const order = getOrderByCode(code);
  if (!order) notFound();
  const h = await headers();
  const host = h.get('x-forwarded-host') || h.get('host');
  const proto = h.get('x-forwarded-proto') || (host?.startsWith('localhost') ? 'http' : 'https');
  const origin = host ? `${proto}://${host}` : SITE_URL;
  const url = waLink(getSetting('business').whatsapp, buildOrderMessage(order, origin));
  return (
    <div className="section">
      <OrderDone code={order.code} waUrl={url} receipt={order.receipt_url} payment={order.payment_method} />
    </div>
  );
}
