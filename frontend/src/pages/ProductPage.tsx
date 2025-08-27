import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProduct } from '../api/products';
import { useCart } from '../context/CartContext';
import type { Product } from '../types';

export default function ProductPage() {
  const { slug = '' } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const { add } = useCart();

  useEffect(() => { getProduct(slug).then((data) => setProduct(data ?? null)); }, [slug]);

  if (!product) return <p className="text-slate-500">Loading…</p>;

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="flex h-80 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-slate-100 text-7xl">📦</div>
      <div>
        <p className="text-sm uppercase tracking-widest text-slate-400">{product.category}</p>
        <h1 className="mt-2 text-3xl font-bold">{product.name}</h1>
        <p className="mt-4 text-slate-600">{product.description}</p>
        <p className="mt-6 text-3xl font-bold text-brand-700">{product.price.toFixed(2)} TND</p>
        <p className="mt-1 text-sm text-slate-500">{product.stock} in stock</p>
        <button
          onClick={() => add(product)}
          className="mt-6 rounded-lg bg-brand-700 px-6 py-3 text-white hover:bg-brand-900"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
