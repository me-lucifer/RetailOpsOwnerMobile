'use client';

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import type { ApprovalItem, ApprovalStatus } from '@/app/approvals/page';

interface ApprovalDrawerProps {
  item: ApprovalItem | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (id: number, status: ApprovalStatus) => void;
}

export function ApprovalDrawer({
  item,
  isOpen,
  onClose,
  onUpdateStatus,
}: ApprovalDrawerProps) {
  if (!item) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="bottom" className="rounded-t-xl max-h-[80svh] flex flex-col">
        <SheetHeader className="text-left">
          <SheetTitle>{item.title}</SheetTitle>
          <SheetDescription>
            Requested by {item.requester} at {item.store}
          </SheetDescription>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          <div>
            <h3 className="font-semibold text-text-strong mb-2">Summary</h3>
            <p className="text-sm text-text-muted">{item.details.summary}</p>
          </div>
          <Separator />
          <div>
            <h3 className="font-semibold text-text-strong mb-2">Items</h3>
            <div className="space-y-2">
              {item.details.items.map((lineItem, index) => (
                <div key={index} className="flex justify-between text-sm">
                  <p className="text-text-strong">
                    {lineItem.quantity}x {lineItem.name}
                  </p>
                  <p className="text-text-muted">
                    ${lineItem.cost.toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <Separator />
          <div className="flex justify-between font-semibold text-text-strong">
            <p>Total</p>
            <p>${item.details.totalCost.toFixed(2)}</p>
          </div>
        </div>
        {item.status === 'pending' && (
          <SheetFooter className="grid grid-cols-2 gap-4">
            <Button
              variant="outline"
              size="lg"
              className="border-danger text-danger hover:bg-danger/10 hover:text-danger"
              onClick={() => onUpdateStatus(item.id, 'rejected')}
            >
              Reject
            </Button>
            <Button
              size="lg"
              className="bg-success hover:bg-success/90"
              onClick={() => onUpdateStatus(item.id, 'approved')}
            >
              Approve
            </Button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
