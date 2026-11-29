'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  BuildSlots,
  CartItem,
  ComponentCategory,
  Order,
  SavedBuild,
  UserProfile,
} from '@/types/marketplace';
import { PRODUCTS_BY_ID } from '@/data/catalog';
import { VENDORS_MAP } from '@/data/vendors';
import { createEmptyBuildSlots } from '@/lib/compatibility';
import { getBestOffer } from '@/lib/catalog-helpers';

type ThemeMode = 'light' | 'dark';

interface StoreContextValue {
  hydrated: boolean;
  theme: ThemeMode;
  toggleTheme: () => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (productId: string, offerId?: string, quantity?: number) => void;
  addBuildToCart: (slots: BuildSlots) => void;
  updateCartQuantity: (offerId: string, quantity: number) => void;
  removeFromCart: (offerId: string) => void;
  clearCart: () => void;
  activeBuild: BuildSlots;
  buildCount: number;
  setBuildSlot: (
    category: ComponentCategory,
    selection: { productId: string; offerId: string } | null
  ) => void;
  loadBuildSlots: (slots: BuildSlots) => void;
  clearBuild: () => void;
  savedBuilds: SavedBuild[];
  saveCurrentBuild: (name: string, goal: string, aiSummary?: string) => SavedBuild;
  deleteSavedBuild: (id: string) => void;
  profile: UserProfile;
  updateProfile: (next: UserProfile) => void;
  orders: Order[];
  addOrder: (order: Order) => void;
  toast: string | null;
  dismissToast: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: 'Гость VoltForge',
  email: 'guest@voltforge.local',
  phone: '+7 (999) 000-00-00',
  city: 'Москва',
};

const STORAGE_KEYS = {
  theme: 'vf_theme',
  cart: 'vf_cart_v1',
  build: 'vf_active_build_v1',
  savedBuilds: 'vf_saved_builds_v1',
  profile: 'vf_profile_v1',
  orders: 'vf_orders_v1',
};

