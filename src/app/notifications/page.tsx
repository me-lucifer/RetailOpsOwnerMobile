'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  AlertTriangle,
  Info,
  ChevronRight,
  BellRing,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { EmptyState } from '@/components/ui/empty-state';

type NotificationCategory = 'Alert' | 'Info';

interface NotificationItem {
  id: number;
  title: string;
  category: NotificationCategory;
  timestamp: string;
  read: boolean;
  details: string;
}

const initialNotifications: NotificationItem[] = [
  {
    id: 1,
    title: 'Low stock: A2 Milk 1L below ROP',
    category: 'Alert',
    timestamp: '5m ago',
    read: false,
    details:
      'The current stock level for A2 Milk 1L is 8 units, which is below the reorder point of 10 units. Consider creating a purchase order.',
  },
  {
    id: 2,
    title: 'Forecast updated for Iced Coffee 330ml',
    category: 'Info',
    timestamp: '30m ago',
    read: false,
    details:
      'The demand forecast for Iced Coffee 330ml has been updated based on recent sales trends. Expected demand for the next 7 days is 50 units.',
  },
  {
    id: 3,
    title: 'Tax filing due in 5 days',
    category: 'Alert',
    timestamp: '2h ago',
    read: true,
    details:
      'Your quarterly tax filing is due on July 31, 2024. Please ensure all documents are prepared and submitted on time to avoid penalties.',
  },
  {
    id: 4,
    title: 'New feature: AI-powered descriptions',
    category: 'Info',
    timestamp: '1d ago',
    read: true,
    details: 'You can now use GenAI to automatically generate product descriptions for your inventory items. Try it out from the inventory screen.',
  },
];

const CategoryIcon = ({ category }: { category: NotificationCategory }) => {
  switch (category) {
    case 'Alert':
      return <AlertTriangle className="w-5 h-5 text-warning" />;
    case 'Info':
      return <Info className="w-5 h-5 text-primary" />;
    default:
      return null;
  }
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<NotificationItem[]>(
    initialNotifications
  );
  const [selectedNotification, setSelectedNotification] =
    useState<NotificationItem | null>(null);
  const router = useRouter();

  const handleSelectNotification = (item: NotificationItem) => {
    setSelectedNotification(item);
    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, read: true } : n))
    );
  };

  const renderNotificationList = (items: NotificationItem[], category: string) => {
    if (items.length === 0) {
      return (
        <EmptyState
          icon={<BellRing className="w-8 h-8 text-primary" />}
          title={`No ${category} notifications`}
          description="Check back later for important updates."
          className="mt-16"
        />
      );
    }
    return (
      <div className="space-y-3">
        {items.map((item) => (
          <Card
            key={item.id}
            className="cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90"
            onClick={() => handleSelectNotification(item)}
          >
            <CardContent className="p-3 flex items-center justify-between">
              <div className="flex items-center gap-4">
                {!item.read && (
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                )}
                <CategoryIcon category={item.category} />
                <div className="flex-1">
                  <p className="font-medium text-sm text-text-strong">{item.title}</p>
                  <p className="text-xs text-text-muted">{item.timestamp}</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-text-muted" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">
          Notifications
        </h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto">
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="w-full grid-cols-3 grid rounded-none bg-card border-b px-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
            <TabsTrigger value="info">Info</TabsTrigger>
          </TabsList>
          <div className="p-4">
            <TabsContent value="all">
              {renderNotificationList(notifications, 'new')}
            </TabsContent>
            <TabsContent value="alerts">
              {renderNotificationList(
                notifications.filter((n) => n.category === 'Alert'),
                'alert'
              )}
            </TabsContent>
            <TabsContent value="info">
              {renderNotificationList(
                notifications.filter((n) => n.category === 'Info'),
                'info'
              )}
            </TabsContent>
          </div>
        </Tabs>
      </main>

      <Sheet
        open={!!selectedNotification}
        onOpenChange={() => setSelectedNotification(null)}
      >
        <SheetContent side="bottom" className="rounded-t-xl max-h-[80svh] flex flex-col">
          {selectedNotification && (
            <>
              <SheetHeader className="text-left">
                <SheetTitle>{selectedNotification.title}</SheetTitle>
                <SheetDescription>
                  {selectedNotification.category} &middot;{' '}
                  {selectedNotification.timestamp}
                </SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto py-4">
                <p className="text-sm text-text-muted">
                  {selectedNotification.details}
                </p>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
