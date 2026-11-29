import { GoogleGenAI, Type } from '@google/genai';
import { CATALOG_PRODUCTS, PRODUCTS_BY_ID } from '@/data/catalog';
import { getBestOffer, calculateBuildTotal } from '@/lib/catalog-helpers';
import { checkBuildCompatibility, createEmptyBuildSlots } from '@/lib/compatibility';
import {
  AiConfigureResponse,
  BuildSlots,
  CATEGORY_ORDER,
  ComponentCategory,
  UseCaseType,
} from '@/types/marketplace';

export const GEMINI_MODEL = 'gemini-3.1-flash-lite';

const USE_CASE_LABELS: Record<UseCaseType, string> = {
  gaming_1080p: 'Игры в 1080p (высокий FPS)',
  gaming_1440p: 'Игры в 1440p Ultra',
  gaming_4k: 'Игры в 4K Ultra с трассировкой лучей',
  creator_3d: 'Видеомонтаж 4K и 3D-рендеринг',
  ai_ml: 'Локальный ИИ, нейросети и ML-разработка',
  workstation: 'Тихая рабочая станция и разработка',
};

function buildCatalogPromptContext(): string {
  return CATALOG_PRODUCTS.map((p) => {
    const best = getBestOffer(p);
    return `${p.id} | cat=${p.category} | ${p.name} | price=${best.price} | specs=${JSON.stringify(
      p.specs
    )}`;
  }).join('\n');
}

function getClient(apiKey: string) {
  return new GoogleGenAI({ apiKey });
}

export async function generateBuildWithGemini(params: {
  budget: number;
  useCase: UseCaseType;
  preferences?: string;
}): Promise<AiConfigureResponse> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'Переменная окружения GEMINI_API_KEY не настроена. Добавьте ключ Google Gemini API для запуска подбора на базе gemini-3.1-flash-lite.'
    );
    (err as Error & { code?: string }).code = 'MISSING_API_KEY';
    throw err;
  }

  const ai = getClient(apiKey);
  const catalogContext = buildCatalogPromptContext();
  const goalLabel = USE_CASE_LABELS[params.useCase] ?? params.useCase;

  const prompt = `Ты — ведущий инженер-сборщик ПК маркетплейса VoltForge.PC.
Подбери строго совместимую конфигурацию ПК из 8 слотов (cpu, motherboard, ram, gpu, ssd, psu, case, cooling), используя ТОЛЬКО реальные productId из каталога ниже.

Требования пользователя:
- Бюджет: ~${params.budget} ₽ (старайся уложиться в бюджет или максимально близко к нему)
- Сценарий: ${goalLabel}
- Пожелания: ${params.preferences?.trim() || 'Сбалансированная надёжная сборка'}

Правила совместимости (строго обязательно):
1. cpu.specs.socket === motherboard.specs.socket
2. motherboard.specs.memoryType === ram.specs.memoryType
3. case.specs.supportedFormFactors содержит motherboard.specs.formFactor
4. gpu.specs.lengthMm <= case.specs.maxGpuLengthMm
5. cooling.specs.supportedSockets содержит cpu.specs.socket и cooling.specs.coolerHeightMm <= case.specs.maxCoolerHeightMm
6. psu.specs.wattage >= (cpu.tdpWatts + gpu.tdpWatts + 90) * 1.35

Каталог (id | категория | название | мин.цена | характеристики):
${catalogContext}

Ответь строго валидным JSON на русском языке.`;

  const slotSchema = {
    type: Type.OBJECT,
    properties: {
      productId: { type: Type.STRING },
      reason: { type: Type.STRING },
    },
    required: ['productId', 'reason'],
  };

  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: prompt,
    config: {
      temperature: 0.2,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          estimatedPerformance: { type: Type.STRING },
          slots: {
            type: Type.OBJECT,
            properties: {
              cpu: slotSchema,
              motherboard: slotSchema,
              ram: slotSchema,
              gpu: slotSchema,
              ssd: slotSchema,
              psu: slotSchema,
              case: slotSchema,
              cooling: slotSchema,
            },
            required: CATEGORY_ORDER,
          },
        },
        required: ['summary', 'estimatedPerformance', 'slots'],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('Gemini 3.1 Flash Lite вернул пустой ответ.');
  }

  const parsed = JSON.parse(text) as {
    summary: string;
    estimatedPerformance: string;
    slots: Record<ComponentCategory, { productId: string; reason: string }>;
  };

  const normalizedBuild: BuildSlots = createEmptyBuildSlots();
  const reasons: Partial<Record<ComponentCategory, string>> = {};

  for (const cat of CATEGORY_ORDER) {
    const candidate = parsed.slots?.[cat];
    const product = candidate ? PRODUCTS_BY_ID[candidate.productId] : undefined;
    if (product && product.category === cat) {
      const best = getBestOffer(product);
      normalizedBuild[cat] = { productId: product.id, offerId: best.offerId };
      reasons[cat] = candidate.reason;
    } else {
      // Fallback to first valid catalog item in category if model returned an unknown ID
      const fallback = CATALOG_PRODUCTS.find((p) => p.category === cat);
      if (fallback) {
        const best = getBestOffer(fallback);
        normalizedBuild[cat] = { productId: fallback.id, offerId: best.offerId };
        reasons[cat] = 'Подобрано автоматически из каталога';
      }
    }
  }

  const compatibility = checkBuildCompatibility(normalizedBuild);
  const totalPrice = calculateBuildTotal(normalizedBuild);

  const responseSlots = {} as AiConfigureResponse['slots'];
  for (const cat of CATEGORY_ORDER) {
    const entry = normalizedBuild[cat];
    responseSlots[cat] = entry
      ? {
          productId: entry.productId,
          offerId: entry.offerId,
          reason: reasons[cat] ?? 'Оптимальный выбор в слот',
        }
      : null;
  }

  return {
    model: GEMINI_MODEL,
    summary: parsed.summary,
    estimatedPerformance: parsed.estimatedPerformance,
    slots: responseSlots,
    compatibility,
    totalPrice,
  };
}

