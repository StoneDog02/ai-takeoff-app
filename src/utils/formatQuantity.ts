/**
 * Format quantity for display (number + unit).
 */
export function formatQuantity(quantity: number, unit: string): string {
  const formatted =
    quantity % 1 === 0 ? quantity.toString() : quantity.toFixed(2)
  return `${formatted} ${unit}`
}
