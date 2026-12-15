import { useMemo, useState } from 'react';

import type { Product } from '@/types/product';

/** Filters products by name, ignoring case and surrounding spaces. */
export function useProductSearch(products: Product[]) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term
      ? products.filter((product) => product.name.toLowerCase().includes(term))
      : products;
  }, [products, query]);

  return { query, setQuery, results };
}
