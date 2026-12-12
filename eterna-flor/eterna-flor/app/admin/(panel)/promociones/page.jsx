import PromoManager from '@/components/admin/PromoManager';
import { listPromotions } from '@/lib/db';

export default function PromocionesAdmin() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Promociones</h1>
      <p className="text-sm text-vino/70">Crea códigos de descuento que el cliente puede aplicar en su carrito. Para ofertas directas, usa el “Precio en oferta” de cada producto.</p>
      <PromoManager promos={listPromotions()} />
    </div>
  );
}
