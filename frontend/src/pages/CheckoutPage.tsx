import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkout } from '../api/orders';
import { useCart } from '../context/CartContext';

export default function CheckoutPage() {
  const { total, lines, clear } = useCart();
  const navigate = useNavigate();
  const [address, setAddress] = useState('');
  const [method, setMethod] = useState('cash_on_delivery');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!lines.length) return <p className="text-slate-500">Add items to your cart before checkout.</p>;

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      await checkout({ shipping_address: address, payment_method: method });
      clear();
      navigate('/orders');
    } catch {
      setError('Checkout failed. Sign in and make sure the API is running.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-xl space-y-5 rounded-xl border bg-white p-6">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <label className="block text-sm font-semibold">Shipping address
        <textarea
          required
          value={address}
          onChange={(event) => setAddress(event.target.value)}
          className="mt-2 w-full rounded-lg border px-3 py-2"
        />
      </label>
      <label className="block text-sm font-semibold">Payment method
        <select value={method} onChange={(event) => setMethod(event.target.value)} className="mt-2 w-full rounded-lg border px-3 py-2">
          <option value="cash_on_delivery">Cash on delivery</option>
          <option value="card">Card</option>
          <option value="bank_transfer">Bank transfer</option>
        </select>
      </label>
      <p className="text-lg font-bold">Total: {total.toFixed(2)} TND</p>
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button disabled={busy} className="w-full rounded-lg bg-brand-700 py-3 text-white disabled:opacity-50">
        {busy ? 'Placing order…' : 'Place order'}
      </button>
    </form>
  );
}
