'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ListFilter, ChevronRight, PackageSearch, PackagePlus } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { EmptyState } from '@/components/ui/empty-state';
import Link from 'next/link';

type StockStatus = 'ok' | 'low' | 'out';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  onHand: number;
  rop: number;
  supplier: string;
  imageUrl: string;
  imageHint: string;
  status: StockStatus;
}

const initialInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'A2 Milk 1L',
    sku: 'DAI-00128',
    onHand: 8,
    rop: 10,
    supplier: 'Dairy Farms Inc.',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
    status: 'low',
  },
  {
    id: '2',
    name: 'Iced Coffee 330ml',
    sku: 'BEV-00456',
    onHand: 25,
    rop: 20,
    supplier: 'Global Beverages',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
    status: 'ok',
  },
  {
    id: '3',
    name: 'Premium Coffee Beans 1kg',
    sku: 'BEV-00101',
    onHand: 15,
    rop: 15,
    supplier: 'Artisan Roasters',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
    status: 'ok',
  },
  {
    id: '4',
    name: 'Organic Bread Loaf',
    sku: 'BAK-00321',
    onHand: 5,
    rop: 12,
    supplier: 'Local Bakery Co.',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
    status: 'low',
  },
  {
    id: '5',
    name: 'Avocado (Single)',
    sku: 'PRO-00987',
    onHand: 0,
    rop: 30,
    supplier: 'Fresh Produce Dist.',
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
    status: 'out',
  },
];

const StatusIndicator = ({ status }: { status: StockStatus }) => {
  const color = {
    ok: 'bg-success',
    low: 'bg-warning',
    out: 'bg-danger',
  }[status];
  return <div className={`w-3 h-3 rounded-full ${color}`} />;
};

export default function InventoryPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const router = useRouter();

  const handleProductClick = (productId: string) => {
    router.push(`/inventory/${productId}`);
  };

  const filteredInventory = initialInventory.filter(item => {
    if (activeFilter === 'Low Stock') return item.status === 'low' || item.status === 'out';
    // 'By Category' filter is not implemented yet
    return true;
  });

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 bg-card border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <Input placeholder="Search inventory..." className="pl-10" />
          <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2">
            <ListFilter className="w-5 h-5 text-text-muted" />
          </Button>
        </div>
        <div className="flex gap-2">
          {['All', 'Low Stock', 'By Category'].map((filter) => (
            <Button
              key={filter}
              variant={activeFilter === filter ? 'default' : 'outline'}
              size="sm"
              className="rounded-full"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>
      <main className="flex-1 overflow-y-auto p-4 bg-surface">
        {filteredInventory.length > 0 ? (
          <div className="space-y-3">
            {filteredInventory.map((item) => (
              <Card key={item.id} className="overflow-hidden" onClick={() => handleProductClick(item.id)}>
                <CardContent className="p-3 flex items-center gap-4">
                  <Image
                    src={item.imageUrl}
                    alt={item.name}
                    width={64}
                    height={64}
                    className="rounded-md object-cover aspect-square"
                    data-ai-hint={item.imageHint}
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-text-strong">{item.name}</p>
                    <p className="text-sm text-text-muted">SKU: {item.sku}</p>
                    <div className="flex items-center gap-4 text-xs mt-1">
                      <span>On-Hand: <span className="font-medium">{item.onHand}</span></span>
                      <span>ROP: <span className="font-medium">{item.rop}</span></span>
                    </div>
                    <Badge variant="secondary" className="mt-2 text-xs">{item.supplier}</Badge>
                  </div>
                  <div className="flex flex-col items-center gap-2">
                    <StatusIndicator status={item.status} />
                    <ChevronRight className="w-5 h-5 text-text-muted" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<PackageSearch className="w-8 h-8 text-primary" />}
            title="No Low Stock Items"
            description="All your products are currently well-stocked. Great job!"
            action={{
              label: "Create Purchase Order",
              onClick: () => router.push('/inventory/create-po'),
            }}
            className="mt-16"
          />
        )}
      </main>
    </div>
  );
}
