import type { Category, Product } from '../types';

export const demoCategories: Category[] = [
  { id: 1, name: 'Audio', slug: 'audio', products_count: 4 },
  { id: 2, name: 'Accessories', slug: 'accessories', products_count: 4 },
  { id: 3, name: 'Networking', slug: 'networking', products_count: 4 },
];

export const demoProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', slug: 'wireless-headphones', price: 189, stock: 24, category: 'audio', description: 'Over-ear ANC headphones with 40h battery.' },
  { id: 2, name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', price: 89, stock: 35, category: 'audio', description: 'Portable 360° sound, IP67 water resistant.' },
  { id: 3, name: 'USB-C Earbuds', slug: 'usb-c-earbuds', price: 49, stock: 60, category: 'audio', description: 'Lightweight earbuds with charging case.' },
  { id: 4, name: 'Laptop Stand', slug: 'laptop-stand', price: 39, stock: 40, category: 'accessories', description: 'Aluminium adjustable stand.' },
  { id: 5, name: 'USB-C Hub 8-in-1', slug: 'usb-c-hub-8-in-1', price: 59, stock: 28, category: 'accessories', description: 'HDMI, USB-A, SD and power delivery.' },
  { id: 6, name: 'Mechanical Keyboard', slug: 'mechanical-keyboard', price: 99, stock: 18, category: 'accessories', description: 'Compact 75% layout, hot-swappable.' },
  { id: 7, name: 'Wi-Fi 6 Router', slug: 'wi-fi-6-router', price: 149, stock: 15, category: 'networking', description: 'Dual-band gigabit router.' },
  { id: 8, name: '5G Mobile Hotspot', slug: '5g-mobile-hotspot', price: 199, stock: 9, category: 'networking', description: 'Portable 5G router with 4000 mAh battery.' },
  { id: 9, name: 'Ethernet Switch 8P', slug: 'ethernet-switch-8p', price: 45, stock: 22, category: 'networking', description: 'Unmanaged gigabit desktop switch.' },
  { id: 10, name: 'Fiber Media Converter', slug: 'fiber-media-converter', price: 75, stock: 7, category: 'networking', description: 'Single-mode SC fiber to RJ45.' },
];
