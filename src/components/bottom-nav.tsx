'use client';

import { Button } from '@/components/ui/button';
import { HomeIcon } from '@/components/icons/home';
import { PackageIcon } from '@/components/icons/package';
import { UsersIcon } from '@/components/icons/users';
import { BarChartIcon } from '@/components/icons/bar-chart';
import { SettingsIcon } from '@/components/icons/settings';

const navItems = [
  { label: 'Home', icon: HomeIcon, active: true },
  { label: 'Products', icon: PackageIcon },
  { label: 'Customers', icon: UsersIcon },
  { label: 'Analytics', icon: BarChartIcon },
  { label: 'Settings', icon: SettingsIcon },
];

export function BottomNav() {
  return (
    <nav className="flex justify-around p-2 bg-card border-t">
      {navItems.map((item) => (
        <Button
          key={item.label}
          variant="ghost"
          className={`flex flex-col h-auto items-center gap-1 text-xs ${item.active ? 'text-primary' : 'text-text-muted'}`}
        >
          <item.icon className="w-6 h-6" />
          <span>{item.label}</span>
        </Button>
      ))}
    </nav>
  );
}
