import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrderById } from '@/lib/db';
import { money } from '@/lib/util';
import OrderControls from '@/components/admin/OrderControls';

export default async function PedidoDetalle({ params }) {
  const { id } = await params;
  const o = getOrderById(Number(id));
  if (!o) notFound();
  return (
    <div className="space-y-6">
      <Link href="/admin/pedidos" className="text-sm underline">← Volver a pedidos</Link>
      <h1 className="text-3xl">Pedido {o.code}</h1>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-6">
          <section className="card p-6">
            <h2 className="mb-3 text-xl">Productos</h2>
            <ul className="divide-y divide-pastel">
              {o.items.map((it, i) => (
                <li key={i} className="py-3 text-sm">
                  <div className="flex justify-between gap-3"><strong>{it.name} × {it.qty}</strong><span>{it.price != null ? money(it.price * it.qty) : 'precio por confirmar'}</span></div>
                  <ul className="mt-1 text-xs text-vino/70">
                    {(it.selections || []).map((s) => <li key={s.label}>{s.label}: {s.value}</li>)}
                    {it.dedication && <li>Dedicatoria: “{it.dedication}”</li>}
                    {it.referencePhoto && <li><a className="underline" href={it.referencePhoto} target="_blank" rel="noreferrer">Ver foto de referencia</a></li>}
                  </ul>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-1 border-t border-pastel pt-3 text-sm">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{money(o.subtotal)}</dd></div>
              {o.discount > 0 && <div className="flex justify-between"><dt>Descuento {o.promo_code && `(${o.promo_code})`}</dt><dd>−{money(o.discount)}</dd></div>}
              <div className="flex justify-between"><dt>Envío {o.shipping_zone && `(${o.shipping_zone})`}</dt><dd>{o.shipping_fee == null ? 'Por coordinar' : money(o.shipping_fee)}</dd></div>
              <div className="flex justify-between text-base font-semibold"><dt>Total estimado</dt><dd>{money(o.total)}</dd></div>
            </dl>
            {(o.has_unpriced || o.shipping_fee == null) && <p className="mt-3 rounded-2xl bg-pastel/50 p-3 text-xs">Este pedido tiene precios o envío por confirmar; coordina el total final con el cliente.</p>}
          </section>
          <section className="card p-6 text-sm">
            <h2 className="mb-3 text-xl">Entrega y contacto</h2>
            <dl className="grid gap-2 sm:grid-cols-2">
              <div><dt className="text-xs text-vino/60">Cliente</dt><dd>{o.customer_name}</dd></div>
              <div><dt className="text-xs text-vino/60">Celular</dt><dd><a className="underline" href={`https://wa.me/${o.phone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer">{o.phone}</a></dd></div>
              <div><dt className="text-xs text-vino/60">Localidad</dt><dd>{o.district}</dd></div>
              <div><dt className="text-xs text-vino/60">Dirección</dt><dd>{o.address}</dd></div>
              <div><dt className="text-xs text-vino/60">Fecha / horario</dt><dd>{o.delivery_date || '—'} · {o.delivery_time || '—'}</dd></div>
              <div><dt className="text-xs text-vino/60">Pago</dt><dd>{o.payment_method || 'Sin definir'}</dd></div>
              {o.recipient_message && <div className="sm:col-span-2"><dt className="text-xs text-vino/60">Mensaje para el destinatario</dt><dd>“{o.recipient_message}”</dd></div>}
              <div className="sm:col-span-2"><dt className="text-xs text-vino/60">Comprobante</dt><dd>{o.receipt_url ? <a className="underline" href={o.receipt_url} target="_blank" rel="noreferrer">Ver comprobante</a> : 'No adjuntado'}</dd></div>
            </dl>
          </section>
        </div>
        <OrderControls id={o.id} status={o.status} notes={o.notes} />
      </div>
    </div>
  );
}
