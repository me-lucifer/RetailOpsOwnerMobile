import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';

export default function Home() {
  return (
    <div className="flex flex-col h-full">
      <TopBar />
      <main className="flex-1 overflow-y-auto p-4 bg-surface text-foreground">
        <h1 className="text-2xl font-semibold text-text-strong mb-4">Dashboard</h1>
        <div className="space-y-4">
          <div className="bg-card rounded-xl shadow p-4">
            <h2 className="font-semibold text-text-strong">Welcome</h2>
            <p className="text-text-muted">Here is your business snapshot.</p>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
}
