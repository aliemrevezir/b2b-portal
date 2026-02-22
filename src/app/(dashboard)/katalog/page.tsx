'use client';

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Grid3X3, List, Plus, Minus, ShoppingCart, Package } from 'lucide-react';
import { useCart } from '@/contexts/cart-context';
import * as store from '@/lib/store';
import { Product } from '@/lib/types';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

function getPrice(product: Product, group: 'A' | 'B' | 'C'): number {
  return group === 'A' ? product.priceA : group === 'B' ? product.priceB : product.priceC;
}

function StockBadge({ stock }: { stock: number }) {
  if (stock > 1000) return <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50 text-xs">Stokta</Badge>;
  if (stock > 0) return <Badge variant="outline" className="text-yellow-700 border-yellow-200 bg-yellow-50 text-xs">Sınırlı Stok</Badge>;
  return <Badge variant="outline" className="text-red-700 border-red-200 bg-red-50 text-xs">Tükendi</Badge>;
}

export default function KatalogPage() {
  const { addItem } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [addedItems, setAddedItems] = useState<Record<string, boolean>>({});
  const dealer = store.getDealer();

  useEffect(() => {
    setProducts(store.getProducts());
  }, []);

  const categories = useMemo(() => {
    return ['all', ...new Set(products.map(p => p.category))];
  }, [products]);

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') {
      result = result.filter(p => p.category === activeCategory);
    }
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    return result;
  }, [products, activeCategory, search]);

  const setQty = (id: string, qty: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, qty) }));
  };

  const handleAdd = (product: Product) => {
    const qty = quantities[product.id] || 1;
    addItem(product, qty);
    setAddedItems(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => setAddedItems(prev => ({ ...prev, [product.id]: false })), 1500);
  };

  const categoryLabels: Record<string, string> = {
    all: 'Tüm Ürünler',
  };

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Ürün Kataloğu</h1>
        <p className="text-sm text-gray-500 mt-0.5">{products.length} ürün · Grup {dealer.group} fiyatları görüntüleniyor</p>
      </div>

      {/* Toolbar */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input
            placeholder="Ürün adı veya SKU ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-10"
          />
        </div>
        <div className="flex rounded-lg border bg-white p-0.5">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'ghost'}
            size="icon"
            className={`h-8 w-8 ${viewMode === 'grid' ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <Grid3X3 size={15} />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'ghost'}
            size="icon"
            className={`h-8 w-8 ${viewMode === 'list' ? 'bg-blue-600 text-white hover:bg-blue-700' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List size={15} />
          </Button>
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
            {categoryLabels[cat] || cat}
            {cat !== 'all' && (
              <span className="ml-1.5 opacity-70">({products.filter(p => p.category === cat).length})</span>
            )}
          </Button>
        ))}
      </div>

      {/* Products Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-3 gap-4">
          {filtered.map(product => (
            <Card key={product.id} className="overflow-hidden hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                    <Package className="h-5 w-5 text-blue-600" />
                  </div>
                  <StockBadge stock={product.stock} />
                </div>
                <p className="text-xs text-gray-400 font-mono">{product.sku}</p>
                <h3 className="text-sm font-medium text-gray-900 mt-1 line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
                <p className="text-xs text-gray-500 mt-1">{product.unit}</p>
                
                <div className="mt-3 pt-3 border-t">
                  <p className="text-lg font-semibold text-blue-700">{formatCurrency(getPrice(product, dealer.group))}</p>
                  <p className="text-xs text-gray-400">Grup {dealer.group} fiyatı</p>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <div className="flex items-center border rounded-lg">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(product.id, (quantities[product.id] || 1) - 1)}>
                      <Minus size={14} />
                    </Button>
                    <input
                      type="number"
                      value={quantities[product.id] || 1}
                      onChange={(e) => setQty(product.id, parseInt(e.target.value) || 1)}
                      className="w-12 h-8 text-center text-sm border-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(product.id, (quantities[product.id] || 1) + 1)}>
                      <Plus size={14} />
                    </Button>
                  </div>
                  <Button
                    className={`flex-1 h-8 text-xs ${addedItems[product.id] ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                    onClick={() => handleAdd(product)}
                    disabled={product.stock === 0}
                  >
                    {addedItems[product.id] ? '✓ Eklendi' : (
                      <>
                        <ShoppingCart size={13} className="mr-1.5" />
                        Sepete Ekle
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* List View */
        <Card>
          <div className="divide-y">
            {filtered.map(product => (
              <div key={product.id} className="flex items-center justify-between px-4 py-3 hover:bg-gray-50">
                <div className="flex items-center gap-4 flex-1">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 shrink-0">
                    <Package className="h-4 w-4 text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">{product.name}</p>
                    <p className="text-xs text-gray-500">{product.sku} · {product.unit} · {product.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <StockBadge stock={product.stock} />
                  <p className="text-sm font-semibold text-blue-700 w-20 text-right">{formatCurrency(getPrice(product, dealer.group))}</p>
                  <div className="flex items-center border rounded-lg">
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(product.id, (quantities[product.id] || 1) - 1)}>
                      <Minus size={14} />
                    </Button>
                    <input
                      type="number"
                      value={quantities[product.id] || 1}
                      onChange={(e) => setQty(product.id, parseInt(e.target.value) || 1)}
                      className="w-10 h-8 text-center text-sm border-0 focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    />
                    <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setQty(product.id, (quantities[product.id] || 1) + 1)}>
                      <Plus size={14} />
                    </Button>
                  </div>
                  <Button
                    size="sm"
                    className={`h-8 text-xs w-28 ${addedItems[product.id] ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'}`}
                    onClick={() => handleAdd(product)}
                    disabled={product.stock === 0}
                  >
                    {addedItems[product.id] ? '✓ Eklendi' : 'Sepete Ekle'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-sm text-gray-500">Aramanızla eşleşen ürün bulunamadı.</p>
        </div>
      )}
    </div>
  );
}
