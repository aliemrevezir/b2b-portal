'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import { ShoppingCart, Trash2, Plus, Minus, Package, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import * as store from '@/lib/store';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

function getPrice(product: { priceA: number; priceB: number; priceC: number }, group: 'A' | 'B' | 'C'): number {
  return group === 'A' ? product.priceA : group === 'B' ? product.priceB : product.priceC;
}

export default function SepetPage() {
  const router = useRouter();
  const { items, total, updateItem, removeItem, refresh } = useCart();
  const [note, setNote] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');
  const dealer = store.getDealer();

  const handleOrder = () => {
    if (items.length === 0) return;
    const order = store.createOrder(items, note || undefined);
    setOrderId(order.id);
    setOrderPlaced(true);
    refresh();
  };

  if (orderPlaced) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-4">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </div>
        <h2 className="text-xl font-semibold text-gray-900">Siparişiniz Alındı!</h2>
        <p className="text-sm text-gray-500 mt-2">Sipariş numaranız: <span className="font-mono font-medium text-gray-900">{orderId}</span></p>
        <p className="text-sm text-gray-500 mt-1">Siparişiniz en kısa sürede hazırlanacaktır.</p>
        <div className="flex gap-3 mt-6">
          <Link href="/siparislerim">
            <Button className="bg-blue-600 hover:bg-blue-700">Siparişlerimi Gör</Button>
          </Link>
          <Link href="/katalog">
            <Button variant="outline">Alışverişe Devam Et</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <ShoppingCart className="h-12 w-12 text-gray-300 mb-4" />
        <h2 className="text-lg font-medium text-gray-900">Sepetiniz Boş</h2>
        <p className="text-sm text-gray-500 mt-1">Ürün kataloğundan ürün ekleyebilirsiniz.</p>
        <Link href="/katalog" className="mt-4">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Package size={15} className="mr-2" />
            Kataloğa Git
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Sepet</h1>
        <p className="text-sm text-gray-500 mt-0.5">{items.length} kalem ürün</p>
      </div>

      <div className="grid grid-cols-3 gap-5">
        {/* Cart Items */}
        <div className="col-span-2">
          <Card>
            <div className="divide-y">
              {items.map(item => {
                const price = getPrice(item.product, dealer.group);
                return (
                  <div key={item.product.id} className="flex items-center justify-between px-5 py-4">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 shrink-0">
                        <Package className="h-5 w-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{item.product.name}</p>
                        <p className="text-xs text-gray-500">{item.product.sku} · {item.product.unit}</p>
                        <p className="text-xs text-blue-600 font-medium mt-0.5">{formatCurrency(price)} / {item.product.unit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border rounded-lg">
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateItem(item.product.id, item.quantity - 1)}>
                          <Minus size={14} />
                        </Button>
                        <input
                          type="number"
                          value={item.quantity}
                          onChange={(e) => updateItem(item.product.id, parseInt(e.target.value) || 1)}
                          className="w-14 h-8 text-center text-sm border-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />
                        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateItem(item.product.id, item.quantity + 1)}>
                          <Plus size={14} />
                        </Button>
                      </div>
                      <p className="text-sm font-semibold text-gray-900 w-24 text-right">{formatCurrency(price * item.quantity)}</p>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-600" onClick={() => removeItem(item.product.id)}>
                        <Trash2 size={15} />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="col-span-1">
          <Card className="sticky top-24">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-700">Sipariş Özeti</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                {items.map(item => {
                  const price = getPrice(item.product, dealer.group);
                  return (
                    <div key={item.product.id} className="flex justify-between text-xs">
                      <span className="text-gray-600 truncate max-w-[140px]">{item.product.name} x{item.quantity}</span>
                      <span className="text-gray-900 font-medium">{formatCurrency(price * item.quantity)}</span>
                    </div>
                  );
                })}
              </div>

              <Separator />

              <div className="flex justify-between">
                <span className="text-sm font-medium text-gray-700">Toplam</span>
                <span className="text-lg font-semibold text-blue-700">{formatCurrency(total)}</span>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-gray-600">Sipariş Notu (opsiyonel)</label>
                <Textarea
                  placeholder="Örn: Acil sevkiyat rica olunur..."
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="resize-none text-sm"
                  rows={3}
                />
              </div>

              <Button className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-sm font-medium" onClick={handleOrder}>
                Siparişi Onayla
                <ArrowRight size={15} className="ml-2" />
              </Button>

              <p className="text-xs text-gray-400 text-center">
                Fiyatlar Grup {dealer.group} üzerinden hesaplanmıştır.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
