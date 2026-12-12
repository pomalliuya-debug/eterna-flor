import Link from 'next/link';
import { salesStats, getSetting, listProducts } from '@/lib/db';
import { money } from '@/lib/util';

export default function Dashboard() {
  const { totals, byStatus, monthly, top } = salesStats();
  const business = getSetting('business');
  const products = listProducts({ onlyActive: false });
  const unpriced = products.filter((p) => p.price == null).length;
  const demo = products.filter((p) => p.is_demo).length;
  const todo = [];
  if (!business.whatsapp) todo.push(['Configura tu número de WhatsApp', '/admin/ajustes']);
  if (unpriced) todo.push([`${unpriced} productos sin precio (se muestran como “Precio por consultar”)`, '/admin/productos']);
  if (demo) todo.push([`${demo} productos de demostración: reemplaza fotos, textos y precios`, '/admin/productos']);
  if (![business.facebook, business.instagram, business.tiktok].every(Boolean)) todo.push(['Agrega tus redes sociales', '/admin/ajustes']);
  todo.push(['Configura tarifas de envío y métodos de pago', '/admin/ajustes']);

  const cards = [
    ['Pedidos totales', totals.orders],
    ['Pedidos pendientes', totals.pending],
    ['Ventas estimadas (sin cancelados)', money(totals.revenue)],
    ['Ventas entregadas', money(totals.delivered_revenue)],
  ];
  return (
    <div className="space-y-8">
      <h1 className="text-3xl">Resumen</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([l, v]) => <div key={l} className="card p-5"><p className="text-xs text-vino/60">{l}</p><p className="mt-1 font-display text-3xl">{v}</p></div>)}
      </div>

      <section className="card p-6">
        <h2 className="mb-3 text-xl">Por completar</h2>
        <ul className="space-y-2 text-sm">
          {todo.map(([t, h]) => <li key={t}>• <Link href={h} className="underline">{t}</Link></li>)}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="card p-6">
          <h2 className="mb-3 text-xl">Pedidos por estado</h2>
          {byStatus.length ? <ul className="space-y-1 text-sm">{byStatus.map((s) => <li key={s.status} className="flex justify-between"><span>{s.status}</span><strong>{s.n}</strong></li>)}</ul> : <p className="text-sm text-vino/60">Aún no hay pedidos.</p>}
        </section>
        <section className="card p-6">
          <h2 className="mb-3 text-xl">Ventas por mes</h2>
          {monthly.length ? <ul className="space-y-1 text-sm">{monthly.map((m) => <li key={m.month} className="flex justify-between"><span>{m.month} ({m.n})</span><strong>{money(m.revenue)}</strong></li>)}</ul> : <p className="text-sm text-vino/60">Sin datos todavía.</p>}
        </section>
        <section className="card p-6">
          <h2 className="mb-3 text-xl">Más pedidos</h2>
          {top.length ? <ul className="space-y-1 text-sm">{top.map((t) => <li key={t.name} className="flex justify-between gap-2"><span>{t.name}</span><strong>{t.qty}</strong></li>)}</ul> : <p className="text-sm text-vino/60">Sin datos todavía.</p>}
        </section>
      </div>
      <p className="text-xs text-vino/60">Nota: las ventas se calculan con el total estimado de cada pedido; los pedidos con productos “por confirmar” pueden variar.</p>
    </div>
  );
}
