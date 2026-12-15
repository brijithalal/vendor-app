export interface ProductFormValues {
  image: string;
  name: string;
  price: string;
  description: string;
}

export type ProductField = keyof ProductFormValues;
export type ProductFormErrors = Partial<Record<ProductField, string>>;

/** Fields in the order they appear on screen. */
export const productFields: ProductField[] = ['image', 'name', 'price', 'description'];

/** Digits with up to two decimal places, e.g. "499", "499.5" or ".50". */
const PRICE_PATTERN = /^(\d+\.?\d{0,2}|\.\d{1,2})$/;

/** Returns the numeric price, or null when the text is not a plain decimal number. */
export function parsePrice(text: string): number | null {
  const trimmed = text.trim();
  return PRICE_PATTERN.test(trimmed) ? Number(trimmed) : null;
}

/** Returns an error message for one field, or undefined when it is valid. */
export function validateField(field: ProductField, value: string): string | undefined {
  const isEmpty = value.trim().length === 0;

  switch (field) {
    case 'image':
      return isEmpty ? 'Product photo is required.' : undefined;
    case 'name':
      return isEmpty ? 'Product name is required.' : undefined;
    case 'description':
      return isEmpty ? 'Description is required.' : undefined;
    case 'price': {
      if (isEmpty) return 'Price is required.';
      const price = parsePrice(value);
      if (price === null) return 'Enter a valid price, such as 499 or 499.50.';
      return price > 0 ? undefined : 'Price must be greater than 0.';
    }
  }
}

export function validateProduct(values: ProductFormValues): ProductFormErrors {
  const errors: ProductFormErrors = {};

  for (const field of productFields) {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  }

  return errors;
}
