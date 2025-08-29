import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const { lines, update, total, count } = useCart();

  if (!lines.length) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link to="/" className="mt-4 inline-block text-brand-700">Browse products →</Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Cart ({count} items)</h1>
      <div className="space-y-4">
        {lines.map((line) => (
          <div key={line.product.id} className="flex items-center justify-between rounded-lg border bg-white p-4">
            <div>
              <p className="font-semibold">{line.product.name}</p>
              <p className="text-sm text-slate-500">{line.product.price.toFixed(2)} TND each</p>
            </div>
            <div className="flex items-center gap-4">
              <input
                type="number"
                min={1}
                max={99}
                value={line.quantity}
                onChange={(event) => update(line.product.id, Number(event.target.value))}
                className="w-16 rounded border px-2 py-1"
              />
              <span className="font-semibold">{(line.quantity * line.product.price).toFixed(2)} TND</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between text-xl font-bold">
        <span>Total</span><span>{total.toFixed(2)} TND</span>
      </div>
      <Link to="/checkout" className="mt-6 block rounded-lg bg-brand-700 py-3 text-center text-white">
        Proceed to checkout
      </Link>
    </div>
  );
}
