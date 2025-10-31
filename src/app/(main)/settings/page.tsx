'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  Store,
  Users,
  Percent,
  CreditCard,
  Puzzle,
  Palette,
  Check,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useTheme } from '@/hooks/use-theme';

const roles = ['Admin', 'Manager', 'Associate'];
const modules = ['Inventory', 'Analytics', 'Finance', 'Users'];
const permissions = {
  Admin: { Inventory: 'edit', Analytics: 'edit', Finance: 'edit', Users: 'edit' },
  Manager: { Inventory: 'edit', Analytics: 'view', Finance: 'view', Users: 'view' },
  Associate: { Inventory: 'view', Analytics: 'view', Finance: 'none', Users: 'none' },
};

const PermissionIcon = ({ level }: { level: string }) => {
  if (level === 'edit')
    return <Check className="w-5 h-5 text-success" />;
  if (level === 'view')
    return <Check className="w-5 h-5 text-text-muted" />;
  return <div className="w-5 h-5" />;
};

const SettingsSection = ({ icon: Icon, title, children }: { icon: React.ElementType, title: string, children: React.ReactNode }) => (
    <Card>
        <CardHeader className="flex flex-row items-center gap-4">
            <Icon className="w-6 h-6 text-primary" />
            <CardTitle className="text-lg">{title}</CardTitle>
        </CardHeader>
        <CardContent>{children}</CardContent>
    </Card>
);

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/more">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Settings</h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        <SettingsSection icon={Store} title="Store Profile">
            <div className="text-sm space-y-2 text-text-muted">
                <p><span className="font-semibold text-text-strong">UrbanMart — Downtown</span></p>
                <p>123 Main Street, Anytown, USA 12345</p>
                <p>store-downtown@urbanmart.com</p>
            </div>
        </SettingsSection>

        <SettingsSection icon={Users} title="Users & Roles">
            <div className="overflow-x-auto -mx-6">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Role</TableHead>
                            {modules.map(m => <TableHead key={m} className="text-center">{m}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {roles.map(role => (
                            <TableRow key={role}>
                                <TableCell className="font-medium text-text-strong">{role}</TableCell>
                                {modules.map(module => (
                                    <TableCell key={module} className="text-center">
                                        <div className="flex justify-center">
                                            <PermissionIcon level={(permissions as any)[role][module]} />
                                        </div>
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </SettingsSection>
        
        <SettingsSection icon={Percent} title="Taxes">
            <p className="text-sm text-text-muted">Default Sales Tax: <span className="font-semibold text-text-strong">8.25%</span></p>
        </SettingsSection>

        <SettingsSection icon={CreditCard} title="Payment Methods">
            <p className="text-sm text-text-muted">Connected accounts for payouts.</p>
        </SettingsSection>

         <SettingsSection icon={Puzzle} title="Integrations">
            <div className="opacity-50">
                <p className="text-sm text-text-muted">Connect to other services (coming soon).</p>
            </div>
        </SettingsSection>

        <SettingsSection icon={Palette} title="Theme">
             <div className="flex items-center justify-between">
                <Label htmlFor="theme-switch" className="text-sm text-text-muted">
                    Appearance
                </Label>
                <div className="flex items-center gap-4">
                    <span className="text-sm font-medium">Light</span>
                    <Switch
                        id="theme-switch"
                        checked={theme === 'dark'}
                        onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                    />
                    <span className="text-sm font-medium">Dark</span>
                </div>
            </div>
        </SettingsSection>
      </main>
    </div>
  );
}
