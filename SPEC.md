# SPEC — Техническая спецификация VoltForge Market

## 1. Технологический стек
- **Фреймворк**: Next.js 15/16 (App Router, React 19, TypeScript)
- **Стилизация**: Tailwind CSS v4 + CSS-переменные дизайн-токенов для `light` (по умолчанию) и `dark` тем
- **Шрифты**: `Space Grotesk` (заголовки) и `Inter` (основной текст) через `next/font/google`
- **Иконки**: `lucide-react`
- **ИИ-интеграция**: `@google/genai` (официальный Google Gen AI SDK), модель **`gemini-3.1-flash-lite`**
- **Тестирование**: Playwright (`@playwright/test`) для E2E-тестов + unit/integration проверка совместимости и API
- **Линтинг и качество**: ESLint (`next/core-web-vitals`, `next/typescript`), TypeScript strict mode
- **Хостинг и VCS**: Git + GitHub (`gh` CLI) + Vercel (`vercel` CLI)

---

## 2. Архитектура данных и модели (`src/types/marketplace.ts`)

### 2.1. Категории и комплектующие
```ts
export type ComponentCategory =
  | 'cpu'
  | 'gpu'
  | 'ram'
  | 'ssd'
  | 'motherboard'
  | 'psu'
  | 'case'
  | 'cooling';

export interface Vendor {
  id: string;
  name: string;
  rating: number;       // 4.5 - 5.0
  reviewCount: number;
  deliveryDays: string; // например, "1-2 дня"
  verified: boolean;
  badge?: string;       // "Официальный дилер", "Быстрая доставка"
}

export interface VendorOffer {
  offerId: string;
  vendorId: string;
  price: number;        // в RUB (или у.е. ₽)
  oldPrice?: number;
  inStock: number;
  warrantyMonths: number;
  deliveryDays: string;
}

export interface ComponentSpecs {
  socket?: string;           // AM5, LGA1700, LGA1851
  memoryType?: 'DDR4' | 'DDR5';
  formFactor?: 'ATX' | 'mATX' | 'ITX';
  tdpWatts?: number;         // расчётное потребление или тепловыделение
  recommendedPsuWatts?: number;
  wattage?: number;          // мощность БП (для PSU)
  efficiency?: string;       // 80+ Gold, 80+ Platinum
  vramGb?: number;           // для GPU
  capacityGb?: number;       // для RAM / SSD
  cores?: number;            // для CPU
  clockGhz?: string;         // базовая/буст частота
  lengthMm?: number;         // длина GPU
  maxGpuLengthMm?: number;   // вместимость корпуса по GPU
  coolerHeightMm?: number;   // высота кулера
  maxCoolerHeightMm?: number;// макс. высота кулера в корпусе
  supportedFormFactors?: ('ATX' | 'mATX' | 'ITX')[];
  interfaceType?: string;    // PCIe 4.0/5.0, M.2 NVMe
  highlights: string[];      // 3-4 кратких чипа характеристик для карточки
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
  imageAccent: string;       // цветовой акцент/превью-конфиг для SVG-иллюстрации компонента
  specs: ComponentSpecs;
  offers: VendorOffer[];
}
```

### 2.2. Состояние пользователя (клиентская персистентность `localStorage`)
- `CartItem`: `{ productId, offerId, vendorId, quantity }`
- `SavedBuild`: `{ id, name, goal, createdAt, slots: Record<ComponentCategory, { productId: string; offerId: string } | null>, aiSummary?: string }`
- `UserProfile`: `{ name, email, phone, city }`
- `Order`: `{ id, createdAt, status: 'processing' | 'confirmed' | 'shipped', items: OrderItem[], totalPrice: number, customer: UserProfile, deliveryMethod: string }`

---

## 3. Движок совместимости (`src/lib/compatibility.ts`)
Детерминированные правила проверяются мгновенно на клиенте и на сервере:
1. **CPU ↔ Motherboard**: совпадение `socket`.
2. **Motherboard ↔ RAM**: совпадение `memoryType` (`DDR4` / `DDR5`).
3. **Motherboard ↔ Case**: `case.specs.supportedFormFactors` включает `motherboard.specs.formFactor`.
4. **GPU ↔ Case**: `gpu.specs.lengthMm <= case.specs.maxGpuLengthMm`.
5. **Cooling ↔ CPU/Case**: поддержка сокета (или универсальность) и `cooling.specs.coolerHeightMm <= case.specs.maxCoolerHeightMm`.
6. **PSU ↔ Система**: расчёт суммарного `TDP` (CPU + GPU + ~85 Вт база на плату/RAM/SSD/вентиляторы); рекомендуемый запас `>= totalTdp * 1.3`. Если мощность БП меньше `totalTdp`, выдаётся **error**; если запас < 25%, выдаётся **warning**.

