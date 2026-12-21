import { ORG } from '../data/site';

// Asks our server for a Square payment link that returns the donor to /gracias after paying.
// Returns the URL, or the old fixed Square link if the server cannot create one
// (so donations never stop working), or if the amount is outside the supported $1-$100 range.
export async function getCheckoutUrl(amount) {
  const value = Number(amount);
  if (!Number.isInteger(value) || value < 1 || value > 100) return ORG.donateUrl;
  try {
    const res = await fetch('/api/create-donation-link', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ amount: value }),
    });
    if (!res.ok) throw new Error('bad status');
    const { url } = await res.json();
    return url || ORG.donateUrl;
  } catch {
    return ORG.donateUrl;
  }
}
