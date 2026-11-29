'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Store,
  Trash2,
} from 'lucide-react';
import { PRODUCTS_BY_ID } from '@/data/catalog';
import { VENDORS_MAP } from '@/data/vendors';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { ComponentArtwork } from './ComponentArtwork';
import { Order } from '@/types/marketplace';

export function CartView() {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    profile,
    addOrder,
  } = useStore();

  const [customerName, setCustomerName] = useState(profile.name);
  const [customerEmail, setCustomerEmail] = useState(profile.email);
  const [customerPhone, setCustomerPhone] = useState(profile.phone);
  const [customerCity, setCustomerCity] = useState(profile.city);
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'pickup'>(
    'courier'
  );
  const [submitting, setSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const enrichedItems = useMemo(() => {
    return cart
      .map((item) => {
        const product = PRODUCTS_BY_ID[item.productId];
        if (!product) return null;
        const offer = product.offers.find((o) => o.offerId === item.offerId);
        if (!offer) return null;
        const vendor = VENDORS_MAP[offer.vendorId];
        return {
          ...item,
          product,
          offer,
          vendor,
          lineTotal: offer.price * item.quantity,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [cart]);

  const groupedByVendor = useMemo(() => {
    const groups = new Map<string, typeof enrichedItems>();
    for (const item of enrichedItems) {
      const key = item.vendor?.id ?? item.vendorId;
      const existing = groups.get(key) ?? [];
      existing.push(item);
      groups.set(key, existing);
    }
    return Array.from(groups.entries());
  }, [enrichedItems]);

  const totalPrice = useMemo(
    () => enrichedItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [enrichedItems]
  );

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setCheckoutError(null);

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: enrichedItems.map((i) => ({
            productId: i.productId,
            offerId: i.offerId,
            quantity: i.quantity,
          })),
          customer: {
            name: customerName,
            email: customerEmail,
            phone: customerPhone,
            city: customerCity,
          },
          deliveryMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setCheckoutError(data.error || 'Не удалось оформить заказ.');
        return;
      }

      const order = data.order as Order;
      addOrder(order);
      clearCart();
      setConfirmedOrder(order);
    } catch {
      setCheckoutError('Ошибка сети при оформлении заказа.');
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6">
        <div
          data-testid="order-confirmed"
          className="cyber-card rounded-2xl p-8 text-center"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-bold text-[var(--text-primary)]">
            Заказ {confirmedOrder.id} подтверждён!
          </h1>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Сумма заказа:{' '}
            <strong className="text-[var(--text-primary)] tabular-nums">
              {formatPrice(confirmedOrder.totalPrice)}
            </strong>{' '}
            · Позиций: {confirmedOrder.items.length}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/profile"
              className="rounded-xl bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
            >
              Перейти в профиль и заказы
            </Link>
            <Link
              href="/"
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              Вернуться в каталог
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (enrichedItems.length === 0) {
    return (
      <div className="mx-auto max-w-[820px] px-4 py-12 sm:px-6">
        <div className="cyber-card rounded-2xl p-10 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[var(--text-muted)]" />
          <h1 className="mt-4 font-display text-xl font-bold text-[var(--text-primary)]">
            Корзина пока пуста
          </h1>
          <p className="mt-1 text-sm text-[var(--text-secondary)]">
            Выберите комплектующие в каталоге или соберите сбалансированный ПК через Gemini 3.1 Flash Lite.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
            >
              Перейти в каталог
            </Link>
            <Link
              href="/configurator"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)]"
            >
              <Sparkles className="h-4 w-4 text-[var(--accent-primary)]" />
              AI-Конфигуратор
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Корзина маркетплейса
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="text-xs font-medium text-[var(--text-muted)] hover:text-red-500"
        >
          Очистить корзину
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_400px]">
        <div className="space-y-4">
          {groupedByVendor.map(([vendorId, items]) => {
            const vendor = VENDORS_MAP[vendorId];
            return (
              <section key={vendorId} className="cyber-card rounded-2xl p-5">
                <div className="mb-3 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex items-center gap-2 font-display text-sm font-bold text-[var(--text-primary)]">
                    <Store className="h-4 w-4 text-[var(--accent-primary)]" />
                    <span>Продавец: {vendor?.name ?? vendorId}</span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)]">
                    Доставка: {vendor?.deliveryDays ?? '1-3 дня'}
                  </span>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                  {items.map((item) => (
                    <div
                      key={item.offerId}
                      data-testid={`cart-item-${item.productId}`}
                      className="flex flex-col gap-3 py-3.5 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3.5">
                        <ComponentArtwork
                          category={item.product.category}
                          accent={item.product.imageAccent}
                          size="sm"
                        />
                        <div>
                          <Link
                            href={`/product/${item.product.slug}`}
                            className="font-display text-sm font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                          >
                            {item.product.name}
                          </Link>
                          <div className="mt-0.5 text-xs text-[var(--text-muted)] tabular-nums">
                            {formatPrice(item.offer.price)} / шт. · В наличии{' '}
                            {item.offer.inStock}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="inline-flex items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.offerId, item.quantity - 1)
                            }
                            aria-label="Уменьшить количество"
                            className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-8 text-center text-xs font-bold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(
                                item.offerId,
                                Math.min(item.quantity + 1, item.offer.inStock)
                              )
                            }
                            aria-label="Увеличить количество"
                            className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="min-w-24 text-right font-display text-base font-bold text-[var(--text-primary)] tabular-nums">
                          {formatPrice(item.lineTotal)}
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.offerId)}
                          aria-label="Удалить товар"
                          className="p-1.5 text-[var(--text-muted)] hover:text-red-500"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Checkout Form */}
        <aside className="cyber-glass h-fit rounded-2xl p-5 lg:sticky lg:top-20">
          <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
            Оформление заказа
          </h2>

          <form onSubmit={handleCheckout} className="mt-4 space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Имя и фамилия
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Email
              </label>
              <input
                type="email"
                required
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Телефон
                </label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                  Город
                </label>
                <input
                  type="text"
                  required
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                Способ получения
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('courier')}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    deliveryMethod === 'courier'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  Курьером
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                    deliveryMethod === 'pickup'
                      ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                  }`}
                >
                  Самовывоз
                </button>
              </div>
            </div>

            {checkoutError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-500"
              >
                {checkoutError}
              </div>
            )}

            <div className="border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-[var(--text-secondary)]">Итого к оплате:</span>
                <span
                  data-testid="cart-total"
                  className="font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums"
                >
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                data-testid="submit-order-btn"
                className="mt-3 w-full rounded-xl bg-[var(--accent-primary)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)] disabled:opacity-60"
              >
                {submitting ? 'Подтверждаем заказ...' : 'Оформить заказ'}
              </button>
            </div>
          </form>
        </aside>
      </div>
    </div>
  );
}
