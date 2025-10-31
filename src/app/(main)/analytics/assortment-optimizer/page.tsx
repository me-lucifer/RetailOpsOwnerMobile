'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

type RiskMode = 'Conservative' | 'Balanced' | 'Aggressive';

interface Recommendation {
  id: string;
  name: string;
  weight: number;
  uplift: number;
  risk: 'Low' | 'Medium' | 'High';
}

const recommendations: Record<RiskMode, Recommendation[]> = {
  Conservative: [
    { id: '1', name: 'Organic Bananas', weight: 15, uplift: 2.5, risk: 'Low' },
    { id: '2', name: 'Spring Water 1.5L', weight: 12, uplift: 1.8, risk: 'Low' },
  ],
  Balanced: [
    { id: '1', name: 'Kombucha Ginger 330ml', weight: 18, uplift: 5.5, risk: 'Medium' },
    { id: '2', name: 'Artisanal Sourdough', weight: 15, uplift: 4.2, risk: 'Low' },
    { id: '3', name: 'Grass-fed Butter', weight: 10, uplift: 3.1, risk: 'Medium' },
  ],
  Aggressive: [
    { id: '1', name: 'Acai Bowl Kit', weight: 20, uplift: 12.0, risk: 'High' },
    { id: '2', name: 'Truffle-infused Olive Oil', weight: 8, uplift: 9.5, risk: 'High' },
    { id: '3', name: 'Plant-based Burger Patties', weight: 15, uplift: 8.0, risk: 'Medium' },
  ],
};

const RiskBadge = ({ risk }: { risk: 'Low' | 'Medium' | 'High' }) => {
    const variant = {
        Low: 'default',
        Medium: 'secondary',
        High: 'destructive'
    }[risk] as "default" | "secondary" | "destructive";

    const className = {
        Low: 'bg-success/20 text-success-foreground border-transparent',
        Medium: 'bg-warning/20 text-amber-800 dark:text-amber-300 border-transparent',
        High: ''
    }[risk];
    
    return <Badge variant={variant} className={className}>{risk} Risk</Badge>;
};

export default function AssortmentOptimizerPage() {
  const [activeMode, setActiveMode] = useState<RiskMode>('Balanced');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const router = useRouter();

  const handleConfirm = () => {
    setIsModalOpen(false);
    router.push('/inventory');
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/analytics">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Assortment Optimizer</h1>
        <div className="w-10" />
      </header>

      <div className="p-4 border-b bg-card">
        <div className="flex gap-2">
            {(['Conservative', 'Balanced', 'Aggressive'] as RiskMode[]).map((mode) => (
                <Button
                key={mode}
                variant={activeMode === mode ? 'default' : 'outline'}
                size="sm"
                className="rounded-full flex-1"
                onClick={() => setActiveMode(mode)}
                >
                {mode}
                </Button>
            ))}
        </div>
      </div>

      <main className="flex-1 overflow-y-auto p-4 space-y-3">
        {recommendations[activeMode].map(item => (
            <Card key={item.id}>
                <CardContent className="p-3">
                    <p className="font-semibold text-text-strong">{item.name}</p>
                    <div className="flex items-center justify-between text-sm text-text-muted mt-2">
                        <span>Target Weight: <strong>{item.weight}%</strong></span>
                        <div className="flex items-center gap-1 text-success">
                            <TrendingUp className="w-4 h-4" />
                            <span><strong>+{item.uplift}%</strong> Profit</span>
                        </div>
                    </div>
                     <div className="mt-3">
                        <RiskBadge risk={item.risk} />
                    </div>
                </CardContent>
            </Card>
        ))}
      </main>

      <footer className="p-4 bg-card border-t">
        <Button size="lg" className="w-full" onClick={() => setIsModalOpen(true)}>Apply to Reorder Plan</Button>
      </footer>

      <AlertDialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Apply Recommendations</AlertDialogTitle>
            <AlertDialogDescription>
              This will update your reorder plan based on the "Balanced" risk profile. Please note this is a simulation and will not place any real orders.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirm}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
