/** Formats a rupee amount with Indian digit grouping, e.g. 124999 -> "₹1,24,999". */
export function formatPrice(price: number): string {
  const hasPaise = !Number.isInteger(price);

  return `₹${price.toLocaleString('en-IN', {
    minimumFractionDigits: hasPaise ? 2 : 0,
    maximumFractionDigits: 2,
  })}`;
}
