export interface Product {
  id: string;
  title: string;
  slug: string;
  category: 'Women' | 'Men' | 'Embroidered Suits' | 'Lawn & Cotton' | 'Stitched & Unstitched' | 'Active & Gymwear' | 'Office & Party Wear' | 'Shoes' | 'Accessories';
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

// Initial luxury Pakistani haute-couture catalog with 100% working high-res images
let INITIAL_PRODUCTS: Product[] = [
  {
    id: 'zbq-101',
    title: 'NOIR EMBROIDERED VELVET FORMAL SUIT',
    slug: 'noir-couture-embroidered-velvet',
    category: 'Embroidered Suits',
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
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom Tailoring'],
    colors: ['Jet Black', 'Onyx Gold'],
    stock: 14,
    featured: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 28,
    sku: 'ZEB-W-NOIR-01',
    seoKeywords: ['Pakistani luxury velvet dress', 'black embroidered formal suit', 'Zebquil Wear couture']
  },
  {
    id: 'zbq-102',
    title: 'EXECUTIVE BLACK SILK KURTA SET',
    slug: 'royal-emerald-raw-silk-kurta',
    category: 'Men',
    subCategory: 'Raw Silk Kurta',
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
      'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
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
    id: 'zbq-103',
    title: 'IVORY PEARL EMBROIDERED BLAZER SUIT',
    slug: 'velvet-haute-couture-bridal',
    category: 'Women',
    subCategory: 'Office & Party Wear',
    price: 39000,
    salePrice: 34500,
    description: 'Timeless ivory double-breasted formal blazer suit meticulously tailored with pearl buttons and crisp silk lapels. Ideal for executive meetings & high-profile formal soirées.',
    details: [
      'Fabric: Pure Italian Wool & Silk Lapels',
      'Includes: Double-Breasted Jacket & Tapered Trousers',
      'Lining: Pure Silk Jacquard Lining',
      'Care: Dry Clean Only'
    ],
    images: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Pearl Ivory', 'Obsidian Black'],
    stock: 10,
    featured: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 34,
    sku: 'ZEB-W-BLAZER-03',
    seoKeywords: ['women ivory blazer suit', 'luxury party wear suit', 'Zebquil couture blazer']
  },
  {
    id: 'zbq-104',
    title: 'FESTIVE CHIFFON DUPATTA LAWN 3-PIECE',
    slug: 'festive-chiffon-lawn-3piece',
    category: 'Lawn & Cotton',
    subCategory: 'Stitched & Unstitched',
    price: 16500,
    salePrice: 12900,
    description: 'Premium printed and embroidered summer lawn 3-piece suit with a lightweight pure Bamberg chiffon dupatta and dyed cotton trousers.',
    details: [
      'Fabric: 100% Superfine Lawn & Chiffon Dupatta',
      'Work: Schiffli Border Embroidery & Digital Prints',
      'Includes: Shirt, Trousers & Chiffon Dupatta',
      'Available as: Stitched & Unstitched'
    ],
    images: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1550639525-c97d455acf70?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['Unstitched', 'S', 'M', 'L', 'XL'],
    colors: ['Blush Pink', 'Mint Green', 'Ivory'],
    stock: 25,
    featured: true,
    isNewArrival: true,
    rating: 4.8,
    reviewsCount: 42,
    sku: 'ZEB-LAWN-04',
    seoKeywords: ['Pakistani lawn suit 3pc', 'embroidered lawn suit unstitched', 'Zebquil summer lawn']
  },
  {
    id: 'zbq-105',
    title: 'PERFORMANCE ATHLEISURE TRACKSUIT',
    slug: 'performance-athleisure-tracksuit',
    category: 'Active & Gymwear',
    subCategory: 'Gym & Sportswear',
    price: 11000,
    salePrice: 8500,
    description: 'High-performance moisture-wicking activewear tracksuit. Engineered for maximum flexibility, gym workouts, and casual outdoor training.',
    details: [
      'Fabric: Breathable Poly-Elastane Tech Fleece',
      'Features: Zipper Pockets, Adjustable Hood & Ribbed Cuffs',
      'Includes: Zip Hoodie & Jogger Trousers'
    ],
    images: [
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Charcoal Gray', 'Jet Black'],
    stock: 18,
    featured: true,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 21,
    sku: 'ZEB-ACT-05',
    seoKeywords: ['men activewear tracksuit', 'gymwear online Pakistan', 'Zebquil athleisure']
  },
  {
    id: 'zbq-106',
    title: 'MONOCHROME ELEGANT PARTY DRESS',
    slug: 'monochrome-elegant-party-dress',
    category: 'Office & Party Wear',
    subCategory: 'Party Pret',
    price: 25000,
    salePrice: 21500,
    description: 'Minimalist monochrome partywear dress designed with asymmetric drapery and subtle tone-on-tone sequin detailing.',
    details: [
      'Fabric: Premium Georgette Silk',
      'Style: Asymmetric Hem with Belt Accent',
      'Includes: Dress & Slip'
    ],
    images: [
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Raven Black', 'Deep Wine'],
    stock: 15,
    featured: true,
    isNewArrival: false,
    rating: 4.7,
    reviewsCount: 31,
    sku: 'ZEB-PARTY-06',
    seoKeywords: ['party dress Pakistan', 'monochrome formal pret', 'Zebquil party wear']
  },
  {
    id: 'zbq-107',
    title: 'HANDCRAFTED TILLA EMBROIDERED KHUSSA',
    slug: 'black-velvet-embroidered-khussa',
    category: 'Shoes',
    subCategory: 'Footwear',
    price: 8900,
    salePrice: 7490,
    description: 'Handcrafted luxury velvet shoes with tilla metallic thread motifs and padded leather inner cushion for supreme comfort during festivities.',
    details: [
      'Material: Italian Micro-Velvet & Pure Bovine Leather Sole',
      'Craft: Traditional Hand-worked Tilla Stitching',
      'Cushioning: Double Layer Memory Cushioning'
    ],
    images: [
      'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['38', '39', '40', '41', '42', '43', '44'],
    colors: ['Midnight Black', 'Metallic Silver'],
    stock: 30,
    featured: true,
    isNewArrival: true,
    rating: 4.9,
    reviewsCount: 53,
    sku: 'ZEB-S-KHUSSA-07',
    seoKeywords: ['handmade Pakistani velvet khussa', 'designer shoes men women', 'black luxury loafers']
  },
  {
    id: 'zbq-108',
    title: 'ZEBQUIL EMBLEM LEATHER EVENING CLUTCH',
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
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=800&q=80'
    ],
    sizes: ['One Size'],
    colors: ['Noir Matte', 'Chalk White'],
    stock: 18,
    featured: true,
    isNewArrival: true,
    rating: 5.0,
    reviewsCount: 17,
    sku: 'ZEB-A-CLUTCH-08',
    seoKeywords: ['luxury black evening clutch', 'Pakistani fashion handbags', 'Zebquil leather clutch']
  }
];

export let INITIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    productId: 'zbq-101',
    userName: 'Ayesha Malik',
    userCity: 'Lahore',
    rating: 5,
    comment: 'The velvet quality is unmatched! The micro-velvet feels super soft and the tilla embroidery shines so elegantly under event lights. Delivered in 2 days in Karachi.',
    date: '2026-07-28',
    verifiedPurchase: true
  },
  {
    id: 'rev-2',
    productId: 'zbq-101',
    userName: 'Zainab Qureshi',
    userCity: 'Islamabad',
    rating: 5,
    comment: 'Ordered custom sizing and ZEBQUIL team tailored it to absolute perfection. High fashion look at par with top international couture brands!',
    date: '2026-07-30',
    verifiedPurchase: true
  },
  {
    id: 'rev-3',
    productId: 'zbq-102',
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
        productId: 'zbq-101',
        title: 'NOIR EMBROIDERED VELVET FORMAL SUIT',
        image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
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

// Memory Data State Handlers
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
