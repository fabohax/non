export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const { paymentHash } = req.query;
  if (!/^[a-f0-9]{64}$/i.test(String(paymentHash || ''))) return res.status(400).json({ error: 'Invalid payment reference.' });
  if (!process.env.PHOENIXD_URL || !process.env.PHOENIXD_PASSWORD) {
    return res.status(503).json({ error: 'Lightning checkout is not configured on this store.' });
  }
  try {
    const auth = Buffer.from(`:${process.env.PHOENIXD_PASSWORD}`).toString('base64');
    const url = `${process.env.PHOENIXD_URL.replace(/\/$/, '')}/payments/incoming/${paymentHash}`;
    const response = await fetch(url, { headers: { Authorization: `Basic ${auth}` }, signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`phoenixd returned ${response.status}`);
    const payment = await response.json();
    return res.status(200).json({ isPaid: Boolean(payment.isPaid), isExpired: Boolean(payment.isExpired), receivedSat: payment.receivedSat || 0 });
  } catch (error) {
    console.error('Phoenixd payment lookup failed:', error.message);
    return res.status(502).json({ error: 'Could not check payment status.' });
  }
}
