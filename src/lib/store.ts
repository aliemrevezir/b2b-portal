import { CartItem, Order, Product, Transaction, Dealer } from './types';
import { mockProducts, mockOrders, mockTransactions, mockDealer } from './data';

const KEYS = {
  PRODUCTS: 'b2b_products',
  CART: 'b2b_cart',
  ORDERS: 'b2b_orders',
  TRANSACTIONS: 'b2b_transactions',
  DEALER: 'b2b_dealer',
  INITIALIZED: 'b2b_initialized',
  AUTH: 'b2b_auth',
};

function getItem<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(value));
}

// Initialize store with mock data if first visit
export function initializeStore(): void {
  if (typeof window === 'undefined') return;
  if (localStorage.getItem(KEYS.INITIALIZED)) return;
  
  setItem(KEYS.PRODUCTS, mockProducts);
  setItem(KEYS.ORDERS, mockOrders);
  setItem(KEYS.TRANSACTIONS, mockTransactions);
  setItem(KEYS.DEALER, mockDealer);
  setItem(KEYS.CART, []);
  localStorage.setItem(KEYS.INITIALIZED, 'true');
}

// Auth
export function login(code: string, password: string): boolean {
  // Demo: any non-empty credentials work
  if (code && password) {
    setItem(KEYS.AUTH, { loggedIn: true, timestamp: Date.now() });
    return true;
  }
  return false;
}

export function logout(): void {
  setItem(KEYS.AUTH, { loggedIn: false });
}

export function isAuthenticated(): boolean {
  const auth = getItem(KEYS.AUTH, { loggedIn: false });
  return auth.loggedIn;
}

// Products
export function getProducts(): Product[] {
  return getItem<Product[]>(KEYS.PRODUCTS, mockProducts);
}

export function getProductById(id: string): Product | undefined {
  return getProducts().find(p => p.id === id);
}

export function getProductBySku(sku: string): Product | undefined {
  return getProducts().find(p => p.sku.toLowerCase() === sku.toLowerCase());
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase();
  return getProducts().filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.sku.toLowerCase().includes(q) ||
    p.category.toLowerCase().includes(q)
  );
}

export function getCategories(): string[] {
  const products = getProducts();
  return [...new Set(products.map(p => p.category))];
}

// Cart
export function getCart(): CartItem[] {
  return getItem<CartItem[]>(KEYS.CART, []);
}

export function addToCart(product: Product, quantity: number): CartItem[] {
  const cart = getCart();
  const existing = cart.find(item => item.product.id === product.id);
  
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ product, quantity });
  }
  
  setItem(KEYS.CART, cart);
  return cart;
}

export function updateCartItem(productId: string, quantity: number): CartItem[] {
  let cart = getCart();
  if (quantity <= 0) {
    cart = cart.filter(item => item.product.id !== productId);
  } else {
    const item = cart.find(item => item.product.id === productId);
    if (item) item.quantity = quantity;
  }
  setItem(KEYS.CART, cart);
  return cart;
}

export function removeFromCart(productId: string): CartItem[] {
  const cart = getCart().filter(item => item.product.id !== productId);
  setItem(KEYS.CART, cart);
  return cart;
}

export function clearCart(): void {
  setItem(KEYS.CART, []);
}

export function getCartTotal(): number {
  const dealer = getDealer();
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const price = dealer.group === 'A' ? item.product.priceA : dealer.group === 'B' ? item.product.priceB : item.product.priceC;
    return sum + (price * item.quantity);
  }, 0);
}

export function getCartItemCount(): number {
  return getCart().reduce((sum, item) => sum + item.quantity, 0);
}

// Orders
export function getOrders(): Order[] {
  return getItem<Order[]>(KEYS.ORDERS, mockOrders);
}

export function getOrderById(id: string): Order | undefined {
  return getOrders().find(o => o.id === id);
}

export function createOrder(items: CartItem[], note?: string): Order {
  const orders = getOrders();
  const dealer = getDealer();
  const transactions = getTransactions();
  
  const orderNumber = `SIP-2025-${String(900 + orders.length).padStart(4, '0')}`;
  
  const orderItems = items.map(item => {
    const price = dealer.group === 'A' ? item.product.priceA : dealer.group === 'B' ? item.product.priceB : item.product.priceC;
    return {
      productId: item.product.id,
      productName: item.product.name,
      sku: item.product.sku,
      quantity: item.quantity,
      unitPrice: price,
      total: price * item.quantity,
    };
  });

  const total = orderItems.reduce((sum, item) => sum + item.total, 0);

  const newOrder: Order = {
    id: orderNumber,
    date: new Date().toISOString().split('T')[0],
    items: orderItems,
    total,
    status: 'pending',
    note,
  };

  orders.unshift(newOrder);
  setItem(KEYS.ORDERS, orders);

  // Add transaction
  const lastBalance = transactions.length > 0 ? transactions[0].balance : 0;
  const newTransaction: Transaction = {
    id: `TX${String(transactions.length + 1).padStart(3, '0')}`,
    date: newOrder.date,
    description: `Sipariş: ${orderNumber}`,
    type: 'debit',
    amount: total,
    balance: lastBalance - total,
  };
  transactions.unshift(newTransaction);
  setItem(KEYS.TRANSACTIONS, transactions);

  clearCart();
  return newOrder;
}

// Dealer
export function getDealer(): Dealer {
  return getItem<Dealer>(KEYS.DEALER, mockDealer);
}

// Transactions
export function getTransactions(): Transaction[] {
  return getItem<Transaction[]>(KEYS.TRANSACTIONS, mockTransactions);
}

export function getBalance(): number {
  const transactions = getTransactions();
  return transactions.length > 0 ? transactions[0].balance : 0;
}

// Dashboard Stats
export function getDashboardStats() {
  const orders = getOrders();
  const currentMonth = new Date().getMonth();
  const monthlyOrders = orders.filter(o => new Date(o.date).getMonth() === currentMonth);
  
  return {
    totalOrders: orders.length,
    monthlySpend: monthlyOrders.reduce((sum, o) => sum + o.total, 0),
    pendingOrders: orders.filter(o => o.status === 'pending' || o.status === 'preparing').length,
    lastOrderDate: orders.length > 0 ? orders[0].date : '-',
  };
}

// Reset store
export function resetStore(): void {
  if (typeof window === 'undefined') return;
  Object.values(KEYS).forEach(key => localStorage.removeItem(key));
}
