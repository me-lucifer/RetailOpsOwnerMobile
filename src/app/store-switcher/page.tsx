'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Plus } from 'lucide-react';
import Link from 'next/link';

const stores = [
  {
    name: 'UrbanMart — Downtown',
    avatar: 'UD',
    sales: '$12,500',
    skus: '1,200',
    pos: '5',
  },
  {
    name: 'UrbanMart — Riverside',
    avatar: 'UR',
    sales: '$8,200',
    skus: '950',
    pos: '2',
  },
  {
    name: 'UrbanMart — Midtown',
    avatar: 'UM',
    sales: '$15,800',
    skus: '1,500',
    pos: '8',
  },
];

export default function StoreSwitcherPage() {
  const router = useRouter();

  const handleSelectStore = () => {
    // In a real app, you'd set the current store context here
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <h1 className="text-lg font-semibold text-text-strong">Select a Store</h1>
        <Button variant="ghost" size="icon" disabled>
          <Plus />
          <span className="sr-only">Add Store</span>
        </Button>
      </header>
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        {stores.map((store) => (
          <Card key={store.name} className="overflow-hidden cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90" onClick={handleSelectStore}>
            <CardContent className="p-4 flex items-center gap-4">
              <Avatar className="h-12 w-12 text-lg">
                <AvatarFallback>{store.avatar}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-text-strong">{store.name}</p>
                <div className="flex justify-between text-sm text-text-muted mt-2">
                  <div className="text-center">
                    <p className="font-semibold text-text-strong">{store.sales}</p>
                    <p className="text-xs">Today Sales</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-text-strong">{store.skus}</p>
                    <p className="text-xs">On-hand SKUs</p>
                  </div>
                  <div className="text-center">
                    <p className="font-semibold text-text-strong">{store.pos}</p>
                    <p className="text-xs">Open POs</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </main>
    </div>
  );
}
