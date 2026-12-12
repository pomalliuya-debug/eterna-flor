import Link from 'next/link';
import { listOrders } from '@/lib/db';
import { ORDER_STATUSES } from '@/lib/defaults';
import { money } from '@/lib/util';

const COLORS = { Pendiente: 'bg-amber-100 text-amber-800', Confirmado: 'bg-blue-100 text-blue-800', 'En preparación': 'bg-purple-100 text-purple-800', 'Listo para entregar': 'bg-teal-100 text-teal-800', 'En camino': 'bg-indigo-100 text-indigo-800', Entregado: 'bg-green-100 text-green-800', Cancelado: 'bg-red-100 text-red-800' };

export default async function PedidosAdmin({ searchParams }) {
  const sp = await searchParams;
  const filter = ORDER_STATUSES.includes(sp.estado) ? sp.estado : '';
  const orders = listOrders().filter((o) => !filter || o.status === filter);
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Pedidos</h1>
      <div className="flex flex-wrap gap-2 text-sm">
        <Link href="/admin/pedidos" className={`rounded-full px-4 py-1.5 ${!filter ? 'bg-vino text-white' : 'bg-pastel/60'}`}>Todos</Link>
        {ORDER_STATUSES.map((s) => <Link key={s} href={`/admin/pedidos?estado=${encodeURIComponent(s)}`} className={`rounded-full px-4 py-1.5 ${filter === s ? 'bg-vino text-white' : 'bg-pastel/60'}`}>{s}</Link>)}
      </div>
      {orders.length ? (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="border-b border-pastel text-left text-xs text-vino/60"><tr><th className="p-3">Código</th><th className="p-3">Cliente</th><th className="p-3">Entrega</th><th className="p-3">Total est.</th><th className="p-3">Estado</th><th className="p-3" /></tr></thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-pastel/60 last:border-0">
                  <td className="p-3 font-medium">{o.code}<span className="block text-[11px] font-normal text-vino/50">{o.created_at}</span></td>
                  <td className="p-3">{o.customer_name}<span className="block text-xs text-vino/60">{o.phone}</span></td>
                  <td className="p-3 text-vino/70">{o.district}{o.delivery_date && <span className="block text-xs">{o.delivery_date}</span>}</td>
                  <td className="p-3">{money(o.total)}{(o.has_unpriced || o.shipping_fee == null) && <span className="block text-[11px] text-vino/50">por confirmar</span>}</td>
                  <td className="p-3"><span className={`rounded-full px-3 py-1 text-xs ${COLORS[o.status]}`}>{o.status}</span></td>
                  <td className="p-3"><Link href={`/admin/pedidos/${o.id}`} className="underline">Ver</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="card p-8 text-center text-vino/60">No hay pedidos {filter ? `en estado “${filter}”` : 'todavía'}.</p>}
    </div>
  );
}
