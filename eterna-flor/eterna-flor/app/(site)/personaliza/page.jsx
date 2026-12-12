import Customizer from '@/components/Customizer';
import { getSetting } from '@/lib/db';

export const metadata = {
  title: 'Diseña tu regalo: ramos y detalles personalizados en Cangallo, Ayacucho',
  description: 'Personaliza tu ramo de flores eternas: elige tipo, color, tamaño, envoltura, accesorios y dedicatoria, y envía tu solicitud por WhatsApp. Regalos personalizados en Ayacucho.',
  alternates: { canonical: '/personaliza' },
};

export default function Personaliza() {
  return (
    <div className="section">
      <div className="mb-10 text-center">
        <p className="eyebrow">Personalizador</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Diseña tu regalo</h1>
        <p className="mx-auto mt-3 max-w-2xl text-vino/70">Elige cada detalle, mira el resumen y envíanos tu solicitud por WhatsApp. Te confirmamos disponibilidad y precio.</p>
      </div>
      <Customizer options={getSetting('customizer')} whatsapp={getSetting('business').whatsapp} />
    </div>
  );
}
