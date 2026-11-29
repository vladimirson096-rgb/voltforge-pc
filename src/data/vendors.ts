import { Vendor } from '@/types/marketplace';

export const VENDORS: Vendor[] = [
  {
    id: 'v-cybercore',
    name: 'CyberCore Pro',
    rating: 4.9,
    reviewCount: 3420,
    deliveryDays: '1-2 дня',
    verified: true,
    badge: 'Официальный дилер',
    city: 'Москва',
  },
  {
    id: 'v-siliconhub',
    name: 'SiliconHub',
    rating: 4.8,
    reviewCount: 1890,
    deliveryDays: '2-3 дня',
    verified: true,
    badge: 'Лучшая цена',
    city: 'Санкт-Петербург',
  },
  {
    id: 'v-pixelgate',
    name: 'PixelGate Hardware',
    rating: 4.7,
    reviewCount: 1120,
    deliveryDays: '1 день',
    verified: true,
    badge: 'Экспресс-доставка',
    city: 'Москва',
  },
  {
    id: 'v-overclocklab',
    name: 'OverclockLab',
    rating: 4.9,
    reviewCount: 940,
    deliveryDays: '2-4 дня',
    verified: true,
    badge: 'Проверка на стенде',
    city: 'Екатеринбург',
  },
  {
    id: 'v-technova',
    name: 'TechNova Market',
    rating: 4.6,
    reviewCount: 2560,
    deliveryDays: '3-5 дней',
    verified: true,
    city: 'Казань',
  },
];

export const VENDORS_MAP: Record<string, Vendor> = Object.fromEntries(
  VENDORS.map((v) => [v.id, v])
);
