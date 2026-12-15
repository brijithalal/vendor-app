import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import { sampleProducts } from '@/services/sampleProducts';
import type { NewProduct, Product, ProductStatus } from '@/types/product';

interface ProductContextValue {
  products: Product[];
  addProduct: (product: NewProduct) => Product;
  getProductById: (id: string) => Product | undefined;
  updateProductStatus: (id: string, status: ProductStatus) => void;
}

const ProductContext = createContext<ProductContextValue | null>(null);

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(sampleProducts);

  const addProduct = useCallback((product: NewProduct) => {
    const created: Product = { ...product, id: createId() };
    setProducts((current) => [created, ...current]);
    return created;
  }, []);

  const getProductById = useCallback(
    (id: string) => products.find((product) => product.id === id),
    [products],
  );

  const updateProductStatus = useCallback((id: string, status: ProductStatus) => {
    setProducts((current) =>
      current.map((product) => (product.id === id ? { ...product, status } : product)),
    );
  }, []);

  const value = useMemo(
    () => ({ products, addProduct, getProductById, updateProductStatus }),
    [products, addProduct, getProductById, updateProductStatus],
  );

  return <ProductContext.Provider value={value}>{children}</ProductContext.Provider>;
}

export function useProducts(): ProductContextValue {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }

  return context;
}
