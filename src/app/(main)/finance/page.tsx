'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Download } from 'lucide-react';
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
import { useToast } from '@/hooks/use-toast';

const dailyData = {
    netSales: 12500,
    grossMargin: 48.2,
    refunds: 250,
    taxesDue: 1100,
    chartData: [
        { name: "Today", value: 12500 },
        { name: "Yesterday", value: 11800 },
        { name: "2 days ago", value: 13200 },
    ]
}

const weeklyData = {
    netSales: 85000,
    grossMargin: 49.1,
    refunds: 1800,
    taxesDue: 7600,
    chartData: [
        { name: "This Week", value: 85000 },
        { name: "Last Week", value: 82000 },
        { name: "2 wks ago", value: 88000 },
    ]
}

const monthlyData = {
    netSales: 340000,
    grossMargin: 48.8,
    refunds: 7200,
    taxesDue: 30000,
    chartData: [
        { name: "This Month", value: 340000 },
        { name: "Last Month", value: 330000 },
        { name: "2 mos ago", value: 350000 },
    ]
}

const dataSets = {
    Daily: dailyData,
    Weekly: weeklyData,
    Monthly: monthlyData,
}

type Period = 'Daily' | 'Weekly' | 'Monthly';


export default function FinancePage() {
    const [activePeriod, setActivePeriod] = useState<Period>('Weekly');
    const { toast } = useToast();
    const currentData = dataSets[activePeriod];

    const handleDownload = () => {
        toast({
            title: 'Download Started',
            description: 'Your financial summary is being generated.',
        });
    };
    
  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/more">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Finance</h1>
        <div className="w-10" />
      </header>

      <div className="p-4 border-b bg-card">
        <div className="flex gap-2">
            {(['Daily', 'Weekly', 'Monthly'] as Period[]).map((period) => (
                <Button
                key={period}
                variant={activePeriod === period ? 'default' : 'outline'}
                size="sm"
                className="rounded-full flex-1"
                onClick={() => setActivePeriod(period)}
                >
                {period}
                </Button>
            ))}
        </div>
      </div>
      
      <main className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="grid grid-cols-2 gap-4">
            <Card>
                <CardHeader className="p-3 pb-0">
                    <CardTitle className="text-sm font-medium text-text-muted">Net Sales</CardTitle>
                </CardHeader>
                <CardContent className="p-3">
                    <p className="text-2xl font-bold">${currentData.netSales.toLocaleString()}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="p-3 pb-0">
                    <CardTitle className="text-sm font-medium text-text-muted">Gross Margin</CardTitle>
                </CardHeader>
                <CardContent className="p-3">
                    <p className="text-2xl font-bold">{currentData.grossMargin.toFixed(1)}%</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="p-3 pb-0">
                    <CardTitle className="text-sm font-medium text-text-muted">Refunds</CardTitle>
                </CardHeader>
                <CardContent className="p-3">
                    <p className="text-2xl font-bold">${currentData.refunds.toLocaleString()}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="p-3 pb-0">
                    <CardTitle className="text-sm font-medium text-text-muted">Taxes Due</CardTitle>
                </CardHeader>
                <CardContent className="p-3">
                     <p className="text-2xl font-bold">${currentData.taxesDue.toLocaleString()}</p>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="text-base">{activePeriod} Net Sales</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="h-48">
                    <ChartContainer config={{ value: { label: 'Sales', color: 'hsl(var(--primary))' } }}>
                        <BarChart accessibilityLayer data={currentData.chartData} margin={{ left: -20, right: 10, top: 5, bottom: 5 }}>
                            <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border/50" />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tick={{ fontSize: 12 }} />
                            <YAxis tickLine={false} axisLine={false} width={30} tickFormatter={(value) => `$${value/1000}k`} />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
                            <Bar dataKey="value" fill="var(--color-value)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </div>
            </CardContent>
        </Card>
      </main>
      <footer className="p-4 bg-card border-t">
        <Button size="lg" className="w-full" variant="outline" onClick={handleDownload}>
            <Download className="w-4 h-4 mr-2" />
            Download CSV
        </Button>
      </footer>
    </div>
  );
}
