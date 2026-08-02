'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Plus, Trash2, Edit3, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { getProductsStore, Product } from '@/lib/data';

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Women' | 'Men' | 'Bridal' | 'Shoes' | 'Accessories'>('Women');
  const [subCategory, setSubCategory] = useState('Luxury Formal');
  const [price, setPrice] = useState('');
  const [salePrice, setSalePrice] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [stock, setStock] = useState('15');
  const [sizes, setSizes] = useState('S, M, L, XL');
  const [isPublishing, setIsPublishing] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(getProductsStore());
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price) {
      alert('Please enter title and price');
      return;
    }

    setIsPublishing(true);

    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          category,
          subCategory,
          price: Number(price),
          salePrice: salePrice ? Number(salePrice) : undefined,
          description,
          images: [
            imageUrl || 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=80',
            'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1000&q=80'
          ],
          sizes: sizes.split(',').map((s) => s.trim()),
          stock: Number(stock),
          featured: true
        })
      });

      const data = await res.json();

      if (data.success) {
        alert('✨ Success! Product published live to storefront catalog.');
        setIsModalOpen(false);
        // Reset fields
        setTitle('');
        setPrice('');
        setSalePrice('');
        setDescription('');
        setImageUrl('');
        loadProducts();
      } else {
        alert(data.message || 'Error creating product.');
      }
    } catch (err) {
      alert('Network error.');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Are you sure you want to remove this product from store?')) return;
    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      loadProducts();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6 sm:p-10 space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-neutral-800 gap-4">
        <div>
          <Link href="/admin" className="text-xs uppercase tracking-widest text-neutral-400 hover:text-white flex items-center space-x-1 mb-2 font-mono">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <h1 className="font-serif text-3xl uppercase tracking-wider font-bold text-white">
            PRODUCT MANAGEMENT & LIVE PUBLISHING
          </h1>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-white text-black px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-neutral-200 transition flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Publish New Product</span>
        </button>
      </div>

      {/* Product List Table */}
      <div className="bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden p-6 space-y-4">
        <h3 className="font-serif text-xl uppercase tracking-wider text-white">Live Catalog ({products.length} Items)</h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-black text-neutral-400 uppercase tracking-widest border-b border-neutral-800">
              <tr>
                <th className="p-3">Product</th>
                <th className="p-3">Category</th>
                <th className="p-3">Regular Price</th>
                <th className="p-3">Sale Price</th>
                <th className="p-3">Stock</th>
                <th className="p-3">Rating</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-800">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-neutral-800/50 transition">
                  <td className="p-3 flex items-center space-x-3">
                    <div className="relative w-12 h-14 bg-black overflow-hidden rounded flex-shrink-0">
                      <Image src={p.images[0]} alt={p.title} fill className="object-cover" />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-white uppercase block">{p.title}</span>
                      <span className="text-[10px] text-neutral-500 font-mono">SKU: {p.sku}</span>
                    </div>
                  </td>
                  <td className="p-3 text-neutral-300">{p.category}</td>
                  <td className="p-3 font-semibold text-white">PKR {p.price.toLocaleString()}</td>
                  <td className="p-3 text-emerald-400 font-semibold">{p.salePrice ? `PKR ${p.salePrice.toLocaleString()}` : '-'}</td>
                  <td className="p-3 font-mono">{p.stock} units</td>
                  <td className="p-3 text-neutral-300">★ {p.rating}</td>
                  <td className="p-3 text-right">
                    <button
                      onClick={() => handleDeleteProduct(p.id)}
                      className="p-2 text-neutral-500 hover:text-red-400 transition"
                      aria-label="Delete product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-neutral-900 border border-neutral-800 p-6 sm:p-8 rounded-lg text-white space-y-6 shadow-2xl relative">
            <h3 className="font-serif text-2xl uppercase tracking-wider border-b border-neutral-800 pb-3 flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-white" />
              <span>Publish Product To Frontend</span>
            </h3>

            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs font-sans">
              <div>
                <label className="block text-neutral-400 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. EMERALD NOIR VELVET SHIRT"
                  className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-400 mb-1">Category *</label>
                  <select
                    value={category}
                    onChange={(e: any) => setCategory(e.target.value)}
                    className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                  >
                    <option value="Women">Women</option>
                    <option value="Men">Men</option>
                    <option value="Bridal">Bridal</option>
                    <option value="Shoes">Shoes</option>
                    <option value="Accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Sub Category</label>
                  <input
                    type="text"
                    value={subCategory}
                    onChange={(e) => setSubCategory(e.target.value)}
                    placeholder="e.g. Luxury Velvet"
                    className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-neutral-400 mb-1">Regular Price (PKR) *</label>
                  <input
                    type="number"
                    required
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="34500"
                    className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-neutral-400 mb-1">Sale Discount Price (Optional)</label>
                  <input
                    type="number"
                    value={salePrice}
                    onChange={(e) => setSalePrice(e.target.value)}
                    placeholder="29900"
                    className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">High-Res Image URL (Unsplash or CDN)</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Available Sizes (Comma Separated)</label>
                <input
                  type="text"
                  value={sizes}
                  onChange={(e) => setSizes(e.target.value)}
                  placeholder="XS, S, M, L, XL"
                  className="w-full bg-black border border-neutral-800 text-white px-4 py-3 focus:outline-none focus:border-white"
                />
              </div>

              <div>
                <label className="block text-neutral-400 mb-1">Description</label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the fabric, tilla embroidery, dupatta details..."
                  className="w-full bg-black border border-neutral-800 text-white p-3 focus:outline-none focus:border-white"
                />
              </div>

              <div className="pt-4 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 bg-neutral-800 text-neutral-300 hover:text-white uppercase tracking-widest text-[11px]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isPublishing}
                  className="px-6 py-2.5 bg-white text-black font-bold uppercase tracking-widest text-[11px] hover:bg-neutral-200 transition"
                >
                  {isPublishing ? 'Publishing...' : 'Publish Live Now'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
