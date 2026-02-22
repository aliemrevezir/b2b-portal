'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Package, ShoppingCart, Clock, TrendingUp, ArrowRight, Zap, RotateCcw } from 'lucide-react';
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

const chartData = [
  { month: 'Eyl', amount: 18500 },
  { month: 'Eki', amount: 22300 },
  { month: 'Kas', amount: 19800 },
  { month: 'Ara', amount: 28400 },
  { month: 'Oca', amount: 24700 },
  { month: 'Şub', amount: 23570 },
];

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function DashboardPage() {
  const [stats, setStats] = useState({ totalOrders: 0, monthlySpend: 0, pendingOrders: 0, lastOrderDate: '-' });
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    store.initializeStore();
    setStats(store.getDashboardStats());
    setRecentOrders(store.getOrders().slice(0, 4));
    setBalance(store.getBalance());
  }, []);

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Hoş Geldiniz</h1>
        <p className="text-sm text-gray-500 mt-0.5">Sipariş durumunuzu takip edin, hızlıca yeni sipariş oluşturun.</p>
      </div>

      {/* Quick Actions */}
      <div className="flex gap-3">
        <Link href="/katalog">
          <Button className="bg-blue-600 hover:bg-blue-700 h-9 text-sm">
            <Package size={15} className="mr-2" />
            Katalogdan Sipariş Ver
          </Button>
        </Link>
        <Link href="/hizli-siparis">
          <Button variant="outline" className="h-9 text-sm">
            <Zap size={15} className="mr-2" />
            Hızlı Sipariş
          </Button>
        </Link>
        <Link href="/tekrar-siparis">
          <Button variant="outline" className="h-9 text-sm">
            <RotateCcw size={15} className="mr-2" />
            Tekrar Sipariş
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Aylık Harcama</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{formatCurrency(stats.monthlySpend)}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50">
                <TrendingUp className="h-5 w-5 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Toplam Sipariş</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{stats.totalOrders}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
                <ShoppingCart className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Bekleyen Sipariş</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{stats.pendingOrders}</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-50">
                <Clock className="h-5 w-5 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Cari Bakiye</p>
                <p className={`text-2xl font-semibold mt-1 ${balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {formatCurrency(Math.abs(balance))}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-50">
                <span className="text-red-600 font-semibold text-sm">₺</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">{balance < 0 ? 'Borç' : 'Alacak'}</p>
          </CardContent>
        </Card>
      </div>

      {/* Chart + Recent Orders */}
      <div className="grid grid-cols-5 gap-4">
        {/* Chart */}
        <Card className="col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Aylık Sipariş Hacmi</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} barSize={32}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
                <Tooltip
                  formatter={(value) => [formatCurrency(Number(value)), 'Tutar']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px' }}
                />
                <Bar dataKey="amount" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card className="col-span-3">
          <CardHeader className="pb-2 flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-gray-700">Son Siparişler</CardTitle>
            <Link href="/siparislerim">
              <Button variant="ghost" size="sm" className="text-xs text-blue-600 hover:text-blue-700">
                Tümünü Gör <ArrowRight size={14} className="ml-1" />
              </Button>
            </Link>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex items-center justify-between rounded-lg border px-4 py-3">
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{order.id}</p>
                      <p className="text-xs text-gray-500">{formatDate(order.date)} · {order.items.length} kalem</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusColors[order.status]}`}>
                      {statusLabels[order.status]}
                    </span>
                    <p className="text-sm font-semibold text-gray-900 w-24 text-right">{formatCurrency(order.total)}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
