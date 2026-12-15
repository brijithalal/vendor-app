import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';

import { deleteProductImage, saveProductImage } from '@/services/productImages';
import { loadProducts, saveProducts } from '@/services/productStorage';
import { sampleProducts } from '@/services/sampleProducts';
import type { NewProduct, Product, ProductDetails, ProductStatus } from '@/types/product';

type LoadStatus = 'loading' | 'ready' | 'error';

interface ProductContextValue {
  products: Product[];
  /** Whether the saved products have been loaded from storage. */
  loadStatus: LoadStatus;
  retryLoad: () => void;
  /** Saves the product and its photo. Rejects, changing nothing, if they can't be saved. */
  addProduct: (product: NewProduct) => Promise<Product>;
  getProductById: (id: string) => Product | undefined;
  /** Saves the edited details and any new photo. Rejects, changing nothing, on failure. */
  updateProduct: (id: string, details: ProductDetails) => Promise<void>;
  /** Removes the product and its photo. Rejects, changing nothing, on failure. */
  deleteProduct: (id: string) => Promise<void>;
  /** Rejects, changing nothing, if the new status can't be saved. */
  updateProductStatus: (id: string, status: ProductStatus) => Promise<void>;
}

const ProductContext = createContext<ProductContextValue | null>(null);

const createId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

export function ProductProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loadStatus, setLoadStatus] = useState<LoadStatus>('loading');

  // The last saved list, and a queue so each change builds on the one before it.
  const savedProducts = useRef<Product[]>([]);
  const queue = useRef<Promise<void>>(Promise.resolve());

  const load = useCallback(async () => {
    try {
      const loaded = (await loadProducts()) ?? sampleProducts;
      savedProducts.current = loaded;
      setProducts(loaded);
      setLoadStatus('ready');
    } catch (error) {
      // Don't fall back to the samples: the next save would replace the user's products.
      if (__DEV__) console.warn('Could not load products', error);
      setLoadStatus('error');
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const retryLoad = useCallback(() => {
    setLoadStatus('loading');
    load();
  }, [load]);

  /** The only way the list changes: save first, then show the result. */
  const changeProducts = useCallback((change: (current: Product[]) => Product[]) => {
    const task = queue.current.then(async () => {
      const next = change(savedProducts.current);
      await saveProducts(next);
      savedProducts.current = next;
      setProducts(next);
    });

    // A failed change must not block later ones; its caller still gets the error.
    queue.current = task.catch((error) => {
      if (__DEV__) console.warn('Could not save products', error);
    });
    return task;
  }, []);

  const addProduct = useCallback(
    async (product: NewProduct) => {
      const id = createId();
      const image = await saveProductImage(product.image, id);
      const created: Product = { ...product, id, image };

      try {
        await changeProducts((current) => [created, ...current]);
      } catch (error) {
        deleteProductImage(image);
        throw error;
      }
      return created;
    },
    [changeProducts],
  );

  const getProductById = useCallback(
    (id: string) => products.find((product) => product.id === id),
    [products],
  );

  const updateProduct = useCallback(
    async (id: string, details: ProductDetails) => {
      const previous = savedProducts.current.find((product) => product.id === id);
      if (!previous) throw new Error(`Product ${id} not found`);

      const hasNewImage = details.image !== previous.image;
      // A new file name keeps the old photo intact until the change is saved.
      const image = hasNewImage
        ? await saveProductImage(details.image, `${id}-${Date.now()}`)
        : previous.image;

      try {
        await changeProducts((current) =>
          current.map((product) =>
            product.id === id ? { ...product, ...details, image } : product,
          ),
        );
      } catch (error) {
        if (hasNewImage) deleteProductImage(image);
        throw error;
      }
      if (hasNewImage) deleteProductImage(previous.image);
    },
    [changeProducts],
  );

  const deleteProduct = useCallback(
    async (id: string) => {
      const previous = savedProducts.current.find((product) => product.id === id);
      await changeProducts((current) => current.filter((product) => product.id !== id));
      if (previous) deleteProductImage(previous.image);
    },
    [changeProducts],
  );

  const updateProductStatus = useCallback(
    (id: string, status: ProductStatus) =>
      changeProducts((current) =>
        current.map((product) => (product.id === id ? { ...product, status } : product)),
      ),
    [changeProducts],
  );

  const value = useMemo(
    () => ({
      products,
      loadStatus,
      retryLoad,
      addProduct,
      getProductById,
      updateProduct,
      deleteProduct,
      updateProductStatus,
    }),
    [
      products,
      loadStatus,
      retryLoad,
      addProduct,
      getProductById,
      updateProduct,
      deleteProduct,
      updateProductStatus,
    ],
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
