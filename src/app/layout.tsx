import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-sans-main',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GNC Live Well Mongolia — Vitamins, Supplements & Sports Nutrition',
  description:
    'Official GNC Live Well Mongolia e-Commerce storefront. Vitamins, protein, collagen, QPay checkout, eBarimt receipts, and Ulaanbaatar delivery.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn" className={inter.variable}>
      <body className="flex min-h-screen flex-col bg-white text-[#111317] antialiased">
        <StoreProvider>
          <SiteHeader />
          <div className="flex-1">{children}</div>
          <SiteFooter />
        </StoreProvider>
      </body>
    </html>
  );
}
