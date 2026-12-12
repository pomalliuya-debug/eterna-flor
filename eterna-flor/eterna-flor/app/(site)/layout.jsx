import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { getSetting } from '@/lib/db';
import { SITE_URL, onlyDigits } from '@/lib/util';

export default function SiteLayout({ children }) {
  const business = getSetting('business');
  const sameAs = [business.facebook, business.instagram, business.tiktok].filter(Boolean);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'FloristShop',
    name: 'ETERNA FLOR',
    description: 'Flores eternas, ramos de rosas y regalos personalizados en la provincia de Cangallo, Ayacucho, Perú.',
    url: SITE_URL,
    image: `${SITE_URL}/api/art?k=bouquet&c=%23E58FB0`,
    slogan: 'Regala emociones, conserva recuerdos',
    areaServed: { '@type': 'AdministrativeArea', name: 'Provincia de Cangallo, Ayacucho, Perú' },
    address: { '@type': 'PostalAddress', addressLocality: 'Cangallo', addressRegion: 'Ayacucho', addressCountry: 'PE' },
    ...(onlyDigits(business.whatsapp) ? { telephone: '+' + onlyDigits(business.whatsapp) } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
  return (
    <CartProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Header />
      <main>{children}</main>
      <Footer business={business} />
      <FloatingWhatsApp number={business.whatsapp} />
    </CartProvider>
  );
}
