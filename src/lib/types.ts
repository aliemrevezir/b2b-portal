export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  priceA: number;
  priceB: number;
  priceC: number;
  stock: number;
  image?: string;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: OrderItem[];
  total: number;
  status: 'pending' | 'preparing' | 'shipped' | 'delivered';
  note?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Dealer {
  id: string;
  name: string;
  code: string;
  group: 'A' | 'B' | 'C';
  city: string;
  phone: string;
  email: string;
}

export interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'debit' | 'credit';
  amount: number;
  balance: number;
}

export interface DashboardStats {
  totalOrders: number;
  monthlySpend: number;
  pendingOrders: number;
  lastOrderDate: string;
}

export type PriceGroup = 'A' | 'B' | 'C';

export interface CompanyConfig {
  name: string;
  logo?: string;
  slogan: string;
  primaryColor: string;
  categories: string[];
}
