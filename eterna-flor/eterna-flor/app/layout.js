import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import './globals.css';
import { SITE_URL } from '@/lib/util';

// La tienda lee la base de datos en cada solicitud (precios y productos siempre actualizados)
export const dynamic = 'force-dynamic';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'ETERNA FLOR | Flores eternas y regalos personalizados en Cangallo, Ayacucho',
    template: '%s | ETERNA FLOR Cangallo',
  },
  description:
    'Florería en Cangallo, Ayacucho: ramos de rosas eternas, cajas sorpresa y detalles personalizados para cumpleaños, aniversarios y ocasiones especiales. Pide por WhatsApp.',
  keywords: [
    'flores eternas en Cangallo', 'ramos de rosas en Cangallo', 'florería en Cangallo Ayacucho', 'regalos personalizados en Ayacucho',
    'ramos de flores para cumpleaños', 'detalles personalizados en Cangallo',
  ],
  openGraph: {
    type: 'website',
    locale: 'es_PE',
    siteName: 'ETERNA FLOR',
    title: 'ETERNA FLOR | Flores eternas en Cangallo, Ayacucho',
    description: 'Regala emociones, conserva recuerdos. Ramos de flores eternas y regalos personalizados en Cangallo.',
    images: ['/api/art?k=bouquet&c=%23E58FB0'],
  },
  other: { 'geo.region': 'PE-AYA', 'geo.placename': 'Cangallo, Ayacucho' },
};

export const viewport = { themeColor: '#F8D7E5', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="es-PE">
      <body>{children}</body>
    </html>
  );
}
