'use client';

import { usePathname } from 'next/navigation';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const getTitle = () => {
    switch (pathname) {
      case '/dashboard':
        return 'Dashboard';
      case '/inventory':
        return 'Inventory';
      case '/analytics':
        return 'Analytics';
      case '/collab':
        return 'Collab';
      case '/more':
        return 'More';
      case '/finance':
        return 'Finance';
      case '/settings':
        return 'Settings';
      default:
        return 'RetailOps';
    }
  };

  return (
    <div className="flex flex-col h-full">
      <TopBar title={getTitle()} />
      <main className="flex-1 overflow-y-auto p-4 bg-surface text-foreground">
        {children}
      </main>
      <BottomNav />
    </div>
  );
}
