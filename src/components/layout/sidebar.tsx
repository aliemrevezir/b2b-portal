'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ClipboardList,
  Zap,
  RotateCcw,
  DollarSign,
  Wallet,
  LogOut,
} from 'lucide-react';
import { companyConfig } from '@/lib/data';

const navItems = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/katalog', label: 'Ürün Kataloğu', icon: Package },
  { href: '/sepet', label: 'Sepet', icon: ShoppingCart },
  { href: '/hizli-siparis', label: 'Hızlı Sipariş', icon: Zap },
  { href: '/siparislerim', label: 'Siparişlerim', icon: ClipboardList },
  { href: '/tekrar-siparis', label: 'Tekrar Sipariş', icon: RotateCcw },
  { href: '/fiyat-listesi', label: 'Fiyat Listesi', icon: DollarSign },
  { href: '/cari-hesap', label: 'Cari Hesap', icon: Wallet },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-white flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-sm">
          M
        </div>
        <div>
          <h1 className="text-sm font-semibold text-gray-900">{companyConfig.name}</h1>
          <p className="text-xs text-gray-500">{companyConfig.slogan}</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  )}
                >
                  <Icon className={cn('h-4.5 w-4.5', isActive ? 'text-blue-700' : 'text-gray-400')} size={18} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Logout */}
      <div className="border-t px-3 py-3">
        <Link
          href="/login"
          className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
        >
          <LogOut size={18} className="text-gray-400" />
          Çıkış Yap
        </Link>
      </div>
    </aside>
  );
}
