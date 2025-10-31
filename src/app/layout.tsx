import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { OfflineBanner } from '@/components/offline-banner';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'RetailOps Owner Mobile',
  description: 'Manage your retail operations on the go.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`}>
      <body className="font-sans antialiased bg-neutral-900 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-[422px] aspect-[390/844] h-full max-h-[876px] bg-black rounded-[60px] shadow-2xl p-4 flex flex-col">
          <div className="w-full h-full bg-surface rounded-[48px] overflow-hidden relative flex flex-col">
            <OfflineBanner />
            <div className="h-full w-full overflow-y-auto flex-1 relative">
              {children}
            </div>
            <Toaster />
          </div>
        </div>
      </body>
    </html>
  );
}
