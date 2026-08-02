'use client';

import React, { useState } from 'react';
import { X, Scissors, Check } from 'lucide-react';

interface CustomizationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (note: string) => void;
  productTitle: string;
}

export default function CustomizationModal({ isOpen, onClose, onSave, productTitle }: CustomizationModalProps) {
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hips, setHips] = useState('');
  const [length, setLength] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedNote = `Bespoke Fit: Bust ${bust || 'Std'}", Waist ${waist || 'Std'}", Hips ${hips || 'Std'}", Shirt Lgth ${length || 'Std'}". Notes: ${specialInstructions || 'None'}`;
    onSave(formattedNote);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-luxury-dark border border-neutral-800 p-6 rounded-lg shadow-2xl text-white relative animate-fade-in">
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2 border-b border-neutral-800 pb-4 mb-6">
          <Scissors className="w-5 h-5 text-white" />
          <div>
            <h3 className="font-serif text-lg uppercase tracking-wider">Bespoke Custom Tailoring</h3>
            <p className="text-[11px] text-neutral-400 font-sans">{productTitle}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-neutral-400 mb-1">Bust / Chest (Inches)</label>
              <input
                type="number"
                placeholder="e.g. 38"
                value={bust}
                onChange={(e) => setBust(e.target.value)}
                className="w-full bg-black border border-neutral-800 px-3 py-2 text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Waist (Inches)</label>
              <input
                type="number"
                placeholder="e.g. 30"
                value={waist}
                onChange={(e) => setWaist(e.target.value)}
                className="w-full bg-black border border-neutral-800 px-3 py-2 text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Hips (Inches)</label>
              <input
                type="number"
                placeholder="e.g. 40"
                value={hips}
                onChange={(e) => setHips(e.target.value)}
                className="w-full bg-black border border-neutral-800 px-3 py-2 text-white focus:outline-none focus:border-white"
              />
            </div>
            <div>
              <label className="block text-neutral-400 mb-1">Desired Length (Inches)</label>
              <input
                type="number"
                placeholder="e.g. 46"
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full bg-black border border-neutral-800 px-3 py-2 text-white focus:outline-none focus:border-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-neutral-400 mb-1">Sleeve / Lining / Special Stitching Notes</label>
            <textarea
              rows={3}
              placeholder="e.g. Full sleeves required, attach cotton slip lining, cigarette trouser cut..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full bg-black border border-neutral-800 p-3 text-white focus:outline-none focus:border-white"
            />
          </div>

          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white uppercase tracking-wider text-[11px]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-white text-black font-bold uppercase tracking-widest text-[11px] hover:bg-neutral-200 transition flex items-center space-x-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Measurements</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
