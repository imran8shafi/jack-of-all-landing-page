// Populate with the owner's approved offer and hosted payment link.
// The payment provider must verify payment and deliver app access.
export const offer = {
  priceLabel: '$12.99',
  accessPeriod: 'Lifetime access',
  purchaseTerms: 'Lifetime access is available exclusively through this limited-time prepaid offer. Pay $12.99 once upfront. No recurring subscription. The offer is limited-time; your access is lifetime.',
  checkoutUrl: 'https://wise.com/pay/business/imranshafi?utm_source=open_link',
  provider: 'generic' as 'generic' | 'stripe',
};
export function validCheckoutUrl(value: string) {
  try { const url = new URL(value); return url.protocol === 'https:' && !url.username && !url.password; }
  catch { return false; }
}
export const checkoutReady = Boolean(offer.priceLabel && offer.accessPeriod && offer.purchaseTerms && validCheckoutUrl(offer.checkoutUrl));
export function buildCheckoutUrl(email: string) {
  if (!checkoutReady) throw new Error('Checkout is not configured');
  const url = new URL(offer.checkoutUrl);
  if (offer.provider === 'stripe') url.searchParams.set('prefilled_email', email);
  return url.toString();
}
