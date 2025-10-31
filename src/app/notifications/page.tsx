import { TopBar } from '@/components/top-bar';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

export default function NotificationsPage() {
  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Notifications</h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 bg-surface text-foreground">
        <div className="bg-card rounded-xl shadow p-4 text-center">
          <p className="text-text-muted">No new notifications.</p>
        </div>
      </main>
    </div>
  );
}
