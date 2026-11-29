'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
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

interface PersistedState {
  theme: ThemeMode;
  cart: CartItem[];
  activeBuild: BuildSlots;
  savedBuilds: SavedBuild[];
  profile: UserProfile;
  orders: Order[];
}

interface StoreContextValue extends PersistedState {
  hydrated: boolean;
  toggleTheme: () => void;
  cartCount: number;
  addToCart: (productId: string, offerId?: string, quantity?: number) => void;
  addBuildToCart: (slots: BuildSlots) => void;
  updateCartQuantity: (offerId: string, quantity: number) => void;
  removeFromCart: (offerId: string) => void;
  clearCart: () => void;
  buildCount: number;
  setBuildSlot: (
    category: ComponentCategory,
    selection: { productId: string; offerId: string } | null
  ) => void;
  loadBuildSlots: (slots: BuildSlots) => void;
  clearBuild: () => void;
  saveCurrentBuild: (name: string, goal: string, aiSummary?: string) => SavedBuild;
  deleteSavedBuild: (id: string) => void;
  updateProfile: (next: UserProfile) => void;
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

const SERVER_SNAPSHOT: PersistedState = {
  theme: 'light',
  cart: [],
  activeBuild: createEmptyBuildSlots(),
  savedBuilds: [],
  profile: DEFAULT_PROFILE,
  orders: [],
};

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

let clientState: PersistedState | null = null;
const listeners = new Set<() => void>();

function readInitialClientState(): PersistedState {
  if (typeof window === 'undefined') return SERVER_SNAPSHOT;
  if (clientState) return clientState;

  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  const theme: ThemeMode = savedTheme === 'dark' ? 'dark' : 'light';

  clientState = {
    theme,
    cart: safeParse<CartItem[]>(localStorage.getItem(STORAGE_KEYS.cart), []),
    activeBuild: safeParse<BuildSlots>(
      localStorage.getItem(STORAGE_KEYS.build),
      createEmptyBuildSlots()
    ),
    savedBuilds: safeParse<SavedBuild[]>(
      localStorage.getItem(STORAGE_KEYS.savedBuilds),
      []
    ),
    profile: safeParse<UserProfile>(
      localStorage.getItem(STORAGE_KEYS.profile),
      DEFAULT_PROFILE
    ),
    orders: safeParse<Order[]>(localStorage.getItem(STORAGE_KEYS.orders), []),
  };
  return clientState;
}

function updateClientState(updater: (prev: PersistedState) => PersistedState) {
  const prev = readInitialClientState();
  const next = updater(prev);
  clientState = next;

  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEYS.theme, next.theme);
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(next.cart));
    localStorage.setItem(STORAGE_KEYS.build, JSON.stringify(next.activeBuild));
    localStorage.setItem(STORAGE_KEYS.savedBuilds, JSON.stringify(next.savedBuilds));
    localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(next.profile));
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(next.orders));
    document.documentElement.classList.toggle('dark', next.theme === 'dark');
  }

  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    readInitialClientState,
    () => SERVER_SNAPSHOT
  );
  const hydrated = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const toggleTheme = useCallback(() => {
    updateClientState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }));
  }, []);

  const addToCart = useCallback(
    (productId: string, offerId?: string, quantity = 1) => {
      const product = PRODUCTS_BY_ID[productId];
      if (!product) return;
      const offer =
        (offerId ? product.offers.find((o) => o.offerId === offerId) : undefined) ??
        getBestOffer(product);
      if (!offer) return;

      updateClientState((prev) => {
        const existing = prev.cart.find((i) => i.offerId === offer.offerId);
        const nextCart = existing
          ? prev.cart.map((i) =>
              i.offerId === offer.offerId
                ? { ...i, quantity: Math.min(i.quantity + quantity, offer.inStock) }
                : i
            )
          : [
              ...prev.cart,
              {
                productId: product.id,
                offerId: offer.offerId,
                vendorId: offer.vendorId,
                quantity: Math.min(quantity, Math.max(1, offer.inStock)),
              },
            ];
        return { ...prev, cart: nextCart };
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

      updateClientState((prev) => {
        const nextCart = [...prev.cart];
        for (const entry of entries) {
          const product = PRODUCTS_BY_ID[entry.productId];
          if (!product) continue;
          const offer =
            product.offers.find((o) => o.offerId === entry.offerId) ??
            getBestOffer(product);
          const idx = nextCart.findIndex((i) => i.offerId === offer.offerId);
          if (idx >= 0) {
            nextCart[idx] = {
              ...nextCart[idx],
              quantity: Math.min(nextCart[idx].quantity + 1, offer.inStock),
            };
          } else {
            nextCart.push({
              productId: product.id,
              offerId: offer.offerId,
              vendorId: offer.vendorId,
              quantity: 1,
            });
          }
        }
        return { ...prev, cart: nextCart };
      });
      showToast(`В корзину добавлено комплектующих: ${entries.length}`);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback((offerId: string, quantity: number) => {
    updateClientState((prev) => ({
      ...prev,
      cart:
        quantity <= 0
          ? prev.cart.filter((i) => i.offerId !== offerId)
          : prev.cart.map((i) => (i.offerId === offerId ? { ...i, quantity } : i)),
    }));
  }, []);

  const removeFromCart = useCallback((offerId: string) => {
    updateClientState((prev) => ({
      ...prev,
      cart: prev.cart.filter((i) => i.offerId !== offerId),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateClientState((prev) => ({ ...prev, cart: [] }));
  }, []);

  const setBuildSlot = useCallback(
    (
      category: ComponentCategory,
      selection: { productId: string; offerId: string } | null
    ) => {
      updateClientState((prev) => ({
        ...prev,
        activeBuild: {
          ...prev.activeBuild,
          [category]: selection,
        },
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
      updateClientState((prev) => ({ ...prev, activeBuild: slots }));
      showToast('Конфигурация загружена в сборщик');
    },
    [showToast]
  );

  const clearBuild = useCallback(() => {
    updateClientState((prev) => ({
      ...prev,
      activeBuild: createEmptyBuildSlots(),
    }));
    showToast('Сборка очищена');
  }, [showToast]);

  const saveCurrentBuild = useCallback(
    (name: string, goal: string, aiSummary?: string): SavedBuild => {
      const current = readInitialClientState();
      const newBuild: SavedBuild = {
        id: `bld-${Date.now()}`,
        name: name.trim() || 'Моя сборка ПК',
        goal: goal.trim() || 'Универсальная',
        createdAt: new Date().toISOString(),
        slots: current.activeBuild,
        aiSummary,
      };
      updateClientState((prev) => ({
        ...prev,
        savedBuilds: [newBuild, ...prev.savedBuilds],
      }));
      showToast(`Сборка «${newBuild.name}» сохранена в профиль`);
      return newBuild;
    },
    [showToast]
  );

  const deleteSavedBuild = useCallback((id: string) => {
    updateClientState((prev) => ({
      ...prev,
      savedBuilds: prev.savedBuilds.filter((b) => b.id !== id),
    }));
  }, []);

  const updateProfile = useCallback(
    (next: UserProfile) => {
      updateClientState((prev) => ({ ...prev, profile: next }));
      showToast('Данные профиля обновлены');
    },
    [showToast]
  );

  const addOrder = useCallback((order: Order) => {
    updateClientState((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
    }));
  }, []);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const buildCount = useMemo(
    () => Object.values(state.activeBuild).filter(Boolean).length,
    [state.activeBuild]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      hydrated,
      theme: state.theme,
      toggleTheme,
      cart: state.cart,
      cartCount,
      addToCart,
      addBuildToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      activeBuild: state.activeBuild,
      buildCount,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      savedBuilds: state.savedBuilds,
      saveCurrentBuild,
      deleteSavedBuild,
      profile: state.profile,
      updateProfile,
      orders: state.orders,
      addOrder,
      toast,
      dismissToast: () => setToast(null),
    }),
    [
      hydrated,
      state,
      toggleTheme,
      cartCount,
      addToCart,
      addBuildToCart,
      updateCartQuantity,
      removeFromCart,
      clearCart,
      buildCount,
      setBuildSlot,
      loadBuildSlots,
      clearBuild,
      saveCurrentBuild,
      deleteSavedBuild,
      updateProfile,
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
