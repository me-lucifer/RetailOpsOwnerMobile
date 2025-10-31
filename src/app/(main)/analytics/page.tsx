'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

const analyticsCards = [
    {
        title: "Product Ranking",
        description: "See your top performing products by revenue, profit, or velocity.",
        link: "/analytics/product-ranking"
    },
    {
        title: "Seasonality",
        description: "Analyze monthly demand patterns for specific products.",
        link: "/analytics/seasonality"
    },
    {
        title: "Assortment Optimizer",
        description: "Get recommendations to optimize your product mix.",
        link: "/analytics/assortment-optimizer"
    }
];

export default function AnalyticsPage() {
  return (
    <div className="space-y-4">
      {analyticsCards.map((card) => (
        <Link href={card.link} key={card.title} className="block">
            <Card className="cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <div>
                            <CardTitle className="text-base">{card.title}</CardTitle>
                            <CardDescription>{card.description}</CardDescription>
                        </div>
                        <ChevronRight className="w-5 h-5 text-text-muted" />
                    </div>
                </CardHeader>
            </Card>
        </Link>
      ))}
    </div>
  );
}
