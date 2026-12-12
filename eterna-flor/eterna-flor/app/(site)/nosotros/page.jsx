import AboutBlock from '@/components/AboutBlock';
import Testimonials from '@/components/Testimonials';
import { getSetting, listTestimonials } from '@/lib/db';

export const metadata = {
  title: 'Nosotros: florería de flores eternas en Cangallo, Ayacucho',
  description: 'Conoce ETERNA FLOR, un emprendimiento de la provincia de Cangallo, Ayacucho, que crea ramos de flores eternas y regalos personalizados con cariño.',
  alternates: { canonical: '/nosotros' },
};

export default function Nosotros() {
  return (
    <>
      <AboutBlock business={getSetting('business')} />
      <Testimonials items={listTestimonials()} />
    </>
  );
}
