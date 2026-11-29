'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  BookmarkPlus,
  CheckCircle2,
  Cpu,
  Plus,
  ShoppingCart,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import {
  AiConfigureResponse,
  BuildSlots,
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  ComponentCategory,
  UseCaseType,
} from '@/types/marketplace';
import { CATALOG_PRODUCTS, PRODUCTS_BY_ID } from '@/data/catalog';
import { VENDORS_MAP } from '@/data/vendors';
import { calculateBuildTotal, getBestOffer } from '@/lib/catalog-helpers';
import {
  checkBuildCompatibility,
  getSlotCompatibilityIssues,
} from '@/lib/compatibility';
import { formatPrice } from '@/lib/format';
import { useStore } from '@/context/StoreContext';
import { ComponentArtwork } from './ComponentArtwork';

const USE_CASES: Array<{ value: UseCaseType; label: string }> = [
  { value: 'gaming_1080p', label: 'Игры 1080p' },
  { value: 'gaming_1440p', label: 'Игры 1440p Ultra' },
  { value: 'gaming_4k', label: 'Игры 4K + RT' },
  { value: 'creator_3d', label: 'Монтаж / 3D' },
  { value: 'ai_ml', label: 'Локальный ИИ / ML' },
  { value: 'workstation', label: 'Рабочая станция' },
];

