'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Star, Heart, ShoppingBag, Truck, ShieldCheck, Scissors, Sparkles, Check,
  MessageSquare, RefreshCw, Lock, ArrowRight, ChevronDown, CheckCircle2
} from 'lucide-react';
import { getProductBySlug, getReviewsForProduct, getProductsStore, Product, Review } from '@/lib/data';
import { useCartStore } from '@/lib/cartStore';
import CustomizationModal from '@/components/store/CustomizationModal';
import ProductCard from '@/components/store/ProductCard';

export default function ProductDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [customNote, setCustomNote] = useState<string>('');
  const [customModalOpen, setCustomModalOpen] = useState<boolean>(false);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [addedSuccess, setAddedSuccess] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'details' | 'materials' | 'size' | 'shipping'>('details');

  // Review Form state
  const [newRating, setNewRating] = useState(5);
  const [newName, setNewName] = useState('');
  const [newComment, setNewComment] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  const addToCart = useCartStore((state: any) => state.addToCart);
  const toggleWishlist = useCartStore((state: any) => state.toggleWishlist);
  const isInWishlist = useCartStore((state: any) => state.isInWishlist(product?.id || ''));

  useEffect(() => {
    if (slug) {
      const p = getProductBySlug(slug);
      setProduct(p);
      if (p) {
        setSelectedImage(p.images[0]);
        setSelectedSize(p.sizes[0] || 'M');
        setSelectedColor(p.colors[0] || 'Jet Black');
        setReviews(getReviewsForProduct(p.id));
      }
    }
  }, [slug]);

  if (!product) {
    return (
      <div className="min-h-[70vh] bg-white text-[#1d1d1d] flex flex-col items-center justify-center space-y-4">
        <p className="font-serif text-xl tracking-widest uppercase text-neutral-400">Loading Product Details...</p>
        <Link href="/shop" className="bg-[#1d1d1d] text-white px-6 py-3 rounded-full text-xs uppercase font-bold tracking-widest">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, 1, customNote);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    setIsSubmittingReview(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userName: newName,
          rating: newRating,
          comment: newComment,
        }),
      });
      const data = await res.json();
      if (data.success) {
        // Real-time update review list live!
        setReviews([data.review, ...reviews]);
        setNewName('');
        setNewComment('');
        
        // Dynamically update product review count
        if (product) {
          setProduct({
            ...product,
            reviewsCount: product.reviewsCount + 1,
          });
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const relatedProducts = getProductsStore()
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  const discountPercent = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div className="bg-white text-[#1d1d1d] min-h-screen py-8 sm:py-12 px-4 sm:px-6 lg:px-8 space-y-16 font-sans">
      
      {/* ── Main Product Display (Shopify Velora Style Layout) ── */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        
        {/* LEFT: Image Gallery (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
          
          {/* Thumbnails Vertical Strip */}
          <div className="flex sm:flex-col space-x-3 sm:space-x-0 sm:space-y-3 overflow-x-auto sm:overflow-visible">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(img)}
                className={`relative w-16 sm:w-20 aspect-[3/4] bg-neutral-50 rounded-xl overflow-hidden flex-shrink-0 transition-all border-2 ${
                  selectedImage === img
                    ? 'border-[#1d1d1d] ring-2 ring-[#1d1d1d]/10'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <Image src={img} alt={`${product.title} view ${idx + 1}`} fill className="object-cover" />
              </button>
            ))}
          </div>

          {/* Main Hero Image */}
          <div className="relative flex-1 aspect-[3/4] bg-[#F8F7F5] rounded-3xl overflow-hidden group shadow-sm">
            <Image
              src={selectedImage}
              alt={product.title}
              fill
              priority
              className="object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            {product.isNewArrival && (
              <span className="absolute top-4 left-4 bg-[#1d1d1d] text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                New Arrival
              </span>
            )}
            {discountPercent > 0 && (
              <span className="absolute top-4 right-4 bg-red-600 text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {discountPercent}% OFF
              </span>
            )}
          </div>
        </div>

        {/* RIGHT: Product Buy Box (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Category & Badge */}
          <div className="space-y-2">
            <span className="bg-neutral-100 text-neutral-600 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
              {product.category} • {product.subCategory || 'Haute Couture'}
            </span>

            {/* Title */}
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1d1d1d] leading-tight">
              {product.title}
            </h1>
            
            {/* Reviews Summary */}
            <div className="flex items-center space-x-2 pt-1">
              <div className="flex items-center space-x-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(product.rating)
                        ? 'fill-[#1d1d1d] text-[#1d1d1d]'
                        : 'fill-neutral-200 text-neutral-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-bold text-[#1d1d1d]">{product.rating}</span>
              <span className="text-xs text-neutral-400 font-normal">({reviews.length} reviews)</span>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="flex items-baseline space-x-3 pb-3 border-b border-neutral-100">
            {product.salePrice ? (
              <>
                <span className="text-3xl font-bold text-[#1d1d1d]">
                  PKR {product.salePrice.toLocaleString()}
                </span>
                <span className="text-lg text-neutral-400 line-through">
                  PKR {product.price.toLocaleString()}
                </span>
                <span className="bg-black text-white text-xs font-bold px-2.5 py-1 rounded-md">
                  Save PKR {(product.price - product.salePrice).toLocaleString()}
                </span>
              </>
            ) : (
              <span className="text-3xl font-bold text-[#1d1d1d]">
                PKR {product.price.toLocaleString()}
              </span>
            )}
          </div>

          {/* Short Description */}
          <p className="text-sm text-neutral-600 leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-500 block">
              Color: <span className="text-[#1d1d1d] font-semibold">{selectedColor}</span>
            </label>
            <div className="flex space-x-3">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-4 py-2 text-xs font-semibold rounded-xl border transition-all ${
                    selectedColor === color
                      ? 'bg-[#1d1d1d] text-white border-[#1d1d1d] shadow-sm'
                      : 'bg-white text-neutral-700 border-neutral-200 hover:border-black'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs">
              <label className="font-bold uppercase tracking-wider text-neutral-500">
                Size: <span className="text-[#1d1d1d] font-semibold">{selectedSize}</span>
              </label>
              <button
                onClick={() => setCustomModalOpen(true)}
                className="text-[#1d1d1d] underline hover:text-neutral-600 font-semibold flex items-center space-x-1"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Custom Tailoring Note</span>
              </button>
            </div>
            
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  onClick={() => setSelectedSize(sz)}
                  className={`py-3 text-xs font-bold rounded-xl border transition-all ${
                    selectedSize === sz
                      ? 'bg-[#1d1d1d] text-white border-[#1d1d1d] shadow-md'
                      : 'bg-white text-neutral-800 border-neutral-200 hover:border-black'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>

            {customNote && (
              <p className="text-xs text-emerald-700 bg-emerald-50 p-2.5 border border-emerald-200 rounded-xl font-medium flex items-center space-x-1.5">
                <Check className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span>Custom Fitting Note Attached: "{customNote}"</span>
              </p>
            )}
          </div>

          {/* Add to Cart & Wishlist Actions */}
          <div className="flex space-x-3 pt-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-[#1d1d1d] text-white py-4 rounded-2xl text-sm font-bold tracking-wide hover:bg-neutral-800 transition flex items-center justify-center space-x-2 shadow-lg"
            >
              {addedSuccess ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span>Added To Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              className={`p-4 rounded-2xl border-2 transition ${
                isInWishlist
                  ? 'border-red-500 bg-red-50 text-red-500'
                  : 'border-neutral-200 text-neutral-600 hover:border-black'
              }`}
              aria-label="Wishlist"
            >
              <Heart className={`w-5 h-5 ${isInWishlist ? 'fill-red-500' : ''}`} />
            </button>
          </div>

          {/* Trust Guarantees Row */}
          <div className="grid grid-cols-3 gap-3 pt-4 border-t border-neutral-100 text-center">
            <div className="p-3 bg-neutral-50 rounded-2xl space-y-1">
              <Truck className="w-4 h-4 text-[#1d1d1d] mx-auto" />
              <p className="text-[11px] font-bold text-[#1d1d1d]">Free Shipping</p>
              <p className="text-[9px] text-neutral-400">On orders over PKR 5k</p>
            </div>
            <div className="p-3 bg-neutral-50 rounded-2xl space-y-1">
              <RefreshCw className="w-4 h-4 text-[#1d1d1d] mx-auto" />
              <p className="text-[11px] font-bold text-[#1d1d1d]">Easy Returns</p>
              <p className="text-[9px] text-neutral-400">7-day exchange policy</p>
            </div>
            <div className="p-3 bg-neutral-50 rounded-2xl space-y-1">
              <Lock className="w-4 h-4 text-[#1d1d1d] mx-auto" />
              <p className="text-[11px] font-bold text-[#1d1d1d]">Secure Checkout</p>
              <p className="text-[9px] text-neutral-400">100% Protected COD</p>
            </div>
          </div>

        </div>
      </div>

      {/* ── Tabs Section: Details, Materials, Size & Fit, Shipping ── */}
      <div className="max-w-7xl mx-auto pt-10 border-t border-neutral-100">
        <div className="flex border-b border-neutral-200 space-x-8">
          {[
            { id: 'details', label: 'Details' },
            { id: 'materials', label: 'Materials & Care' },
            { id: 'size', label: 'Size & Fit' },
            { id: 'shipping', label: 'Shipping & Returns' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`pb-4 text-sm font-bold transition border-b-2 ${
                activeTab === tab.id
                  ? 'border-[#1d1d1d] text-[#1d1d1d]'
                  : 'border-transparent text-neutral-400 hover:text-black'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="py-6 text-sm text-neutral-600 leading-relaxed max-w-3xl">
          {activeTab === 'details' && (
            <div className="space-y-3">
              <p>{product.description}</p>
              <ul className="list-disc list-inside space-y-1.5 text-neutral-700">
                {product.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-2">
              <p>• <strong>Fabric:</strong> 100% Pure Micro-Velvet &amp; Raw Silk Accent</p>
              <p>• <strong>Embroidery:</strong> Handcrafted Tilla, Resham &amp; Dabka Work</p>
              <p>• <strong>Care Instructions:</strong> Dry Clean Only. Store in luxury garment pouch.</p>
            </div>
          )}

          {activeTab === 'size' && (
            <div className="space-y-2">
              <p>• Model is 5'8" and wearing size Medium (M).</p>
              <p>• True to size fit. For custom measurements, click "Custom Tailoring Note".</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div className="space-y-2">
              <p>• <strong>Delivery Time:</strong> 2–4 business days across Pakistan via TCS/Leopard Express.</p>
              <p>• <strong>Worldwide Shipping:</strong> 5–7 business days via DHL Express.</p>
              <p>• <strong>Returns:</strong> 7-day hassle-free exchange or return policy.</p>
            </div>
          )}
        </div>
      </div>

      {/* ── Dynamic Real-Time Customer Reviews ── */}
      <div className="max-w-7xl mx-auto pt-10 border-t border-neutral-100 space-y-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#1d1d1d]">
              Customer Reviews ({reviews.length})
            </h3>
            <p className="text-xs text-neutral-500">Real feedback from verified ZEBQUIL patrons</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Reviews List (7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {reviews.length === 0 ? (
              <div className="p-8 bg-neutral-50 rounded-2xl text-center text-neutral-400 text-sm">
                No reviews yet. Be the first to share your experience!
              </div>
            ) : (
              reviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-[#F8F7F5] rounded-2xl space-y-2 border border-neutral-100">
                  <div className="flex justify-between items-center">
                    <div className="flex space-x-1">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#1d1d1d] text-[#1d1d1d]" />
                      ))}
                    </div>
                    <span className="text-xs text-neutral-400 font-mono">{rev.date}</span>
                  </div>
                  <p className="text-sm text-neutral-800 leading-relaxed font-medium">"{rev.comment}"</p>
                  <div className="text-xs text-neutral-500 font-semibold pt-1">
                    {rev.userName} {rev.userCity ? `• ${rev.userCity}` : ''}
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Review Submission Form (5 Cols) */}
          <div className="lg:col-span-5 bg-white border border-neutral-200 p-6 sm:p-8 rounded-3xl space-y-4 shadow-sm">
            <h4 className="font-bold text-[#1d1d1d] text-base flex items-center space-x-2">
              <MessageSquare className="w-4 h-4" />
              <span>Write a Review</span>
            </h4>

            <form onSubmit={handleReviewSubmit} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Rating</label>
                <div className="flex space-x-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setNewRating(star)}
                      className="p-1 hover:scale-110 transition"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= newRating
                            ? 'fill-[#1d1d1d] text-[#1d1d1d]'
                            : 'fill-neutral-100 text-neutral-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Your Name *</label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Fatima Zahra"
                  className="w-full border border-neutral-200 bg-neutral-50 px-4 py-3 rounded-xl text-sm text-[#1d1d1d] focus:outline-none focus:border-black focus:bg-white transition"
                />
              </div>

              <div className="space-y-1">
                <label className="font-semibold text-neutral-600 block">Your Review *</label>
                <textarea
                  rows={3}
                  required
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  placeholder="Share details about fitting, fabric texture, and overall experience..."
                  className="w-full border border-neutral-200 bg-neutral-50 p-4 rounded-xl text-sm text-[#1d1d1d] focus:outline-none focus:border-black focus:bg-white transition"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingReview}
                className="w-full bg-[#1d1d1d] text-white py-3.5 rounded-xl font-bold uppercase tracking-wider text-xs hover:bg-neutral-800 transition disabled:opacity-50"
              >
                {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>

        </div>
      </div>

      {/* ── "You May Also Like" Grid ── */}
      {relatedProducts.length > 0 && (
        <div className="max-w-7xl mx-auto pt-12 border-t border-neutral-100 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-2xl font-semibold text-[#1d1d1d]">You May Also Like</h3>
            <Link href="/shop" className="text-sm font-semibold text-[#1d1d1d] hover:underline flex items-center space-x-1">
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}

      {/* Custom Tailoring Modal */}
      <CustomizationModal
        isOpen={customModalOpen}
        onClose={() => setCustomModalOpen(false)}
        onSave={(note) => setCustomNote(note)}
        productTitle={product.title}
      />
    </div>
  );
}
