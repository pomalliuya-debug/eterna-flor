import ContentManager from '@/components/admin/ContentManager';
import { listGallery, listTestimonials } from '@/lib/db';

export default function ContenidoAdmin() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Galería y opiniones</h1>
      <ContentManager gallery={listGallery()} testimonials={listTestimonials({ onlyActive: false })} />
    </div>
  );
}
