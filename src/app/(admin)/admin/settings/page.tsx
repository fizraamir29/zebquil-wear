'use client';
import React, { useState, useEffect } from 'react';
import { Settings, Save, Store, Truck, Mail, ShieldCheck, Megaphone } from 'lucide-react';
import { useAnnouncementStore } from '@/lib/announcementStore';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const { text: announcementText, isEnabled, setAnnouncement, toggleAnnouncement } = useAnnouncementStore();
  const [localAnnouncement, setLocalAnnouncement] = useState('');

  useEffect(() => {
    setLocalAnnouncement(announcementText);
  }, [announcementText]);

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setAnnouncement(localAnnouncement);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  }

  return (
    <div className="p-6 sm:p-8 space-y-6">
      <h1 className="text-2xl font-bold text-[#1d2327]">Settings</h1>

      <form onSubmit={handleSave} className="space-y-5 max-w-2xl font-sans">
        
        {/* Top Announcement Bar Manager */}
        <div className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#f0f0f1]">
            <div className="flex items-center space-x-2">
              <Megaphone className="w-4 h-4 text-[#2271b1]" />
              <h2 className="font-bold text-[#1d2327] text-sm">Top Marquee Announcement Bar</h2>
            </div>
            <label className="flex items-center space-x-2 text-xs font-semibold text-neutral-600 cursor-pointer">
              <input
                type="checkbox"
                checked={isEnabled}
                onChange={(e) => toggleAnnouncement(e.target.checked)}
                className="rounded text-[#2271b1] focus:ring-[#2271b1]"
              />
              <span>Enable Announcement Bar</span>
            </label>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider block">
              Marquee Ticker Text (Infinite Looping Scrolling Text)
            </label>
            <textarea
              rows={3}
              value={localAnnouncement}
              onChange={(e) => setLocalAnnouncement(e.target.value)}
              placeholder="e.g. ✦ FREE EXPRESS SHIPPING ✦ FESTIVE SALE UP TO 40% OFF ✦..."
              className="w-full border border-[#c3c4c7] rounded-lg p-3 text-xs text-[#1d2327] focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]/30 transition"
            />
            <p className="text-[11px] text-neutral-400">
              This text will scroll infinitely across the top black banner on the storefront.
            </p>
          </div>
        </div>

        {[
          { icon: Store, title: 'Store Details', fields: [
            { label: 'Store Name', defaultValue: 'ZEBQUIL WEAR' },
            { label: 'Store URL', defaultValue: 'https://zebquilwear.com' },
            { label: 'Contact Email', defaultValue: 'hello@zebquilwear.com' },
            { label: 'WhatsApp Number', defaultValue: '+92 300 1234567' },
          ]},
          { icon: Truck, title: 'Shipping', fields: [
            { label: 'Free Shipping Threshold (PKR)', defaultValue: '5000' },
            { label: 'Standard Shipping Fee (PKR)', defaultValue: '350' },
          ]},
          { icon: ShieldCheck, title: 'Security', fields: [
            { label: 'Admin Email', defaultValue: 'admin@zebquilwear.com' },
            { label: 'Admin Password', defaultValue: '••••••••••••', type: 'password' },
          ]},
        ].map(({ icon: Icon, title, fields }) => (
          <div key={title} className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm p-5 space-y-4">
            <div className="flex items-center space-x-2 pb-3 border-b border-[#f0f0f1]">
              <Icon className="w-4 h-4 text-[#2271b1]" />
              <h2 className="font-bold text-[#1d2327] text-sm">{title}</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {fields.map(({ label, defaultValue, type }) => (
                <div key={label} className="space-y-1">
                  <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wider">{label}</label>
                  <input
                    type={type || 'text'}
                    defaultValue={defaultValue}
                    className="w-full border border-[#c3c4c7] rounded-lg px-3 py-2.5 text-sm text-[#1d2327] focus:outline-none focus:border-[#2271b1] focus:ring-1 focus:ring-[#2271b1]/30 transition"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}

        <button
          type="submit"
          className="flex items-center space-x-2 bg-[#2271b1] text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-[#135e96] transition shadow-sm"
        >
          <Save className="w-4 h-4" />
          <span>{saved ? '✓ Saved & Applied Live!' : 'Save Settings'}</span>
        </button>
      </form>
    </div>
  );
}
