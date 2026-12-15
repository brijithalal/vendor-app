import { useRouter } from 'expo-router';

import { ProductForm } from '@/components/ProductForm';
import { useProducts } from '@/context/ProductContext';

export default function AddProductScreen() {
  const router = useRouter();
  const { addProduct } = useProducts();

  return (
    <ProductForm
      title="Add Product"
      subtitle="Add a new product to your inventory"
      submitLabel="Add Product"
      onBack={() => router.dismissTo('/')}
      onSubmit={async (details) => {
        await addProduct({ ...details, status: 'active' });
        router.dismissTo('/');
      }}
    />
  );
}
