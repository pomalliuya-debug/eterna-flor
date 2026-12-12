import Link from 'next/link';
import { listProducts } from '@/lib/db';
import ProductRowActions from '@/components/admin/ProductRowActions';
import { money, effectivePrice } from '@/lib/util';

export default function ProductosAdmin() {
  const products = listProducts({ onlyActive: false });
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl">Productos <span className="text-lg text-vino/50">({products.length})</span></h1>
        <Link href="/admin/productos/nuevo" className="btn-primary">+ Nuevo producto</Link>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="border-b border-pastel text-left text-xs text-vino/60">
            <tr><th className="p-3">Producto</th><th className="p-3">Categoría</th><th className="p-3">Precio</th><th className="p-3">Estado</th><th className="p-3 text-right">Acciones</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-pastel/60 last:border-0">
                <td className="p-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.images[0] || '/api/art?k=bouquet'} alt="" className="h-12 w-12 rounded-xl object-cover" />
                    <div><p className="font-medium">{p.name}</p>{p.is_demo && <p className="text-[11px] text-dorado">Demostración</p>}</div>
                  </div>
                </td>
                <td className="p-3 text-vino/70">{p.category_name || '—'}</td>
                <td className="p-3">{effectivePrice(p) != null ? money(effectivePrice(p)) : <span className="text-vino/50">Sin precio</span>}</td>
                <td className="p-3">{p.active ? 'Visible' : 'Oculto'}{p.featured && ' · Destacado'}</td>
                <td className="p-3"><ProductRowActions id={p.id} name={p.name} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
