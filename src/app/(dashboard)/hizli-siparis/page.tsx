'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Zap, Plus, Trash2, ShoppingCart, Search, AlertCircle } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import * as store from '@/lib/store';
import { Product } from '@/lib/types';
import Link from 'next/link';

interface QuickOrderLine {
  id: number;
  query: string;
  quantity: number;
  product: Product | null;
  error: string;
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

export default function HizliSiparisPage() {
  const { addItem } = useCart();
  const [lines, setLines] = useState<QuickOrderLine[]>([
    { id: 1, query: '', quantity: 1, product: null, error: '' },
    { id: 2, query: '', quantity: 1, product: null, error: '' },
    { id: 3, query: '', quantity: 1, product: null, error: '' },
    { id: 4, query: '', quantity: 1, product: null, error: '' },
    { id: 5, query: '', quantity: 1, product: null, error: '' },
  ]);
  const [suggestions, setSuggestions] = useState<{ lineId: number; products: Product[] }>({ lineId: 0, products: [] });
  const [addedCount, setAddedCount] = useState(0);
  const dealer = store.getDealer();
  const nextId = useRef(6);

  const getPrice = (product: Product): number => {
    return dealer.group === 'A' ? product.priceA : dealer.group === 'B' ? product.priceB : product.priceC;
  };

  const handleQueryChange = (lineId: number, query: string) => {
    setLines(prev => prev.map(l => {
      if (l.id !== lineId) return l;
      
      // Try to find product
      const product = store.getProductBySku(query) || null;
      return { ...l, query, product, error: '' };
    }));

    // Show suggestions
    if (query.length >= 2) {
      const results = store.searchProducts(query).slice(0, 5);
      setSuggestions({ lineId, products: results });
    } else {
      setSuggestions({ lineId: 0, products: [] });
    }
  };

  const selectProduct = (lineId: number, product: Product) => {
    setLines(prev => prev.map(l => l.id === lineId ? { ...l, query: product.sku, product, error: '' } : l));
    setSuggestions({ lineId: 0, products: [] });
  };

  const updateQuantity = (lineId: number, quantity: number) => {
    setLines(prev => prev.map(l => l.id === lineId ? { ...l, quantity: Math.max(1, quantity) } : l));
  };

  const removeLine = (lineId: number) => {
    if (lines.length <= 1) return;
    setLines(prev => prev.filter(l => l.id !== lineId));
  };

  const addLine = () => {
    setLines(prev => [...prev, { id: nextId.current++, query: '', quantity: 1, product: null, error: '' }]);
  };

  const handleAddToCart = () => {
    let count = 0;
    const updated = lines.map(line => {
      if (!line.query) return line;
      if (!line.product) {
        return { ...line, error: 'Ürün bulunamadı. SKU veya ürün adını kontrol edin.' };
      }
      addItem(line.product, line.quantity);
      count++;
      return { ...line, query: '', product: null, quantity: 1, error: '' };
    });

    setLines(updated);
    setAddedCount(count);
    if (count > 0) {
      setTimeout(() => setAddedCount(0), 3000);
    }
  };

  const validLines = lines.filter(l => l.product);
  const total = validLines.reduce((sum, l) => sum + getPrice(l.product!) * l.quantity, 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Hızlı Sipariş</h1>
        <p className="text-sm text-gray-500 mt-0.5">SKU veya ürün adı ile hızlıca sepete ekleyin</p>
      </div>

      {addedCount > 0 && (
        <div className="flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-4 py-3">
          <ShoppingCart size={16} className="text-green-600" />
          <p className="text-sm text-green-700 font-medium">{addedCount} ürün sepete eklendi!</p>
          <Link href="/sepet" className="ml-auto">
            <Button size="sm" variant="outline" className="h-7 text-xs border-green-300 text-green-700 hover:bg-green-100">
              Sepete Git
            </Button>
          </Link>
        </div>
      )}

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-gray-700">Sipariş Satırları</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Header */}
          <div className="grid grid-cols-12 gap-3 mb-2 px-1">
            <p className="col-span-5 text-xs font-medium text-gray-500">SKU / Ürün Adı</p>
            <p className="col-span-3 text-xs font-medium text-gray-500">Ürün</p>
            <p className="col-span-1 text-xs font-medium text-gray-500">Miktar</p>
            <p className="col-span-2 text-xs font-medium text-gray-500 text-right">Tutar</p>
            <p className="col-span-1"></p>
          </div>

          <div className="space-y-2">
            {lines.map(line => (
              <div key={line.id}>
                <div className="grid grid-cols-12 gap-3 items-center">
                  {/* Search Input */}
                  <div className="col-span-5 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                    <Input
                      placeholder="SKU veya ürün adı yazın..."
                      value={line.query}
                      onChange={(e) => handleQueryChange(line.id, e.target.value)}
                      onFocus={() => line.query.length >= 2 && handleQueryChange(line.id, line.query)}
                      className={`pl-9 h-9 text-sm ${line.error ? 'border-red-300' : line.product ? 'border-green-300 bg-green-50/50' : ''}`}
                    />
                    {/* Suggestions Dropdown */}
                    {suggestions.lineId === line.id && suggestions.products.length > 0 && (
                      <div className="absolute z-10 top-full left-0 right-0 mt-1 bg-white border rounded-lg shadow-lg max-h-48 overflow-y-auto">
                        {suggestions.products.map(p => (
                          <button
                            key={p.id}
                            className="flex items-center justify-between w-full px-3 py-2 text-left hover:bg-gray-50 text-sm"
                            onClick={() => selectProduct(line.id, p)}
                          >
                            <div>
                              <p className="font-medium text-gray-900">{p.name}</p>
                              <p className="text-xs text-gray-500">{p.sku}</p>
                            </div>
                            <p className="text-sm font-medium text-blue-600">{formatCurrency(getPrice(p))}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Product Name */}
                  <p className="col-span-3 text-sm text-gray-600 truncate">
                    {line.product ? line.product.name : <span className="text-gray-400">—</span>}
                  </p>

                  {/* Quantity */}
                  <div className="col-span-1">
                    <Input
                      type="number"
                      value={line.quantity}
                      onChange={(e) => updateQuantity(line.id, parseInt(e.target.value) || 1)}
                      className="h-9 text-sm text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      min={1}
                    />
                  </div>

                  {/* Amount */}
                  <p className="col-span-2 text-sm font-medium text-right text-gray-900">
                    {line.product ? formatCurrency(getPrice(line.product) * line.quantity) : '—'}
                  </p>

                  {/* Remove */}
                  <div className="col-span-1 flex justify-center">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-gray-400 hover:text-red-600"
                      onClick={() => removeLine(line.id)}
                      disabled={lines.length <= 1}
                    >
                      <Trash2 size={14} />
                    </Button>
                  </div>
                </div>
                {line.error && (
                  <div className="flex items-center gap-1.5 mt-1 ml-1">
                    <AlertCircle size={12} className="text-red-500" />
                    <p className="text-xs text-red-600">{line.error}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <Button variant="outline" size="sm" className="mt-3 h-8 text-xs" onClick={addLine}>
            <Plus size={14} className="mr-1.5" />
            Satır Ekle
          </Button>

          <Separator className="my-4" />

          <div className="flex items-center justify-between">
            <div>
              {validLines.length > 0 && (
                <p className="text-sm text-gray-600">
                  {validLines.length} ürün · Toplam: <span className="font-semibold text-blue-700">{formatCurrency(total)}</span>
                </p>
              )}
            </div>
            <Button
              className="bg-blue-600 hover:bg-blue-700 h-10"
              disabled={validLines.length === 0}
              onClick={handleAddToCart}
            >
              <ShoppingCart size={15} className="mr-2" />
              Sepete Ekle ({validLines.length} ürün)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
