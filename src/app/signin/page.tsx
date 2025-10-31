'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { StoreIcon } from '@/components/icons/store';
import Link from 'next/link';

export default function SignInPage() {
  const router = useRouter();

  const handleSignIn = (event: React.FormEvent) => {
    event.preventDefault();
    router.push('/store-switcher');
  };

  return (
    <div className="flex flex-col h-full bg-card p-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex justify-center mb-8">
          <StoreIcon className="w-12 h-12 text-primary" />
        </div>
        <h1 className="text-2xl font-semibold text-center text-text-strong mb-6">Sign In</h1>
        <form onSubmit={handleSignIn} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="owner@store.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" required />
          </div>
          <Button type="submit" className="w-full" size="lg">
            Sign In
          </Button>
        </form>
        <div className="text-center mt-4">
          <Link href="#" className="text-sm text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}
