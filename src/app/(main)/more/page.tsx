'use client';

import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';

const moreCards = [
    {
        title: "Finance",
        description: "View financial summaries and reports.",
        link: "/finance"
    },
    {
        title: "Settings",
        description: "Manage your store and account settings.",
        link: "/settings"
    },
    {
        title: "Support",
        description: "Get help and support.",
        link: "#"
    }
];

export default function MorePage() {
  return (
    <div className="space-y-4">
      {moreCards.map((card) => (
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
