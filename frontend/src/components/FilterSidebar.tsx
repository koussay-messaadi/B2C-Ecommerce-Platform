import type { Category } from '../types';

interface Props {
  categories: Category[];
  selected: string;
  onSelect: (slug: string) => void;
  search: string;
  onSearch: (value: string) => void;
  sort: string;
  onSort: (value: string) => void;
}

export default function FilterSidebar({
  categories, selected, onSelect, search, onSearch, sort, onSort,
}: Props) {
  return (
    <aside className="w-full space-y-6 md:w-56">
      <div>
        <label className="mb-2 block text-sm font-semibold">Search</label>
        <input
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          placeholder="Headphones, router…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-semibold">Categories</p>
        <div className="flex flex-col gap-1">
          <button
            onClick={() => onSelect('')}
            className={`rounded px-2 py-1 text-left text-sm ${selected === '' ? 'bg-brand-50 font-semibold text-brand-700' : ''}`}
          >
            All products
          </button>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onSelect(category.slug)}
              className={`rounded px-2 py-1 text-left text-sm ${selected === category.slug ? 'bg-brand-50 font-semibold text-brand-700' : 'hover:bg-slate-100'}`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className="mb-2 block text-sm font-semibold">Sort by</label>
        <select
          value={sort}
          onChange={(event) => onSort(event.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="">Default</option>
          <option value="price_asc">Price ↑</option>
          <option value="price_desc">Price ↓</option>
          <option value="newest">Newest</option>
        </select>
      </div>
    </aside>
  );
}
