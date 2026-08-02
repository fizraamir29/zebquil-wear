import { NextResponse } from 'next/server';
import { getOrdersStore, addOrderStore } from '@/lib/data';
import { sendOrderNotificationEmail } from '@/lib/email';

export async function GET() {
  const orders = getOrdersStore();
  return NextResponse.json({ success: true, count: orders.length, orders });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.customerName || !body.customerPhone || !body.city || !body.items || body.items.length === 0) {
      return NextResponse.json({ success: false, message: 'Please fill in all required delivery details and select items.' }, { status: 400 });
    }

    const newOrder = addOrderStore({
      customerName: body.customerName,
      customerEmail: body.customerEmail || 'customer@zebquilwear.com',
      customerPhone: body.customerPhone,
      city: body.city,
      address: body.address || '',
      items: body.items,
      subtotal: body.subtotal,
      shipping: body.shipping || 0,
      total: body.total,
      paymentMethod: body.paymentMethod || 'Cash on Delivery',
      status: 'Pending',
    });

    // Send email notification trigger
    await sendOrderNotificationEmail(newOrder);

    return NextResponse.json({
      success: true,
      message: 'Your order has been placed successfully!',
      order: newOrder
    });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
