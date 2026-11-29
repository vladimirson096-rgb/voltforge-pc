'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Cpu,
  ShieldCheck,
  ShoppingCart,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { CATEGORY_LABELS, Product } from '@/types/marketplace';
import { VENDORS_MAP } from '@/data/vendors';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { ComponentArtwork } from './ComponentArtwork';

export function ProductDetailView({ product }: { product: Product }) {
  const { addToCart, setBuildSlot, activeBuild } = useStore();
  const sortedOffers = [...product.offers].sort((a, b) => a.price - b.price);
  const [selectedOfferId, setSelectedOfferId] = useState(sortedOffers[0]?.offerId);

  const activeOffer =
    sortedOffers.find((o) => o.offerId === selectedOfferId) ?? sortedOffers[0];
  const isSelectedInBuild =
    activeBuild[product.category]?.productId === product.id &&
    activeBuild[product.category]?.offerId === activeOffer.offerId;

  const specEntries: Array<[string, string | number | undefined]> = [
    ['Бренд', product.brand],
    ['Категория', CATEGORY_LABELS[product.category]],
    ['Сокет', product.specs.socket ?? product.specs.supportedSockets?.join(', ')],
    ['Тип памяти', product.specs.memoryType],
    ['Форм-фактор', product.specs.formFactor ?? product.specs.supportedFormFactors?.join(', ')],
    ['Ядер CPU', product.specs.cores],
    ['Частота', product.specs.clockGhz],
    ['Видеопамять', product.specs.vramGb ? `${product.specs.vramGb} ГБ` : undefined],
    ['Объём', product.specs.capacityGb ? `${product.specs.capacityGb} ГБ` : undefined],
    ['Мощность БП', product.specs.wattage ? `${product.specs.wattage} Вт` : undefined],
    ['Сертификат', product.specs.efficiency],
    ['Теплопакет / TDP', product.specs.tdpWatts ? `${product.specs.tdpWatts} Вт` : undefined],
    ['Длина GPU', product.specs.lengthMm ? `${product.specs.lengthMm} мм` : undefined],
    ['Макс. длина GPU', product.specs.maxGpuLengthMm ? `${product.specs.maxGpuLengthMm} мм` : undefined],
    ['Высота кулера', product.specs.coolerHeightMm ? `${product.specs.coolerHeightMm} мм` : undefined],
    ['Макс. высота кулера', product.specs.maxCoolerHeightMm ? `${product.specs.maxCoolerHeightMm} мм` : undefined],
    ['Интерфейс', product.specs.interfaceType],
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent-primary)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Назад в каталог
      </Link>

      <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[380px_1fr]">
        <div className="cyber-card rounded-2xl p-5">
          <ComponentArtwork
            category={product.category}
            accent={product.imageAccent}
            brand={product.brand}
            size="lg"
          />

          <div className="mt-4 flex flex-wrap gap-1.5">
            {product.specs.highlights.map((h) => (
              <span
                key={h}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)]"
              >
                {h}
              </span>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-4">
            <div className="text-xs text-[var(--text-muted)]">
              Выбранный продавец:{' '}
              <strong className="text-[var(--text-primary)]">
                {VENDORS_MAP[activeOffer.vendorId]?.name}
              </strong>
            </div>
            <div className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums">
              {formatPrice(activeOffer.price)}
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => addToCart(product.id, activeOffer.offerId)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
              >
                <ShoppingCart className="h-4 w-4" />
                В корзину
              </button>
              <button
                type="button"
                onClick={() =>
                  setBuildSlot(product.category, {
                    productId: product.id,
                    offerId: activeOffer.offerId,
                  })
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
              >
                {isSelectedInBuild ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--accent-primary)]" />
                    В сборке
                  </>
                ) : (
                  <>
                    <Cpu className="h-4 w-4" />
                    В сборку
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="cyber-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-semibold text-[var(--accent-primary)]">
                {CATEGORY_LABELS[product.category]}
              </span>
              <span className="inline-flex items-center gap-1 font-medium text-[var(--text-secondary)]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)} ({product.reviewCount} отзывов)
              </span>
            </div>

            <h1 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              {product.name}
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {product.description}
            </p>

            {/* Vendor Offers Comparison */}
            <div className="mt-6">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Предложения продавцов ({sortedOffers.length})
              </h2>
              <div className="mt-3 space-y-2.5">
                {sortedOffers.map((offer, idx) => {
                  const vendor = VENDORS_MAP[offer.vendorId];
                  const selected = offer.offerId === activeOffer.offerId;
                  return (
                    <div
                      key={offer.offerId}
                      onClick={() => setSelectedOfferId(offer.offerId)}
                      className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                        selected
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[var(--text-primary)]">
                              <Store className="h-4 w-4 text-[var(--accent-primary)]" />
                              {vendor?.name}
                            </span>
                            {idx === 0 && (
                              <span className="rounded-md bg-[var(--accent-primary)] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                                Лучшая цена
                              </span>
                            )}
                            {vendor?.badge && (
                              <span className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                                {vendor.badge}
                              </span>
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
                            <span className="inline-flex items-center gap-1">
                              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                              {vendor?.rating} ({vendor?.reviewCount})
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Truck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                              {offer.deliveryDays} ({vendor?.city})
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                              Гарантия {offer.warrantyMonths} мес.
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between gap-4 sm:justify-end">
                          <div className="text-right">
                            <div className="font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                              {formatPrice(offer.price)}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)]">
                              В наличии: {offer.inStock} шт.
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product.id, offer.offerId);
                            }}
                            className="rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
                          >
                            Купить
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Specs table */}
          <div className="cyber-card rounded-2xl p-6">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Технические характеристики
            </h2>
            <dl className="mt-3 divide-y divide-[var(--border-subtle)] text-sm">
              {specEntries
                .filter(([, value]) => value !== undefined && value !== '')
                .map(([label, value]) => (
                  <div
                    key={label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-[var(--text-secondary)]">{label}</dt>
                    <dd className="font-medium text-[var(--text-primary)] tabular-nums">
                      {value}
                    </dd>
                  </div>
                ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
