'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { StoreIcon } from '@/components/icons/store';
import { BellIcon } from '@/components/icons/bell';
import { ChevronDown } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function TopBar({ title }: { title: string }) {
  const router = useRouter();
  return (
    <header className="flex items-center justify-between p-4 bg-card border-b">
      <Button variant="ghost" className="flex items-center gap-2" onClick={() => router.push('/store-switcher')}>
        <StoreIcon className="w-5 h-5" />
        <span className="font-semibold">My Store</span>
        <ChevronDown className="w-4 h-4" />
      </Button>
      <h1 className="text-lg font-semibold text-text-strong">{title}</h1>
      <Button variant="ghost" size="icon" asChild>
        <Link href="/notifications">
          <BellIcon className="w-6 h-6" />
        </Link>
      </Button>
    </header>
  );
}