const StoreContext = createContext<StoreContextValue | null>(null);

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeBuild, setActiveBuild] = useState<BuildSlots>(createEmptyBuildSlots);
  const [savedBuilds, setSavedBuilds] = useState<SavedBuild[]>([]);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [orders, setOrders] = useState<Order[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    const initialTheme: ThemeMode = savedTheme === 'dark' ? 'dark' : 'light';
    setTheme(initialTheme);
    document.documentElement.classList.toggle('dark', initialTheme === 'dark');

    setCart(safeParse<CartItem[]>(localStorage.getItem(STORAGE_KEYS.cart), []));
    setActiveBuild(
      safeParse<BuildSlots>(
        localStorage.getItem(STORAGE_KEYS.build),
        createEmptyBuildSlots()
      )
    );
    setSavedBuilds(
      safeParse<SavedBuild[]>(localStorage.getItem(STORAGE_KEYS.savedBuilds), [])
    );
    setProfile(
      safeParse<UserProfile>(localStorage.getItem(STORAGE_KEYS.profile), DEFAULT_PROFILE)
    );
    setOrders(safeParse<Order[]>(localStorage.getItem(STORAGE_KEYS.orders), []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.build, JSON.stringify(activeBuild));
  }, [activeBuild, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.savedBuilds, JSON.stringify(savedBuilds));
  }, [savedBuilds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
  }, [profile, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      document.documentElement.classList.toggle('dark', next === 'dark');
      localStorage.setItem(STORAGE_KEYS.theme, next);
      return next;
    });
  }, []);

  const addToCart = useCallback(
    (productId: string, offerId?: string, quantity = 1) => {
      const product = PRODUCTS_BY_ID[productId];
      if (!product) return;
      const offer =
        (offerId ? product.offers.find((o) => o.offerId === offerId) : undefined) ??
        getBestOffer(product);
      if (!offer) return;

      setCart((prev) => {
        const existing = prev.find((i) => i.offerId === offer.offerId);
        if (existing) {
          return prev.map((i) =>
            i.offerId === offer.offerId
              ? { ...i, quantity: Math.min(i.quantity + quantity, offer.inStock) }
              : i
          );
        }
        return [
          ...prev,
          {
            productId: product.id,
            offerId: offer.offerId,
            vendorId: offer.vendorId,
            quantity: Math.min(quantity, Math.max(1, offer.inStock)),
          },
        ];
      });
      const vendorName = VENDORS_MAP[offer.vendorId]?.name ?? 'Продавец';
      showToast(`Добавлено в корзину: ${product.name} (${vendorName})`);
    },
    [showToast]
  );

  const addBuildToCart = useCallback(
    (slots: BuildSlots) => {
      const entries = Object.values(slots).filter(
        (v): v is { productId: string; offerId: string } => v !== null
      );
      if (entries.length === 0) return;

      setCart((prev) => {
        const next = [...prev];
        for (const entry of entries) {
          const product = PRODUCTS_BY_ID[entry.productId];
          if (!product) continue;
          const offer =
            product.offers.find((o) => o.offerId === entry.offerId) ??
            getBestOffer(product);
          const idx = next.findIndex((i) => i.offerId === offer.offerId);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: Math.min(next[idx].quantity + 1, offer.inStock),
            };
          } else {
            next.push({
              productId: product.id,
              offerId: offer.offerId,
              vendorId: offer.vendorId,
              quantity: 1,
            });
          }
        }
        return next;
      });
      showToast(`В корзину добавлено комплектующих: ${entries.length}`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((offerId: string, quantity: number) => {
    setCart((prev) => {
      if (quantity <= 0) {
        return prev.filter((i) => i.offerId !== offerId);
      }
      return prev.map((i) => (i.offerId === offerId ? { ...i, quantity } : i));
    });
  }, []);

  const removeFromCart = useCallback((offerId: string) => {
    setCart((prev) => prev.filter((i) => i.offerId !== offerId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const setBuildSlot = useCallback(
    (
      category: ComponentCategory,
      selection: { productId: string; offerId: string } | null
    ) => {
      setActiveBuild((prev) => ({
        ...prev,
        [category]: selection,
      }));
      if (selection) {
        const product = PRODUCTS_BY_ID[selection.productId];
        if (product) {
          showToast(`В сборку добавлено: ${product.name}`);
        }
      }
    },
    [showToast]
  );

  const loadBuildSlots = useCallback(
    (slots: BuildSlots) => {
      setActiveBuild(slots);
      showToast('Конфигурация загружена в сборщик');
    },
    [showToast]
  );

  const clearBuild = useCallback(() => {
    setActiveBuild(createEmptyBuildSlots());
    showToast('Сборка очищена');
  }, [showToast]);

  const saveCurrentBuild = useCallback(
    (name: string, goal: string, aiSummary?: string): SavedBuild => {
      const newBuild: SavedBuild = {
        id: `bld-${Date.now()}`,
        name: name.trim() || 'Моя сборка ПК',
        goal: goal.trim() || 'Универсальная',
        createdAt: new Date().toISOString(),
        slots: activeBuild,
        aiSummary,
      };
      setSavedBuilds((prev) => [newBuild, ...prev]);
      showToast(`Сборка «${newBuild.name}» сохранена в профиль`);
      return newBuild;
    },
    [activeBuild, showToast]
  );

  const deleteSavedBuild = useCallback((id: string) => {
    setSavedBuilds((prev) => prev.filter((b) => b.id !== id));
  }, []);

  const updateProfile = useCallback(
    (next: UserProfile) => {
      setProfile(next);
      showToast('Данные профиля обновлены');
    },
    [showToast]
  );

  const addOrder = useCallback((order: Order) => {
    setOrders((prev) => [order, ...prev]);
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const buildCount = useMemo(
    () => Object.values(activeBuild).filter(Boolean).length,
    [activeBuild]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      theme,
      toggleTheme,
      cart,
      cartCount,
      addToCart,
      addBuildToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      activeBuild,
      buildCount,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      savedBuilds,
      saveCurrentBuild,
      deleteSavedBuild,
      profile,
      updateProfile,
      orders,
      addOrder,
      toast,
      dismissToast: () => setToast(null),
    }),
    [
      hydrated,
      theme,
      toggleTheme,
      cart,
      cartCount,
      addToCart,
      addBuildToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      activeBuild,
      buildCount,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      savedBuilds,
      saveCurrentBuild,
      deleteSavedBuild,
      profile,
      updateProfile,
      orders,
      addOrder,
      toast,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-[var(--accent-soft-border)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-medium text-[var(--text-primary)] shadow-lg"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-[var(--accent-primary)]" />
          <span>{toast}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
