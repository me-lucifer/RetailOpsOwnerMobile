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
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type StockStatus = 'ok' | 'low' | 'out';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  category: string;
  onHand: number;
  rop: number;
  leadTime: number;
  supplier: string;
  lastReceived: string;
  imageUrl: string;
  imageHint: string;
  status: StockStatus;
}

const initialInventory: InventoryItem[] = [
  {
    id: '1',
    name: 'A2 Milk 1L',
    sku: 'DAI-00128',
    category: 'Dairy',
    onHand: 8,
    rop: 10,
    leadTime: 3,
    supplier: 'Dairy Farms Inc.',
    lastReceived: '2024-07-15',
    imageUrl: PlaceHolderImages[0].imageUrl,
    imageHint: PlaceHolderImages[0].imageHint,
    status: 'low',
  },
  {
    id: '2',
    name: 'Iced Coffee 330ml',
    sku: 'BEV-00456',
    category: 'Beverages',
    onHand: 25,
    rop: 20,
    leadTime: 2,
    supplier: 'Global Beverages',
    lastReceived: '2024-07-18',
    imageUrl: PlaceHolderImages[1].imageUrl,
    imageHint: PlaceHolderImages[1].imageHint,
    status: 'ok',
  },
  {
    id: '3',
    name: 'Premium Coffee Beans 1kg',
    sku: 'BEV-00101',
    category: 'Beverages',
    onHand: 15,
    rop: 15,
    leadTime: 5,
    supplier: 'Artisan Roasters',
    lastReceived: '2024-07-10',
    imageUrl: PlaceHolderImages[2].imageUrl,
    imageHint: PlaceHolderImages[2].imageHint,
    status: 'ok',
  },
  {
    id: '4',
    name: 'Organic Bread Loaf',
    sku: 'BAK-00321',
    category: 'Bakery',
    onHand: 5,
    rop: 12,
    leadTime: 1,
    supplier: 'Local Bakery Co.',
    lastReceived: '2024-07-19',
    imageUrl: PlaceHolderImages[3].imageUrl,
    imageHint: PlaceHolderImages[3].imageHint,
    status: 'low',
  },
  {
    id: '5',
    name: 'Avocado (Single)',
    sku: 'PRO-00987',
    category: 'Produce',
    onHand: 0,
    rop: 30,
    leadTime: 4,
    supplier: 'Fresh Produce Dist.',
    lastReceived: '2024-07-12',
    imageUrl: PlaceHolderImages[4].imageUrl,
    imageHint: PlaceHolderImages[4].imageHint,
    status: 'out',
  },
];

const salesData = Array.from({ length: 30 }, (_, i) => ({
  date: `D-${30 - i}`,
  sales: Math.floor(Math.random() * 20) + 5,
}));

const forecastData = Array.from({ length: 12 }, (_, i) => ({
  month: new Date(0, i).toLocaleString('default', { month: 'short' }),
  forecast: Math.floor(Math.random() * 500) + 100,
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
  const product = initialInventory.find((item) => item.id === id);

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
                                <p className="font-bold text-lg text-text-strong">$1.2k</p>
                            </div>
                            <div>
                                <p className="text-xs text-text-muted">Units</p>
                                <p className="font-bold text-lg text-text-strong">450</p>
                            </div>
                            <div>
                                <p className="text-xs text-text-muted">Margin</p>
                                <p className="font-bold text-lg text-text-strong">42%</p>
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
                        <CardTitle className="text-base">Month Seasonality</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                             {monthSeasonality.map(({month, intensity}) => (
                                <div key={month} className={cn("rounded-md text-xs px-2 py-1", 
                                    intensity === 1 && "bg-blue-100 text-blue-800",
                                    intensity === 2 && "bg-blue-200 text-blue-900",
                                    intensity === 3 && "bg-green-200 text-green-900",
                                    intensity === 4 && "bg-yellow-200 text-yellow-900",
                                    intensity === 5 && "bg-red-300 text-red-900 font-semibold"
                                )}>{month}</div>
                            ))}
                        </div>
                        <p className="text-sm text-text-muted mt-4">Seasonality: <span className="font-semibold text-text-strong">High in Nov–Dec</span></p>
                    </CardContent>
                </Card>
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
