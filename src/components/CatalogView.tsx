'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  ComponentCategory,
} from '@/types/marketplace';
import { queryCatalog } from '@/lib/catalog-helpers';
import { VENDORS } from '@/data/vendors';
import { ProductCard } from './ProductCard';

export function CatalogView() {
  const [q, setQ] = useState('');
  const [category, setCategory] = useState<ComponentCategory | ''>('');
  const [brand, setBrand] = useState('');
  const [socket, setSocket] = useState('');
  const [vendorId, setVendorId] = useState('');
  const [inStock, setInStock] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [sort, setSort] = useState<'popular' | 'price_asc' | 'price_desc' | 'rating'>(
    'popular'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const catalogResult = useMemo(
    () =>
      queryCatalog({
        q,
        category,
        brand,
        socket,
        vendorId,
        inStock,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        sort,
      }),
    [q, category, brand, socket, vendorId, inStock, minPrice, maxPrice, sort]
  );

  const hasActiveFilters = Boolean(
    q || category || brand || socket || vendorId || inStock || minPrice || maxPrice
  );

  const resetFilters = () => {
    setQ('');
    setCategory('');
    setBrand('');
    setSocket('');
    setVendorId('');
    setInStock(false);
    setMinPrice('');
    setMaxPrice('');
    setSort('popular');
  };

  const renderFilterSidebar = () => (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[var(--text-primary)]">
          Фильтры
        </h2>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
          >
            <RotateCcw className="h-3 w-3" />
            Сбросить
          </button>
        )}
      </div>

      {/* Category */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Категория
        </label>
        <div className="flex flex-col gap-1">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
              category === ''
                ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
            }`}
          >
            Все категории
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Price range */}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          Цена, ₽
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={0}
            placeholder="От"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
          />
          <input
            type="number"
            min={0}
            placeholder="До"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
          />
        </div>
      </div>

      {/* Socket */}
      <div>
        <label
          htmlFor="filter-socket"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
        >
          Сокет
        </label>
        <select
          id="filter-socket"
          value={socket}
          onChange={(e) => setSocket(e.target.value)}
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
        >
          <option value="">Любой сокет</option>
          {catalogResult.facets.sockets.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {/* Brand */}
      <div>
        <label
          htmlFor="filter-brand"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
        >
          Бренд
        </label>
        <select
          id="filter-brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
        >
          <option value="">Все бренды</option>
          {catalogResult.facets.brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      {/* Vendor */}
      <div>
        <label
          htmlFor="filter-vendor"
          className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]"
        >
          Продавец маркетплейса
        </label>
        <select
          id="filter-vendor"
          value={vendorId}
          onChange={(e) => setVendorId(e.target.value)}
          className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1.5 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
        >
          <option value="">Все продавцы</option>
          {VENDORS.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} (★ {v.rating})
            </option>
          ))}
        </select>
      </div>

      {/* In Stock */}
      <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-[var(--text-primary)]">
        <input
          type="checkbox"
          checked={inStock}
          onChange={(e) => setInStock(e.target.checked)}
          className="h-4 w-4 rounded border-[var(--border-subtle)] accent-[var(--accent-primary)]"
        />
        Только в наличии
      </label>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Compact Top Search + Configurator Strip */}
      <section className="cyber-glass rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
              <Sparkles className="h-3 w-3" />
              Маркетплейс комплектующих · Gemini 3.1 Flash Lite
            </div>
            <h1 className="mt-1.5 font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              Каталог железа от проверенных продавцов
            </h1>
          </div>

          <Link
            href="/configurator"
            data-testid="hero-configurator-cta"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-primary-hover)]"
          >
            <Sparkles className="h-4 w-4" />
            <span>Собрать ПК с AI-конфигуратором</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Поиск: Ryzen 7 9800X3D, RTX 5070 Ti, AM5, DDR5, 850W..."
              aria-label="Умный поиск комплектующих"
              data-testid="catalog-search-input"
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-[var(--accent-primary)]" />
              Фильтры
            </button>

            <select
              aria-label="Сортировка"
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value as 'popular' | 'price_asc' | 'price_desc' | 'rating'
                )
              }
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2.5 text-xs font-medium text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
            >
              <option value="popular">По популярности</option>
              <option value="price_asc">Сначала дешевле</option>
              <option value="price_desc">Сначала дороже</option>
              <option value="rating">По рейтингу</option>
            </select>
          </div>
        </div>

        {/* Quick category pills */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory('')}
            className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
              category === ''
                ? 'bg-[var(--accent-primary)] text-white'
                : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Все ({queryCatalog({}).total})
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[var(--accent-primary)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>
      </section>

      {/* Main Content: Left Faceted Sidebar + Grid */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
        <aside className="hidden h-fit rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 lg:sticky lg:top-20 lg:block">
          {renderFilterSidebar()}
        </aside>

        <div>
          <div className="mb-3 flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>
              Найдено моделей:{' '}
              <strong className="text-[var(--text-primary)] tabular-nums">
                {catalogResult.total}
              </strong>
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="font-medium text-[var(--accent-primary)] hover:underline"
              >
                Очистить фильтры
              </button>
            )}
          </div>

          {catalogResult.items.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-surface)] p-10 text-center">
              <p className="font-display text-base font-semibold text-[var(--text-primary)]">
                По заданным фильтрам комплектующие не найдены
              </p>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Попробуйте ослабить ограничения или доверьте подбор AI-конфигуратору.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 rounded-xl bg-[var(--accent-primary)] px-4 py-2 text-xs font-semibold text-white"
              >
                Сбросить все фильтры
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {catalogResult.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 h-full w-80 max-w-full overflow-y-auto bg-[var(--bg-surface)] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <span className="font-display text-base font-bold">Фильтры каталога</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Закрыть фильтры"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {renderFilterSidebar()}
          </div>
        </div>
      )}
    </div>
  );
}
