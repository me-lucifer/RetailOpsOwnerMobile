'use client';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Edit, Calendar, Package, Factory } from 'lucide-react';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { cn } from '@/lib/utils';
import { inventoryData, getSeasonalityData, getSeasonalityInsight } from '@/lib/inventory-data';

const salesData = Array.from({ length: 30 }, (_, i) => ({
  date: `D-${30 - i}`,
  sales: Math.floor(Math.random() * 20) + 5,
}));

const monthSeasonality = [
    { month: 'Jan', intensity: 1 }, { month: 'Feb', intensity: 1 }, { month: 'Mar', intensity: 2 },
    { month: 'Apr', intensity: 2 }, { month: 'May', intensity: 3 }, { month: 'Jun', intensity: 4 },
    { month: 'Jul', intensity: 4 }, { month: 'Aug', intensity: 3 }, { month: 'Sep', intensity: 3 },
    { month: 'Oct', intensity: 4 }, { month: 'Nov', intensity: 5 }, { month: 'Dec', intensity: 5 },
];

export default function ProductDetailPage() {
  const params = useParams();
  const { id } = params;
  const product = inventoryData.find((item) => item.id === id);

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
            <p className="text-text-muted">Could not find the requested product.</p>
        </main>
      </div>
    );
  }
  
  const forecastData = getSeasonalityData(product.sku);
  const seasonalityInsight = getSeasonalityInsight(product.sku);

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/inventory">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong truncate px-2">{product.name}</h1>
        <Button variant="ghost" size="icon">
          <Edit className="w-5 h-5" />
          <span className="sr-only">Edit Product</span>
        </Button>
      </header>
      
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-4">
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
                <h2 className="text-2xl font-bold text-text-strong">{product.name}</h2>
                <p className="text-sm text-text-muted">SKU: {product.sku}</p>
                <div className="mt-2 flex gap-2">
                    <Badge variant="secondary">{product.category}</Badge>
                </div>
            </div>
        </div>
        
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="w-full grid-cols-3 grid rounded-none bg-card border-y px-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="forecast">Forecast</TabsTrigger>
          </TabsList>
          
          <div className="p-4">
            <TabsContent value="overview" className="space-y-4 mt-0">
                <Card>
                    <CardContent className="p-4 grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2"><Package className="w-4 h-4 text-text-muted"/><span>On-Hand: <strong>{product.onHand}</strong></span></div>
                        <div className="flex items-center gap-2"><Package className="w-4 h-4 text-text-muted"/><span>ROP: <strong>{product.rop}</strong></span></div>
                        <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-text-muted"/><span>Lead Time: <strong>{product.leadTime} days</strong></span></div>
                        <div className="flex items-center gap-2"><Factory className="w-4 h-4 text-text-muted"/><span>Supplier: <strong>{product.supplier}</strong></span></div>
                         <div className="col-span-2 flex items-center gap-2"><Calendar className="w-4 h-4 text-text-muted"/><span>Last Received: <strong>{new Date(product.lastReceived).toLocaleDateString()}</strong></span></div>
                    </CardContent>
                </Card>
                <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" asChild>
                      <Link href="/inventory/create-po">Create PO</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href={`/collab/new?sku=${product.sku}`}>Transfer</Link>
                    </Button>
                </div>
            </TabsContent>

            <TabsContent value="sales" className="space-y-4 mt-0">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-base">Last 30 Days Sales</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-40">
                             <ChartContainer config={{ sales: { label: 'Sales', color: 'hsl(var(--primary))' } }}>
                                <AreaChart accessibilityLayer data={salesData} margin={{ left: -20, right: 10, top: 5, bottom: 5 }}>
                                    <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border/50" />
                                    <XAxis dataKey="date" tickLine={false} axisLine={false} tick={{ fontSize: 10 }} />
                                    <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                                    <Area dataKey="sales" type="natural" fill="var(--color-sales)" fillOpacity={0.4} stroke="var(--color-sales)" />
                                </AreaChart>
                            </ChartContainer>
                        </div>
                        <div className="grid grid-cols-3 gap-4 text-center mt-4">
                            <div>
                                <p className="text-xs text-text-muted">Revenue</p>
                                <p className="font-bold text-lg text-text-strong">${(product.revenue / 4).toLocaleString()}</p>
                            </div>
                            <div>
                                <p className="text-xs text-text-muted">Units</p>
                                <p className="font-bold text-lg text-text-strong">{Math.floor(product.velocity * 30)}</p>
                            </div>
                            <div>
                                <p className="text-xs text-text-muted">Margin</p>
                                <p className="font-bold text-lg text-text-strong">{((product.profit / product.revenue) * 100).toFixed(1)}%</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </TabsContent>

            <TabsContent value="forecast" className="space-y-4 mt-0">
                <Card>
                     <CardHeader>
                        <CardTitle className="text-base">12-Month Forecast</CardTitle>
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
                        <p className="text-sm text-text-muted" dangerouslySetInnerHTML={{ __html: seasonalityInsight }} />
                    </CardContent>
                </Card>
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
