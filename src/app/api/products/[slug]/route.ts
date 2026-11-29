import { NextResponse } from 'next/server';
import { PRODUCTS_BY_SLUG } from '@/data/catalog';
import { VENDORS_MAP } from '@/data/vendors';

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const product = PRODUCTS_BY_SLUG[slug];
  if (!product) {
    return NextResponse.json({ error: 'Товар не найден' }, { status: 404 });
  }

  return NextResponse.json({
    product,
    vendors: VENDORS_MAP,
  });
}
