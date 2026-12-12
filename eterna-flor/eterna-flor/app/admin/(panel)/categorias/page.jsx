import CategoriesManager from '@/components/admin/CategoriesManager';
import { listCategories, getSetting } from '@/lib/db';

export default function CategoriasAdmin() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Categorías y ocasiones</h1>
      <CategoriesManager categories={listCategories()} occasions={getSetting('occasions')} />
    </div>
  );
}
