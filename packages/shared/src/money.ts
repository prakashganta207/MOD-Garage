const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** Formats whole rupees with Indian digit grouping, e.g. 125000 → "₹1,25,000". */
export function formatInr(rupees: number): string {
  return inrFormatter.format(rupees);
}
