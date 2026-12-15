import type { Product } from '@/types/product';

/** Returns the products whose name or description contains every word of the query. */
export function searchProducts(products: Product[], query: string): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return products;

  return products.filter((product) => {
    const text = `${product.name} ${product.description}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}
