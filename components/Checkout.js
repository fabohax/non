import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { getCart } from './Cart';
import Iconsax from './Iconsax';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [invoice, setInvoice] = useState(null);
  const [message, setMessage] = useState('');
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    setCartItems(getCart());
  }, []);

  useEffect(() => {
    if (!invoice?.paymentHash || invoice.isPaid) return undefined;
    const check = async () => {
      try {
        const params = new URLSearchParams({ amountSat: String(invoice.amountSat), token: invoice.statusToken });
        const response = await fetch(`/api/lightning/status/${invoice.paymentHash}?${params}`);
        const data = await response.json();
        if (response.ok && data.isPaid) {
          setInvoice((current) => ({ ...current, isPaid: true }));
          setMessage('Payment received. Your store owner can now confirm the order.');
        } else if (data.isExpired) {
          setMessage('This invoice expired. Close checkout and create a new invoice.');
        }
      } catch (error) {
        setMessage('Payment status is temporarily unavailable.');
      }
    };
    const interval = setInterval(check, 5000);
    check();
    return () => clearInterval(interval);
  }, [invoice]);

  const createInvoice = async () => {
    setCreating(true);
    setMessage('');
    try {
      const response = await fetch('/api/lightning/invoice', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cartItems.map((item) => ({ id: item.id })) }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not create invoice.');
      setInvoice(data);
    } catch (error) {
      setMessage(error.message);
    } finally {
      setCreating(false);
    }
  };

  const closeCheckout = () => window.location.reload();

  return (
    <div className="popup">
      <div className="popup-content text-center justify-center items-center">
        <strong><span>Lightning checkout</span></strong>
        <p>{cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart.</p>
        {!invoice && <button type="button" onClick={createInvoice} disabled={creating || !cartItems.length} className="hero-cta">
          {creating ? 'CREATING INVOICE…' : 'CREATE LIGHTNING INVOICE'}
        </button>}
        {invoice && <>
          <p>Amount: <strong>{invoice.amountSat} sats</strong></p>
          <a className="hero-cta" href={`lightning:${invoice.paymentRequest}`}>OPEN IN LIGHTNING WALLET <Iconsax name="external" /></a>
          <textarea readOnly value={invoice.paymentRequest} aria-label="Lightning invoice" onFocus={(event) => event.target.select()} />
          <button type="button" onClick={() => navigator.clipboard?.writeText(invoice.paymentRequest)}>COPY INVOICE</button>
          <p>{invoice.isPaid ? 'Payment received.' : 'Waiting for payment…'}</p>
        </>}
        {message && <p role="status">{message}</p>}
        <p className="checkout-notice">A paid invoice confirms receipt only. Fulfil orders after checking payment against your order records.</p>
        <span>
          Read the <Link href="/es/terms" className="hover:underline font-bold">Terms</Link> and <Link href="/es/privacy" className="hover:underline font-bold">Privacy Policy</Link>.
        </span>
      </div>
      <button onClick={closeCheckout} className="x" aria-label="Cerrar"><Iconsax name="close" /></button>
    </div>
  );
};

export default Checkout;
