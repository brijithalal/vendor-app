import { Redirect, useLocalSearchParams, useRouter } from 'expo-router';

import { ProductForm } from '@/components/ProductForm';
import { useProducts } from '@/context/ProductContext';
import { useToast } from '@/context/ToastContext';

export default function EditProductScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getProductById, updateProduct } = useProducts();
  const showToast = useToast();
  const product = getProductById(id);

  // The details screen explains that the product doesn't exist.
  if (!product) return <Redirect href={{ pathname: '/product/[id]', params: { id } }} />;

  const returnToDetails = () => router.dismissTo({ pathname: '/product/[id]', params: { id } });

  return (
    <ProductForm
      title="Edit Product"
      subtitle="Update your product's details"
      submitLabel="Save Changes"
      initialValues={{
        image: product.image,
        name: product.name,
        price: String(product.price),
        description: product.description,
      }}
      onBack={returnToDetails}
      onSubmit={async (details) => {
        await updateProduct(id, details);
        returnToDetails();
        showToast('Product updated');
      }}
    />
  );
}
