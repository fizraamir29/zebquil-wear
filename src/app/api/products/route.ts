import { NextResponse } from 'next/server';
import { getProductsStore, addProductStore } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');

  let products = getProductsStore();

  if (category && category !== 'All') {
    products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (featured === 'true') {
    products = products.filter(p => p.featured);
  }

  return NextResponse.json({ success: true, count: products.length, products });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.title || !body.price || !body.category) {
      return NextResponse.json({ success: false, message: 'Title, price, and category are required.' }, { status: 400 });
    }

    const slug = body.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');

    const newProduct = addProductStore({
      title: body.title,
      slug: body.slug || slug,
      category: body.category,
      subCategory: body.subCategory || 'Formal',
      price: Number(body.price),
      salePrice: body.salePrice ? Number(body.salePrice) : undefined,
      description: body.description || '',
      details: body.details || ['Dry clean only', '100% Authentic ZEBQUIL Couture'],
      images: body.images?.length ? body.images : ['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80'],
      sizes: body.sizes || ['S', 'M', 'L'],
      colors: body.colors || ['Black', 'White'],
      stock: body.stock ? Number(body.stock) : 10,
      featured: body.featured ?? true,
      isNewArrival: true,
      sku: body.sku || `ZEB-${Date.now().toString().slice(-4)}`,
      seoKeywords: body.seoKeywords || ['Pakistani fashion', 'Zebquil Wear']
    });

    return NextResponse.json({ success: true, message: 'Product published successfully!', product: newProduct });
  } catch (error: any) {
    return NextResponse.json({ success: false, message: error.message }, { status: 500 });
  }
}
