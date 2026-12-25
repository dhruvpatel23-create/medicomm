import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, ChevronDown, TicketPercent } from 'lucide-react';
import { apiRequest } from '../lib/api';
import './checkout.css';

const featuredCoupon = { code: 'MEDULLA20', discountPercent: 20 };

let checkoutScript;
export function loadRazorpayCheckout() {
  if (window.Razorpay) return Promise.resolve();
  if (checkoutScript) return checkoutScript;
  checkoutScript = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    const timer = setTimeout(() => fail(), 20000);
    function fail() { clearTimeout(timer); script.remove(); checkoutScript = null; reject(new Error('Could not load secure checkout. Check your connection and try again.')); }
    script.onload = () => { clearTimeout(timer); if (window.Razorpay) resolve(); else fail(); };
    script.onerror = fail;
    document.head.appendChild(script);
  });
  return checkoutScript;
}

export default function RazorpayCheckout({ plan, user, guest, onVerified }) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(null);
  const [coupon, setCoupon] = useState('');
  const [quote, setQuote] = useState(null);
  const [couponMessage, setCouponMessage] = useState('');
  const [couponBusy, setCouponBusy] = useState(false);
  const quoteRequest = useRef(0);
  const couponLocked = busy || Boolean(pending) || Boolean(user?.hasPracticeAccess);
  const featuredApplied = quote?.coupon === featuredCoupon.code;
  useEffect(() => { quoteRequest.current++; setQuote(null); setCouponMessage(''); setCouponBusy(false); }, [plan.id]);
  async function applyCoupon(code) {
    if (couponLocked || couponBusy) return;
    const request = ++quoteRequest.current;
    setCoupon(code);
    setCouponBusy(true); setCouponMessage(''); setQuote(null);
    try {
      if (!code.trim()) throw new Error('Enter your coupon code first.');
      const result = await apiRequest('/api/payment-quote', { method: 'POST', body: JSON.stringify({ planId: plan.id, coupon: code }) });
      if (request === quoteRequest.current) {
        setQuote(result); setCoupon(result.coupon);
        const total = new Intl.NumberFormat('en-IN', { style: 'currency', currency: result.currency, maximumFractionDigits: 2 }).format(result.amount / 100);
        setCouponMessage(`Coupon applied. Your total is now ${total}.`);
      }
    } catch (error) { if (request === quoteRequest.current) setCouponMessage(error.message); }
    finally { if (request === quoteRequest.current) setCouponBusy(false); }
  }
  const amount = quote?.amount ?? plan.amount;
  const lock = useRef(false);
  const checkout = useRef(null);
  const storageKey = `medulla-payment-verification:${user?.id}`;
  useEffect(() => {
    try { const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null'); setPending(saved); if (saved) setMessage('A previous payment needs verification. Check its status before paying again.'); } catch { /* No recoverable callback. */ }
    return () => checkout.current?.close();
  }, [storageKey]);
  function remember(value) {
    setPending(value);
    try { if (value) sessionStorage.setItem(storageKey, JSON.stringify(value)); else sessionStorage.removeItem(storageKey); } catch { /* The retry remains available in this tab. */ }
  }
  async function verify(result) {
    setBusy(true); lock.current = true;
    setMessage('Verifying your payment…');
    try {
      const data = await apiRequest('/api/verify-payment', { method: 'POST', body: JSON.stringify(result), timeoutMs: 30000 });
      if (data.paid) { remember(null); onVerified?.(data); setMessage(`${data.test_mode ? 'Test payment' : 'Payment'} confirmed. Practice is unlocked. Reference: ${data.payment_id}.`); }
      else setMessage('Payment authorized; capture is pending. Check payment status again before making another payment.');
    } catch (error) { setMessage(`${error.message} Your payment is not confirmed here. Retry verification before paying again.`); }
    finally { lock.current = false; setBusy(false); }
  }
  async function pay() {
    if (lock.current || pending || guest || couponBusy || user?.hasPracticeAccess) return;
    lock.current = true; setBusy(true); setMessage('Opening secure checkout…');
    try {
      await loadRazorpayCheckout();
      const order = await apiRequest('/api/create-order', { method: 'POST', body: JSON.stringify({ planId: plan.id, amount, currency: plan.currency, coupon: quote?.coupon || '' }), timeoutMs: 30000 });
      let completed = false;
      let failed = false;
      const modal = new window.Razorpay({
        key: order.key_id, order_id: order.order_id, amount: order.amount, currency: order.currency,
        name: 'Medulla', description: `${plan.name} — annual plan`,
        prefill: { name: user?.name, email: user?.email, contact: user?.contactNumber },
        theme: { color: '#2563eb' },
        handler: result => { completed = true; remember(result); void verify(result); },
        modal: { ondismiss: () => { if (!completed) { lock.current = false; setBusy(false); if (!failed) setMessage('Checkout cancelled. No payment was confirmed.'); } } },
      });
      modal.on('payment.failed', event => { failed = true; setMessage(event.error?.description || 'Payment failed. Please retry in checkout or close it.'); });
      checkout.current = modal;
      setMessage(order.test_mode ? 'Test mode: no real money will be collected.' : 'Complete your payment in the secure checkout window.');
      modal.open();
    } catch (error) { lock.current = false; setBusy(false); setMessage(error.message); }
  }
  return <div className="payment-summary">
    <div><span>Selected plan</span><strong>Medulla {plan.name}</strong></div>
    <div><span>Billing</span><strong>Annual · one-time payment</strong></div>
    <form className={`checkout-coupon ${quote ? 'checkout-coupon-applied' : ''}`} onSubmit={event => { event.preventDefault(); void applyCoupon(coupon); }}>
      <label htmlFor="checkout-coupon">Have a coupon code?</label>
      <div className="checkout-coupon-input"><input id="checkout-coupon" autoComplete="off" maxLength={40} placeholder="Enter code" value={coupon} disabled={couponLocked} onChange={event => { quoteRequest.current++; setCouponBusy(false); setCoupon(event.target.value); setQuote(null); setCouponMessage(''); }} /><button type="submit" disabled={couponLocked || couponBusy}>{couponBusy ? 'Checking…' : quote ? 'Applied ✓' : 'Apply'}</button></div>
      {couponMessage && <p role="status" className="checkout-coupon-feedback">{couponMessage}</p>}
    </form>
    <details className="checkout-offers">
      <summary className="checkout-offers-trigger">
        <TicketPercent size={19} aria-hidden="true" />
        <span>Cupones</span>
        <ChevronDown className="checkout-offers-chevron" size={18} aria-hidden="true" />
      </summary>
      <article className="checkout-offer">
        <div className="checkout-offer-details">
          <code>{featuredCoupon.code}</code>
          <strong>{featuredCoupon.discountPercent}% off your plan</strong>
        </div>
        <button type="button" className="checkout-offer-action" disabled={couponLocked || couponBusy || featuredApplied} data-applied={featuredApplied}
          aria-label={featuredApplied ? `${featuredCoupon.code} applied` : `Apply ${featuredCoupon.code}`}
          onClick={() => void applyCoupon(featuredCoupon.code)}>
          {featuredApplied ? <>Applied <Check size={15} aria-hidden="true" /></> : <>Apply offer <ArrowRight size={15} aria-hidden="true" /></>}
        </button>
      </article>
    </details>
    {quote && <div><span>Plan price</span><del>₹{plan.amount / 100}</del></div>}
    {quote && <div className="checkout-savings"><span>{quote.coupon} savings</span><strong>−₹{(plan.amount - amount) / 100}</strong></div>}
    <div className="checkout-total"><span>Total payable</span><strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: plan.currency, maximumFractionDigits: 2 }).format(amount / 100)}</strong></div>
    <button className="button button-primary" disabled={busy || couponBusy || guest || Boolean(pending) || user?.hasPracticeAccess} onClick={pay}>{user?.hasPracticeAccess ? 'Practice unlocked ✓' : busy ? 'Processing…' : 'Pay securely with Razorpay'}</button>
    {pending && <button className="button button-secondary" disabled={busy} onClick={() => void verify(pending)}>Check payment status</button>}
    {guest && <small>Sign in to make a payment and save it to your account.</small>}
    {message && <p className="form-message" role="status">{message}</p>}
    <small>Card and UPI details are collected by Razorpay.</small>
  </div>;
}
