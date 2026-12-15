import { useCallback, useState } from 'react';

import {
  productFields,
  validateField,
  validateProduct,
  type ProductField,
  type ProductFormErrors,
  type ProductFormValues,
} from '@/utils/validateProduct';

const emptyValues: ProductFormValues = { image: '', name: '', price: '', description: '' };

/** Holds the draft text and error messages of the Add/Edit Product form. */
export function useProductForm(initialValues: ProductFormValues = emptyValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState<ProductFormErrors>({});

  const setValue = useCallback((field: ProductField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    // Re-check only fields already showing an error, so it clears once corrected.
    setErrors((current) =>
      current[field] ? { ...current, [field]: validateField(field, value) } : current,
    );
  }, []);

  const setError = useCallback((field: ProductField, message: string) => {
    setErrors((current) => ({ ...current, [field]: message }));
  }, []);

  /** Shows every error and returns the first invalid field, if any. */
  const validate = () => {
    const nextErrors = validateProduct(values);
    setErrors(nextErrors);
    return productFields.find((field) => nextErrors[field]);
  };

  return { values, errors, setValue, setError, validate };
}
