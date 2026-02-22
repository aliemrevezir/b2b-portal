'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Lock, Building2, AlertCircle } from 'lucide-react';
import { login, initializeStore } from '@/lib/store';

export default function LoginPage() {
  const router = useRouter();
  const [code, setCode] = useState('BAY-2847');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    initializeStore();

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 600));

    if (login(code, password)) {
      router.push('/');
    } else {
      setError('Geçersiz bayi kodu veya şifre');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600 text-white font-bold text-xl mb-4">
            M
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">MediSupply Pro</h1>
          <p className="text-sm text-gray-500 mt-1">B2B Bayi Sipariş Portalı</p>
        </div>

        <Card className="border-0 shadow-lg">
          <form onSubmit={handleSubmit}>
            <CardContent className="pt-6 space-y-4">
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="code" className="text-sm font-medium text-gray-700">Bayi Kodu</Label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="code"
                    type="text"
                    placeholder="BAY-XXXX"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium text-gray-700">Şifre</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 h-11"
                    required
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex-col gap-3 pb-6">
              <Button type="submit" className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-sm font-medium" disabled={loading}>
                {loading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
              </Button>
              <p className="text-xs text-gray-400 text-center">
                Demo: Herhangi bir bayi kodu ve şifre ile giriş yapabilirsiniz
              </p>
            </CardFooter>
          </form>
        </Card>

        <p className="text-center text-xs text-gray-400 mt-6">
          © 2025 MediSupply Pro · Tüm hakları saklıdır
        </p>
      </div>
    </div>
  );
}
