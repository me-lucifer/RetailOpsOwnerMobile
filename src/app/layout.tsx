import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-neutral-900 flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-[422px] aspect-[390/844] h-full max-h-[876px] bg-black rounded-[60px] shadow-2xl p-4 flex flex-col">
          <div className="w-full h-full bg-background rounded-[48px] overflow-hidden relative">
            <div className="h-full w-full overflow-y-auto">
              {children}
            </div>
            <Toaster />
          </div>
        </div>
      </body>
    </html>
  );
}
