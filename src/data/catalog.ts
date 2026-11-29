import { Product } from '@/types/marketplace';

export const CATALOG_PRODUCTS: Product[] = [
  // ==================== CPU ====================
  {
    id: 'cpu-ryzen-5-7500f',
    slug: 'amd-ryzen-5-7500f',
    name: 'AMD Ryzen 5 7500F OEM',
    brand: 'AMD',
    category: 'cpu',
    rating: 4.9,
    reviewCount: 418,
    description:
      'Оптимальный 6-ядерный процессор на архитектуре Zen 4 для современных игровых сборок AM5 с поддержкой DDR5 и PCIe 5.0.',
    imageAccent: '#10b981',
    specs: {
      socket: 'AM5',
      cores: 6,
      clockGhz: '3.7 / 5.0 ГГц',
      tdpWatts: 65,
      memoryType: 'DDR5',
      highlights: ['AM5', '6 ядер / 12 потоков', 'до 5.0 ГГц', '65 Вт'],
    },
    offers: [
      { offerId: 'off-7500f-1', vendorId: 'v-siliconhub', price: 15490, oldPrice: 17200, inStock: 18, warrantyMonths: 12, deliveryDays: '2-3 дня' },
      { offerId: 'off-7500f-2', vendorId: 'v-cybercore', price: 16290, inStock: 9, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-7500f-3', vendorId: 'v-technova', price: 16890, inStock: 5, warrantyMonths: 24, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'cpu-ryzen-7-7700x',
    slug: 'amd-ryzen-7-7700x',
    name: 'AMD Ryzen 7 7700X BOX',
    brand: 'AMD',
    category: 'cpu',
    rating: 4.8,
    reviewCount: 284,
    description:
      'Универсальный 8-ядерный процессор с высокими частотами для 1440p-гейминга, стриминга и компиляции кода.',
    imageAccent: '#10b981',
    specs: {
      socket: 'AM5',
      cores: 8,
      clockGhz: '4.5 / 5.4 ГГц',
      tdpWatts: 105,
      memoryType: 'DDR5',
      highlights: ['AM5', '8 ядер / 16 потоков', 'до 5.4 ГГц', '105 Вт'],
    },
    offers: [
      { offerId: 'off-7700x-1', vendorId: 'v-cybercore', price: 28990, oldPrice: 31500, inStock: 12, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-7700x-2', vendorId: 'v-pixelgate', price: 29490, inStock: 6, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'cpu-ryzen-7-9800x3d',
    slug: 'amd-ryzen-7-9800x3d',
    name: 'AMD Ryzen 7 9800X3D',
    brand: 'AMD',
    category: 'cpu',
    rating: 5.0,
    reviewCount: 612,
    description:
      'Флагманский игровой процессор Zen 5 с технологией 3D V-Cache второго поколения для максимального FPS без компромиссов.',
    imageAccent: '#84cc16',
    specs: {
      socket: 'AM5',
      cores: 8,
      clockGhz: '4.7 / 5.2 ГГц',
      tdpWatts: 120,
      memoryType: 'DDR5',
      highlights: ['AM5', '8 ядер + 3D V-Cache', 'до 5.2 ГГц', '120 Вт'],
    },
    offers: [
      { offerId: 'off-9800x3d-1', vendorId: 'v-overclocklab', price: 51990, inStock: 4, warrantyMonths: 36, deliveryDays: '2-4 дня' },
      { offerId: 'off-9800x3d-2', vendorId: 'v-cybercore', price: 53490, inStock: 7, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-9800x3d-3', vendorId: 'v-pixelgate', price: 54900, inStock: 3, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'cpu-ryzen-9-9950x',
    slug: 'amd-ryzen-9-9950x',
    name: 'AMD Ryzen 9 9950X',
    brand: 'AMD',
    category: 'cpu',
    rating: 4.9,
    reviewCount: 147,
    description:
      '16-ядерный процессор для тяжёлого 3D-рендеринга, видеомонтажа в 4K/8K и локальных ML-пайплайнов.',
    imageAccent: '#059669',
    specs: {
      socket: 'AM5',
      cores: 16,
      clockGhz: '4.3 / 5.7 ГГц',
      tdpWatts: 170,
      memoryType: 'DDR5',
      highlights: ['AM5', '16 ядер / 32 потока', 'до 5.7 ГГц', '170 Вт'],
    },
    offers: [
      { offerId: 'off-9950x-1', vendorId: 'v-cybercore', price: 66900, oldPrice: 71000, inStock: 5, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-9950x-2', vendorId: 'v-overclocklab', price: 67500, inStock: 3, warrantyMonths: 36, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'cpu-intel-14600kf',
    slug: 'intel-core-i5-14600kf',
    name: 'Intel Core i5-14600KF',
    brand: 'Intel',
    category: 'cpu',
    rating: 4.8,
    reviewCount: 390,
    description:
      '14-ядерный гибридный процессор (6P+8E) для сбалансированных игровых и рабочих станций на платформе LGA1700.',
    imageAccent: '#0ea5e9',
    specs: {
      socket: 'LGA1700',
      cores: 14,
      clockGhz: '3.5 / 5.3 ГГц',
      tdpWatts: 125,
      memoryType: 'DDR5',
      highlights: ['LGA1700', '14 ядер / 20 потоков', 'до 5.3 ГГц', '125 Вт'],
    },
    offers: [
      { offerId: 'off-14600kf-1', vendorId: 'v-siliconhub', price: 24490, oldPrice: 26900, inStock: 14, warrantyMonths: 24, deliveryDays: '2-3 дня' },
      { offerId: 'off-14600kf-2', vendorId: 'v-technova', price: 25290, inStock: 11, warrantyMonths: 24, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'cpu-intel-ultra-7-265k',
    slug: 'intel-core-ultra-7-265k',
    name: 'Intel Core Ultra 7 265K',
    brand: 'Intel',
    category: 'cpu',
    rating: 4.7,
    reviewCount: 119,
    description:
      'Современный 20-ядерный процессор Arrow Lake со встроенным NPU-ускорителем ИИ и высокой энергоэффективностью.',
    imageAccent: '#0ea5e9',
    specs: {
      socket: 'LGA1851',
      cores: 20,
      clockGhz: '3.9 / 5.5 ГГц',
      tdpWatts: 125,
      memoryType: 'DDR5',
      highlights: ['LGA1851', '20 ядер + NPU', 'до 5.5 ГГц', '125 Вт'],
    },
    offers: [
      { offerId: 'off-265k-1', vendorId: 'v-cybercore', price: 41990, inStock: 8, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-265k-2', vendorId: 'v-pixelgate', price: 42600, inStock: 4, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },

  // ==================== MOTHERBOARDS ====================
  {
    id: 'mb-msi-b650m-p',
    slug: 'msi-pro-b650m-p',
    name: 'MSI PRO B650M-P',
    brand: 'MSI',
    category: 'motherboard',
    rating: 4.7,
    reviewCount: 256,
    description:
      'Компактная и надёжная материнская плата mATX для платформы AM5 с двумя слотами M.2 PCIe 4.0 и 2.5G LAN.',
    imageAccent: '#10b981',
    specs: {
      socket: 'AM5',
      memoryType: 'DDR5',
      formFactor: 'mATX',
      interfaceType: 'PCIe 4.0 / 2× M.2',
      highlights: ['AM5', 'DDR5', 'mATX', '2× M.2 NVMe'],
    },
    offers: [
      { offerId: 'off-b650mp-1', vendorId: 'v-siliconhub', price: 11990, inStock: 16, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-b650mp-2', vendorId: 'v-technova', price: 12490, inStock: 9, warrantyMonths: 36, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'mb-asus-tuf-b650-plus',
    slug: 'asus-tuf-gaming-b650-plus-wifi',
    name: 'ASUS TUF GAMING B650-PLUS WIFI',
    brand: 'ASUS',
    category: 'motherboard',
    rating: 4.9,
    reviewCount: 412,
    description:
      'Усиленная 14-фазная подсистема питания, Wi-Fi 6, PCIe 5.0 M.2 и массивные радиаторы VRM для Ryzen 7 и Ryzen 9.',
    imageAccent: '#059669',
    specs: {
      socket: 'AM5',
      memoryType: 'DDR5',
      formFactor: 'ATX',
      interfaceType: 'PCIe 5.0 M.2 / Wi-Fi 6',
      highlights: ['AM5', 'DDR5', 'ATX', 'Wi-Fi 6 + 3× M.2'],
    },
    offers: [
      { offerId: 'off-tufb650-1', vendorId: 'v-cybercore', price: 19990, oldPrice: 22400, inStock: 11, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-tufb650-2', vendorId: 'v-pixelgate', price: 20490, inStock: 5, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'mb-gigabyte-x870-aorus',
    slug: 'gigabyte-x870-aorus-elite-wifi7',
    name: 'Gigabyte X870 AORUS ELITE WIFI7',
    brand: 'Gigabyte',
    category: 'motherboard',
    rating: 4.9,
    reviewCount: 138,
    description:
      'Плата нового поколения с PCIe 5.0 для видеокарты, USB4, Wi-Fi 7 и усиленным VRM 16+2+2 фазы.',
    imageAccent: '#84cc16',
    specs: {
      socket: 'AM5',
      memoryType: 'DDR5',
      formFactor: 'ATX',
      interfaceType: 'PCIe 5.0 / Wi-Fi 7 / USB4',
      highlights: ['AM5', 'DDR5', 'ATX', 'PCIe 5.0 + Wi-Fi 7'],
    },
    offers: [
      { offerId: 'off-x870-1', vendorId: 'v-overclocklab', price: 29490, inStock: 6, warrantyMonths: 36, deliveryDays: '2-4 дня' },
      { offerId: 'off-x870-2', vendorId: 'v-cybercore', price: 29990, inStock: 4, warrantyMonths: 36, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'mb-msi-b760m-gaming',
    slug: 'msi-b760m-gaming-plus-wifi',
    name: 'MSI B760M GAMING PLUS WIFI',
    brand: 'MSI',
    category: 'motherboard',
    rating: 4.8,
    reviewCount: 195,
    description:
      'Сбалансированная mATX плата LGA1700 под DDR5 с Wi-Fi 6E и радиаторами на обоих слотах M.2.',
    imageAccent: '#0ea5e9',
    specs: {
      socket: 'LGA1700',
      memoryType: 'DDR5',
      formFactor: 'mATX',
      interfaceType: 'PCIe 4.0 / Wi-Fi 6E',
      highlights: ['LGA1700', 'DDR5', 'mATX', 'Wi-Fi 6E'],
    },
    offers: [
      { offerId: 'off-b760m-1', vendorId: 'v-siliconhub', price: 14790, inStock: 10, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-b760m-2', vendorId: 'v-cybercore', price: 15290, inStock: 8, warrantyMonths: 36, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'mb-asrock-z890-pro',
    slug: 'asrock-z890-pro-rs-wifi',
    name: 'ASRock Z890 Pro RS WiFi',
    brand: 'ASRock',
    category: 'motherboard',
    rating: 4.8,
    reviewCount: 84,
    description:
      'Современная плата для Intel Core Ultra (LGA1851) с поддержкой Thunderbolt 4, PCIe 5.0 и DDR5 до 8666 МТ/с.',
    imageAccent: '#0ea5e9',
    specs: {
      socket: 'LGA1851',
      memoryType: 'DDR5',
      formFactor: 'ATX',
      interfaceType: 'PCIe 5.0 / Thunderbolt 4',
      highlights: ['LGA1851', 'DDR5', 'ATX', '4× M.2 + TB4'],
    },
    offers: [
      { offerId: 'off-z890-1', vendorId: 'v-cybercore', price: 24990, inStock: 7, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-z890-2', vendorId: 'v-technova', price: 25490, inStock: 4, warrantyMonths: 36, deliveryDays: '3-5 дней' },
    ],
  },

  // ==================== GPU ====================
  {
    id: 'gpu-rtx-4060',
    slug: 'msi-geforce-rtx-4060-ventus-2x',
    name: 'MSI GeForce RTX 4060 VENTUS 2X 8G',
    brand: 'MSI',
    category: 'gpu',
    rating: 4.8,
    reviewCount: 520,
    description:
      'Компактная и энергоэффективная видеокарта с DLSS 3 и генерацией кадров для уверенного Full HD гейминга.',
    imageAccent: '#22c55e',
    specs: {
      vramGb: 8,
      tdpWatts: 115,
      lengthMm: 199,
      interfaceType: 'PCIe 4.0 x8',
      highlights: ['8 ГБ GDDR6', 'DLSS 3', '115 Вт', '199 мм'],
    },
    offers: [
      { offerId: 'off-4060-1', vendorId: 'v-siliconhub', price: 33990, oldPrice: 36500, inStock: 20, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-4060-2', vendorId: 'v-pixelgate', price: 34490, inStock: 9, warrantyMonths: 36, deliveryDays: '1 день' },
      { offerId: 'off-4060-3', vendorId: 'v-technova', price: 35200, inStock: 12, warrantyMonths: 24, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'gpu-rx-7700-xt',
    slug: 'asrock-radeon-rx-7700-xt-challenger',
    name: 'ASRock Radeon RX 7700 XT 12GB',
    brand: 'ASRock',
    category: 'gpu',
    rating: 4.8,
    reviewCount: 194,
    description:
      'Отличная производительность в 1440p и 12 ГБ видеопамяти по привлекательной цене.',
    imageAccent: '#ef4444',
    specs: {
      vramGb: 12,
      tdpWatts: 245,
      lengthMm: 266,
      interfaceType: 'PCIe 4.0 x16',
      highlights: ['12 ГБ GDDR6', '1440p Gaming', '245 Вт', '266 мм'],
    },
    offers: [
      { offerId: 'off-7700xt-1', vendorId: 'v-siliconhub', price: 44990, inStock: 8, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-7700xt-2', vendorId: 'v-cybercore', price: 46290, inStock: 6, warrantyMonths: 36, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'gpu-rtx-4070-super',
    slug: 'gigabyte-rtx-4070-super-gaming-oc',
    name: 'Gigabyte GeForce RTX 4070 SUPER 12G',
    brand: 'Gigabyte',
    category: 'gpu',
    rating: 4.9,
    reviewCount: 448,
    description:
      'Золотой стандарт для 1440p Ultra с трассировкой лучей, 3-вентиляторным охлаждением Windforce и тихим режимом.',
    imageAccent: '#10b981',
    specs: {
      vramGb: 12,
      tdpWatts: 220,
      lengthMm: 300,
      interfaceType: 'PCIe 4.0 x16',
      highlights: ['12 ГБ GDDR6X', 'DLSS 3.5', '220 Вт', '300 мм'],
    },
    offers: [
      { offerId: 'off-4070s-1', vendorId: 'v-cybercore', price: 68990, oldPrice: 73900, inStock: 10, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-4070s-2', vendorId: 'v-pixelgate', price: 69900, inStock: 4, warrantyMonths: 36, deliveryDays: '1 день' },
      { offerId: 'off-4070s-3', vendorId: 'v-overclocklab', price: 70500, inStock: 5, warrantyMonths: 36, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'gpu-rtx-5070-ti',
    slug: 'asus-prime-rtx-5070-ti-16g',
    name: 'ASUS PRIME GeForce RTX 5070 Ti 16G',
    brand: 'ASUS',
    category: 'gpu',
    rating: 5.0,
    reviewCount: 215,
    description:
      'Архитектура Blackwell с 16 ГБ GDDR7, DLSS 4 Multi Frame Generation и высокой скоростью для 4K-игр и локальных LLM.',
    imageAccent: '#84cc16',
    specs: {
      vramGb: 16,
      tdpWatts: 300,
      lengthMm: 304,
      interfaceType: 'PCIe 5.0 x16',
      highlights: ['16 ГБ GDDR7', 'DLSS 4 / AI', '300 Вт', '304 мм'],
    },
    offers: [
      { offerId: 'off-5070ti-1', vendorId: 'v-overclocklab', price: 96990, inStock: 5, warrantyMonths: 36, deliveryDays: '2-4 дня' },
      { offerId: 'off-5070ti-2', vendorId: 'v-cybercore', price: 98490, inStock: 6, warrantyMonths: 36, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'gpu-rx-9070-xt',
    slug: 'sapphire-nitro-rx-9070-xt-16g',
    name: 'Sapphire NITRO+ Radeon RX 9070 XT 16G',
    brand: 'Sapphire',
    category: 'gpu',
    rating: 4.9,
    reviewCount: 168,
    description:
      'Мощная видеокарта RDNA 4 с 16 ГБ памяти и массивной системой охлаждения для плавного 1440p и 4K гейминга.',
    imageAccent: '#ef4444',
    specs: {
      vramGb: 16,
      tdpWatts: 304,
      lengthMm: 330,
      interfaceType: 'PCIe 5.0 x16',
      highlights: ['16 ГБ GDDR6', 'FSR 4', '304 Вт', '330 мм'],
    },
    offers: [
      { offerId: 'off-9070xt-1', vendorId: 'v-siliconhub', price: 82990, inStock: 7, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-9070xt-2', vendorId: 'v-overclocklab', price: 84490, inStock: 4, warrantyMonths: 36, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'gpu-rtx-5080',
    slug: 'msi-rtx-5080-gaming-trio-16g',
    name: 'MSI GeForce RTX 5080 GAMING TRIO 16G',
    brand: 'MSI',
    category: 'gpu',
    rating: 5.0,
    reviewCount: 132,
    description:
      'Предфлагманское решение для 4K Ultra на высоких кадрах, 3D-визуализации и инференса нейросетей.',
    imageAccent: '#84cc16',
    specs: {
      vramGb: 16,
      tdpWatts: 360,
      lengthMm: 338,
      interfaceType: 'PCIe 5.0 x16',
      highlights: ['16 ГБ GDDR7', '4K / ML', '360 Вт', '338 мм'],
    },
    offers: [
      { offerId: 'off-5080-1', vendorId: 'v-cybercore', price: 134900, inStock: 3, warrantyMonths: 36, deliveryDays: '1-2 дня' },
      { offerId: 'off-5080-2', vendorId: 'v-pixelgate', price: 137500, inStock: 2, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },

  // ==================== RAM ====================
  {
    id: 'ram-kingston-32-6000',
    slug: 'kingston-fury-beast-32gb-ddr5-6000',
    name: 'Kingston FURY Beast 32GB (2×16) DDR5-6000',
    brand: 'Kingston',
    category: 'ram',
    rating: 4.9,
    reviewCount: 510,
    description:
      'Низкопрофильные модули с низкими таймингами CL30 и профилями EXPO/XMP — универсальный выбор под любой кулер.',
    imageAccent: '#10b981',
    specs: {
      memoryType: 'DDR5',
      capacityGb: 32,
      clockGhz: '6000 МТ/с',
      tdpWatts: 10,
      highlights: ['32 ГБ (2×16)', 'DDR5', '6000 МТ/с', 'CL30'],
    },
    offers: [
      { offerId: 'off-kf32-1', vendorId: 'v-siliconhub', price: 11490, oldPrice: 12900, inStock: 24, warrantyMonths: 60, deliveryDays: '2-3 дня' },
      { offerId: 'off-kf32-2', vendorId: 'v-pixelgate', price: 11990, inStock: 15, warrantyMonths: 60, deliveryDays: '1 день' },
      { offerId: 'off-kf32-3', vendorId: 'v-cybercore', price: 12290, inStock: 18, warrantyMonths: 60, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'ram-gskill-32-rgb',
    slug: 'gskill-trident-z5-neo-rgb-32gb',
    name: 'G.Skill Trident Z5 Neo RGB 32GB DDR5-6000',
    brand: 'G.Skill',
    category: 'ram',
    rating: 4.9,
    reviewCount: 289,
    description:
      'Премиальная память с чипами SK Hynix A-Die, оптимизированная для AMD EXPO и Intel XMP.',
    imageAccent: '#84cc16',
    specs: {
      memoryType: 'DDR5',
      capacityGb: 32,
      clockGhz: '6000 МТ/с',
      tdpWatts: 12,
      highlights: ['32 ГБ (2×16)', 'DDR5', '6000 CL30', 'ARGB'],
    },
    offers: [
      { offerId: 'off-gs32-1', vendorId: 'v-overclocklab', price: 13790, inStock: 11, warrantyMonths: 60, deliveryDays: '2-4 дня' },
      { offerId: 'off-gs32-2', vendorId: 'v-cybercore', price: 14190, inStock: 8, warrantyMonths: 60, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'ram-teamgroup-64-6000',
    slug: 'teamgroup-t-create-expert-64gb-ddr5',
    name: 'TeamGroup T-Create Expert 64GB (2×32) DDR5',
    brand: 'TeamGroup',
    category: 'ram',
    rating: 4.8,
    reviewCount: 142,
    description:
      'Комплект увеличенного объёма 64 ГБ для монтажа в DaVinci Resolve, контейнеров, Unreal Engine и ИИ-моделей.',
    imageAccent: '#059669',
    specs: {
      memoryType: 'DDR5',
      capacityGb: 64,
      clockGhz: '6000 МТ/с',
      tdpWatts: 15,
      highlights: ['64 ГБ (2×32)', 'DDR5', '6000 МТ/с', 'CL34'],
    },
    offers: [
      { offerId: 'off-tg64-1', vendorId: 'v-cybercore', price: 21990, inStock: 9, warrantyMonths: 60, deliveryDays: '1-2 дня' },
      { offerId: 'off-tg64-2', vendorId: 'v-technova', price: 22690, inStock: 5, warrantyMonths: 60, deliveryDays: '3-5 дней' },
    ],
  },

  // ==================== SSD ====================
  {
    id: 'ssd-kingston-nv3-1tb',
    slug: 'kingston-nv3-1tb-pcie4',
    name: 'Kingston NV3 1TB M.2 NVMe PCIe 4.0',
    brand: 'Kingston',
    category: 'ssd',
    rating: 4.7,
    reviewCount: 380,
    description:
      'Доступный и быстрый системный NVMe-накопитель со скоростью чтения до 6000 МБ/с.',
    imageAccent: '#10b981',
    specs: {
      capacityGb: 1000,
      interfaceType: 'M.2 PCIe 4.0',
      tdpWatts: 5,
      highlights: ['1 ТБ', 'PCIe 4.0', '6000 МБ/с', 'M.2 2280'],
    },
    offers: [
      { offerId: 'off-nv3-1', vendorId: 'v-siliconhub', price: 6490, inStock: 34, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-nv3-2', vendorId: 'v-pixelgate', price: 6790, inStock: 21, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'ssd-samsung-990-pro-1tb',
    slug: 'samsung-990-pro-1tb-nvme',
    name: 'Samsung 990 PRO 1TB M.2 NVMe',
    brand: 'Samsung',
    category: 'ssd',
    rating: 5.0,
    reviewCount: 645,
    description:
      'Эталонный PCIe 4.0 накопитель с DRAM-буфером, скоростью до 7450 МБ/с и высоким ресурсом TBW.',
    imageAccent: '#059669',
    specs: {
      capacityGb: 1000,
      interfaceType: 'M.2 PCIe 4.0 + DRAM',
      tdpWatts: 6,
      highlights: ['1 ТБ', 'PCIe 4.0', '7450 МБ/с', 'DRAM-кэш'],
    },
    offers: [
      { offerId: 'off-990p-1', vendorId: 'v-cybercore', price: 10990, oldPrice: 12200, inStock: 16, warrantyMonths: 60, deliveryDays: '1-2 дня' },
      { offerId: 'off-990p-2', vendorId: 'v-pixelgate', price: 11290, inStock: 11, warrantyMonths: 60, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'ssd-wd-sn850x-2tb',
    slug: 'wd-black-sn850x-2tb-nvme',
    name: 'WD Black SN850X 2TB M.2 NVMe',
    brand: 'WD',
    category: 'ssd',
    rating: 4.9,
    reviewCount: 312,
    description:
      'Вместительный 2 ТБ флагман для библиотеки игр, кеша монтажа и датасетов со скоростью 7300 МБ/с.',
    imageAccent: '#84cc16',
    specs: {
      capacityGb: 2000,
      interfaceType: 'M.2 PCIe 4.0 + DRAM',
      tdpWatts: 7,
      highlights: ['2 ТБ', 'PCIe 4.0', '7300 МБ/с', 'DRAM-кэш'],
    },
    offers: [
      { offerId: 'off-sn850x-1', vendorId: 'v-siliconhub', price: 17490, inStock: 12, warrantyMonths: 60, deliveryDays: '2-3 дня' },
      { offerId: 'off-sn850x-2', vendorId: 'v-cybercore', price: 17990, inStock: 8, warrantyMonths: 60, deliveryDays: '1-2 дня' },
    ],
  },
  {
    id: 'ssd-crucial-t700-2tb',
    slug: 'crucial-t700-2tb-pcie5',
    name: 'Crucial T700 2TB M.2 NVMe PCIe 5.0',
    brand: 'Crucial',
    category: 'ssd',
    rating: 4.8,
    reviewCount: 92,
    description:
      'Сверхскоростной накопитель PCIe Gen5 до 12 400 МБ/с для рабочих станций и быстрой подгрузки нейросетей.',
    imageAccent: '#0ea5e9',
    specs: {
      capacityGb: 2000,
      interfaceType: 'M.2 PCIe 5.0',
      tdpWatts: 10,
      highlights: ['2 ТБ', 'PCIe 5.0', '12400 МБ/с', 'M.2 2280'],
    },
    offers: [
      { offerId: 'off-t700-1', vendorId: 'v-overclocklab', price: 27990, inStock: 4, warrantyMonths: 60, deliveryDays: '2-4 дня' },
      { offerId: 'off-t700-2', vendorId: 'v-cybercore', price: 28490, inStock: 5, warrantyMonths: 60, deliveryDays: '1-2 дня' },
    ],
  },

  // ==================== PSU ====================
  {
    id: 'psu-deepcool-pk650d',
    slug: 'deepcool-pk650d-650w',
    name: 'DeepCool PK650D 650W 80+ Bronze',
    brand: 'DeepCool',
    category: 'psu',
    rating: 4.7,
    reviewCount: 410,
    description:
      'Надёжный блок питания на DC-DC преобразователях с сертификатом 80+ Bronze для базовых и среднебюджетных ПК.',
    imageAccent: '#10b981',
    specs: {
      wattage: 650,
      efficiency: '80+ Bronze',
      interfaceType: 'ATX 2.4',
      highlights: ['650 Вт', '80+ Bronze', 'DC-DC', 'Тихий 120мм'],
    },
    offers: [
      { offerId: 'off-pk650-1', vendorId: 'v-siliconhub', price: 5490, inStock: 22, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-pk650-2', vendorId: 'v-technova', price: 5790, inStock: 14, warrantyMonths: 36, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'psu-bequiet-750w-gold',
    slug: 'be-quiet-pure-power-12-m-750w',
    name: 'be quiet! Pure Power 12 M 750W ATX 3.0',
    brand: 'be quiet!',
    category: 'psu',
    rating: 4.9,
    reviewCount: 304,
    description:
      'Полностью модульный тихий блок питания стандарта ATX 3.0 с родным кабелем 12VHPWR для RTX 40/50 серии.',
    imageAccent: '#059669',
    specs: {
      wattage: 750,
      efficiency: '80+ Gold',
      interfaceType: 'ATX 3.0 / 12VHPWR',
      highlights: ['750 Вт', '80+ Gold', 'ATX 3.0', 'Модульный'],
    },
    offers: [
      { offerId: 'off-bq750-1', vendorId: 'v-cybercore', price: 11490, oldPrice: 12600, inStock: 13, warrantyMonths: 60, deliveryDays: '1-2 дня' },
      { offerId: 'off-bq750-2', vendorId: 'v-pixelgate', price: 11890, inStock: 6, warrantyMonths: 60, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'psu-msi-a850g-pcie5',
    slug: 'msi-mpg-a850g-pcie5-850w',
    name: 'MSI MPG A850G PCIE5 850W',
    brand: 'MSI',
    category: 'psu',
    rating: 4.9,
    reviewCount: 241,
    description:
      'Японские конденсаторы 105°C, полупассивный режим Zero Fan и кабель 16-pin до 600 Вт для мощных GPU.',
    imageAccent: '#84cc16',
    specs: {
      wattage: 850,
      efficiency: '80+ Gold',
      interfaceType: 'ATX 3.0 / PCIe 5.0',
      highlights: ['850 Вт', '80+ Gold', 'PCIe 5.0 600W', 'Модульный'],
    },
    offers: [
      { offerId: 'off-a850g-1', vendorId: 'v-cybercore', price: 13990, inStock: 9, warrantyMonths: 84, deliveryDays: '1-2 дня' },
      { offerId: 'off-a850g-2', vendorId: 'v-overclocklab', price: 14290, inStock: 6, warrantyMonths: 84, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'psu-corsair-rm1000x',
    slug: 'corsair-rm1000x-shift-1000w',
    name: 'Corsair RM1000x Shift 1000W',
    brand: 'Corsair',
    category: 'psu',
    rating: 5.0,
    reviewCount: 158,
    description:
      'Киловаттный блок питания премиум-класса с боковым расположением разъёмов для удобного кабель-менеджмента.',
    imageAccent: '#84cc16',
    specs: {
      wattage: 1000,
      efficiency: '80+ Gold',
      interfaceType: 'ATX 3.0 / PCIe 5.0',
      highlights: ['1000 Вт', '80+ Gold', 'ATX 3.0', '10 лет гарантии'],
    },
    offers: [
      { offerId: 'off-rm1000-1', vendorId: 'v-overclocklab', price: 19490, inStock: 5, warrantyMonths: 120, deliveryDays: '2-4 дня' },
      { offerId: 'off-rm1000-2', vendorId: 'v-cybercore', price: 19990, inStock: 4, warrantyMonths: 120, deliveryDays: '1-2 дня' },
    ],
  },

  // ==================== CASES ====================
  {
    id: 'case-deepcool-ch370',
    slug: 'deepcool-ch370-black',
    name: 'DeepCool CH370 Black mATX',
    brand: 'DeepCool',
    category: 'case',
    rating: 4.8,
    reviewCount: 275,
    description:
      'Компактный корпус с перфорированной передней панелью, закалённым стеклом и держателем видеокарты.',
    imageAccent: '#10b981',
    specs: {
      supportedFormFactors: ['mATX', 'ITX'],
      maxGpuLengthMm: 320,
      maxCoolerHeightMm: 165,
      highlights: ['mATX / ITX', 'GPU до 320 мм', 'Кулер до 165 мм', 'Mesh-фронт'],
    },
    offers: [
      { offerId: 'off-ch370-1', vendorId: 'v-siliconhub', price: 5990, inStock: 17, warrantyMonths: 24, deliveryDays: '2-3 дня' },
      { offerId: 'off-ch370-2', vendorId: 'v-technova', price: 6290, inStock: 10, warrantyMonths: 24, deliveryDays: '3-5 дней' },
    ],
  },
  {
    id: 'case-lianli-lancool-216',
    slug: 'lian-li-lancool-216-mesh',
    name: 'Lian Li LANCOOL 216 Mesh Black',
    brand: 'Lian Li',
    category: 'case',
    rating: 5.0,
    reviewCount: 490,
    description:
      'Один из лучших продуваемых корпусов с двумя 160-мм фронтальными вентиляторами и поддержкой СЖО 360 мм.',
    imageAccent: '#84cc16',
    specs: {
      supportedFormFactors: ['ATX', 'mATX', 'ITX'],
      maxGpuLengthMm: 392,
      maxCoolerHeightMm: 180,
      highlights: ['ATX / mATX', 'GPU до 392 мм', 'Кулер до 180 мм', '2×160мм + 140мм'],
    },
    offers: [
      { offerId: 'off-ll216-1', vendorId: 'v-cybercore', price: 10990, oldPrice: 12100, inStock: 11, warrantyMonths: 24, deliveryDays: '1-2 дня' },
      { offerId: 'off-ll216-2', vendorId: 'v-pixelgate', price: 11490, inStock: 6, warrantyMonths: 24, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'case-nzxt-h6-flow-white',
    slug: 'nzxt-h6-flow-white',
    name: 'NZXT H6 Flow White',
    brand: 'NZXT',
    category: 'case',
    rating: 4.9,
    reviewCount: 198,
    description:
      'Панорамный двухкамерный белый корпус со скошенным воздухозаборником и тремя 120-мм вентиляторами в комплекте.',
    imageAccent: '#38bdf8',
    specs: {
      supportedFormFactors: ['ATX', 'mATX', 'ITX'],
      maxGpuLengthMm: 365,
      maxCoolerHeightMm: 163,
      highlights: ['ATX / mATX', 'GPU до 365 мм', 'Кулер до 163 мм', 'Белый панорамный'],
    },
    offers: [
      { offerId: 'off-h6fw-1', vendorId: 'v-cybercore', price: 12490, inStock: 7, warrantyMonths: 24, deliveryDays: '1-2 дня' },
      { offerId: 'off-h6fw-2', vendorId: 'v-overclocklab', price: 12890, inStock: 4, warrantyMonths: 24, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'case-fractal-north',
    slug: 'fractal-design-north-charcoal',
    name: 'Fractal Design North Charcoal',
    brand: 'Fractal Design',
    category: 'case',
    rating: 4.9,
    reviewCount: 224,
    description:
      'Премиальный строгий корпус с отделкой из натурального ореха, отличной вентиляцией и поддержкой крупных GPU.',
    imageAccent: '#059669',
    specs: {
      supportedFormFactors: ['ATX', 'mATX', 'ITX'],
      maxGpuLengthMm: 355,
      maxCoolerHeightMm: 170,
      highlights: ['ATX / mATX', 'GPU до 355 мм', 'Кулер до 170 мм', 'Сетка + дерево'],
    },
    offers: [
      { offerId: 'off-fnorth-1', vendorId: 'v-overclocklab', price: 15990, inStock: 5, warrantyMonths: 24, deliveryDays: '2-4 дня' },
      { offerId: 'off-fnorth-2', vendorId: 'v-cybercore', price: 16490, inStock: 4, warrantyMonths: 24, deliveryDays: '1-2 дня' },
    ],
  },

  // ==================== COOLING ====================
  {
    id: 'cool-id-se224-xts',
    slug: 'id-cooling-se-224-xts-black',
    name: 'ID-COOLING SE-224-XTS Black',
    brand: 'ID-COOLING',
    category: 'cooling',
    rating: 4.8,
    reviewCount: 540,
    description:
      'Компактный башенный кулер с 4 теплотрубками прямого контакта, тихий и достаточный для 65–125 Вт процессоров.',
    imageAccent: '#10b981',
    specs: {
      supportedSockets: ['AM5', 'LGA1700', 'LGA1851'],
      coolerHeightMm: 151,
      tdpWatts: 220,
      highlights: ['до 220 Вт', 'Высота 151 мм', 'AM5/1700/1851', '1×120мм PWM'],
    },
    offers: [
      { offerId: 'off-se224-1', vendorId: 'v-siliconhub', price: 2290, inStock: 40, warrantyMonths: 24, deliveryDays: '2-3 дня' },
      { offerId: 'off-se224-2', vendorId: 'v-pixelgate', price: 2490, inStock: 25, warrantyMonths: 24, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'cool-thermalright-ps120se',
    slug: 'thermalright-phantom-spirit-120-se',
    name: 'Thermalright Phantom Spirit 120 SE',
    brand: 'Thermalright',
    category: 'cooling',
    rating: 5.0,
    reviewCount: 412,
    description:
      'Двухбашенный суперкулер на 7 тепловых трубках — справляется даже с Ryzen 7 9800X3D и Core i5/Ultra 7 без шума.',
    imageAccent: '#84cc16',
    specs: {
      supportedSockets: ['AM5', 'LGA1700', 'LGA1851'],
      coolerHeightMm: 154,
      tdpWatts: 280,
      highlights: ['до 280 Вт', 'Высота 154 мм', '7 теплотрубок', '2×120мм PWM'],
    },
    offers: [
      { offerId: 'off-ps120-1', vendorId: 'v-cybercore', price: 4790, inStock: 18, warrantyMonths: 24, deliveryDays: '1-2 дня' },
      { offerId: 'off-ps120-2', vendorId: 'v-overclocklab', price: 4990, inStock: 11, warrantyMonths: 24, deliveryDays: '2-4 дня' },
    ],
  },
  {
    id: 'cool-deepcool-ak620-digital',
    slug: 'deepcool-ak620-digital',
    name: 'DeepCool AK620 Digital',
    brand: 'DeepCool',
    category: 'cooling',
    rating: 4.9,
    reviewCount: 263,
    description:
      'Мощная двухсекционная башня со встроенным цифровым дисплеем температуры и нагрузки CPU.',
    imageAccent: '#059669',
    specs: {
      supportedSockets: ['AM5', 'LGA1700', 'LGA1851'],
      coolerHeightMm: 162,
      tdpWatts: 260,
      highlights: ['до 260 Вт', 'Высота 162 мм', 'Дисплей темп.', '2×120мм FDB'],
    },
    offers: [
      { offerId: 'off-ak620-1', vendorId: 'v-siliconhub', price: 6990, inStock: 12, warrantyMonths: 36, deliveryDays: '2-3 дня' },
      { offerId: 'off-ak620-2', vendorId: 'v-pixelgate', price: 7290, inStock: 7, warrantyMonths: 36, deliveryDays: '1 день' },
    ],
  },
  {
    id: 'cool-arctic-lf3-360',
    slug: 'arctic-liquid-freezer-iii-360',
    name: 'Arctic Liquid Freezer III 360 A-RGB',
    brand: 'Arctic',
    category: 'cooling',
    rating: 5.0,
    reviewCount: 334,
    description:
      'Эталонная СЖО 360 мм с дополнительным обдувом зоны VRM для флагманских 16- и 20-ядерных процессоров.',
    imageAccent: '#84cc16',
    specs: {
      supportedSockets: ['AM5', 'LGA1700', 'LGA1851'],
      coolerHeightMm: 69,
      tdpWatts: 350,
      highlights: ['СЖО 360 мм', 'до 350 Вт', 'Обдув VRM', '6 лет гарантии'],
    },
    offers: [
      { offerId: 'off-lf3-1', vendorId: 'v-overclocklab', price: 11990, inStock: 8, warrantyMonths: 72, deliveryDays: '2-4 дня' },
      { offerId: 'off-lf3-2', vendorId: 'v-cybercore', price: 12490, inStock: 6, warrantyMonths: 72, deliveryDays: '1-2 дня' },
    ],
  },
];

export const PRODUCTS_BY_ID: Record<string, Product> = Object.fromEntries(
  CATALOG_PRODUCTS.map((p) => [p.id, p])
);

export const PRODUCTS_BY_SLUG: Record<string, Product> = Object.fromEntries(
  CATALOG_PRODUCTS.map((p) => [p.slug, p])
);
