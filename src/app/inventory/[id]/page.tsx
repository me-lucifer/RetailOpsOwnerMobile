'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { useParams } from 'next/navigation';

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params;

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/inventory">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Product Detail</h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 bg-surface text-foreground">
        <div className="bg-card rounded-xl shadow p-4">
          <p className="text-text-strong">Product Details for ID: {id}</p>
          <p className="text-text-muted mt-2">Detailed view coming soon.</p>
        </div>
      </main>
    </div>
  );
}
