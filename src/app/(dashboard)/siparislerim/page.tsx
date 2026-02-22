'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { ClipboardList, ChevronRight, Package } from 'lucide-react';
import * as store from '@/lib/store';
import { Order } from '@/lib/types';

const statusLabels: Record<string, string> = {
  pending: 'Onay Bekliyor',
  preparing: 'Hazırlanıyor',
  shipped: 'Kargoda',
  delivered: 'Teslim Edildi',
};

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  preparing: 'bg-blue-50 text-blue-700 border-blue-200',
  shipped: 'bg-purple-50 text-purple-700 border-purple-200',
  delivered: 'bg-green-50 text-green-700 border-green-200',
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function SiparislerimPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    setOrders(store.getOrders());
  }, []);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Siparişlerim</h1>
        <p className="text-sm text-gray-500 mt-0.5">Tüm siparişlerinizi takip edin</p>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {[
          { key: 'all', label: 'Tümü' },
          { key: 'pending', label: 'Onay Bekliyor' },
          { key: 'preparing', label: 'Hazırlanıyor' },
          { key: 'shipped', label: 'Kargoda' },
          { key: 'delivered', label: 'Teslim Edildi' },
        ].map(f => (
          <Button
            key={f.key}
            variant={filter === f.key ? 'default' : 'outline'}
            size="sm"
            className={`h-8 text-xs ${filter === f.key ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
            <span className="ml-1.5 opacity-70">
              ({f.key === 'all' ? orders.length : orders.filter(o => o.status === f.key).length})
            </span>
          </Button>
        ))}
      </div>

      {/* Orders List */}
      <Card>
        <div className="divide-y">
          {filtered.map(order => (
            <div
              key={order.id}
              className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 cursor-pointer transition-colors"
              onClick={() => setSelectedOrder(order)}
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gray-100">
                  <ClipboardList className="h-5 w-5 text-gray-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{order.id}</p>
                  <p className="text-xs text-gray-500">{formatDate(order.date)} · {order.items.length} kalem ürün</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[order.status]}`}>
                  {statusLabels[order.status]}
                </span>
                <p className="text-sm font-semibold text-gray-900 w-28 text-right">{formatCurrency(order.total)}</p>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <ClipboardList className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Bu filtrede sipariş bulunamadı.</p>
        </div>
      )}

      {/* Order Detail Modal */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="text-base">Sipariş Detayı — {selectedOrder?.id}</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{formatDate(selectedOrder.date)}</p>
                <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[selectedOrder.status]}`}>
                  {statusLabels[selectedOrder.status]}
                </span>
              </div>

              {selectedOrder.note && (
                <div className="rounded-lg bg-yellow-50 border border-yellow-200 px-3 py-2">
                  <p className="text-xs font-medium text-yellow-800">Not: {selectedOrder.note}</p>
                </div>
              )}

              <Separator />

              <div className="space-y-3">
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-50">
                        <Package size={14} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.productName}</p>
                        <p className="text-xs text-gray-500">{item.sku} · {item.quantity} adet × {formatCurrency(item.unitPrice)}</p>
                      </div>
                    </div>
                    <p className="text-sm font-medium text-gray-900">{formatCurrency(item.total)}</p>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-700">Toplam Tutar</span>
                <span className="text-lg font-semibold text-blue-700">{formatCurrency(selectedOrder.total)}</span>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
