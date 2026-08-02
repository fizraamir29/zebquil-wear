import { Product } from './data';

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ZEBQUIL WEAR',
    url: 'https://zebquilwear.com',
    logo: 'https://zebquilwear.com/logo.png',
    description: 'Premier Pakistani Luxury Fashion Brand. Unstitched velvet, pret couture, men luxury kurtas & handcrafted footwear.',
    sameAs: [
      'https://instagram.com/zebquilwear',
      'https://facebook.com/zebquilwear',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+92-300-1234567',
      contactType: 'customer service',
      areaServed: ['PK', 'US', 'AE', 'UK', 'CA'],
      availableLanguage: ['English', 'Urdu']
    }
  };
}

export function getProductSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    image: product.images,
    description: product.description,
    sku: product.sku,
    brand: {
      '@type': 'Brand',
      name: 'ZEBQUIL WEAR'
    },
    offers: {
      '@type': 'Offer',
      url: `https://zebquilwear.com/product/${product.slug}`,
      priceCurrency: 'PKR',
      price: product.salePrice || product.price,
      itemCondition: 'https://schema.org/NewCondition',
      availability: product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: {
        '@type': 'Organization',
        name: 'ZEBQUIL WEAR'
      }
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating,
      reviewCount: Math.max(product.reviewsCount, 1)
    }
  };
}
