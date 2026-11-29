import { notFound } from 'next/navigation';
import { PRODUCTS_BY_SLUG } from '@/data/catalog';
import { ProductDetailView } from '@/components/ProductDetailView';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = PRODUCTS_BY_SLUG[slug];
  if (!product) {
    notFound();
  }
  return <ProductDetailView product={product} />;
}
