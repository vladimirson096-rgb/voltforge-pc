import { NextRequest, NextResponse } from 'next/server';
import { PRODUCTS_BY_ID } from '@/data/catalog';
import { VENDORS_MAP } from '@/data/vendors';
import { Order, OrderItem, UserProfile } from '@/types/marketplace';

interface OrderRequestItem {
  productId: string;
  offerId: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as {
      items?: OrderRequestItem[];
      customer?: UserProfile;
      deliveryMethod?: 'courier' | 'pickup';
    };

    if (!Array.isArray(body.items) || body.items.length === 0) {
      return NextResponse.json(
        { error: 'Корзина пуста. Добавьте хотя бы один товар.' },
        { status: 400 }
      );
    }

    const customer = body.customer;
    if (!customer?.name?.trim() || !customer?.email?.trim() || !customer?.phone?.trim()) {
      return NextResponse.json(
        { error: 'Заполните имя, email и телефон получателя.' },
        { status: 400 }
      );
    }

    const verifiedItems: OrderItem[] = [];
    let totalPrice = 0;

    for (const rawItem of body.items) {
      const product = PRODUCTS_BY_ID[rawItem.productId];
      if (!product) {
        return NextResponse.json(
          { error: `Товар ${rawItem.productId} не найден в каталоге.` },
          { status: 400 }
        );
      }

      const offer = product.offers.find((o) => o.offerId === rawItem.offerId);
      if (!offer || offer.inStock <= 0) {
        return NextResponse.json(
          { error: `Предложение ${rawItem.offerId} для ${product.name} недоступно.` },
          { status: 400 }
        );
      }

      const qty = Math.max(1, Math.min(Math.floor(rawItem.quantity || 1), offer.inStock));
      const vendor = VENDORS_MAP[offer.vendorId];
      totalPrice += offer.price * qty;

      verifiedItems.push({
        productId: product.id,
        productName: product.name,
        category: product.category,
        offerId: offer.offerId,
        vendorId: offer.vendorId,
        vendorName: vendor?.name ?? 'Продавец',
        unitPrice: offer.price,
        quantity: qty,
      });
    }

    const now = new Date();
    const dateStamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}${String(now.getDate()).padStart(2, '0')}`;
    const randCode = Math.floor(1000 + Math.random() * 9000);

    const order: Order = {
      id: `VF-${dateStamp}-${randCode}`,
      createdAt: now.toISOString(),
      status: 'confirmed',
      items: verifiedItems,
      totalPrice,
      customer: {
        name: customer.name.trim(),
        email: customer.email.trim(),
        phone: customer.phone.trim(),
        city: customer.city?.trim() || 'Москва',
      },
      deliveryMethod: body.deliveryMethod === 'pickup' ? 'pickup' : 'courier',
    };

    return NextResponse.json({ order }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: 'Некорректный формат запроса оформления заказа.' },
      { status: 400 }
    );
  }
}
