import { CATALOG_PRODUCTS, PRODUCTS_BY_ID } from '@/data/catalog';
import { VENDORS } from '@/data/vendors';
import {
  BuildSlots,
  ComponentCategory,
  Product,
  ProductWithSummary,
  VendorOffer,
} from '@/types/marketplace';

export function getBestOffer(product: Product): VendorOffer {
  const inStockOffers = product.offers.filter((o) => o.inStock > 0);
  const pool = inStockOffers.length > 0 ? inStockOffers : product.offers;
  return [...pool].sort((a, b) => a.price - b.price)[0];
}

export function enrichProduct(product: Product): ProductWithSummary {
  const bestOffer = getBestOffer(product);
  const totalStock = product.offers.reduce((sum, offer) => sum + offer.inStock, 0);
  return {
    ...product,
    bestOffer,
    offerCount: product.offers.length,
    totalStock,
  };
}

export interface CatalogFilterParams {
  q?: string;
  category?: ComponentCategory | '';
  brand?: string;
  socket?: string;
  memoryType?: string;
  vendorId?: string;
  inStock?: boolean;
  minPrice?: number;
  maxPrice?: number;
  sort?: 'popular' | 'price_asc' | 'price_desc' | 'rating';
}

export function queryCatalog(params: CatalogFilterParams) {
  let enriched = CATALOG_PRODUCTS.map(enrichProduct);

  if (params.q && params.q.trim().length > 0) {
    const term = params.q.trim().toLowerCase();
    enriched = enriched.filter((p) => {
      const hay = [
        p.name,
        p.brand,
        p.category,
        p.description,
        p.specs.socket ?? '',
        p.specs.memoryType ?? '',
        ...p.specs.highlights,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(term);
    });
  }

  if (params.category) {
    enriched = enriched.filter((p) => p.category === params.category);
  }

  if (params.brand) {
    enriched = enriched.filter(
      (p) => p.brand.toLowerCase() === params.brand!.toLowerCase()
    );
  }

  if (params.socket) {
    const s = params.socket;
    enriched = enriched.filter(
      (p) => p.specs.socket === s || p.specs.supportedSockets?.includes(s)
    );
  }

  if (params.memoryType) {
    enriched = enriched.filter((p) => p.specs.memoryType === params.memoryType);
  }

  if (params.vendorId) {
    enriched = enriched.filter((p) =>
      p.offers.some((o) => o.vendorId === params.vendorId && o.inStock > 0)
    );
  }

  if (params.inStock) {
    enriched = enriched.filter((p) => p.totalStock > 0);
  }

  if (typeof params.minPrice === 'number' && !Number.isNaN(params.minPrice)) {
    enriched = enriched.filter((p) => p.bestOffer.price >= params.minPrice!);
  }

  if (typeof params.maxPrice === 'number' && !Number.isNaN(params.maxPrice)) {
    enriched = enriched.filter((p) => p.bestOffer.price <= params.maxPrice!);
  }

  switch (params.sort) {
    case 'price_asc':
      enriched.sort((a, b) => a.bestOffer.price - b.bestOffer.price);
      break;
    case 'price_desc':
      enriched.sort((a, b) => b.bestOffer.price - a.bestOffer.price);
      break;
    case 'rating':
      enriched.sort((a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount);
      break;
    case 'popular':
    default:
      enriched.sort((a, b) => b.reviewCount - a.reviewCount);
      break;
  }

  const allBrands = Array.from(new Set(CATALOG_PRODUCTS.map((p) => p.brand))).sort();
  const allSockets = Array.from(
    new Set(
      CATALOG_PRODUCTS.flatMap((p) => [
        ...(p.specs.socket ? [p.specs.socket] : []),
        ...(p.specs.supportedSockets ?? []),
      ])
    )
  ).sort();

  return {
    items: enriched,
    total: enriched.length,
    facets: {
      brands: allBrands,
      sockets: allSockets,
      memoryTypes: ['DDR5'],
      vendors: VENDORS,
    },
  };
}

export function calculateBuildTotal(slots: BuildSlots): number {
  return Object.values(slots).reduce((sum, entry) => {
    if (!entry) return sum;
    const product = PRODUCTS_BY_ID[entry.productId];
    if (!product) return sum;
    const offer =
      product.offers.find((o) => o.offerId === entry.offerId) ?? getBestOffer(product);
    return sum + offer.price;
  }, 0);
}
