'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';

const forecastData = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(0, i).toLocaleString('default', { month: 'short' }),
  forecast: Math.floor(Math.random() * 500) + 100,
}));

export default function SeasonalityPage() {
    const [selectedProduct, setSelectedProduct] = useState('BEV-00101');
    
  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/analytics">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Seasonality</h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <Select onValueChange={setSelectedProduct} value={selectedProduct}>
            <SelectTrigger id="product">
            <SelectValue placeholder="Select a product" />
            </SelectTrigger>
            <SelectContent>
            <SelectItem value="BEV-00101">Premium Coffee Beans 1kg</SelectItem>
            <SelectItem value="BEV-00456">Iced Coffee 330ml</SelectItem>
            <SelectItem value="DAI-00128">A2 Milk 1L</SelectItem>
            </SelectContent>
        </Select>

        <Card>
            <CardHeader>
                <CardTitle className="text-base">12-Month Sales Forecast</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-60">
                    <ChartContainer config={{ forecast: { label: 'Forecast', color: 'hsl(var(--accent))' } }}>
                        <BarChart accessibilityLayer data={forecastData} margin={{ left: -20, right: 10, top: 5, bottom: 5 }}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border/50" />
                            <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                            <YAxis tickLine={false} axisLine={false} width={30} />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Bar dataKey="forecast" fill="var(--color-forecast)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="text-base">Insight</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-text-muted">
                    Sales for <span className="font-semibold text-text-strong">Premium Coffee Beans</span> show strong seasonality, peaking in the colder months (Oct - Jan). Consider increasing stock levels and running promotions during this period to maximize revenue.
                </p>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
