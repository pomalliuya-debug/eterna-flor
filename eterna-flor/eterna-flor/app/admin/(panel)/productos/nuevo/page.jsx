import ProductForm from '@/components/admin/ProductForm';
import { listCategories, getSetting } from '@/lib/db';

export default function NuevoProducto() {
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Nuevo producto</h1>
      <ProductForm categories={listCategories()} occasions={getSetting('occasions')} />
    </div>
  );
}
