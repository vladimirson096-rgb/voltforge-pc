import Link from 'next/link';
import { ShieldCheck, Sparkles, Store } from 'lucide-react';

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <div className="font-display text-base font-bold text-[var(--text-primary)]">
            VoltForge<span className="text-[var(--accent-primary)]">.PC</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            Маркетплейс компьютерных комплектующих от проверенных продавцов с AI-подбором ПК.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)]">
          <span className="inline-flex items-center gap-1.5">
            <Store className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            5 проверенных продавцов
          </span>
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
            Проверка совместимости 8 слотов
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent-lime)]" />
            Powered by Gemini 3.1 Flash Lite
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-[var(--text-secondary)]">
          <Link href="/" className="hover:text-[var(--accent-primary)]">
            Каталог
          </Link>
          <Link href="/configurator" className="hover:text-[var(--accent-primary)]">
            AI-Конфигуратор
          </Link>
          <Link href="/cart" className="hover:text-[var(--accent-primary)]">
            Корзина
          </Link>
          <Link href="/profile" className="hover:text-[var(--accent-primary)]">
            Профиль
          </Link>
        </div>
      </div>
    </footer>
  );
}
