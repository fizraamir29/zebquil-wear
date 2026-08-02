export interface Product {
  id: string;
  title: string;
  slug: string;
  category: 'Women' | 'Men' | 'Bridal' | 'Shoes' | 'Accessories';
  subCategory?: string;
  price: number;
  salePrice?: number;
  description: string;
  details: string[];
  images: string[];
  sizes: string[];
  colors: string[];
  stock: number;
  featured: boolean;
  isNewArrival?: boolean;
  rating: number;
  reviewsCount: number;
  sku: string;
  seoKeywords: string[];
}

export interface Review {
  id: string;
  productId: string;
  userName: string;
  userCity: string;
  rating: number;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  city: string;
  address: string;
  items: {
    productId: string;
    title: string;
    image: string;
    size: string;
    color: string;
    quantity: number;
    price: number;
    customNote?: string;
  }[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: 'Cash on Delivery' | 'Card / Bank Transfer';
  status: 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered';
  createdAt: string;
}

// Initial luxury Pakistani haute-couture catalog
let INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zbq-001',
    title: 'NOIR COUTURE EMBROIDERED VELVET',
    slug: 'noir-couture-embroidered-velvet',
    category: 'Women',
    subCategory: 'Luxury Formals',
    price: 34500,
    salePrice: 29900,
    description: 'An exquisite hand-embellished jet black micro-velvet shirt handcrafted with tilla embroidery, resham work, and hand-stitched Swarovski crystals. Paired with a delicate organza tissue dupatta and tailored raw-silk trousers.',
    details: [
      'Fabric: Pure Micro-Velvet & Organza Dupatta',
      'Workmanship: Hand Tilla & Dabka Work',
      'Includes: Shirt, Trousers & Heavy Dupatta',
      'Care: Dry Clean Only'
    ],
    images: [
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Tailoring'],
    colors: ['Jet Black', 'Onyx Gold'],
    stock: 14,
    featured: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 28,
    sku: 'ZEB-W-NOIR-01',
    seoKeywords: ['Pakistani luxury velvet dress', 'black embroidered bridal formal', 'Zebquil Wear couture']
  },
  {
    id: 'zbq-002',
    title: 'MONOCHROME SILK EMBELLISHED KURTA',
    slug: 'monochrome-silk-embellished-kurta',
    category: 'Men',
    subCategory: 'Festive Wear',
    price: 18900,
    salePrice: 15500,
    description: 'Raw silk tailored royal black kurta set featuring minimal hand-embroidery along the band collar and cuffs. Designed for the modern gentleman who values effortless sophistication.',
    details: [
      'Fabric: 100% Pure Raw Silk',
      'Neckline: Hand-worked Thread Embroidery collar',
      'Includes: Kurta & Matching Pajama',
      'Style Fit: Tailored Modern Slim Fit'
    ],
    images: [
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Jet Black', 'Ivory White'],
    stock: 22,
    featured: true,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 19,
    sku: 'ZEB-M-KURTA-02',
    seoKeywords: ['Pakistani men kurta black', 'designer silk men kurta', 'Zebquil men festive']
  },
  {
    id: 'zbq-003',
    title: 'ROYAL IVORY HAND-CRAFTED BRIDAL LEHENGA',
    slug: 'royal-ivory-hand-crafted-bridal-lehenga',
    category: 'Bridal',
    subCategory: 'Couture Bridal',
    price: 145000,
    salePrice: 129000,
    description: 'A masterpiece of bridal couture. Pure ivory mesh canvas heavily laden with silver zardozi, nacshi, pearl sequence, and shimmering mirror detailing. Accompanied by twin dupattas for a majestic entrance.',
    details: [
      'Fabric: Pure Silk Tissue & Pure Net Dupatta',
      'Crafting Time: 350+ Hours of Artisanal Hand Embroidery',
      'Includes: Choli, Lehenga, Primary Dupatta & Veil Dupatta',
      'Fit: Custom Bespoke Measurement Included'
    ],
    images: [
      'https://images.unsplash.com/photo-1546804784-896d0dca3800?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['Bespoke Custom Fit'],
    colors: ['Pearl Ivory', 'Obsidian Silver'],
    stock: 5,
    featured: true,
    isNewArrival: false,
    rating: 5.0,
    reviewsCount: 12,
    sku: 'ZEB-B-ROYAL-03',
    seoKeywords: ['Pakistani ivory bridal lehenga', 'designer bridal wear Pakistan', 'Zebquil bridal masterwork']
  },
  {
    id: 'zbq-004',
    title: 'BLACK VELVET EMBROIDERED KHUSSA & LOAFERS',
    slug: 'black-velvet-embroidered-khussa',
    category: 'Shoes',
    subCategory: 'Footwear',
    price: 8900,
    salePrice: 7490,
    description: 'Handcrafted luxury velvet shoes with tilla metallic thread motifs and padded leather inner cushion for supreme comfort during wedding festivities.',
    details: [
      'Material: Italian Micro-Velvet & Pure Bovine Leather Sole',
      'Craft: Traditional Hand-worked Tilla Stitching',
      'Cushioning: Double Layer Memory Cushioning'
    ],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: ['Midnight Black', 'Metallic Silver'],
    stock: 30,
    featured: true,
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 42,
    sku: 'ZEB-S-KHUSSA-04',
    seoKeywords: ['handmade Pakistani velvet khussa', 'designer shoes men women', 'black luxury loafers']
  },
  {
    id: 'zbq-005',
    title: 'ZEBQUIL MONOGRAM LEATHER CLUTCH',
    slug: 'zebquil-monogram-leather-clutch',
    category: 'Accessories',
    subCategory: 'Bags & Clutches',
    price: 12500,
    salePrice: 9900,
    description: 'Structured rectangular evening box clutch with custom monochrome ZEBQUIL crest clasp and detachable brushed steel chain link strap.',
    details: [
      'Outer: Full-Grain Black Leather',
      'Hardware: Custom Electroplated Metallic Z Emblem',
      'Interior: Soft Suede Lining with Card Slots'
    ],
    images: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['One Size'],
    colors: ['Noir Matte', 'Chalk White'],
    stock: 18,
    featured: false,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 15,
    sku: 'ZEB-A-CLUTCH-05',
    seoKeywords: ['luxury black evening clutch', 'Pakistani fashion handbags', 'Zebquil leather clutch']
  },
  {
    id: 'zbq-006',
    title: 'LUMINOUS CHIFFON EMBROIDERED DRESS',
    slug: 'luminous-chiffon-embroidered-drapery',
    category: 'Women',
    subCategory: 'Pret Couture',
    price: 24900,
    salePrice: 21500,
    description: 'Floaty chiffon 3-piece suit adorned with tone-on-tone black sequin embroidery, tailored cigarette pants, and a scalloped border dupatta.',
    details: [
      'Fabric: Pure Bamberg Chiffon',
      'Includes: Shirt, Inner Slip, Trousers & Dupatta',
      'Care: Dry Clean Only'
    ],
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1000&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Raven Black', 'Snow White'],
    stock: 12,
    featured: true,
    isNewArrival: false,
    rating: 4.7,
    reviewsCount: 31,
    sku: 'ZEB-W-CHIFFON-06',
    seoKeywords: ['chiffon black pret dress', 'Pakistani formal wear', 'Zebquil embroidered dress']
  }
];

export let INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'zbq-001',
    userName: 'Ayesha Malik',
    userCity: 'Lahore',
    rating: 5,
    comment: 'The velvet quality is unmatched! The micro-velvet feels super soft and the tilla embroidery shines so elegantly under event lights. Delivered in 2 days in Karachi.',
    date: '2026-07-28',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'zbq-001',
    userName: 'Zainab Qureshi',
    userCity: 'Islamabad',
    rating: 5,
    comment: 'Ordered custom sizing and ZEBQUIL team tailored it to absolute perfection. High fashion look at par with top international couture brands!',
    date: '2026-07-30',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'zbq-002',
    userName: 'Hamza Chaudhry',
    userCity: 'Karachi',
    rating: 5,
    comment: 'The raw silk fit is top notch. Sleek minimalist collar embroidery gives a very regal vibe. Highly recommended!',
    date: '2026-08-01',
    verifiedPurchase: true
  }
];

let INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'ZEB-98421',
    customerName: 'Fatima Noor',
    customerEmail: 'fatimanoor@gmail.com',
    customerPhone: '+92 300 1234567',
    city: 'Lahore',
    address: 'House 42, Block C2, Gulberg III',
    items: [
      {
        productId: 'zbq-001',
        title: 'NOIR COUTURE EMBROIDERED VELVET',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
        size: 'M',
        color: 'Jet Black',
        quantity: 1,
        price: 29900
      }
    ],
    subtotal: 29900,
    shipping: 0,
    total: 29900,
    paymentMethod: 'Cash on Delivery',
    status: 'Processing',
    createdAt: '2026-08-02 14:30'
  }
];

// Memory Data State Handlers (Synced locally with fallback persistence)
export function getProductsStore(): Product[] {
  return INITIAL_PRODUCTS;
}

export function getProductBySlug(slug: string): Product | undefined {
  return INITIAL_PRODUCTS.find(p => p.slug === slug || p.id === slug);
}

export function addProductStore(product: Omit<Product, 'id' | 'rating' | 'reviewsCount'>): Product {
  const newProduct: Product = {
    ...product,
    id: `zbq-${Date.now().toString().slice(-4)}`,
    rating: 5.0,
    reviewsCount: 0,
  };
  INITIAL_PRODUCTS.unshift(newProduct);
  return newProduct;
}

