export interface DeliveryZone {
  id: string;
  name: { mn: string; en: string };
  districts: { mn: string; en: string };
  eta: { mn: string; en: string };
  feeMnt: number;
  eligibleForFreeThreshold: boolean;
}

export const FREE_DELIVERY_THRESHOLD_MNT = 150000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-zone-a',
    name: { mn: 'А бүс · Төвийн дүүргүүд', en: 'Zone A · Central Ulaanbaatar' },
    districts: {
      mn: 'Сүхбаатар, Чингэлтэй, Баянгол, Хан-Уул (төв), Баянзүрх (төв)',
      en: 'Sukhbaatar, Chingeltei, Bayangol, central Khan-Uul & Bayanzurkh',
    },
    eta: { mn: 'Өнөөдөр / 3–6 цагт', en: 'Same day · 3–6 hours' },
    feeMnt: 5000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'ub-zone-b',
    name: { mn: 'Б бүс · Захын бүсүүд', en: 'Zone B · Outer Districts' },
    districts: {
      mn: 'Сонгинохайрхан, Яармаг, Нисэх, Зайсан, Амгалан, Дарь-Эх',
      en: 'Songinokhairkhan, Yarmag, Nisekh, Zaisan, Amgalan',
    },
    eta: { mn: '24 цагийн дотор', en: 'Within 24 hours' },
    feeMnt: 8000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'ub-express',
    name: { mn: 'Шуурхай хүргэлт (2 цаг)', en: 'Express Delivery (2 Hours)' },
    districts: {
      mn: 'Улаанбаатар хотын төвийн бүсэд яаралтай хүргэлт',
      en: 'Priority 2-hour courier across central Ulaanbaatar',
    },
    eta: { mn: '2 цагийн дотор', en: 'Within 2 hours' },
    feeMnt: 12000,
    eligibleForFreeThreshold: false,
  },
  {
    id: 'store-pickup',
    name: { mn: 'Салбараас өөрөө авах', en: 'Flagship Store Pickup' },
    districts: {
      mn: 'Урт цагаан GNC-003 / Гурван гал GNC-015 / Наадам Центр GNC-022',
      en: 'Urt Tsagaan GNC-003, Gurvan Gal GNC-015, or Naadam Center GNC-022',
    },
    eta: { mn: '1 цагийн дараа бэлэн', en: 'Ready in 1 hour' },
    feeMnt: 0,
    eligibleForFreeThreshold: true,
  },
];

export function calculateDeliveryFee(zoneId: string, subtotalMnt: number): number {
  const zone = DELIVERY_ZONES.find((item) => item.id === zoneId) ?? DELIVERY_ZONES[0];
  if (zone.feeMnt === 0) return 0;
  if (zone.eligibleForFreeThreshold && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return 0;
  }
  return zone.feeMnt;
}

export type OrderStatusKey =
  | 'new'
  | 'paid'
  | 'preparing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: { mn: string; en: string };
  description: { mn: string; en: string };
}

export const ORDER_STATUSES: OrderStatusDefinition[] = [
  {
    key: 'new',
    label: { mn: 'Захиалга үүссэн', en: 'Order Placed' },
    description: { mn: 'Таны захиалгыг системд бүртгэлээ', en: 'Order received in erxes' },
  },
  {
    key: 'paid',
    label: { mn: 'QPay баталгаажсан', en: 'QPay Confirmed' },
    description: { mn: 'Төлбөр амжилттай, eBarimt үүссэн', en: 'Payment verified & eBarimt issued' },
  },
  {
    key: 'preparing',
    label: { mn: 'Бэлтгэж байна', en: 'Preparing' },
    description: { mn: 'Агуулахаас бүтээгдэхүүнийг савлаж байна', en: 'Packing your supplements' },
  },
  {
    key: 'out_for_delivery',
    label: { mn: 'Хүргэлтэд гарсан', en: 'Out for Delivery' },
    description: { mn: 'Хүргэлтийн ажилтан замдаа гарлаа', en: 'Courier is on the way' },
  },
  {
    key: 'delivered',
    label: { mn: 'Хүргэгдсэн', en: 'Delivered' },
    description: { mn: 'Хэрэглэгчид амжилттай хүлээлгэн өглөө', en: 'Delivered to customer' },
  },
];
