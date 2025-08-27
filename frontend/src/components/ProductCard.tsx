import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  return (
    <article className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="flex h-36 items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-100 text-4xl">
        📦
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs uppercase tracking-wide text-slate-400">{product.category ?? 'Product'}</span>
        <Link to={`/products/${product.slug}`} className="font-semibold hover:text-brand-700">
          {product.name}
        </Link>
        <p className="line-clamp-2 text-sm text-slate-500">{product.description}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-lg font-bold text-brand-700">{product.price.toFixed(2)} TND</span>
          <button
            onClick={() => add(product)}
            className="rounded-lg bg-brand-700 px-3 py-1.5 text-sm text-white hover:bg-brand-900"
          >
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
