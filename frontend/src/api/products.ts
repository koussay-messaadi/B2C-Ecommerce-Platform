import { api } from './client';
import type { Category, Product } from '../types';
import { demoCategories, demoProducts } from '../data/demo';

export async function getProducts(params: Record<string, string | number> = {}): Promise<Product[]> {
  try {
    const { data } = await api.get('/products', { params: { per_page: 24, ...params } });
    return Array.isArray(data) ? data : data.data ?? [];
  } catch {
    // Demo fallback: the UI still renders without a backend.
    return demoProducts.filter((product) => {
      if (params.category && product.category !== params.category) return false;
      if (params.search && !product.name.toLowerCase().includes(String(params.search).toLowerCase())) return false;
      return true;
    });
  }
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  try {
    const { data } = await api.get(`/products/${slug}`);
    return data as Product;
  } catch {
    return demoProducts.find((product) => product.slug === slug);
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const { data } = await api.get('/categories');
    return data as Category[];
  } catch {
    return demoCategories;
  }
}
