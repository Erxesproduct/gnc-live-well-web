'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { Locale } from '@/data/brand';
import type { Product } from '@/data/catalog';
import {
  CartCheckoutDrawer,
  type CartItem,
  type CompletedOrder,
} from '@/components/CartCheckoutDrawer';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';
import { ProductModal } from '@/components/ProductModal';
import { X } from 'lucide-react';

interface StoreContextValue {
  locale: Locale;
  toggleLocale: () => void;
  cart: CartItem[];
  totalItems: number;
  orders: CompletedOrder[];
  addToCart: (product: Product, qty?: number) => void;
  openCart: () => void;
  openProduct: (product: Product) => void;
  openOrderTracker: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>('mn');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [orders, setOrders] = useState<CompletedOrder[]>([]);
  const [trackerOpen, setTrackerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'mn' ? 'en' : 'mn'));
  }, []);

  const addToCart = useCallback(
    (product: Product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [...prev, { product, quantity: qty }];
      });
      setToastMessage(
        locale === 'mn'
          ? `${product.nameMn} сагсанд нэмэгдлээ`
          : `${product.name} added to cart`,
      );
      setTimeout(() => setToastMessage(null), 2400);
    },
    [locale],
  );

  const handleUpdateQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const handleRemoveItem = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        locale,
        toggleLocale,
        cart,
        totalItems,
        orders,
        addToCart,
        openCart: () => setCartOpen(true),
        openProduct: (product) => setSelectedProduct(product),
        openOrderTracker: () => setTrackerOpen(true),
      }}
    >
      {children}

      {toastMessage && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 rounded-full bg-zinc-950 px-5 py-2.5 text-xs font-bold text-white shadow-xl">
          {toastMessage}
        </div>
      )}

      <ProductModal
        product={selectedProduct}
        locale={locale}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartCheckoutDrawer
        open={cartOpen}
        locale={locale}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
        onOrderCompleted={(order) => setOrders((prev) => [order, ...prev])}
      />

      {trackerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setTrackerOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-zinc-200 pb-4">
              <h3 className="text-base font-extrabold text-zinc-950">
                {locale === 'mn' ? 'Миний захиалгууд' : 'Order Tracker'}
              </h3>
              <button
                type="button"
                onClick={() => setTrackerOpen(false)}
                aria-label="Close order tracker"
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {orders.length === 0 ? (
              <div className="py-10 text-center text-sm text-zinc-500">
                {locale === 'mn'
                  ? 'Одоогоор баталгаажсан захиалга алга байна.'
                  : 'No confirmed orders yet.'}
              </div>
            ) : (
              <div className="mt-4 space-y-5">
                {orders.map((order) => (
                  <div key={order.orderNumber} className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-600">
                      <span>{order.orderNumber}</span>
                      <span>{order.customerName}</span>
                    </div>
                    <OrderStatusTracker currentStatus={order.status} locale={locale} />
                    <EBarimtReceiptCard receipt={order.receipt} locale={locale} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
