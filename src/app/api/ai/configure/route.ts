import { NextRequest, NextResponse } from 'next/server';
import { generateBuildWithGemini } from '@/lib/gemini-configurator';
import { UseCaseType } from '@/types/marketplace';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      budget?: number;
      useCase?: UseCaseType;
      preferences?: string;
    };

    const budget = Number(body.budget ?? 150000);
    if (Number.isNaN(budget) || budget < 40000 || budget > 1000000) {
      return NextResponse.json(
        { error: 'Укажите бюджет от 40 000 до 1 000 000 ₽.' },
        { status: 400 }
      );
    }

    const useCase: UseCaseType = body.useCase ?? 'gaming_1440p';
    const result = await generateBuildWithGemini({
      budget,
      useCase,
      preferences: body.preferences,
    });

    return NextResponse.json(result);
  } catch (error) {
    const err = error as Error & { code?: string };
    const status = err.code === 'MISSING_API_KEY' ? 503 : 500;
    return NextResponse.json(
      {
        error: err.message || 'Ошибка при обращении к Gemini 3.1 Flash Lite.',
        code: err.code ?? 'AI_ERROR',
      },
      { status }
    );
  }
}
