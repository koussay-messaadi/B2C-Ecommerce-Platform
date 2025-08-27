import { useEffect, useState } from 'react';
import FilterSidebar from '../components/FilterSidebar';
import ProductCard from '../components/ProductCard';
import { getCategories, getProducts } from '../api/products';
import type { Category, Product } from '../types';

export default function CatalogPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selected, setSelected] = useState('');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCategories().then(setCategories);
  }, []);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, string> = {};
    if (selected) params.category = selected;
    if (search) params.search = search;
    if (sort) params.sort = sort;
    getProducts(params).then((data) => {
      setProducts(data);
      setLoading(false);
    });
  }, [selected, search, sort]);

  return (
    <div className="flex flex-col gap-8 md:flex-row">
      <FilterSidebar
        categories={categories}
        selected={selected}
        onSelect={setSelected}
        search={search}
        onSearch={setSearch}
        sort={sort}
        onSort={setSort}
      />
      <section className="flex-1">
        <h1 className="mb-1 text-3xl font-bold">Browse the catalog</h1>
        <p className="mb-6 text-slate-500">Audio, accessories and networking essentials.</p>
        {loading ? (
          <p className="text-slate-500">Loading products…</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => <ProductCard key={product.id} product={product} />)}
          </div>
        )}
      </section>
    </div>
  );
}
