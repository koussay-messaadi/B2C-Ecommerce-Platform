import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { CartLine, Product } from '../types';

interface CartValue {
  lines: CartLine[];
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (product: Product, quantity?: number) => void;
  update: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  count: number;
  total: number;
  clear: () => void;
}

const CartContext = createContext<CartValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => {
    const raw = localStorage.getItem('b2c_cart');
    return raw ? (JSON.parse(raw) as CartLine[]) : [];
  });
  const [open, setOpen] = useState(false);

  useEffect(() => localStorage.setItem('b2c_cart', JSON.stringify(lines)), [lines]);

  const add = (product: Product, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.product.id === product.id);
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id ? { ...line, quantity: line.quantity + quantity } : line
        );
      }
      return [...current, { product, quantity }];
    });
    setOpen(true);
  };

  const update = (productId: number, quantity: number) =>
    setLines((current) =>
      quantity <= 0
        ? current.filter((line) => line.product.id !== productId)
        : current.map((line) => (line.product.id === productId ? { ...line, quantity } : line))
    );

  const remove = (productId: number) => setLines((current) => current.filter((line) => line.product.id !== productId));
  const clear = () => setLines([]);
  const count = lines.reduce((sum, line) => sum + line.quantity, 0);
  const total = lines.reduce((sum, line) => sum + line.quantity * line.product.price, 0);

  return (
    <CartContext.Provider value={{ lines, open, setOpen, add, update, remove, count, total, clear }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartValue {
  const value = useContext(CartContext);
  if (!value) throw new Error('useCart must be used inside CartProvider');
  return value;
}