export function updateProductStore(id: string, updates: Partial<Product>): Product | null {
  const index = INITIAL_PRODUCTS.findIndex(p => p.id === id);
  if (index === -1) return null;
  INITIAL_PRODUCTS[index] = { ...INITIAL_PRODUCTS[index], ...updates };
  return INITIAL_PRODUCTS[index];
}

export function deleteProductStore(id: string): boolean {
  const lenBefore = INITIAL_PRODUCTS.length;
  INITIAL_PRODUCTS = INITIAL_PRODUCTS.filter(p => p.id !== id);
  return INITIAL_PRODUCTS.length < lenBefore;
}

export function getReviewsForProduct(productId: string): Review[] {
  return INITIAL_REVIEWS.filter(r => r.productId === productId);
}

export function addReviewStore(review: Omit<Review, 'id' | 'date'>): Review {
  const newReview: Review = {
    ...review,
    id: `rev-${Date.now()}`,
    date: new Date().toISOString().split('T')[0],
  };
  INITIAL_REVIEWS.unshift(newReview);
  
  // recalculate product rating
  const product = INITIAL_PRODUCTS.find(p => p.id === review.productId);
  if (product) {
    const prodReviews = INITIAL_REVIEWS.filter(r => r.productId === review.productId);
    const sum = prodReviews.reduce((acc, r) => acc + r.rating, 0);
    product.reviewsCount = prodReviews.length;
    product.rating = Number((sum / prodReviews.length).toFixed(1));
  }
  return newReview;
}

export function getOrdersStore(): Order[] {
  return INITIAL_ORDERS;
}

export function addOrderStore(orderData: Omit<Order, 'id' | 'orderNumber' | 'createdAt'>): Order {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  const newOrder: Order = {
    ...orderData,
    id: `ord-${Date.now()}`,
    orderNumber: `ZEB-${randomNum}`,
    createdAt: new Date().toLocaleString('en-US', { timeZone: 'Asia/Karachi' })
  };
  INITIAL_ORDERS.unshift(newOrder);
  return newOrder;
}

export function updateOrderStatusStore(orderId: string, status: Order['status']): Order | null {
  const order = INITIAL_ORDERS.find(o => o.id === orderId || o.orderNumber === orderId);
  if (!order) return null;
  order.status = status;
  return order;
}
