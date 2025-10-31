'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Home, Package, BarChart3, Users, MoreHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/inventory', label: 'Inventory', icon: Package },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
  { href: '/collab', label: 'Collab', icon: Users },
  { href: '/more', label: 'More', icon: MoreHorizontal },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="flex justify-around p-2 bg-card border-t">
      {navItems.map((item) => (
        <Button
          key={item.label}
          variant="ghost"
          className={cn(
            'flex flex-col h-auto items-center gap-1 text-xs',
            pathname === item.href ? 'text-primary' : 'text-text-muted'
          )}
          asChild
        >
          <Link href={item.href}>
            <item.icon className="w-6 h-6" />
            <span>{item.label}</span>
          </Link>
        </Button>
      ))}
    </nav>
  );
}
