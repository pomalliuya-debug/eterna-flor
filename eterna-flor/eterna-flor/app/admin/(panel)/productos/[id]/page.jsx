import { notFound } from 'next/navigation';
import ProductForm from '@/components/admin/ProductForm';
import { getProductById, listCategories, getSetting } from '@/lib/db';

export default async function EditarProducto({ params }) {
  const { id } = await params;
  const product = getProductById(Number(id));
  if (!product) notFound();
  return (
    <div className="space-y-5">
      <h1 className="text-3xl">Editar: {product.name}</h1>
      <ProductForm product={product} categories={listCategories()} occasions={getSetting('occasions')} />
    </div>
  );
}
