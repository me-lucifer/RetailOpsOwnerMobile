'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  ArrowDownUp,
} from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Progress } from '@/components/ui/progress';
import { inventoryData } from '@/lib/inventory-data';

const rankingData = inventoryData
  .sort((a, b) => b.score - a.score)
  .map((item, index) => ({ ...item, rank: index + 1 }));

export default function ProductRankingPage() {
  const [activeFilter, setActiveFilter] = useState('30d');
  
  // Sorting is not implemented, but data is pre-sorted by score
  const displayedData = rankingData;

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/analytics">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Product Ranking</h1>
        <Button variant="ghost" size="icon">
            <ArrowDownUp className="w-5 h-5" />
            <span className="sr-only">Sort</span>
        </Button>
      </header>
      <div className="p-4 border-b bg-card">
        <div className="flex gap-2">
            {['7d', '30d', '90d'].map((filter) => (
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
      <main className="flex-1 overflow-y-auto">
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead className="w-[40px]">#</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead className="text-right">Revenue</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {displayedData.map((item) => (
                        <TableRow key={item.rank}>
                            <TableCell className="font-medium">{item.rank}</TableCell>
                            <TableCell>
                                <div className="font-medium text-text-strong">{item.name}</div>
                                <div className="flex items-center gap-2 mt-1">
                                    <Progress value={item.score} className="h-1 w-16" />
                                    <span className="text-xs text-text-muted">{item.score}</span>
                                </div>
                            </TableCell>
                            <TableCell className="text-right font-medium">${item.revenue.toFixed(2)}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
      </main>
    </div>
  );
}
