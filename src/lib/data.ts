import { Product, Order, Dealer, Transaction, CompanyConfig } from './types';

export const companyConfig: CompanyConfig = {
  name: 'MediSupply Pro',
  slogan: 'B2B Bayi Sipariş Portalı',
  primaryColor: '#0066CC',
  categories: ['Solunum Ürünleri', 'Medikal Tekstil', 'Cerrahi Malzeme', 'Dezenfektan & Hijyen', 'Laboratuvar', 'Medikal Ekipman'],
};

export const mockDealer: Dealer = {
  id: 'D001',
  name: 'Anadolu Medikal Ltd.',
  code: 'BAY-2847',
  group: 'A',
  city: 'Ankara',
  phone: '0312 555 44 33',
  email: 'siparis@anadolumedikal.com',
};

export const mockProducts: Product[] = [
  // Solunum Ürünleri
  { id: 'P001', sku: 'SOL-NEB-001', name: 'Nebulizer Seti Yetişkin', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 12.50, priceB: 14.00, priceC: 15.50, stock: 2500, description: 'Yetişkin tip nebulizer maskesi ve bağlantı seti' },
  { id: 'P002', sku: 'SOL-NEB-002', name: 'Nebulizer Seti Pediatrik', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 13.00, priceB: 14.50, priceC: 16.00, stock: 1800, description: 'Çocuk tip nebulizer maskesi ve bağlantı seti' },
  { id: 'P003', sku: 'SOL-OKS-001', name: 'Oksijen Maskesi Yetişkin', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 8.75, priceB: 9.80, priceC: 10.90, stock: 3200, description: 'Yetişkin tip oksijen maskesi, 2.1m boru' },
  { id: 'P004', sku: 'SOL-OKS-002', name: 'Oksijen Maskesi Pediatrik', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 9.25, priceB: 10.30, priceC: 11.50, stock: 1500, description: 'Çocuk tip oksijen maskesi, 2.1m boru' },
  { id: 'P005', sku: 'SOL-KAN-001', name: 'Nazal Kanül', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 3.50, priceB: 4.00, priceC: 4.50, stock: 5000, description: 'Yetişkin nazal oksijen kanülü' },
  { id: 'P006', sku: 'SOL-AMB-001', name: 'Ambu Balon Yetişkin', category: 'Solunum Ürünleri', unit: 'Adet', priceA: 85.00, priceB: 92.00, priceC: 99.00, stock: 450, description: 'Tek kullanımlık resüsitasyon balonu, yetişkin' },
  
  // Medikal Tekstil
  { id: 'P007', sku: 'TKS-GAZ-001', name: 'Gazlı Bez 10x10cm (100lü)', category: 'Medikal Tekstil', unit: 'Paket', priceA: 28.00, priceB: 31.00, priceC: 34.00, stock: 4200, description: '10x10cm steril gazlı bez, 100 adet/paket' },
  { id: 'P008', sku: 'TKS-GAZ-002', name: 'Gazlı Bez 7.5x7.5cm (100lü)', category: 'Medikal Tekstil', unit: 'Paket', priceA: 22.00, priceB: 24.50, priceC: 27.00, stock: 3800, description: '7.5x7.5cm steril gazlı bez, 100 adet/paket' },
  { id: 'P009', sku: 'TKS-SAR-001', name: 'Elastik Sargı Bezi 10cm', category: 'Medikal Tekstil', unit: 'Adet', priceA: 6.50, priceB: 7.20, priceC: 8.00, stock: 6000, description: '10cm x 4m elastik sargı bezi' },
  { id: 'P010', sku: 'TKS-SAR-002', name: 'Elastik Sargı Bezi 15cm', category: 'Medikal Tekstil', unit: 'Adet', priceA: 8.50, priceB: 9.40, priceC: 10.50, stock: 4500, description: '15cm x 4m elastik sargı bezi' },
  { id: 'P011', sku: 'TKS-FLA-001', name: 'Flaster 5m x 2.5cm', category: 'Medikal Tekstil', unit: 'Adet', priceA: 5.00, priceB: 5.60, priceC: 6.20, stock: 7000, description: 'Tıbbi flaster, kağıt bazlı, hipoalerjenik' },
  { id: 'P012', sku: 'TKS-PAM-001', name: 'Pamuk 100gr', category: 'Medikal Tekstil', unit: 'Adet', priceA: 7.00, priceB: 7.80, priceC: 8.60, stock: 5500, description: 'Hidrofil pamuk, 100 gram' },

  // Cerrahi Malzeme
  { id: 'P013', sku: 'CER-ELD-001', name: 'Cerrahi Eldiven Steril (50 Çift)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 145.00, priceB: 158.00, priceC: 172.00, stock: 1200, description: 'Lateks cerrahi eldiven, pudrasız, steril, 50 çift/kutu' },
  { id: 'P014', sku: 'CER-ELD-002', name: 'Muayene Eldiveni Nitril (100lü)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 68.00, priceB: 74.00, priceC: 80.00, stock: 3500, description: 'Nitril muayene eldiveni, pudrasız, 100 adet/kutu' },
  { id: 'P015', sku: 'CER-ENJ-001', name: 'Enjektör 5ml (100lü)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 52.00, priceB: 57.00, priceC: 62.00, stock: 2800, description: '5ml enjektör, 21G iğne dahil, 100 adet/kutu' },
  { id: 'P016', sku: 'CER-ENJ-002', name: 'Enjektör 10ml (100lü)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 65.00, priceB: 71.00, priceC: 77.00, stock: 2200, description: '10ml enjektör, 21G iğne dahil, 100 adet/kutu' },
  { id: 'P017', sku: 'CER-SUT-001', name: 'Sütür İpek 3/0 (12li)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 95.00, priceB: 104.00, priceC: 113.00, stock: 800, description: 'İpek sütür 3/0, 75cm, yuvarlak iğne, 12 adet/kutu' },
  { id: 'P018', sku: 'CER-BIS-001', name: 'Bistüri No.11 (100lü)', category: 'Cerrahi Malzeme', unit: 'Kutu', priceA: 42.00, priceB: 46.00, priceC: 50.00, stock: 1500, description: 'Tek kullanımlık bistüri bıçağı No.11, 100 adet/kutu' },

  // Dezenfektan & Hijyen
  { id: 'P019', sku: 'HIJ-DEZ-001', name: 'El Dezenfektanı 1L', category: 'Dezenfektan & Hijyen', unit: 'Adet', priceA: 32.00, priceB: 35.00, priceC: 38.00, stock: 3000, description: 'Alkol bazlı el dezenfektanı, 1 litre, pompalı' },
  { id: 'P020', sku: 'HIJ-DEZ-002', name: 'Yüzey Dezenfektanı 5L', category: 'Dezenfektan & Hijyen', unit: 'Adet', priceA: 85.00, priceB: 93.00, priceC: 101.00, stock: 1200, description: 'Yüzey dezenfektanı, konsantre, 5 litre' },
  { id: 'P021', sku: 'HIJ-MAS-001', name: 'Cerrahi Maske 3 Katlı (50li)', category: 'Dezenfektan & Hijyen', unit: 'Kutu', priceA: 18.00, priceB: 20.00, priceC: 22.00, stock: 8000, description: '3 katlı cerrahi maske, lastik kulak askılı, 50 adet/kutu' },
  { id: 'P022', sku: 'HIJ-BON-001', name: 'Bone (100lü)', category: 'Dezenfektan & Hijyen', unit: 'Paket', priceA: 15.00, priceB: 16.50, priceC: 18.00, stock: 4000, description: 'Tek kullanımlık bone, 100 adet/paket' },
  { id: 'P023', sku: 'HIJ-GAL-001', name: 'Galoş (100lü)', category: 'Dezenfektan & Hijyen', unit: 'Paket', priceA: 12.00, priceB: 13.50, priceC: 15.00, stock: 5000, description: 'Tek kullanımlık galoş, 100 adet/paket' },
  { id: 'P024', sku: 'HIJ-ONL-001', name: 'Hasta Önlüğü (10lu)', category: 'Dezenfektan & Hijyen', unit: 'Paket', priceA: 35.00, priceB: 38.00, priceC: 41.00, stock: 2000, description: 'Tek kullanımlık hasta önlüğü, 10 adet/paket' },

  // Laboratuvar
  { id: 'P025', sku: 'LAB-TUP-001', name: 'Kan Alma Tüpü EDTA (100lü)', category: 'Laboratuvar', unit: 'Kutu', priceA: 48.00, priceB: 52.00, priceC: 57.00, stock: 1800, description: 'EDTA\'lı vakumlu kan tüpü, mor kapaklı, 100 adet/kutu' },
  { id: 'P026', sku: 'LAB-TUP-002', name: 'Kan Alma Tüpü Biyokimya (100lü)', category: 'Laboratuvar', unit: 'Kutu', priceA: 45.00, priceB: 49.00, priceC: 53.00, stock: 2000, description: 'Jelli biyokimya tüpü, sarı kapaklı, 100 adet/kutu' },
  { id: 'P027', sku: 'LAB-LAM-001', name: 'Lam-Lamel Seti (100lü)', category: 'Laboratuvar', unit: 'Kutu', priceA: 22.00, priceB: 24.00, priceC: 26.00, stock: 1500, description: 'Lam ve lamel seti, 100 adet/kutu' },
  { id: 'P028', sku: 'LAB-IDR-001', name: 'İdrar Kabı Steril (100lü)', category: 'Laboratuvar', unit: 'Kutu', priceA: 38.00, priceB: 42.00, priceC: 46.00, stock: 2500, description: 'Steril idrar numune kabı, kapaklı, 100 adet/kutu' },

  // Medikal Ekipman
  { id: 'P029', sku: 'EKP-OKS-001', name: 'Pulse Oksimetre', category: 'Medikal Ekipman', unit: 'Adet', priceA: 120.00, priceB: 132.00, priceC: 145.00, stock: 350, description: 'Parmak tipi pulse oksimetre, LED ekranlı' },
  { id: 'P030', sku: 'EKP-TAN-001', name: 'Dijital Tansiyon Aleti', category: 'Medikal Ekipman', unit: 'Adet', priceA: 185.00, priceB: 200.00, priceC: 218.00, stock: 280, description: 'Koldan ölçüm, dijital ekranlı tansiyon aleti' },
  { id: 'P031', sku: 'EKP-ATE-001', name: 'Dijital Ateş Ölçer', category: 'Medikal Ekipman', unit: 'Adet', priceA: 28.00, priceB: 31.00, priceC: 34.00, stock: 1200, description: 'Dijital koltuk altı ateş ölçer' },
  { id: 'P032', sku: 'EKP-STE-001', name: 'Stetoskop Çift Taraflı', category: 'Medikal Ekipman', unit: 'Adet', priceA: 65.00, priceB: 72.00, priceC: 79.00, stock: 400, description: 'Çift taraflı stetoskop, yetişkin tip' },
];

export const mockOrders: Order[] = [
  {
    id: 'SIP-2025-0847',
    date: '2025-02-20',
    status: 'preparing',
    note: 'Acil sevkiyat rica olunur',
    items: [
      { productId: 'P001', productName: 'Nebulizer Seti Yetişkin', sku: 'SOL-NEB-001', quantity: 200, unitPrice: 12.50, total: 2500 },
      { productId: 'P007', productName: 'Gazlı Bez 10x10cm (100lü)', sku: 'TKS-GAZ-001', quantity: 50, unitPrice: 28.00, total: 1400 },
      { productId: 'P014', productName: 'Muayene Eldiveni Nitril (100lü)', sku: 'CER-ELD-002', quantity: 30, unitPrice: 68.00, total: 2040 },
    ],
    total: 5940,
  },
  {
    id: 'SIP-2025-0831',
    date: '2025-02-15',
    status: 'shipped',
    items: [
      { productId: 'P021', productName: 'Cerrahi Maske 3 Katlı (50li)', sku: 'HIJ-MAS-001', quantity: 100, unitPrice: 18.00, total: 1800 },
      { productId: 'P019', productName: 'El Dezenfektanı 1L', sku: 'HIJ-DEZ-001', quantity: 50, unitPrice: 32.00, total: 1600 },
      { productId: 'P022', productName: 'Bone (100lü)', sku: 'HIJ-BON-001', quantity: 40, unitPrice: 15.00, total: 600 },
      { productId: 'P023', productName: 'Galoş (100lü)', sku: 'HIJ-GAL-001', quantity: 40, unitPrice: 12.00, total: 480 },
    ],
    total: 4480,
  },
  {
    id: 'SIP-2025-0812',
    date: '2025-02-08',
    status: 'delivered',
    items: [
      { productId: 'P013', productName: 'Cerrahi Eldiven Steril (50 Çift)', sku: 'CER-ELD-001', quantity: 20, unitPrice: 145.00, total: 2900 },
      { productId: 'P015', productName: 'Enjektör 5ml (100lü)', sku: 'CER-ENJ-001', quantity: 25, unitPrice: 52.00, total: 1300 },
      { productId: 'P029', productName: 'Pulse Oksimetre', sku: 'EKP-OKS-001', quantity: 10, unitPrice: 120.00, total: 1200 },
    ],
    total: 5400,
  },
  {
    id: 'SIP-2025-0798',
    date: '2025-02-01',
    status: 'delivered',
    items: [
      { productId: 'P025', productName: 'Kan Alma Tüpü EDTA (100lü)', sku: 'LAB-TUP-001', quantity: 30, unitPrice: 48.00, total: 1440 },
      { productId: 'P026', productName: 'Kan Alma Tüpü Biyokimya (100lü)', sku: 'LAB-TUP-002', quantity: 30, unitPrice: 45.00, total: 1350 },
      { productId: 'P028', productName: 'İdrar Kabı Steril (100lü)', sku: 'LAB-IDR-001', quantity: 20, unitPrice: 38.00, total: 760 },
    ],
    total: 3550,
  },
  {
    id: 'SIP-2025-0780',
    date: '2025-01-25',
    status: 'delivered',
    items: [
      { productId: 'P007', productName: 'Gazlı Bez 10x10cm (100lü)', sku: 'TKS-GAZ-001', quantity: 80, unitPrice: 28.00, total: 2240 },
      { productId: 'P009', productName: 'Elastik Sargı Bezi 10cm', sku: 'TKS-SAR-001', quantity: 100, unitPrice: 6.50, total: 650 },
      { productId: 'P011', productName: 'Flaster 5m x 2.5cm', sku: 'TKS-FLA-001', quantity: 150, unitPrice: 5.00, total: 750 },
      { productId: 'P012', productName: 'Pamuk 100gr', sku: 'TKS-PAM-001', quantity: 80, unitPrice: 7.00, total: 560 },
    ],
    total: 4200,
  },
];

export const mockTransactions: Transaction[] = [
  { id: 'TX001', date: '2025-02-20', description: 'Sipariş: SIP-2025-0847', type: 'debit', amount: 5940, balance: -12840 },
  { id: 'TX002', date: '2025-02-18', description: 'Havale ödemesi', type: 'credit', amount: 10000, balance: -6900 },
  { id: 'TX003', date: '2025-02-15', description: 'Sipariş: SIP-2025-0831', type: 'debit', amount: 4480, balance: -16900 },
  { id: 'TX004', date: '2025-02-10', description: 'Havale ödemesi', type: 'credit', amount: 8000, balance: -12420 },
  { id: 'TX005', date: '2025-02-08', description: 'Sipariş: SIP-2025-0812', type: 'debit', amount: 5400, balance: -20420 },
  { id: 'TX006', date: '2025-02-05', description: 'Çek ödemesi', type: 'credit', amount: 15000, balance: -15020 },
  { id: 'TX007', date: '2025-02-01', description: 'Sipariş: SIP-2025-0798', type: 'debit', amount: 3550, balance: -30020 },
  { id: 'TX008', date: '2025-01-28', description: 'Havale ödemesi', type: 'credit', amount: 20000, balance: -26470 },
  { id: 'TX009', date: '2025-01-25', description: 'Sipariş: SIP-2025-0780', type: 'debit', amount: 4200, balance: -46470 },
  { id: 'TX010', date: '2025-01-20', description: 'Havale ödemesi', type: 'credit', amount: 25000, balance: -42270 },
];