export function ConfiguratorView() {
  const {
    activeBuild,
    setBuildSlot,
    loadBuildSlots,
    clearBuild,
    saveCurrentBuild,
    addBuildToCart,
  } = useStore();

  const [budget, setBudget] = useState(160000);
  const [useCase, setUseCase] = useState<UseCaseType>('gaming_1440p');
  const [preferences, setPreferences] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [aiPerformance, setAiPerformance] = useState<string | null>(null);
  const [slotReasons, setSlotReasons] = useState<
    Partial<Record<ComponentCategory, string>>
  >({});

  const [analyzeLoading, setAnalyzeLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    verdict: string;
    bottleneck: string;
    upgradeTip: string;
  } | null>(null);

  const [pickerCategory, setPickerCategory] = useState<ComponentCategory | null>(
    null
  );
  const [buildName, setBuildName] = useState('');

  const compatibility = useMemo(
    () => checkBuildCompatibility(activeBuild),
    [activeBuild]
  );
  const totalPrice = useMemo(
    () => calculateBuildTotal(activeBuild),
    [activeBuild]
  );
  const selectedCount = useMemo(
    () => Object.values(activeBuild).filter(Boolean).length,
    [activeBuild]
  );

  const handleAiGenerate = async () => {
    setAiLoading(true);
    setAiError(null);
    setAnalysisResult(null);

    try {
      const res = await fetch('/api/ai/configure', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ budget, useCase, preferences }),
      });

      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Не удалось выполнить AI-подбор.');
        return;
      }

      const payload = data as AiConfigureResponse;
      const nextSlots = { ...activeBuild };
      const nextReasons: Partial<Record<ComponentCategory, string>> = {};

      for (const cat of CATEGORY_ORDER) {
        const entry = payload.slots[cat];
        if (entry) {
          nextSlots[cat] = {
            productId: entry.productId,
            offerId: entry.offerId,
          };
          nextReasons[cat] = entry.reason;
        }
      }

      loadBuildSlots(nextSlots);
      setSlotReasons(nextReasons);
      setAiSummary(payload.summary);
      setAiPerformance(payload.estimatedPerformance);
    } catch {
      setAiError('Сетевая ошибка при обращении к AI-конфигуратору.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleAiAnalyze = async () => {
    setAnalyzeLoading(true);
    setAiError(null);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slots: activeBuild }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAiError(data.error || 'Ошибка AI-анализа сборки.');
        return;
      }
      setAnalysisResult({
        verdict: data.verdict,
        bottleneck: data.bottleneck,
        upgradeTip: data.upgradeTip,
      });
    } catch {
      setAiError('Сетевая ошибка при анализе сборки.');
    } finally {
      setAnalyzeLoading(false);
    }
  };

  const pickerProducts = useMemo(() => {
    if (!pickerCategory) return [];
    return CATALOG_PRODUCTS.filter((p) => p.category === pickerCategory).map(
      (product) => {
        const best = getBestOffer(product);
        const testSlots: BuildSlots = {
          ...activeBuild,
          [pickerCategory]: { productId: product.id, offerId: best.offerId },
        };
        const report = checkBuildCompatibility(testSlots);
        return {
          product,
          bestOffer: best,
          compatible: report.compatible,
          issues: report.issues.filter((i) =>
            i.categories.includes(pickerCategory)
          ),
        };
      }
    );
  }, [pickerCategory, activeBuild]);

  const psuLoadPercent =
    compatibility.psuWattage && compatibility.estimatedTdpWatts > 0
      ? Math.min(
          100,
          Math.round(
            (compatibility.estimatedTdpWatts / compatibility.psuWattage) * 100
          )
        )
      : 0;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-primary)]">
            <Sparkles className="h-3 w-3" />
            Gemini 3.1 Flash Lite · Проверка совместимости
          </div>
          <h1 className="mt-1.5 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            AI-Конфигуратор ПК
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={clearBuild}
            disabled={selectedCount === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] hover:text-red-500 disabled:opacity-40"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Очистить ({selectedCount}/8)
          </button>
          <Link
            href="/"
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
          >
            В каталог
          </Link>
        </div>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_410px]">
        {/* Left: 8 Component Slots */}
        <div className="space-y-3" data-testid="configurator-slots">
          {CATEGORY_ORDER.map((category) => {
            const entry = activeBuild[category];
            const product = entry ? PRODUCTS_BY_ID[entry.productId] : undefined;
            const offer =
              product && entry
                ? product.offers.find((o) => o.offerId === entry.offerId) ??
                  getBestOffer(product)
                : undefined;
            const slotIssues = getSlotCompatibilityIssues(activeBuild, category);
            const hasError = slotIssues.some((i) => i.severity === 'error');
            const reason = slotReasons[category];

            return (
              <div
                key={category}
                data-testid={`slot-${category}`}
                className={`cyber-card rounded-2xl p-4 ${
                  hasError ? 'border-red-500/70' : ''
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    {product ? (
                      <ComponentArtwork
                        category={category}
                        accent={product.imageAccent}
                        size="sm"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-subtle)] text-[var(--text-muted)]">
                        <Cpu className="h-6 w-6" />
                      </div>
                    )}

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)]">
                          {CATEGORY_LABELS[category]}
                        </span>
                        {product && !hasError && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--accent-primary)]">
                            <CheckCircle2 className="h-3 w-3" />
                            Совместимо
                          </span>
                        )}
                        {hasError && (
                          <span className="inline-flex items-center gap-1 rounded-md bg-red-500/15 px-2 py-0.5 text-[10px] font-semibold text-red-500">
                            <AlertTriangle className="h-3 w-3" />
                            Конфликт
                          </span>
                        )}
                      </div>

                      {product && offer ? (
                        <>
                          <Link
                            href={`/product/${product.slug}`}
                            className="mt-0.5 block font-display text-base font-bold text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
                          >
                            {product.name}
                          </Link>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {product.specs.highlights.slice(0, 3).map((h) => (
                              <span
                                key={h}
                                className="rounded-md bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                          {reason && (
                            <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                              <span className="font-semibold text-[var(--accent-primary)]">
                                AI:
                              </span>{' '}
                              {reason}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="mt-1 text-sm text-[var(--text-muted)]">
                          Компонент не выбран — выберите вручную или запустите AI-подбор
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col items-stretch gap-2 sm:items-end">
                    {product && offer ? (
                      <>
                        <div className="font-display text-lg font-bold text-[var(--text-primary)] tabular-nums sm:text-right">
                          {formatPrice(offer.price)}
                        </div>
                        <select
                          aria-label={`Продавец для ${product.name}`}
                          value={offer.offerId}
                          onChange={(e) =>
                            setBuildSlot(category, {
                              productId: product.id,
                              offerId: e.target.value,
                            })
                          }
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                        >
                          {product.offers.map((o) => (
                            <option key={o.offerId} value={o.offerId}>
                              {VENDORS_MAP[o.vendorId]?.name} — {formatPrice(o.price)}
                            </option>
                          ))}
                        </select>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setPickerCategory(category)}
                            className="rounded-lg border border-[var(--border-subtle)] px-2.5 py-1 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)]"
                          >
                            Заменить
                          </button>
                          <button
                            type="button"
                            onClick={() => setBuildSlot(category, null)}
                            aria-label={`Убрать ${CATEGORY_LABELS[category]}`}
                            className="rounded-lg border border-[var(--border-subtle)] p-1 text-[var(--text-muted)] hover:text-red-500"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPickerCategory(category)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-white transition-colors"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Выбрать
                      </button>
                    )}
                  </div>
                </div>

                {slotIssues.length > 0 && (
                  <div className="mt-3 space-y-1 border-t border-[var(--border-subtle)] pt-2.5">
                    {slotIssues.map((issue) => (
                      <div
                        key={issue.id}
                        className={`text-xs ${
                          issue.severity === 'error'
                            ? 'text-red-500'
                            : 'text-amber-500'
                        }`}
                      >
                        <strong>{issue.title}:</strong> {issue.detail}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Right: Sticky Summary + Gemini 3.1 Flash Lite Panel */}
        <aside className="space-y-4 lg:sticky lg:top-20 lg:h-fit">
          {/* AI Prompt Card */}
          <div className="cyber-glass rounded-2xl p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-[var(--text-primary)]">
                <Sparkles className="h-4.5 w-4.5 text-[var(--accent-primary)]" />
                AI-подбор сборки
              </h2>
              <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                gemini-3.1-flash-lite
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-[var(--text-secondary)]">
                    Бюджет сборки
                  </span>
                  <span className="font-display text-sm font-bold text-[var(--text-primary)] tabular-nums">
                    {formatPrice(budget)}
                  </span>
                </div>
                <input
                  type="range"
                  min={70000}
                  max={350000}
                  step={5000}
                  value={budget}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  aria-label="Бюджет сборки"
                  className="w-full accent-[var(--accent-primary)]"
                />
                <div className="mt-1.5 flex gap-1.5">
                  {[85000, 140000, 200000, 280000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBudget(preset)}
                      className={`flex-1 rounded-lg py-1 text-[11px] font-medium tabular-nums ${
                        budget === preset
                          ? 'bg-[var(--accent-primary)] text-white'
                          : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {Math.round(preset / 1000)}к
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]">
                  Задача ПК
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  {USE_CASES.map((u) => (
                    <button
                      key={u.value}
                      type="button"
                      onClick={() => setUseCase(u.value)}
                      className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                        useCase === u.value
                          ? 'border-[var(--accent-primary)] bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {u.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="ai-preferences"
                  className="mb-1 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Пожелания (необязательно)
                </label>
                <textarea
                  id="ai-preferences"
                  rows={2}
                  value={preferences}
                  onChange={(e) => setPreferences(e.target.value)}
                  placeholder="Например: тихий ПК на AMD AM5, 32 ГБ DDR5, NVIDIA..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] outline-none focus:border-[var(--accent-primary)]"
                />
              </div>

              <button
                type="button"
                onClick={handleAiGenerate}
                disabled={aiLoading}
                data-testid="ai-generate-btn"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--accent-primary-hover)] disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                {aiLoading ? 'Подбираем сборку...' : 'Подобрать с Gemini 3.1'}
              </button>

              {aiError && (
                <div
                  role="alert"
                  className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300"
                >
                  {aiError}
                </div>
              )}

              {aiSummary && (
                <div
                  data-testid="ai-build-summary"
                  className="rounded-xl border border-[var(--accent-soft-border)] bg-[var(--accent-soft)] p-3 text-xs text-[var(--text-primary)]"
                >
                  {aiPerformance && (
                    <div className="mb-1 font-display font-bold text-[var(--accent-primary)]">
                      {aiPerformance}
                    </div>
                  )}
                  <p className="leading-relaxed">{aiSummary}</p>
                </div>
              )}
            </div>
          </div>

          {/* Power & Compatibility Telemetry */}
          <div className="cyber-card rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[var(--text-primary)]">
                <Zap className="h-4 w-4 text-[var(--accent-primary)]" />
                Питание и совместимость
              </h3>
              <span
                data-testid="compatibility-badge"
                className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                  compatibility.compatible
                    ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                    : 'bg-red-500/15 text-red-500'
                }`}
              >
                {compatibility.compatible ? 'Совместимо' : 'Есть ошибки'}
              </span>
            </div>

            <div className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Расчётный TDP:</span>
                <span className="font-bold text-[var(--text-primary)] tabular-nums">
                  {compatibility.estimatedTdpWatts} Вт
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--text-secondary)]">Рекомендуемый БП:</span>
                <span className="font-bold text-[var(--text-primary)] tabular-nums">
                  {compatibility.recommendedPsuWatts > 0
                    ? `от ${compatibility.recommendedPsuWatts} Вт`
                    : '—'}
                </span>
              </div>
              {compatibility.psuWattage && (
                <div>
                  <div className="mb-1 flex justify-between">
                    <span className="text-[var(--text-secondary)]">
                      Нагрузка на БП ({compatibility.psuWattage} Вт):
                    </span>
                    <span className="font-bold tabular-nums">{psuLoadPercent}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                    <div
                      className={`h-full rounded-full transition-all ${
                        psuLoadPercent > 90
                          ? 'bg-red-500'
                          : psuLoadPercent > 75
                          ? 'bg-amber-500'
                          : 'bg-[var(--accent-primary)]'
                      }`}
                      style={{ width: `${psuLoadPercent}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {selectedCount >= 2 && (
              <button
                type="button"
                onClick={handleAiAnalyze}
                disabled={analyzeLoading}
                className="mt-3 w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] disabled:opacity-50"
              >
                {analyzeLoading
                  ? 'Анализируем баланс...'
                  : 'AI-анализ баланса сборки'}
              </button>
            )}

            {analysisResult && (
              <div className="mt-3 space-y-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)] p-3 text-xs">
                <div>
                  <strong>Вердикт:</strong> {analysisResult.verdict}
                </div>
                <div>
                  <strong>Баланс:</strong> {analysisResult.bottleneck}
                </div>
                <div>
                  <strong>Совет:</strong> {analysisResult.upgradeTip}
                </div>
              </div>
            )}

            {/* Total & Save/Cart Actions */}
            <div className="mt-4 border-t border-[var(--border-subtle)] pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-[var(--text-secondary)]">
                  Итого ({selectedCount}/8 компл.):
                </span>
                <span
                  data-testid="configurator-total"
                  className="font-display text-2xl font-bold text-[var(--text-primary)] tabular-nums"
                >
                  {formatPrice(totalPrice)}
                </span>
              </div>

              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={buildName}
                  onChange={(e) => setBuildName(e.target.value)}
                  placeholder="Название сборки..."
                  className="min-w-0 flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs text-[var(--text-primary)] outline-none focus:border-[var(--accent-primary)]"
                />
                <button
                  type="button"
                  disabled={selectedCount === 0}
                  onClick={() => {
                    saveCurrentBuild(
                      buildName || `Сборка (${USE_CASES.find((u) => u.value === useCase)?.label})`,
                      USE_CASES.find((u) => u.value === useCase)?.label ?? 'ПК',
                      aiSummary ?? undefined
                    );
                    setBuildName('');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] disabled:opacity-40"
                >
                  <BookmarkPlus className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  Сохранить
                </button>
              </div>

              <button
                type="button"
                disabled={selectedCount === 0}
                onClick={() => addBuildToCart(activeBuild)}
                data-testid="add-build-to-cart"
                className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--accent-primary)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-primary-hover)] disabled:opacity-40"
              >
                <ShoppingCart className="h-4 w-4" />
                Добавить всю сборку в корзину
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Component Picker Modal */}
      {pickerCategory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setPickerCategory(null)}
          />
          <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                Выбор компонента: {CATEGORY_LABELS[pickerCategory]}
              </h2>
              <button
                type="button"
                onClick={() => setPickerCategory(null)}
                aria-label="Закрыть выбор компонента"
                className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2.5">
              {pickerProducts.map(({ product, bestOffer, compatible, issues }) => (
                <div
                  key={product.id}
                  data-testid={`picker-item-${product.id}`}
                  className="flex flex-col gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {product.name}
                      </span>
                      <span
                        className={`rounded-md px-2 py-0.5 text-[10px] font-semibold ${
                          compatible
                            ? 'bg-[var(--accent-soft)] text-[var(--accent-primary)]'
                            : 'bg-red-500/15 text-red-500'
                        }`}
                      >
                        {compatible ? 'Совместимо' : 'Конфликт'}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap gap-1.5">
                      {product.specs.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 text-[11px] text-[var(--text-secondary)]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                    {issues.length > 0 && (
                      <p className="mt-1 text-xs text-red-500">
                        {issues[0].detail}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <div className="text-right">
                      <div className="font-display text-base font-bold text-[var(--text-primary)] tabular-nums">
                        {formatPrice(bestOffer.price)}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {VENDORS_MAP[bestOffer.vendorId]?.name}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBuildSlot(pickerCategory, {
                          productId: product.id,
                          offerId: bestOffer.offerId,
                        });
                        setPickerCategory(null);
                      }}
                      className="rounded-xl bg-[var(--accent-primary)] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[var(--accent-primary-hover)]"
                    >
                      Выбрать
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