export async function analyzeBuildWithGemini(slots: BuildSlots): Promise<{
  model: string;
  verdict: string;
  bottleneck: string;
  upgradeTip: string;
}> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const err = new Error(
      'Переменная окружения GEMINI_API_KEY не настроена для AI-анализа сборки.'
    );
    (err as Error & { code?: string }).code = 'MISSING_API_KEY';
    throw err;
  }

  const compatibility = checkBuildCompatibility(slots);
  const selectedParts = CATEGORY_ORDER.map((cat) => {
    const entry = slots[cat];
    const product = entry ? PRODUCTS_BY_ID[entry.productId] : undefined;
    return `${cat}: ${product ? `${product.name} (${JSON.stringify(product.specs)})` : 'не выбрано'}`;
  }).join('\n');

  const ai = getClient(apiKey);
  const response = await ai.models.generateContent({
    model: GEMINI_MODEL,
    contents: `Проанализируй текущую сборку ПК:
${selectedParts}
Отчёт совместимости: compatible=${compatibility.compatible}, TDP=${compatibility.estimatedTdpWatts}W, PSU=${compatibility.psuWattage ?? 'нет'}W.
Дай краткий профессиональный вердикт на русском: баланс CPU/GPU, есть ли узкое место (bottleneck) и что можно улучшить.`,
    config: {
      temperature: 0.3,
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          verdict: { type: Type.STRING },
          bottleneck: { type: Type.STRING },
          upgradeTip: { type: Type.STRING },
        },
        required: ['verdict', 'bottleneck', 'upgradeTip'],
      },
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error('Пустой ответ от Gemini 3.1 Flash Lite.');
  }
  const parsed = JSON.parse(text) as {
    verdict: string;
    bottleneck: string;
    upgradeTip: string;
  };

  return {
    model: GEMINI_MODEL,
    ...parsed,
  };
}
