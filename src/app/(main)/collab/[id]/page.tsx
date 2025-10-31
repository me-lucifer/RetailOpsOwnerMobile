'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { inventoryData } from '@/lib/inventory-data';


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

export default function TransferDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { toast } = useToast();
  const { id } = params;
  
  const product = collabData.find((item) => item.id === id);
  const [margin, setMargin] = useState(product?.marginSplit || 50);

  const handleSubmit = () => {
    toast({
      title: 'Success!',
      description: `Transfer ${product?.type === 'need' ? 'requested' : 'scheduled'}.`,
    });
    router.push('/collab');
  };

  if (!product) {
    return (
      <div className="flex flex-col h-full">
        <header className="flex items-center justify-between p-4 bg-card border-b">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/collab">
              <ArrowLeft />
            </Link>
          </Button>
          <h1 className="text-lg font-semibold text-text-strong">Transfer Not Found</h1>
          <div className="w-10" />
        </header>
        <main className="flex-1 flex items-center justify-center">
          <p className="text-text-muted">Could not find the requested transfer.</p>
        </main>
      </div>
    );
  }
  
  const isNeed = product.type === 'need';

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/collab">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong truncate px-2">{product.productName}</h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="relative h-48 w-full">
          <Image
            src={product.imageUrl}
            alt={product.productName}
            fill
            className="rounded-xl object-cover"
            data-ai-hint={product.imageHint}
          />
        </div>
        <div>
          <h2 className="text-xl font-bold text-text-strong">{product.productName}</h2>
          <p className="text-sm text-text-muted">SKU: {product.productSku}</p>
        </div>

        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
                <div>{isNeed ? 'Needed Qty' : 'Available Qty'}: <strong>{product.quantity}</strong></div>
                <div>ETA: <strong>{product.eta}</strong></div>
                <div className="col-span-2">{isNeed ? 'Source' : 'Destination'}: <strong>{product.store}</strong></div>
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle className="text-base">Margin Split</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between items-center text-sm mb-2">
                    <span>You Get: <Badge variant="secondary">{margin}%</Badge></span>
                    <span>They Get: <Badge variant="secondary">{100 - margin}%</Badge></span>
                </div>
                <Slider 
                    defaultValue={[margin]}
                    max={100}
                    step={5}
                    onValueChange={(value) => setMargin(value[0])}
                    disabled={product.status !== 'new'}
                />
            </CardContent>
        </Card>
      </main>

      {product.status === 'new' && (
        <footer className="p-4 bg-card border-t">
            <Button size="lg" className="w-full" onClick={handleSubmit}>
            {isNeed ? 'Request Transfer' : 'Fulfill Transfer'}
            </Button>
        </footer>
      )}
    </div>
  );
}
