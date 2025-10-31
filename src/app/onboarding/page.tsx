import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { StoreIcon } from '@/components/icons/store';

export default function OnboardingPage() {
  return (
    <div className="flex flex-col h-full bg-card">
      <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
        <div className="flex items-center justify-center w-24 h-24 bg-primary/10 rounded-full mb-6">
          <StoreIcon className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-3xl font-semibold text-text-strong">RetailOps</h1>
        <p className="text-lg text-text-muted mt-2">
          Predictive POS + ERP for Store Owners.
        </p>
      </div>
      <div className="p-8">
        <Button asChild className="w-full" size="lg">
          <Link href="/signin">Get Started</Link>
        </Button>
      </div>
    </div>
  );
}
