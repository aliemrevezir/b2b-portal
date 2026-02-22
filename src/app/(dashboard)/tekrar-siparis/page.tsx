'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { RotateCcw, ShoppingCart, Package, Check } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import * as store from '@/lib/store';
import { Order } from '@/lib/types';
import Link from 'next/link';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function TekrarSiparisPage() {
  const { addItem } = useCart();
  const [orders, setOrders] = useState<Order[]>([]);
  const [addedOrders, setAddedOrders] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setOrders(store.getOrders());
  }, []);

  const handleReorder = (order: Order) => {
    const products = store.getProducts();
    order.items.forEach(item => {
      const product = products.find(p => p.id === item.productId);
      if (product) {
        addItem(product, item.quantity);
      }
    });
    setAddedOrders(prev => ({ ...prev, [order.id]: true }));
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Tekrar Sipariş</h1>
        <p className="text-sm text-gray-500 mt-0.5">Geçmiş siparişlerinizden tek tıkla yeniden sipariş verin</p>
      </div>

      {Object.values(addedOrders).some(v => v) && (
        <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3">
          <ShoppingCart size={16} className="text-green-600" />
          <p className="text-sm text-green-700 font-medium">Ürünler sepete eklendi!</p>
          <Link href="/sepet" className="ml-auto">
            <Button size="sm" variant="outline" className="h-7 text-xs border-green-300 text-green-700 hover:bg-green-100">
              Sepete Git
            </Button>
          </Link>
        </div>
      )}

      <div className="space-y-4">
        {orders.map(order => (
          <Card key={order.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-sm font-medium text-gray-900">{order.id}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{formatDate(order.date)} · {formatCurrency(order.total)}</p>
                </div>
                <Button
                  variant={addedOrders[order.id] ? 'outline' : 'default'}
                  size="sm"
                  className={`h-9 ${addedOrders[order.id] ? 'border-green-300 text-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                  onClick={() => handleReorder(order)}
                  disabled={addedOrders[order.id]}
                >
                  {addedOrders[order.id] ? (
                    <>
                      <Check size={14} className="mr-1.5" />
                      Sepete Eklendi
                    </>
                  ) : (
                    <>
                      <RotateCcw size={14} className="mr-1.5" />
                      Tümünü Sepete Ekle
                    </>
                  )}
                </Button>
              </div>

              <div className="space-y-2">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2">
                    <div className="flex items-center gap-3">
                      <div className="flex h-7 w-7 items-center justify-center rounded bg-white border">
                        <Package size={12} className="text-gray-400" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-900">{item.productName}</p>
                        <p className="text-xs text-gray-500">{item.sku}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{item.quantity} adet</p>
                      <p className="text-xs text-gray-500">{formatCurrency(item.unitPrice)} / adet</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {orders.length === 0 && (
        <div className="text-center py-12">
          <RotateCcw className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Henüz geçmiş siparişiniz bulunmuyor.</p>
        </div>
      )}
    </div>
  );
}
