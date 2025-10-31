'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowUp, ArrowDown, FilePlus, RefreshCw, FileText } from 'lucide-react';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';
import Link from 'next/link';

const kpiData = [
  {
    title: 'Today Sales',
    value: '$148,320',
    delta: '+3.2%',
    deltaType: 'positive' as const,
    chartData: [
      { day: '1', sales: 110500 },
      { day: '2', sales: 120000 },
      { day: '3', sales: 115000 },
      { day: '4', sales: 130000 },
      { day: '5', sales: 135000 },
      { day: '6', sales: 142000 },
      { day: '7', sales: 148320 },
    ],
  },
  {
    title: 'Gross Margin',
    value: '28.4%',
    delta: '-1.1%',
    deltaType: 'negative' as const,
    chartData: [
      { day: '1', margin: 30.1 },
      { day: '2', margin: 29.8 },
      { day: '3', margin: 29.5 },
      { day: '4', margin: 29.2 },
      { day: '5', margin: 28.9 },
      { day: '6', margin: 28.6 },
      { day: '7', margin: 28.4 },
    ],
  },
  {
    title: 'Low-Stock',
    value: '23 SKUs',
    delta: '+5',
    deltaType: 'neutral' as const,
    chartData: [
      { day: '1', stock: 15 },
      { day: '2', stock: 16 },
      { day: '3', stock: 18 },
      { day: '4', stock: 17 },
      { day: '5', stock: 20 },
      { day: '6', stock: 18 },
      { day: '7', stock: 23 },
    ],
  },
  {
    title: 'Open POs',
    value: '4',
    delta: '-1',
    deltaType: 'negative' as const,
    chartData: [
      { day: '1', pos: 6 },
      { day: '2', pos: 6 },
      { day: '3', pos: 5 },
      { day: '4', pos: 5 },
      { day: '5', pos: 5 },
      { day: '6', pos: 5 },
      { day: '7', pos: 4 },
    ],
  },
];

const analyticsTiles = [
  { title: 'Forecast Highlights', description: 'Next 7 days demand', link: '#' },
  { title: 'Top Movers', description: 'Top 5 SKUs by velocity', link: '/analytics/product-ranking' },
  { title: 'Approvals', description: '3 pending', link: '/approvals' },
];

const quickActions = [
  { label: 'Create PO', icon: FilePlus, link: '/inventory/create-po' },
  { label: 'Transfer Stock', icon: RefreshCw, link: '/collab' },
  { label: 'View Reports', icon: FileText, link: '#' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title}>
            <CardHeader className="p-4 pb-0">
              <CardTitle className="text-sm font-medium text-text-muted">
                {kpi.title}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-4 flex flex-col items-start gap-2">
              <div className="text-2xl font-bold">{kpi.value}</div>
              <div className="flex items-center text-xs text-text-muted">
                {kpi.deltaType === 'positive' && <ArrowUp className="h-3 w-3 text-success" />}
                {kpi.deltaType === 'negative' && <ArrowDown className="h-3 w-3 text-danger" />}
                <span className={kpi.deltaType === 'positive' ? 'text-success' : kpi.deltaType === 'negative' ? 'text-danger' : ''}>{kpi.delta}</span>
                <span className="ml-1">vs yesterday</span>
              </div>
              <div className="h-12 w-full">
                <ChartContainer
                  config={{
                    value: {
                      label: kpi.title,
                      color:
                        kpi.deltaType === 'positive'
                          ? 'hsl(var(--success))'
                          : kpi.deltaType === 'negative'
                          ? 'hsl(var(--danger))'
                          : 'hsl(var(--primary))',
                    },
                  }}
                >
                  <AreaChart
                    accessibilityLayer
                    data={kpi.chartData}
                    margin={{
                      left: 0,
                      right: 0,
                      top: 4,
                      bottom: 4,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id={`fill-${kpi.title.replace(' ', '')}`}
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="var(--color-value)"
                          stopOpacity={0.8}
                        />
                        <stop
                          offset="95%"
                          stopColor="var(--color-value)"
                          stopOpacity={0.1}
                        />
                      </linearGradient>
                    </defs>
                    <CartesianGrid vertical={false} strokeDasharray="3 3" className="stroke-border/50" />
                    <XAxis dataKey="day" hide />
                    <ChartTooltip
                      cursor={false}
                      content={
                        <ChartTooltipContent
                          indicator="line"
                          labelFormatter={(value, payload) =>
                            `${payload?.[0]?.dataKey} on Day ${value}`
                          }
                        />
                      }
                    />
                    <Area
                      dataKey={Object.keys(kpi.chartData[0])[1]}
                      type="natural"
                      fill={`url(#fill-${kpi.title.replace(' ', '')})`}
                      stroke="var(--color-value)"
                      stackId="a"
                    />
                  </AreaChart>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="space-y-4">
        {analyticsTiles.map((tile) => (
          <Link href={tile.link} key={tile.title} className="block">
            <Card className="cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90">
              <CardHeader>
                <CardTitle className="text-base">{tile.title}</CardTitle>
                <CardDescription>{tile.description}</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {quickActions.map((action) => (
           <Button key={action.label} variant="outline" className="flex-col h-auto py-3 gap-1" asChild>
             <Link href={action.link}>
               <action.icon className="w-5 h-5" />
               <span className="text-xs">{action.label}</span>
             </Link>
           </Button>
        ))}
      </div>
    </div>
  );
}
