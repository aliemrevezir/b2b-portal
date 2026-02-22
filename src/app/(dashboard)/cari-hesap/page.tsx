'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, ArrowUpRight, ArrowDownRight, TrendingDown, TrendingUp } from 'lucide-react';
import * as store from '@/lib/store';
import { Transaction } from '@/lib/types';

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', minimumFractionDigits: 0 }).format(amount);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
}

export default function CariHesapPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState(0);
  const dealer = store.getDealer();

  useEffect(() => {
    setTransactions(store.getTransactions());
    setBalance(store.getBalance());
  }, []);

  const totalDebit = transactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);
  const totalCredit = transactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Cari Hesap</h1>
        <p className="text-sm text-gray-500 mt-0.5">{dealer.name} · {dealer.code}</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Güncel Bakiye</p>
                <p className={`text-2xl font-semibold mt-1 ${balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {formatCurrency(Math.abs(balance))}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{balance < 0 ? 'Borç' : 'Alacak'}</p>
              </div>
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${balance < 0 ? 'bg-red-50' : 'bg-green-50'}`}>
                <Wallet className={`h-5 w-5 ${balance < 0 ? 'text-red-600' : 'text-green-600'}`} />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Toplam Borç</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{formatCurrency(totalDebit)}</p>
                <p className="text-xs text-gray-500 mt-0.5">Siparişler</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50">
                <TrendingUp className="h-5 w-5 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-5 pb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Toplam Ödeme</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{formatCurrency(totalCredit)}</p>
                <p className="text-xs text-gray-500 mt-0.5">Havale / Çek</p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50">
                <TrendingDown className="h-5 w-5 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-medium text-gray-700">Hesap Hareketleri</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-gray-50">
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Tarih</th>
                <th className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Açıklama</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Borç</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Alacak</th>
                <th className="text-right px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">Bakiye</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {transactions.map(tx => (
                <tr key={tx.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3 text-sm text-gray-600">{formatDate(tx.date)}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-2">
                      {tx.type === 'debit' ? (
                        <ArrowUpRight size={14} className="text-red-500" />
                      ) : (
                        <ArrowDownRight size={14} className="text-green-500" />
                      )}
                      <span className="text-sm text-gray-900">{tx.description}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-sm text-right font-medium text-red-600">
                    {tx.type === 'debit' ? formatCurrency(tx.amount) : ''}
                  </td>
                  <td className="px-5 py-3 text-sm text-right font-medium text-green-600">
                    {tx.type === 'credit' ? formatCurrency(tx.amount) : ''}
                  </td>
                  <td className={`px-5 py-3 text-sm text-right font-semibold ${tx.balance < 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {formatCurrency(Math.abs(tx.balance))}
                    <span className="text-xs font-normal ml-1">{tx.balance < 0 ? 'B' : 'A'}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );
}
