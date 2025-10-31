'use client';

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { useToast } from '@/hooks/use-toast';
import { inventoryData } from '@/lib/inventory-data';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

function CreateTransferPageContents() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { toast } = useToast();
  
  const sku = searchParams.get('sku');
  const product = inventoryData.find((item) => item.sku === sku);

  const [quantity, setQuantity] = useState(product ? Math.max(0, product.rop - product.onHand) : 10);
  const [margin, setMargin] = useState(60);
  const [partnerStore, setPartnerStore] = useState('Riverside');


  const handleSubmit = () => {
    toast({
      title: 'Success!',
      description: `Transfer requested.`,
    });
    router.push('/collab');
  };

  if (!product) {
    return (
      <div className="flex flex-col h-full">
        <header className="flex items-center justify-between p-4 bg-card border-b">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/inventory">
              <ArrowLeft />
            </Link>
          </Button>
          <h1 className="text-lg font-semibold text-text-strong">Product Not Found</h1>
          <div className="w-10" />
        </header>
        <main className="flex-1 flex items-center justify-center">
          <p className="text-text-muted">Could not find the specified product.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href={`/inventory/${product.id}`}>
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong truncate px-2">New Transfer Request</h1>
        <div className="w-10" />
      </header>

      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="relative h-48 w-full">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="rounded-xl object-cover"
            data-ai-hint={product.imageHint}
          />
        </div>
        <div>
          <h2 className="text-xl font-bold text-text-strong">{product.name}</h2>
          <p className="text-sm text-text-muted">SKU: {product.sku}</p>
        </div>

        <Card>
          <CardContent className="p-4 space-y-4">
             <div className="space-y-2">
                <Label htmlFor="quantity">Needed Quantity</Label>
                <Input id="quantity" type="number" value={quantity} onChange={(e) => setQuantity(parseInt(e.target.value) || 0)} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="partner-store">Source Store</Label>
                 <Select onValueChange={setPartnerStore} value={partnerStore}>
                  <SelectTrigger id="partner-store">
                    <SelectValue placeholder="Select a store" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Riverside">Riverside</SelectItem>
                    <SelectItem value="Midtown">Midtown</SelectItem>
                  </SelectContent>
                </Select>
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
                />
            </CardContent>
        </Card>
      </main>

        <footer className="p-4 bg-card border-t">
            <Button size="lg" className="w-full" onClick={handleSubmit}>
              Request Transfer
            </Button>
        </footer>
    </div>
  );
}

export default function CreateTransferPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <CreateTransferPageContents />
        </Suspense>
    )
}
