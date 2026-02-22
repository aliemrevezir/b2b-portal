'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, DollarSign } from 'lucide-react';
import * as store from '@/lib/store';
import { Product } from '@/lib/types';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

export default function FiyatListesiPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const dealer = store.getDealer();

  useEffect(() => {
    setProducts(store.getProducts());
  }, []);

  const categories = useMemo(() => ['all', ...new Set(products.map(p => p.category))], [products]);

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') result = result.filter(p => p.category === activeCategory);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    return result;
  }, [products, activeCategory, search]);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Fiyat Listesi</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Bayi grubunuza özel fiyatlar · Sizin grubunuz: <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-100 text-xs ml-1">Grup {dealer.group}</Badge>
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input placeholder="Ürün ara..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 h-10" />
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 flex-wrap">
        {categories.map(cat => (
          <Button
            key={cat}
            variant={activeCategory === cat ? 'default' : 'outline'}
            size="sm"
            className={`h-8 text-xs ${activeCategory === cat ? 'bg-blue-600 hover:bg-blue-700' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat === 'all' ? 'Tüm Ürünler' : cat}
          </Button>
        ))}
      </div>

      {/* Price Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">SKU</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Ürün Adı</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Birim</th>
                <th className={`text-right px-4 py-3 text-xs font-medium uppercase tracking-wide ${dealer.group === 'A' ? 'text-blue-700 bg-blue-50' : 'text-gray-500'}`}>
                  Grup A {dealer.group === 'A' && '★'}
                </th>
                <th className={`text-right px-4 py-3 text-xs font-medium uppercase tracking-wide ${dealer.group === 'B' ? 'text-blue-700 bg-blue-50' : 'text-gray-500'}`}>
                  Grup B {dealer.group === 'B' && '★'}
                </th>
                <th className={`text-right px-4 py-3 text-xs font-medium uppercase tracking-wide ${dealer.group === 'C' ? 'text-blue-700 bg-blue-50' : 'text-gray-500'}`}>
                  Grup C {dealer.group === 'C' && '★'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.map(product => (
                <tr key={product.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 text-xs font-mono text-gray-500">{product.sku}</td>
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">{product.name}</td>
                  <td className="px-4 py-3 text-xs text-gray-500">{product.unit}</td>
                  <td className={`px-4 py-3 text-sm text-right font-medium ${dealer.group === 'A' ? 'text-blue-700 bg-blue-50/50 font-semibold' : 'text-gray-600'}`}>
                    {formatCurrency(product.priceA)}
                  </td>
                  <td className={`px-4 py-3 text-sm text-right font-medium ${dealer.group === 'B' ? 'text-blue-700 bg-blue-50/50 font-semibold' : 'text-gray-600'}`}>
                    {formatCurrency(product.priceB)}
                  </td>
                  <td className={`px-4 py-3 text-sm text-right font-medium ${dealer.group === 'C' ? 'text-blue-700 bg-blue-50/50 font-semibold' : 'text-gray-600'}`}>
                    {formatCurrency(product.priceC)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <DollarSign className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Aramanızla eşleşen ürün bulunamadı.</p>
        </div>
      )}
    </div>
  );
}
