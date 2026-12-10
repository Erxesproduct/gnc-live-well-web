import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { StoreProvider } from '@/context/StoreContext';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'cyrillic-ext'],
  variable: '--font-plus-jakarta',
  weight: ['400', '500', '600', '700', '800'],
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
    <html lang="mn" className={plusJakarta.variable}>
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
