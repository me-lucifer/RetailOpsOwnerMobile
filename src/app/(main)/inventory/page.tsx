'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, ListFilter, ChevronRight, PackageSearch, PackagePlus } from 'lucide-react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { inventoryData, InventoryItem, StockStatus } from '@/lib/inventory-data';
import { EmptyState } from '@/components/ui/empty-state';
import Link from 'next/link';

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
  const [searchTerm, setSearchTerm] = useState('');
  const router = useRouter();

  const handleProductClick = (productId: string) => {
    router.push(`/inventory/${productId}`);
  };

  const filteredInventory = inventoryData
    .filter(item => {
      if (activeFilter === 'Low Stock') return item.status === 'low' || item.status === 'out';
      if (activeFilter === 'By Category') return true; // Category filtering UI not implemented
      return true;
    })
    .filter(item => {
        return item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.sku.toLowerCase().includes(searchTerm.toLowerCase());
    });
  
  const showEmptyState = activeFilter === 'Low Stock' && !filteredInventory.some(i => i.status === 'low' || i.status === 'out');

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 space-y-4 bg-card border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <Input 
            placeholder="Search inventory..." 
            className="pl-10" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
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
              <Card key={item.id} className="overflow-hidden cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90" onClick={() => handleProductClick(item.id)}>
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
            icon={showEmptyState ? <PackagePlus className="w-8 h-8 text-primary" /> : <PackageSearch className="w-8 h-8 text-primary" />}
            title={showEmptyState ? "No Low Stock" : "No Items Found"}
            description={showEmptyState ? "All your inventory levels are healthy." : "Your search or filter returned no results. Try adjusting your query."}
            action={!showEmptyState ? {
              label: "Clear Filters",
              onClick: () => {
                setActiveFilter('All');
                setSearchTerm('');
              },
            } : undefined}
            className="mt-16"
          />
        )}
      </main>
    </div>
  );
}
