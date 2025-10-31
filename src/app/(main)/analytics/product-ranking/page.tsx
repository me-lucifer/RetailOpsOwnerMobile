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

interface RankingItem {
  rank: number;
  name: string;
  score: number;
  revenue: number;
  profit: number;
  velocity: number;
}

const rankingData: RankingItem[] = [
  { rank: 1, name: 'Premium Coffee Beans 1kg', score: 95, revenue: 1250.50, profit: 560.20, velocity: 8.5 },
  { rank: 2, name: 'Iced Coffee 330ml', score: 92, revenue: 1100.00, profit: 480.00, velocity: 12.2 },
  { rank: 3, name: 'A2 Milk 1L', score: 88, revenue: 980.75, profit: 350.50, velocity: 15.1 },
  { rank: 4, name: 'Organic Bread Loaf', score: 85, revenue: 850.20, profit: 400.10, velocity: 18.3 },
  { rank: 5, name: 'Avocado (Single)', score: 70, revenue: 600.00, profit: 250.00, velocity: 25.0 },
];

export default function ProductRankingPage() {
  const [activeFilter, setActiveFilter] = useState('30d');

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
                    {rankingData.map((item) => (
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
