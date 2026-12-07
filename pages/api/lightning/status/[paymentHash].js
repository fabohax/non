import { createHmac, timingSafeEqual } from 'crypto';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const { paymentHash } = req.query;
  if (!/^[a-f0-9]{64}$/i.test(String(paymentHash || ''))) return res.status(400).json({ error: 'Invalid payment reference.' });
  if (!process.env.PHOENIXD_URL || !process.env.PHOENIXD_PASSWORD) {
    return res.status(503).json({ error: 'Lightning checkout is not configured on this store.' });
  }
  const expectedAmountSat = Number(req.query.amountSat);
  const statusToken = String(req.query.token || '');
  const expectedToken = createHmac('sha256', process.env.PHOENIXD_PASSWORD)
    .update(`${paymentHash}:${expectedAmountSat}`)
    .digest();
  let providedToken;
  try {
    providedToken = Buffer.from(statusToken, 'hex');
  } catch (error) {
    providedToken = Buffer.alloc(0);
  }
  if (!Number.isSafeInteger(expectedAmountSat) || expectedAmountSat < 1
    || providedToken.length !== expectedToken.length || !timingSafeEqual(providedToken, expectedToken)) {
    return res.status(400).json({ error: 'Invalid payment verification token.' });
  }
  try {
    const auth = Buffer.from(`:${process.env.PHOENIXD_PASSWORD}`).toString('base64');
    const url = `${process.env.PHOENIXD_URL.replace(/\/$/, '')}/payments/incoming/${paymentHash}`;
    const response = await fetch(url, { headers: { Authorization: `Basic ${auth}` }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`phoenixd returned ${response.status}`);
    const payment = await response.json();
    const receivedSat = Number(payment.receivedSat);
    const isPaid = payment.isPaid === true
      && Number.isSafeInteger(receivedSat)
      && receivedSat >= expectedAmountSat;
    return res.status(200).json({ isPaid, isExpired: Boolean(payment.isExpired), receivedSat: Number.isSafeInteger(receivedSat) ? receivedSat : 0 });
  } catch (error) {
    console.error('Phoenixd payment lookup failed:', error.message);
    return res.status(502).json({ error: 'Could not check payment status.' });
  }
}
