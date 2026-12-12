import CartClient from '@/components/CartClient';
import { getSetting } from '@/lib/db';

export const metadata = { title: 'Carrito de compras', robots: { index: false } };

export default function Carrito() {
  return (
    <div className="section">
      <h1 className="mb-8 text-4xl">Tu carrito</h1>
      <CartClient shipping={getSetting('shipping')} />
    </div>
  );
}
