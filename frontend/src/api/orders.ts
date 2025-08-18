import { api } from './client';
import type { Order } from '../types';

export async function checkout(payload: { shipping_address: string; payment_method: string }): Promise<Order> {
  const { data } = await api.post('/checkout', payload);
  return data as Order;
}

export async function getOrders(): Promise<Order[]> {
  try {
    const { data } = await api.get('/orders');
    return data as Order[];
  } catch {
    return [];
  }
}
