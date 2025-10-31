'use client';

import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { cn } from '@/lib/utils';

export function OfflineBanner() {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    const handleOffline = () => setIsOffline(true);
    const handleOnline = () => setIsOffline(false);
    
    // Check initial status
    if (typeof window !== 'undefined' && !window.navigator.onLine) {
        handleOffline();
    }

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    return () => {
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
    };
  }, []);

  return (
    <div
      className={cn(
        'transition-all duration-300 ease-in-out bg-warning text-sm text-center overflow-hidden',
        isOffline ? 'h-8 py-1' : 'h-0 py-0'
      )}
    >
      <div className="flex items-center justify-center h-full">
        <WifiOff className="w-4 h-4 mr-2" />
        <span>Offline — changes will sync later.</span>
      </div>
    </div>
  );
}
