import { notFound } from 'next/navigation';
import ProductDetail from '@/components/ProductDetail';
import ProductCard from '@/components/ProductCard';
import { getProductBySlug, listProducts, getSetting } from '@/lib/db';
import { effectivePrice, SITE_URL } from '@/lib/util';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProductBySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name} en Cangallo, Ayacucho`,
    description: `${p.name}: ${p.description}`.slice(0, 160),
    alternates: { canonical: `/producto/${p.slug}` },
    openGraph: { images: [p.images[0] || '/api/art?k=bouquet'] },
  };
}

export default async function ProductoPage({ params }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product || !product.active) notFound();
  const business = getSetting('business');
  const related = listProducts().filter((p) => p.id !== product.id && p.category_id === product.category_id).slice(0, 3);
  const price = effectivePrice(product);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: (product.images[0] || '').startsWith('http') ? product.images[0] : SITE_URL + (product.images[0] || ''),
    ...(price != null ? { offers: { '@type': 'Offer', priceCurrency: 'PEN', price: price, availability: 'https://schema.org/InStock', url: `${SITE_URL}/producto/${product.slug}` } } : {}),
  };
  return (
    <div className="section">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductDetail product={product} whatsapp={business.whatsapp} />
      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="mb-6 text-2xl sm:text-3xl">También te puede gustar</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.id} product={p} whatsapp={business.whatsapp} />)}
          </div>
        </div>
      )}
    </div>
  );
}
