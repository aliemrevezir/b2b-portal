'use client';

import Link from 'next/link';
import { ShoppingCart, User, Bell } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/cart-context';
import { mockDealer } from '@/lib/data';

export function Topbar() {
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b bg-white px-6">
      {/* Left - Dealer Info */}
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700">
          <User size={16} />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{mockDealer.name}</p>
          <p className="text-xs text-gray-500">
            {mockDealer.code} · <span className="font-medium text-blue-600">Grup {mockDealer.group}</span> · {mockDealer.city}
          </p>
        </div>
      </div>

      {/* Right - Actions */}
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-900">
          <Bell size={18} />
          <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            2
          </span>
        </Button>

        <Link href="/sepet">
          <Button variant="ghost" size="icon" className="relative text-gray-500 hover:text-gray-900">
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white">
                {itemCount > 99 ? '99+' : itemCount}
              </span>
            )}
          </Button>
        </Link>
      </div>
    </header>
  );
}
