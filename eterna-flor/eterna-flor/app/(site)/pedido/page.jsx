import CheckoutClient from '@/components/CheckoutClient';
import { getSetting } from '@/lib/db';

export const metadata = {
  title: 'Pedidos y entregas en Cangallo, Ayacucho',
  description: 'Realiza tu pedido de flores eternas y regalos personalizados con entrega en Cangallo y localidades cercanas. Conoce tarifas de envío y métodos de pago (Yape, Plin, transferencia).',
  alternates: { canonical: '/pedido' },
};

export default function Pedido() {
  return (
    <div className="section">
      <div className="mb-8">
        <p className="eyebrow">Pedidos y entregas</p>
        <h1 className="mt-2 text-4xl">Completa tu pedido</h1>
        <p className="mt-2 text-vino/70">Entregamos en Cangallo y localidades cercanas, previa coordinación.</p>
      </div>
      <CheckoutClient shipping={getSetting('shipping')} payments={getSetting('payments')} />
    </div>
  );
}
