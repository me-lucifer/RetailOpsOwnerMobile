'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { inventoryData } from '@/lib/inventory-data';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { ArrowRightLeft } from 'lucide-react';

type TransferStatus = 'new' | 'requested' | 'scheduled';
type TransferType = 'need' | 'surplus';

interface TransferItem {
  id: string;
  type: TransferType;
  productName: string;
  productSku: string;
  imageUrl: string;
  imageHint: string;
  quantity: number;
  store: string;
  eta: string;
  marginSplit: number;
  status: TransferStatus;
}

const collabData: TransferItem[] = [
  {
    id: '1',
    type: 'need',
    productName: inventoryData.find(p => p.sku === 'BAK-00321')?.name || 'Organic Bread Loaf',
    productSku: 'BAK-00321',
    imageUrl: inventoryData.find(p => p.sku === 'BAK-00321')?.imageUrl || '',
    imageHint: inventoryData.find(p => p.sku === 'BAK-00321')?.imageHint || '',
    quantity: 10,
    store: 'Riverside',
    eta: '2 days',
    marginSplit: 50,
    status: 'new',
  },
  {
    id: '2',
    type: 'need',
    productName: inventoryData.find(p => p.sku === 'PRO-00987')?.name || 'Avocado (Single)',
    productSku: 'PRO-00987',
    imageUrl: inventoryData.find(p => p.sku === 'PRO-00987')?.imageUrl || '',
    imageHint: inventoryData.find(p => p.sku === 'PRO-00987')?.imageHint || '',
    quantity: 20,
    store: 'Midtown',
    eta: '1 day',
    marginSplit: 60,
    status: 'requested',
  },
  {
    id: '3',
    type: 'surplus',
    productName: inventoryData.find(p => p.sku === 'BEV-00101')?.name || 'Premium Coffee Beans 1kg',
    productSku: 'BEV-00101',
    imageUrl: inventoryData.find(p => p.sku === 'BEV-00101')?.imageUrl || '',
    imageHint: inventoryData.find(p => p.sku === 'BEV-00101')?.imageHint || '',
    quantity: 12,
    store: 'Midtown',
    eta: '1 day',
    marginSplit: 50,
    status: 'new',
  },
  {
    id: '4',
    type: 'surplus',
    productName: inventoryData.find(p => p.sku === 'BEV-00456')?.name || 'Iced Coffee 330ml',
    productSku: 'BEV-00456',
    imageUrl: inventoryData.find(p => p.sku === 'BEV-00456')?.imageUrl || '',
    imageHint: inventoryData.find(p => p.sku === 'BEV-00456')?.imageHint || '',
    quantity: 30,
    store: 'Riverside',
    eta: '2 days',
    marginSplit: 50,
    status: 'scheduled',
  },
];

const StatusBadge = ({ status }: { status: TransferStatus }) => {
  const variant = {
    new: 'secondary',
    requested: 'outline',
    scheduled: 'default',
  }[status] as 'secondary' | 'outline' | 'default';

  const className = {
    new: 'text-blue-600 dark:text-blue-400 border-blue-500/50',
    requested: 'border-amber-500/50 text-amber-600 dark:text-amber-400',
    scheduled: 'bg-success/20 text-success-foreground border-transparent',
  }[status];

  return (
    <Badge variant={variant} className={cn('capitalize', className)}>
      {status}
    </Badge>
  );
};

const TransferCard = ({ item }: { item: TransferItem }) => {
  const router = useRouter();
  const isNeed = item.type === 'need';
  
  return (
    <Card className="cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90" onClick={() => router.push(`/collab/${item.id}`)}>
      <CardContent className="p-3 flex items-start gap-3">
        <Image
          src={item.imageUrl}
          alt={item.productName}
          width={56}
          height={56}
          className="rounded-md object-cover aspect-square"
          data-ai-hint={item.imageHint}
        />
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <p className="font-semibold text-text-strong">{item.productName}</p>
            <StatusBadge status={item.status} />
          </div>
          <p className="text-sm text-text-muted">
            {isNeed ? 'Needed' : 'Available'}: <strong>{item.quantity} units</strong>
          </p>
          <div className="flex items-center text-xs text-text-muted mt-2">
            <ArrowRightLeft className="w-3 h-3 mr-1" />
            <span>{isNeed ? 'From' : 'To'}: <strong>{item.store}</strong></span>
            <span className="mx-2">&middot;</span>
            <span>ETA: <strong>{item.eta}</strong></span>
          </div>
          <Badge variant="outline" className="mt-2 text-xs">
            Margin Split: {item.marginSplit}/{100 - item.marginSplit}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default function CollabPage() {
  return (
    <div className="flex flex-col h-full bg-surface">
      <Tabs defaultValue="needs" className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-2 rounded-none bg-card border-b px-4">
          <TabsTrigger value="needs">Needs</TabsTrigger>
          <TabsTrigger value="surplus">Surplus</TabsTrigger>
        </TabsList>
        <div className="flex-1 overflow-y-auto p-4">
          <TabsContent value="needs" className="space-y-3 mt-0">
            {collabData
              .filter((item) => item.type === 'need')
              .map((item) => (
                <TransferCard key={item.id} item={item} />
              ))}
          </TabsContent>
          <TabsContent value="surplus" className="space-y-3 mt-0">
            {collabData
              .filter((item) => item.type === 'surplus')
              .map((item) => (
                <TransferCard key={item.id} item={item} />
              ))}
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
