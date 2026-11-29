import { NextRequest, NextResponse } from 'next/server';
import { analyzeBuildWithGemini } from '@/lib/gemini-configurator';
import { BuildSlots } from '@/types/marketplace';

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as { slots?: BuildSlots };
    if (!body.slots) {
      return NextResponse.json(
        { error: 'Не переданы слоты сборки.' },
        { status: 400 }
      );
    }

    const result = await analyzeBuildWithGemini(body.slots);
    return NextResponse.json(result);
  } catch (error) {
    const err = error as Error & { code?: string };
    const status = err.code === 'MISSING_API_KEY' ? 503 : 500;
    return NextResponse.json(
      {
        error: err.message || 'Ошибка AI-анализа сборки.',
        code: err.code ?? 'AI_ERROR',
      },
      { status }
    );
  }
}
