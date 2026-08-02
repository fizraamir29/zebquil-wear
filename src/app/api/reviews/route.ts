import { NextResponse } from 'next/server';
import { getReviewsForProduct, addReviewStore } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');

  if (!productId) {
    return NextResponse.json({ success: false, message: 'ProductId required' }, { status: 400 });
  }

  const reviews = getReviewsForProduct(productId);
  return NextResponse.json({ success: true, count: reviews.length, reviews });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    if (!body.productId || !body.userName || !body.rating || !body.comment) {
      return NextResponse.json({ success: false, message: 'Name, rating, and review comment are required.' }, { status: 400 });
    }

    const newReview = addReviewStore({
      productId: body.productId,
      userName: body.userName,
      userCity: body.userCity || 'Pakistan',
      rating: Number(body.rating),
      comment: body.comment,
      verifiedPurchase: true
    });

    return NextResponse.json({ success: true, message: 'Thank you for reviewing ZEBQUIL WEAR!', review: newReview });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
