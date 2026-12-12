import GalleryGrid from '@/components/GalleryGrid';
import Link from 'next/link';
import { listGallery, getSetting } from '@/lib/db';
import { Instagram } from '@/components/Icons';

export const metadata = {
  title: 'Galería de ramos de flores eternas y regalos personalizados en Cangallo',
  description: 'Mira ramos de flores eternas, cajas sorpresa, arreglos personalizados y regalos románticos elaborados por ETERNA FLOR en Cangallo, Ayacucho.',
  alternates: { canonical: '/galeria' },
};

export default function Galeria() {
  const items = listGallery();
  const business = getSetting('business');
  return (
    <div className="section">
      <div className="mb-10 text-center">
        <p className="eyebrow">Galería de trabajos</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">Creaciones hechas con cariño</h1>
        <p className="mx-auto mt-3 max-w-xl text-vino/70">Ramos de flores eternas, arreglos personalizados, cajas sorpresa y regalos románticos.</p>
      </div>
      {items.some((i) => i.is_demo) && <p className="mx-auto mb-6 max-w-xl rounded-full bg-pastel/60 px-4 py-2 text-center text-xs text-vino">Algunas imágenes son ilustraciones de demostración; se reemplazarán por trabajos reales.</p>}
      {items.length ? <GalleryGrid items={items} /> : <p className="text-center text-vino/70">Pronto publicaremos nuestros trabajos.</p>}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {business.instagram && <a href={business.instagram} target="_blank" rel="noopener noreferrer" className="btn-soft"><Instagram width={18} height={18} /> Síguenos en Instagram</a>}
        <Link href="/personaliza" className="btn-primary">Diseña tu regalo</Link>
      </div>
    </div>
  );
}
