import { useEffect, useState } from 'react';
import { getOrders } from '../api/orders';
import type { Order } from '../types';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => { getOrders().then(setOrders); }, []);

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">My orders</h1>
      {orders.length === 0 ? (
        <p className="text-slate-500">No orders yet.</p>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <div key={order.id} className="flex items-center justify-between rounded-lg border bg-white p-4">
              <div>
                <p className="font-semibold">{order.number}</p>
                <p className="text-sm text-slate-500">{order.created_at?.slice(0, 10)}</p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">{order.status}</span>
              <span className="font-bold">{order.total.toFixed(2)} TND</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
