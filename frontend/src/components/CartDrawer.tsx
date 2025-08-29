import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const { open, setOpen, lines, remove, total } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40" onClick={() => setOpen(false)}>
      <div className="h-full w-full max-w-sm bg-white p-6" onClick={(event) => event.stopPropagation()}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold">Your cart</h2>
          <button onClick={() => setOpen(false)} className="text-slate-500">✕</button>
        </div>
        {lines.length === 0 ? (
          <p className="text-sm text-slate-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {lines.map((line) => (
              <div key={line.product.id} className="flex items-center justify-between border-b pb-3">
                <div>
                  <p className="font-medium">{line.product.name}</p>
                  <p className="text-sm text-slate-500">× {line.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{(line.quantity * line.product.price).toFixed(2)} TND</p>
                  <button onClick={() => remove(line.product.id)} className="text-xs text-red-600">Remove</button>
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="mt-6 flex items-center justify-between font-bold">
          <span>Total</span><span>{total.toFixed(2)} TND</span>
        </div>
        <Link
          to="/checkout"
          onClick={() => setOpen(false)}
          className="mt-4 block rounded-lg bg-brand-700 py-3 text-center text-white"
        >
          Checkout
        </Link>
      </div>
    </div>
  );
}
