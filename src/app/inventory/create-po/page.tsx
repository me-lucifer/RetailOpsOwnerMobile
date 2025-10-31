'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  ArrowLeft,
  CalendarIcon,
  PlusCircle,
  Trash2,
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { useToast } from '@/hooks/use-toast';

interface LineItem {
  id: number;
  product: string;
  quantity: number;
  cost: number;
}

export default function CreatePOPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [supplier, setSupplier] = useState('');
  const [expectedDate, setExpectedDate] = useState<Date>();
  const [lineItems, setLineItems] = useState<LineItem[]>([
    { id: 1, product: 'A2 Milk 1L', quantity: 24, cost: 48.0 },
  ]);

  const subtotal = lineItems.reduce(
    (acc, item) => acc + item.quantity * item.cost,
    0
  );
  const taxes = subtotal * 0.08;
  const total = subtotal + taxes;

  const handleAddItem = () => {
    setLineItems([
      ...lineItems,
      { id: Date.now(), product: '', quantity: 1, cost: 0 },
    ]);
  };
  
  const handleRemoveItem = (id: number) => {
    setLineItems(lineItems.filter(item => item.id !== id));
  };

  const handleUpdateItem = (id: number, field: keyof LineItem, value: any) => {
    setLineItems(
      lineItems.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would submit this data to a server
    toast({
      title: 'Success!',
      description: 'PO #1044 created.',
    });
    router.push('/inventory');
  };

  return (
    <div className="flex flex-col h-full bg-surface">
      <header className="flex items-center justify-between p-4 bg-card border-b">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/inventory">
            <ArrowLeft />
          </Link>
        </Button>
        <h1 className="text-lg font-semibold text-text-strong">
          Create Purchase Order
        </h1>
        <div className="w-10" />
      </header>
      <main className="flex-1 overflow-y-auto p-4 space-y-6">
        <form id="po-form" onSubmit={handleSubmit}>
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="supplier">Supplier</Label>
                <Select onValueChange={setSupplier} value={supplier}>
                  <SelectTrigger id="supplier">
                    <SelectValue placeholder="Select a supplier" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="fresh-supply">FreshSupply Co.</SelectItem>
                    <SelectItem value="evergreen-foods">
                      Evergreen Foods
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="expected-date">Expected Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full justify-start text-left font-normal',
                        !expectedDate && 'text-muted-foreground'
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {expectedDate ? (
                        format(expectedDate, 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0">
                    <Calendar
                      mode="single"
                      selected={expectedDate}
                      onSelect={setExpectedDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50%]">Product</TableHead>
                      <TableHead>Qty</TableHead>
                      <TableHead>Cost</TableHead>
                      <TableHead className="w-[40px]"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {lineItems.map((item) => (
                      <TableRow key={item.id}>
                        <TableCell>
                          <Input
                            value={item.product}
                            onChange={(e) => handleUpdateItem(item.id, 'product', e.target.value)}
                            className="h-8"
                          />
                        </TableCell>
                        <TableCell>
                           <Input
                            type="number"
                            value={item.quantity}
                             onChange={(e) => handleUpdateItem(item.id, 'quantity', parseInt(e.target.value))}
                            className="h-8 w-16"
                          />
                        </TableCell>
                        <TableCell>
                           <Input
                            type="number"
                            value={item.cost}
                            onChange={(e) => handleUpdateItem(item.id, 'cost', parseFloat(e.target.value))}
                            className="h-8 w-20"
                          />
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                            <Trash2 className="w-4 h-4 text-danger" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              <Button
                type="button"
                variant="ghost"
                onClick={handleAddItem}
                className="w-full mt-2"
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Item
              </Button>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardContent className="p-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-muted">Subtotal</span>
                <span className="font-medium text-text-strong">
                  ${subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-muted">Taxes (8%)</span>
                <span className="font-medium text-text-strong">
                  ${taxes.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t">
                <span className="text-text-strong">Total</span>
                <span className="text-text-strong">${total.toFixed(2)}</span>
              </div>
            </CardContent>
          </Card>
        </form>
      </main>
      <footer className="p-4 bg-card border-t grid grid-cols-2 gap-4">
        <Button variant="outline" size="lg">Save Draft</Button>
        <Button type="submit" form="po-form" size="lg">Submit PO</Button>
      </footer>
    </div>
  );
}
