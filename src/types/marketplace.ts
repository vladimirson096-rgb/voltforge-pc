export type ComponentCategory =
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'ssd'
  | 'motherboard'
  | 'psu'
  | 'case'
  | 'cooling';

export const CATEGORY_ORDER: ComponentCategory[] = [
  'cpu',
  'motherboard',
  'ram',
  'gpu',
  'ssd',
  'psu',
  'case',
  'cooling',
];

export const CATEGORY_LABELS: Record<ComponentCategory, string> = {
  cpu: 'Процессоры',
  gpu: 'Видеокарты',
  ram: 'Оперативная память',
  ssd: 'Накопители SSD',
  motherboard: 'Материнские платы',
  psu: 'Блоки питания',
  case: 'Корпуса',
  cooling: 'Охлаждение',
};

export const CATEGORY_SHORT_LABELS: Record<ComponentCategory, string> = {
  cpu: 'CPU',
  gpu: 'GPU',
  ram: 'RAM',
  ssd: 'SSD',
  motherboard: 'Мат. плата',
  psu: 'БП',
  case: 'Корпус',
  cooling: 'Кулер',
};

export interface Vendor {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  deliveryDays: string;
  verified: boolean;
  badge?: string;
  city: string;
}

export interface VendorOffer {
  offerId: string;
  vendorId: string;
  price: number;
  oldPrice?: number;
  inStock: number;
  warrantyMonths: number;
  deliveryDays: string;
}

export interface ComponentSpecs {
  socket?: string;
  supportedSockets?: string[];
  memoryType?: 'DDR4' | 'DDR5';
  formFactor?: 'ATX' | 'mATX' | 'ITX';
  supportedFormFactors?: ('ATX' | 'mATX' | 'ITX')[];
  tdpWatts?: number;
  wattage?: number;
  efficiency?: string;
  vramGb?: number;
  capacityGb?: number;
  cores?: number;
  clockGhz?: string;
  lengthMm?: number;
  maxGpuLengthMm?: number;
  coolerHeightMm?: number;
  maxCoolerHeightMm?: number;
  interfaceType?: string;
  highlights: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: ComponentCategory;
  rating: number;
  reviewCount: number;
  description: string;
  imageAccent: string;
  specs: ComponentSpecs;
  offers: VendorOffer[];
}

export interface ProductWithSummary extends Product {
  bestOffer: VendorOffer;
  offerCount: number;
  totalStock: number;
}

export interface CartItem {
  productId: string;
  offerId: string;
  vendorId: string;
  quantity: number;
}

export type BuildSlots = Record<
  ComponentCategory,
  { productId: string; offerId: string } | null
>;

export interface SavedBuild {
  id: string;
  name: string;
  goal: string;
  createdAt: string;
  slots: BuildSlots;
  aiSummary?: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  category: ComponentCategory;
  offerId: string;
  vendorId: string;
  vendorName: string;
  unitPrice: number;
  quantity: number;
}

export interface Order {
  id: string;
  createdAt: string;
  status: 'processing' | 'confirmed' | 'shipped';
  items: OrderItem[];
  totalPrice: number;
  customer: UserProfile;
  deliveryMethod: 'courier' | 'pickup';
}

export interface CompatibilityIssue {
  id: string;
  severity: 'error' | 'warning';
  categories: ComponentCategory[];
  title: string;
  detail: string;
}

export interface CompatibilityReport {
  compatible: boolean;
  estimatedTdpWatts: number;
  recommendedPsuWatts: number;
  psuWattage: number | null;
  issues: CompatibilityIssue[];
}

export type UseCaseType =
  | 'gaming_1080p'
  | 'gaming_1440p'
  | 'gaming_4k'
  | 'creator_3d'
  | 'ai_ml'
  | 'workstation';

export interface AiConfigureResponse {
  model: string;
  summary: string;
  estimatedPerformance: string;
  slots: Record<
    ComponentCategory,
    {
      productId: string;
      offerId: string;
      reason: string;
    } | null
  >;
  compatibility: CompatibilityReport;
  totalPrice: number;
}
