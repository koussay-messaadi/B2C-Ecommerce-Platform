import { useEffect, useState } from 'react';
import { api } from '../api/client';
import { useAuth } from '../context/AuthContext';

interface Stats {
  users: number;
  products: number;
  low_stock: number;
  orders: number;
  revenue: number;
}

export default function AdminDashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    if (user?.role === 'admin') api.get('/admin/stats').then(({ data }) => setStats(data)).catch(() => setStats(null));
  }, [user]);

  if (user?.role !== 'admin') return <p className="text-slate-500">Admin access required.</p>;
  if (!stats) return <p className="text-slate-500">Unable to load dashboard. Check the API connection.</p>;

  const cards: Array<[string, string | number]> = [
    ['Users', stats.users], ['Products', stats.products],
    ['Low stock', stats.low_stock], ['Orders', stats.orders],
    ['Revenue', `${stats.revenue.toFixed(2)} TND`],
  ];

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Admin dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map(([label, value]) => (
          <div key={label} className="rounded-xl border bg-white p-5">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-2 text-2xl font-bold text-brand-700">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
