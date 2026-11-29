import { NextRequest, NextResponse } from 'next/server';
import { queryCatalog } from '@/lib/catalog-helpers';
import { ComponentCategory } from '@/types/marketplace';

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? undefined;
  const category = (searchParams.get('category') ?? undefined) as
    | ComponentCategory
    | undefined;
  const brand = searchParams.get('brand') ?? undefined;
  const socket = searchParams.get('socket') ?? undefined;
  const memoryType = searchParams.get('memoryType') ?? undefined;
  const vendorId = searchParams.get('vendorId') ?? undefined;
  const inStock = searchParams.get('inStock') === 'true';
  const minPriceRaw = searchParams.get('minPrice');
  const maxPriceRaw = searchParams.get('maxPrice');
  const sort = (searchParams.get('sort') ?? 'popular') as
    | 'popular'
    | 'price_asc'
    | 'price_desc'
    | 'rating';

  const result = queryCatalog({
    q,
    category,
    brand,
    socket,
    memoryType,
    vendorId,
    inStock,
    minPrice: minPriceRaw ? Number(minPriceRaw) : undefined,
    maxPrice: maxPriceRaw ? Number(maxPriceRaw) : undefined,
    sort,
  });

  return NextResponse.json(result);
}
