import { NextResponse } from 'next/server';
import { getProductBySlug, updateProductStore, deleteProductStore } from '@/lib/data';

export async function GET(request: Request, { params }: { params: { id: string } }) {
  const product = getProductBySlug(params.id);
  if (!product) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, product });
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const body = await request.json();
    const updated = updateProductStore(params.id, body);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
    }
    return NextResponse.json({ success: true, product: updated });
  } catch (err: any) {
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const deleted = deleteProductStore(params.id);
  if (!deleted) {
    return NextResponse.json({ success: false, message: 'Product not found' }, { status: 404 });
  }
  return NextResponse.json({ success: true, message: 'Product deleted successfully' });
}
