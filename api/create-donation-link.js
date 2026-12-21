// Vercel serverless function: creates a Square payment link on the SERVER so the donor
// is sent back to our thank-you page (/gracias) after paying.
//
// Required environment variables (set them in Vercel -> Project -> Settings -> Environment Variables,
// NEVER in the code or the repository):
//   SQUARE_ACCESS_TOKEN  - Square access token (production)
//   SQUARE_LOCATION_ID   - Square location that receives the donations
// Optional:
//   SQUARE_ENV           - "sandbox" to test with Square's sandbox (default: production)

import { randomUUID } from 'node:crypto';

const SITE = 'https://thegoldenyearsfoundation.com';
const REDIRECT_URL = `${SITE}/gracias`;
const MIN_USD = 1;
const MAX_USD = 100;

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;
  if (!accessToken || !locationId) {
    console.error('SQUARE_ACCESS_TOKEN or SQUARE_LOCATION_ID is not set');
    return res.status(500).json({ error: 'Payment configuration missing' });
  }

  const amount = Number(req.body && req.body.amount);
  if (!Number.isInteger(amount) || amount < MIN_USD || amount > MAX_USD) {
    return res.status(400).json({ error: `Amount must be a whole number between ${MIN_USD} and ${MAX_USD}` });
  }

  const base = process.env.SQUARE_ENV === 'sandbox' ? 'https://connect.squareupsandbox.com' : 'https://connect.squareup.com';

  try {
    const response = await fetch(`${base}/v2/online-checkout/payment-links`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json',
        'Square-Version': '2024-10-17',
      },
      body: JSON.stringify({
        idempotency_key: randomUUID(),
        quick_pay: {
          name: 'Donation to The Golden Years Foundation',
          price_money: { amount: amount * 100, currency: 'USD' },
          location_id: locationId,
        },
        checkout_options: {
          redirect_url: REDIRECT_URL,
          ask_for_shipping_address: false,
        },
      }),
    });

    const result = await response.json().catch(() => ({}));
    const url = result && result.payment_link && result.payment_link.url;
    if (!response.ok || !url) {
      // Log the Square error on the server only; never expose details to the browser.
      console.error('Square CreatePaymentLink failed', response.status, JSON.stringify(result && result.errors));
      return res.status(502).json({ error: 'Could not create payment link' });
    }

    return res.status(200).json({ url });
  } catch (error) {
    console.error('Square request error:', error);
    return res.status(502).json({ error: 'Could not create payment link' });
  }
}
