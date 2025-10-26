export const VAT_RATE = 0.15;

export const calculateExtendedAmount = (
  quantity: number,
  price: number
): number => {
  return quantity * price;
};

export const calculateSubtotal = (
  lineItems: Array<{ extended_amount: number }>
): number => {
  return lineItems.reduce((sum, item) => sum + item.extended_amount, 0);
};

export const calculateVAT = (subtotal: number): number => {
  return subtotal * VAT_RATE;
};

export const calculateTotalDue = (subtotal: number): number => {
  const vat = calculateVAT(subtotal);
  return subtotal + vat;
};

export const formatCurrency = (amount: number): string => {
  return amount.toFixed(2);
};

export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};
