'use client';

import Link from 'next/link';
import { Check, Cpu, ShoppingCart, Star, Store } from 'lucide-react';
import {
  CATEGORY_SHORT_LABELS,
  ProductWithSummary,
} from '@/types/marketplace';
import { VENDORS_MAP } from '@/data/vendors';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { ComponentArtwork } from './ComponentArtwork';

interface ProductCardProps {
  product: ProductWithSummary;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setBuildSlot, activeBuild } = useStore();
  const bestVendor = VENDORS_MAP[product.bestOffer.vendorId];
  const isInBuild = activeBuild[product.category]?.productId === product.id;

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="cyber-card flex flex-col justify-between rounded-2xl p-4"
    >
      <div>
        <Link href={`/product/${product.slug}`} className="block group">
          <ComponentArtwork
            category={product.category}
            accent={product.imageAccent}
            brand={product.brand}
          />
          <div className="mt-3.5 flex items-center justify-between gap-2 text-xs">
            <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-medium text-[var(--accent-primary)]">
              {CATEGORY_SHORT_LABELS[product.category]}
            </span>
            <span className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {product.rating.toFixed(1)}
              <span className="text-[var(--text-muted)]">({product.reviewCount})</span>
            </span>
          </div>

          <h3 className="mt-2 line-clamp-2 font-display text-base font-semibold leading-snug text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {product.specs.highlights.slice(0, 4).map((chip) => (
            <span
              key={chip}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)] tabular-nums"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 border-t border-[var(--border-subtle)] pt-3.5">
        <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1 truncate">
            <Store className="h-3.5 w-3.5 shrink-0 text-[var(--accent-primary)]" />
            <span className="truncate">{bestVendor?.name}</span>
          </span>
          <span className="shrink-0 font-medium text-[var(--text-secondary)]">
            {product.offerCount} {product.offerCount === 1 ? 'продавец' : 'продавца'}
          </span>
        </div>

        <div className="mt-2 flex items-baseline justify-between gap-2">
          <div>
            <div className="font-display text-xl font-bold text-[var(--text-primary)] tabular-nums">
              {formatPrice(product.bestOffer.price)}
            </div>
            {product.bestOffer.oldPrice && (
              <div className="text-xs text-[var(--text-muted)] line-through tabular-nums">
                {formatPrice(product.bestOffer.oldPrice)}
              </div>
            )}
          </div>
          <span className="text-[11px] font-medium text-[var(--accent-primary)]">
            {product.totalStock > 0 ? `В наличии (${product.totalStock})` : 'Под заказ'}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => addToCart(product.id, product.bestOffer.offerId)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            <ShoppingCart className="h-3.5 w-3.5" />
            В корзину
          </button>

          <button
            type="button"
            onClick={() =>
              setBuildSlot(product.category, {
                productId: product.id,
                offerId: product.bestOffer.offerId,
              })
            }
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
              isInBuild
                ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent-primary)]'
            }`}
          >
            {isInBuild ? (
              <>
                <Check className="h-3.5 w-3.5" />
                В сборке
              </>
            ) : (
              <>
                <Cpu className="h-3.5 w-3.5" />
                В сборку
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
