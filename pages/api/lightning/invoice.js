import catalog from '../../../db/data.json';
import storefront from '../../../config/storefront.json';
import { createHmac } from 'crypto';

const configured = () => process.env.PHOENIXD_URL && process.env.PHOENIXD_PASSWORD && process.env.LIGHTNING_SATS_PER_CURRENCY_UNIT;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!configured()) return res.status(503).json({ error: 'Lightning checkout is not configured on this store.' });

  const items = req.body?.items;
  if (!Array.isArray(items) || !items.length || items.length > 50) {
    return res.status(400).json({ error: 'Your cart is empty or invalid.' });
  }

  const products = new Map(catalog.data.map((product) => [String(product.id), product]));
  let subtotal = 0;
  for (const item of items) {
    const product = products.get(String(item.id));
    const quantity = Number(item.quantity || 1);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
      return res.status(400).json({ error: 'A product or quantity in your cart is invalid.' });
    }
    if (product.currency !== storefront.currency) return res.status(400).json({ error: 'A product currency does not match the store currency.' });
    const price = Number(product.price);
    if (!Number.isFinite(price) || price <= 0) return res.status(400).json({ error: 'A product price in the catalog is invalid.' });
    subtotal += price * quantity;
  }

  const satsPerUnit = Number(process.env.LIGHTNING_SATS_PER_CURRENCY_UNIT);
  const amountSat = Math.ceil(subtotal * satsPerUnit);
  if (!Number.isFinite(amountSat) || amountSat < 1 || amountSat > 2100000000000000) {
    return res.status(400).json({ error: 'The store Lightning rate is invalid.' });
  }

  try {
    const baseUrl = process.env.PHOENIXD_URL.replace(/\/$/, '');
    const auth = Buffer.from(`:${process.env.PHOENIXD_PASSWORD}`).toString('base64');
    const params = new URLSearchParams({ amountSat: String(amountSat), description: `Order ${Date.now()}`, expirySeconds: '900' });
    const response = await fetch(`${baseUrl}/createinvoice`, {
      method: 'POST',
      headers: { Authorization: `Basic ${auth}`, 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params,
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok) throw new Error(`phoenixd returned ${response.status}`);
    const invoice = await response.json();
    if (invoice.amountSat !== amountSat || !/^[a-f0-9]{64}$/i.test(String(invoice.paymentHash || '')) || !invoice.serialized) {
      throw new Error('phoenixd returned an invalid invoice');
    }
    const statusToken = createHmac('sha256', process.env.PHOENIXD_PASSWORD)
      .update(`${invoice.paymentHash}:${amountSat}`)
      .digest('hex');
    return res.status(200).json({ paymentRequest: invoice.serialized, paymentHash: invoice.paymentHash, amountSat, statusToken });
  } catch (error) {
    console.error('Phoenixd invoice creation failed:', error.message);
    return res.status(502).json({ error: 'Could not create a Lightning invoice. Please try again.' });
  }
}
