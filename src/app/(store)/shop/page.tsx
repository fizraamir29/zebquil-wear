'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/store/ProductCard';
import { getProductsStore, Product } from '@/lib/data';
import { Filter, SlidersHorizontal } from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');

  useEffect(() => {
    setProducts(getProductsStore());
  }, []);

  const categories = ['All', 'Women', 'Men', 'Bridal', 'Shoes', 'Accessories'];

  // Filter & Sort Products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch = searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return (a.salePrice || a.price) - (b.salePrice || b.price);
    if (sortBy === 'price-high') return (b.salePrice || b.price) - (a.salePrice || a.price);
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
  });

  return (
    <div className="bg-luxury-black text-white min-h-screen py-10 px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto text-center space-y-3 pb-8 border-b border-neutral-800">
        <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-400 font-sans block">
          ZEBQUIL HAUTE COUTURE CATALOG
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl uppercase tracking-wider font-light">
          {selectedCategory === 'All' ? 'ALL PRODUCTS COLLECTION' : `${selectedCategory} COLLECTION`}
        </h1>
        <p className="text-xs sm:text-sm text-neutral-400 font-sans max-w-xl mx-auto">
          Explore pure velvet suits, raw silk kurtas, handcrafted bridal heritage, and velvet loafers.
        </p>
      </div>

      {/* Filter & Sort Bar */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 bg-luxury-dark border border-neutral-800 p-4 rounded-sm">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs uppercase px-4 py-2 font-medium tracking-widest transition rounded-sm ${
                selectedCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-white text-black font-bold'
                  : 'bg-neutral-900 text-neutral-300 border border-neutral-800 hover:border-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search & Sort Controls */}
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search catalog..."
            className="bg-black border border-neutral-800 text-white px-3 py-2 text-xs uppercase focus:outline-none focus:border-white w-full md:w-48"
          />

          <div className="flex items-center space-x-2 text-xs text-neutral-400 font-sans">
            <SlidersHorizontal className="w-4 h-4 text-white" />
            <select
              value={sortBy}
              onChange={(e: any) => setSortBy(e.target.value)}
              className="bg-black border border-neutral-800 text-white px-3 py-2 text-xs uppercase focus:outline-none focus:border-white"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 space-y-4 border border-neutral-800 bg-luxury-dark rounded-sm">
            <Filter className="w-10 h-10 text-neutral-600 mx-auto" />
            <h3 className="font-serif text-xl uppercase tracking-wider text-neutral-300">
              No products found matching your search.
            </h3>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="bg-white text-black px-6 py-2.5 text-xs uppercase font-bold tracking-widest hover:bg-neutral-200"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-luxury-black text-white flex items-center justify-center font-serif text-xl uppercase tracking-widest">
        Loading ZEBQUIL Collection...
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
