import CatalogClient from '@/components/CatalogClient';
import { listProducts, listCategories, getSetting } from '@/lib/db';

export const metadata = {
  title: 'Catálogo: ramos de rosas y flores eternas en Cangallo, Ayacucho',
  description: 'Ramos de rosas eternas, cajas sorpresa, cartas, cuadros y detalles personalizados en Cangallo, Ayacucho. Filtra por categoría, precio y ocasión y consulta por WhatsApp.',
  alternates: { canonical: '/catalogo' },
};

export default async function Catalogo({ searchParams }) {
  const sp = await searchParams;
  const one = (v) => (Array.isArray(v) ? v[0] : v) || '';
  return (
    <div className="section">
      <div className="mb-8 text-center">
        <p className="eyebrow">Catálogo</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Flores eternas y detalles personalizados</h1>
        <p className="mx-auto mt-3 max-w-2xl text-vino/70">Ramos de rosas, cajas sorpresa y regalos para cada ocasión en Cangallo, Ayacucho.</p>
      </div>
      <CatalogClient
        products={listProducts()}
        categories={listCategories().map((c) => ({ slug: c.slug, name: c.name }))}
        occasions={getSetting('occasions')}
        whatsapp={getSetting('business').whatsapp}
        initial={{ cat: one(sp.cat), occ: one(sp.occ), min: one(sp.min), max: one(sp.max), q: one(sp.q) }}
      />
    </div>
  );
}
