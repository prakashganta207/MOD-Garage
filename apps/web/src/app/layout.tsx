import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'ModGarage',
  description: 'See and hear motorcycle mods on your exact bike before you buy them.',
};

export const viewport: Viewport = { themeColor: '#14171a' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