---

## 4. API-контракты (Next.js App Router Route Handlers)

### 4.1. `GET /api/catalog`
Query-параметры: `q`, `category`, `brand`, `socket`, `memoryType`, `vendorId`, `inStock`, `minPrice`, `maxPrice`, `sort` (`popular` | `price_asc` | `price_desc` | `rating`).
Ответ: `{ items: ProductWithBestOffer[], total: number, facets: CatalogFacets, vendors: Vendor[] }`.

### 4.2. `GET /api/products/[slug]`
Ответ: `{ product: Product, vendors: Record<string, Vendor> }` или `404`.

### 4.3. `POST /api/ai/configure`
Тело запроса:
```json
{
  "budget": 150000,
  "useCase": "gaming_1440p",
  "preferences": "Тихий ПК, предпочтительно NVIDIA и DDR5",
  "currentSlots": {}
}
```
Логика сервера:
1. Валидация входных данных.
2. Формирование компактного индекса доступных товаров каталога (ID, категория, название, лучшая цена, ключевые спеки) для контекста.
3. Вызов `GoogleGenAI` (`@google/genai`) с моделью **`gemini-3.1-flash-lite`** и JSON-схемой (`responseMimeType: 'application/json'`, `responseSchema`), требующей вернуть ID для 8 слотов, обоснование каждого выбора и общий вердикт.
4. Пост-обработка: проверка существования каждого ID в seed-каталоге, подбор лучшего предложения продавца (`inStock > 0`), прогон через `checkBuildCompatibility()`.
5. Если `GEMINI_API_KEY` не задан в окружении — возврат структурированного ответа с HTTP `503` и понятным кодом `MISSING_API_KEY` (либо по запросу / в тестовом mock-режиме с явной маркировкой, при этом реальный путь через `gemini-3.1-flash-lite` является основным).

### 4.4. `POST /api/ai/analyze`
Анализ текущей ручной сборки пользователя через **`gemini-3.1-flash-lite`** + детерминированный `compatibility.ts`: возвращает оценку баланса CPU/GPU, узкие места (bottleneck), советы по апгрейду и комментарий по выбору продавцов.

### 4.5. `POST /api/orders`
Серверная валидация корзины и цен по актуальным офферам каталога, генерация номера заказа (`VF-YYYYMMDD-XXXX`), расчёт итога и возврат подтверждённого объекта `Order`.

---

## 5. Структура маршрутов и компонентов
- `/` — Компактный каталог маркетплейса: верхняя полоса с поиском, быстрым переходом в AI-конфигуратор и переключателем темы; левая боковая панель фасетных фильтров; сетка сбалансированных карточек товаров с чипами спек, рейтингом продавцов и кнопками «В корзину» / «В сборку».
- `/product/[slug]` — Страница товара: превью, полная таблица характеристик, блок сравнения предложений разных продавцов (цена, доставка, гарантия, рейтинг) с кнопкой выбора продавца для корзины или конфигуратора.
- `/configurator` — Двухколоночный AI-конфигуратор ПК: слева 8 слотов + модалка/панель выбора компонента и продавца для слота; справа панель Gemini 3.1 Flash Lite (бюджет, задача, промпт), телеметрия мощности (Вт), индикатор совместимости, смета и кнопки «Сохранить сборку» / «Всю сборку в корзину».
- `/cart` — Корзина с группировкой по продавцам, изменением количества и оформлением заказа.
- `/profile` — Личный кабинет: профиль покупателя, сохранённые сборки (загрузка в конфигуратор / добавление в корзину / удаление), история заказов.

---

## 6. Дизайн-токены
- **Light Mode (default)**:
  - Фон страницы: `#F6F8F7`
  - Поверхности / карточки: `#FFFFFF` (glass: `rgba(255, 255, 255, 0.85)`)
  - Границы: `#DCE4E0`
  - Текст основной / вторичный: `#0F1714` / `#52605A`
  - Акцент основной (Emerald): `#059669`, hover `#047857`, мягкий бейдж `#ECFDF5`
  - Акцент вторичный (Lime): `#65A30D`
- **Dark Mode (toggle)**:
  - Фон страницы: `#080C0A`
  - Поверхности / карточки: `#101714` (glass: `rgba(16, 23, 20, 0.8)`)
  - Границы: `#1F2D27`
  - Текст основной / вторичный: `#F0F5F2` / `#94A69E`
  - Акцент основной (Neon Lime / Emerald): `#84CC16` и `#10B981`
- **Шрифты**: `Space Grotesk` (`--font-display`) для заголовков и цен, `Inter` (`--font-sans`) для интерфейса.
