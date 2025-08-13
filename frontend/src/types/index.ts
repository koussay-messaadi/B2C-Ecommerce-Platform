export interface Category {
  id: number;
  name: string;
  slug: string;
  description?: string;
  products_count?: number;
}

export interface Product {
  id: number;
  name: string;
  slug: string;
  description?: string;
  price: number;
  stock: number;
  sku?: string;
  category?: string;
  images?: string[];
}

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

export interface CartLine {
  product: Product;
  quantity: number;
}

export interface Order {
  id: number;
  number: string;
  status: string;
  total: number;
  created_at?: string;
}
