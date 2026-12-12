import Link from 'next/link';
import Reveal from '@/components/Reveal';
import ProductCard from '@/components/ProductCard';
import Testimonials from '@/components/Testimonials';
import GalleryGrid from '@/components/GalleryGrid';
import AboutBlock from '@/components/AboutBlock';
import { Flower, Gift, Heart, Truck, Sparkle } from '@/components/Icons';
import { listProducts, listGallery, listTestimonials, getSetting } from '@/lib/db';

export const metadata = {
  title: { absolute: 'ETERNA FLOR | Flores eternas y ramos de rosas en Cangallo, Ayacucho' },
  alternates: { canonical: '/' },
};

const WHY = [
  [Flower, 'Flores que perduran', 'Rosas y flores eternas que conservan su belleza durante años: un recuerdo que no se marchita.'],
  [Gift, 'Regalos a tu medida', 'Personalizamos colores, tamaños, dedicatorias y accesorios para que el detalle sea único.'],
  [Heart, 'Hechos con cariño', 'Cada arreglo se elabora a mano con dedicación, creatividad y atención a los detalles.'],
  [Truck, 'Entregas en Cangallo', 'Atendemos Cangallo y localidades cercanas, previa coordinación contigo.'],
  [Sparkle, 'Pide desde tu celular', 'Elige, personaliza y confirma tu pedido directamente por WhatsApp.'],
];

export default function Home() {
  const business = getSetting('business');
  const featured = listProducts().filter((p) => p.featured).slice(0, 6);
  const gallery = listGallery();
  const testimonials = listTestimonials().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pastel via-crema to-crema">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-palo/20 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <p className="eyebrow">Florería virtual · Cangallo, Ayacucho</p>
            <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">Flores que nunca dejan de expresar lo que sientes</h1>
            <p className="max-w-lg text-base text-vino/75 sm:text-lg">Creamos arreglos florales y detalles personalizados para convertir tus momentos especiales en recuerdos inolvidables</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/catalogo" className="btn-primary">Ver catálogo</Link>
              <Link href="/personaliza" className="btn-soft">Personaliza tu regalo</Link>
            </div>
            <p className="font-display text-lg italic text-dorado">Regala emociones, conserva recuerdos</p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute inset-4 rounded-[3rem] bg-palo/30 blur-2xl" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/api/art?k=bouquet&c=%23B5253F&x=gold" alt="Ramo de rosas eternas (imagen de demostración)" className="animate-floaty relative aspect-square w-full rounded-[3rem] border-4 border-white object-cover shadow-soft" />
          </div>
        </div>
      </section>

      {/* DESTACADOS */}
      <section className="section">
        <Reveal className="mb-10 text-center">
          <p className="eyebrow">Nuestras creaciones</p>
          <h2 className="mt-2 text-3xl sm:text-4xl">Productos destacados</h2>
        </Reveal>
        {featured.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}><ProductCard product={p} whatsapp={business.whatsapp} /></Reveal>
            ))}
          </div>
        ) : (
          <p className="text-center text-vino/70">Pronto agregaremos nuestros productos destacados.</p>
        )}
        <div className="mt-10 text-center"><Link href="/catalogo" className="btn-soft">Ver todo el catálogo</Link></div>
      </section>

      {/* MOTIVOS */}
      <section className="bg-white/60">
        <div className="section">
          <Reveal className="mb-10 text-center">
            <p className="eyebrow">¿Por qué elegirnos?</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Motivos para elegir ETERNA FLOR</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY.map(([Icon, title, text], i) => (
              <Reveal key={title} delay={i * 80} className="card flex flex-col items-center gap-3 p-6 text-center">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-pastel text-vino"><Icon width={28} height={28} /></span>
                <h3 className="text-lg">{title}</h3>
                <p className="text-sm text-vino/70">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA personalizador */}
      <section className="section">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-vino px-6 py-12 text-center text-pastel sm:px-12">
          <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-palo/20 blur-2xl" />
          <h2 className="font-display text-3xl text-white sm:text-4xl">Diseña tu regalo</h2>
          <p className="mx-auto mt-3 max-w-xl text-pastel/85">Elige el tipo de ramo, los colores, el tamaño y la envoltura. Añade una dedicatoria y envíanos tu idea por WhatsApp.</p>
          <Link href="/personaliza" className="btn-gold mt-6">Empezar a diseñar</Link>
        </Reveal>
      </section>

      {/* GALERÍA */}
      {gallery.length > 0 && (
        <section className="section !pt-0">
          <Reveal className="mb-10 text-center">
            <p className="eyebrow">Galería</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Trabajos que enamoran</h2>
          </Reveal>
          <GalleryGrid items={gallery} limit={6} />
          <div className="mt-8 text-center"><Link href="/galeria" className="btn-soft">Ver toda la galería</Link></div>
        </section>
      )}

      <Testimonials items={testimonials} />
      <AboutBlock business={business} />
    </>
  );
}
