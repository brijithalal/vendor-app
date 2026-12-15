import AsyncStorage from '@react-native-async-storage/async-storage';

import { resolveProductImage } from '@/services/productImages';
import type { Product } from '@/types/product';

const STORAGE_KEY = '@vendor_app/products';
const UNREADABLE_KEY = '@vendor_app/products_unreadable';

/**
 * Returns the saved products, or null if there are none yet.
 * Rejects if storage can't be read, so callers never mistake a failure for "nothing saved".
 */
export async function loadProducts(): Promise<Product[] | null> {
  const json = await AsyncStorage.getItem(STORAGE_KEY);
  if (json === null) return null;

  const products = parseProducts(json);

  if (!products) {
    // Retrying can't fix damaged data. Keep a copy instead of losing it, then start fresh.
    if (__DEV__) console.warn('Saved products are damaged; a copy was kept in', UNREADABLE_KEY);
    await AsyncStorage.setItem(UNREADABLE_KEY, json);
    return null;
  }

  return products.map((product) => ({ ...product, image: resolveProductImage(product.image) }));
}

export async function saveProducts(products: Product[]): Promise<void> {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function parseProducts(json: string): Product[] | null {
  try {
    const data: unknown = JSON.parse(json);
    return Array.isArray(data) && data.every(isProduct) ? data : null;
  } catch {
    return null;
  }
}

function isProduct(value: unknown): value is Product {
  if (typeof value !== 'object' || value === null) return false;
  const product = value as Record<keyof Product, unknown>;

  return (
    typeof product.id === 'string' &&
    typeof product.name === 'string' &&
    typeof product.price === 'number' &&
    typeof product.description === 'string' &&
    typeof product.image === 'string' &&
    (product.status === 'active' || product.status === 'inactive')
  );
}
