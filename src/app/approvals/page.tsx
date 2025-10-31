'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, CheckCircle, XCircle, Clock, Check, Inbox } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ApprovalDrawer } from '@/components/approval-drawer';
import { EmptyState } from '@/components/ui/empty-state';
import { useRouter } from 'next/navigation';

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface ApprovalItem {
  id: number;
  title: string;
  requester: string;
  store: string;
  status: ApprovalStatus;
  details: {
    summary: string;
    items: { name: string; quantity: number; cost: number }[];
    totalCost: number;
  };
}

const initialApprovals: ApprovalItem[] = [
  {
    id: 1,
    title: 'Discount override',
    requester: 'Jane Doe',
    store: 'Downtown',
    status: 'pending',
    details: {
      summary: 'Customer satisfaction discount for a loyal customer.',
      items: [{ name: 'Manual Discount 15%', quantity: 1, cost: 75.0 }],
      totalCost: 75.0,
    },
  },
  {
    id: 2,
    title: 'PO #1043 approval',
    requester: 'John Smith',
    store: 'Downtown',
    status: 'pending',
    details: {
      summary: 'Weekly restock order for beverages.',
      items: [
        { name: 'AquaCola 12-pack', quantity: 20, cost: 240.0 },
        { name: 'ZestyLemonade 6-pack', quantity: 15, cost: 90.0 },
      ],
      totalCost: 330.0,
    },
  },
  {
    id: 3,
    title: 'Transfer request from Riverside',
    requester: 'Emily White',
    store: 'Riverside',
    status: 'pending',
    details: {
      summary: 'Stock balancing for high-demand item.',
      items: [{ name: 'Premium Coffee Beans 1kg', quantity: 10, cost: 150.0 }],
      totalCost: 150.0,
    },
  },
];

const StatusIcon = ({ status }: { status: ApprovalStatus }) => {
  switch (status) {
    case 'approved':
      return <CheckCircle className="w-5 h-5 text-success" />;
    case 'rejected':
      return <XCircle className="w-5 h-5 text-danger" />;
    case 'pending':
    default:
      return <Clock className="w-5 h-5 text-yellow-500" />;
  }
};

export default function ApprovalsPage() {
  const [approvals, setApprovals] = useState<ApprovalItem[]>(initialApprovals);
  const [selectedApproval, setSelectedApproval] = useState<ApprovalItem | null>(
    null
  );
  const router = useRouter();

  const handleUpdateStatus = (id: number, status: ApprovalStatus) => {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    setSelectedApproval(null);
  };
  
  const pendingApprovals = approvals.filter(item => item.status === 'pending');

  return (
    <div className="flex flex-col h-full">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">Approvals</h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 bg-surface text-foreground space-y-4">
        {pendingApprovals.length > 0 ? (
          approvals.map((item) => (
            <Card
              key={item.id}
              className="cursor-pointer transition-colors hover:bg-card/80 active:bg-card/90"
              onClick={() => setSelectedApproval(item)}
            >
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <StatusIcon status={item.status} />
                  <div>
                    <p className="font-semibold text-text-strong">{item.title}</p>
                    <p className="text-sm text-text-muted">
                      {item.store} &middot; {item.requester}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={
                    item.status === 'approved'
                      ? 'default'
                      : item.status === 'rejected'
                      ? 'destructive'
                      : 'secondary'
                  }
                  className={item.status === 'approved' ? 'bg-success/20 text-success-foreground border-transparent' : item.status === 'rejected' ? 'bg-danger/20 text-danger-foreground border-transparent' : item.status === 'pending' ? 'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-transparent' : ''}
                >
                  {item.status}
                </Badge>
              </CardContent>
            </Card>
          ))
        ) : (
            <EmptyState 
              icon={<Inbox className="w-8 h-8 text-primary" />}
              title="All caught up"
              description="You have no pending approvals at this time."
              action={{
                  label: "Go to Dashboard",
                  onClick: () => router.push('/dashboard')
              }}
              className="mt-16"
            />
        )}
      </main>
      <ApprovalDrawer
        item={selectedApproval}
        isOpen={!!selectedApproval}
        onClose={() => setSelectedApproval(null)}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
}
