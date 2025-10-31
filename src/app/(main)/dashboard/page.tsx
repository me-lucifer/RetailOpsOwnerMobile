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
    value: '$12,500',
    delta: '+5.2%',
    deltaType: 'positive' as const,
    chartData: [
      { day: '1', sales: 400 },
      { day: '2', sales: 300 },
      { day: '3', sales: 200 },
      { day: '4', sales: 278 },
      { day: '5', sales: 189 },
      { day: '6', sales: 239 },
      { day: '7', sales: 349 },
    ],
  },
  {
    title: 'Gross Margin',
    value: '48.2%',
    delta: '-1.8%',
    deltaType: 'negative' as const,
    chartData: [
      { day: '1', margin: 50 },
      { day: '2', margin: 52 },
      { day: '3', margin: 48 },
      { day: '4', margin: 49 },
      { day: '5', margin: 47 },
      { day: '6', margin: 48 },
      { day: '7', margin: 48.2 },
    ],
  },
  {
    title: 'Low-Stock',
    value: '8 SKUs',
    delta: '+2',
    deltaType: 'neutral' as const,
    chartData: [
      { day: '1', stock: 5 },
      { day: '2', stock: 6 },
      { day: '3', stock: 6 },
      { day: '4', stock: 7 },
      { day: '5', stock: 8 },
      { day: '6', stock: 6 },
      { day: '7', stock: 8 },
    ],
  },
  {
    title: 'Open POs',
    value: '5',
    delta: '+$1.2k',
    deltaType: 'neutral' as const,
    chartData: [
      { day: '1', pos: 3 },
      { day: '2', pos: 3 },
      { day: '3', pos: 4 },
      { day: '4', pos: 4 },
      { day: '5', pos: 5 },
      { day: '6', pos: 5 },
      { day: '7', pos: 5 },
    ],
  },
];

const analyticsTiles = [
  { title: 'Forecast Highlights', description: 'Next 7 days demand', link: '#' },
  { title: 'Top Movers', description: 'Top 5 SKUs by velocity', link: '#' },
  { title: 'Approvals', description: '3 pending', link: '/approvals' },
];

const quickActions = [
  { label: 'Create PO', icon: FilePlus, link: '/inventory/create-po' },
  { label: 'Transfer Stock', icon: RefreshCw, link: '#' },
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
            <Card className="cursor-pointer hover:bg-muted/50">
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
