'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Cpu,
  PackageCheck,
  Save,
  ShoppingCart,
  Trash2,
  User,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { calculateBuildTotal } from '@/lib/catalog-helpers';
import { formatDate, formatPrice } from '@/lib/format';
import { PRODUCTS_BY_ID } from '@/data/catalog';
import { CATEGORY_SHORT_LABELS, CATEGORY_ORDER } from '@/types/marketplace';

export function ProfileView() {
  const router = useRouter();
  const {
    profile,
    updateProfile,
    savedBuilds,
    loadBuildSlots,
    deleteSavedBuild,
    addBuildToCart,
    orders,
  } = useStore();

  const [form, setForm] = useState(profile);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Профиль покупателя
        </h1>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Контактные данные, сохранённые конфигурации ПК и история заказов на маркетплейсе.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[360px_1fr]">
        {/* User Profile Card */}
        <section className="cyber-card h-fit rounded-2xl p-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-primary)]">
              <User className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Данные аккаунта
              </h2>
              <p className="text-xs text-[var(--text-muted)]">
                Гостевой / локальный профиль
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="mt-4 space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Имя
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Телефон
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[var(--text-secondary)]">
                Город доставки
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
            >
              <Save className="h-4 w-4" />
              Сохранить профиль
            </button>
          </form>
        </section>

        {/* Saved Builds + Order History */}
        <div className="space-y-6">
          {/* Saved Builds */}
          <section className="cyber-card rounded-2xl p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
              <Cpu className="h-5 w-5 text-[var(--accent-primary)]" />
              Сохранённые сборки ({savedBuilds.length})
            </h2>

            {savedBuilds.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                Вы ещё не сохранили ни одной сборки. Откройте AI-конфигуратор, чтобы собрать и сохранить ПК.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {savedBuilds.map((build) => {
                  const total = calculateBuildTotal(build.slots);
                  return (
                    <div
                      key={build.id}
                      data-testid={`saved-build-${build.id}`}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                              {build.name}
                            </h3>
                            <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                              {build.goal}
                            </span>
                          </div>
                          <div className="mt-1 text-xs text-[var(--text-muted)]">
                            {formatDate(build.createdAt)}
                          </div>
                        </div>

                        <div className="font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                          {formatPrice(total)}
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {CATEGORY_ORDER.map((cat) => {
                          const entry = build.slots[cat];
                          if (!entry) return null;
                          const prod = PRODUCTS_BY_ID[entry.productId];
                          if (!prod) return null;
                          return (
                            <span
                              key={cat}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                            >
                              <strong>{CATEGORY_SHORT_LABELS[cat]}:</strong> {prod.name}
                            </span>
                          );
                        })}
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            loadBuildSlots(build.slots);
                            router.push('/configurator');
                          }}
                          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                        >
                          Открыть в конфигураторе
                        </button>
                        <button
                          type="button"
                          onClick={() => addBuildToCart(build.slots)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-primary)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
                        >
                          <ShoppingCart className="h-3.5 w-3.5" />
                          В корзину
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteSavedBuild(build.id)}
                          className="inline-flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-3 py-1.5 text-xs font-medium text-[var(--text-muted)] hover:text-red-500"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Удалить
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Order History */}
          <section className="cyber-card rounded-2xl p-5">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
              <PackageCheck className="h-5 w-5 text-[var(--accent-primary)]" />
              История заказов ({orders.length})
            </h2>

            {orders.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--text-muted)]">
                У вас пока нет оформленных заказов.
              </p>
            ) : (
              <div className="mt-4 space-y-3">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    data-testid={`order-history-${order.id}`}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                          Заказ {order.id}
                        </span>
                        <span className="ml-2 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
                          Подтверждён
                        </span>
                        <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                          {formatDate(order.createdAt)} · {order.customer.city} (
                          {order.deliveryMethod === 'courier' ? 'Курьер' : 'Самовывоз'})
                        </div>
                      </div>
                      <div className="font-display text-lg font-bold text-[var(--text-primary)] tabular-nums">
                        {formatPrice(order.totalPrice)}
                      </div>
                    </div>

                    <ul className="mt-3 space-y-1 border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
                      {order.items.map((item) => (
                        <li
                          key={item.offerId}
                          className="flex items-center justify-between gap-2"
                        >
                          <span>
                            {item.productName} × {item.quantity}{' '}
                            <span className="text-[var(--text-muted)]">
                              ({item.vendorName})
                            </span>
                          </span>
                          <span className="font-medium text-[var(--text-primary)] tabular-nums">
                            {formatPrice(item.unitPrice * item.quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
