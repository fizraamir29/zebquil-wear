'use client';
import React from 'react';
import { Users } from 'lucide-react';

const MOCK_CUSTOMERS = [
  { name: 'Fatima Noor', email: 'fatima@gmail.com', city: 'Lahore', orders: 3, spent: 89700, joined: '2026-01-15' },
  { name: 'Ayesha Khan', email: 'ayesha@hotmail.com', city: 'Karachi', orders: 1, spent: 29900, joined: '2026-02-20' },
  { name: 'Zara Malik', email: 'zara@gmail.com', city: 'Islamabad', orders: 5, spent: 152000, joined: '2025-12-10' },
  { name: 'Ahmed Raza', email: 'ahmed@yahoo.com', city: 'Lahore', orders: 2, spent: 63000, joined: '2026-03-05' },
  { name: 'Sara Qureshi', email: 'sara@gmail.com', city: 'Multan', orders: 1, spent: 18500, joined: '2026-04-01' },
];

export default function CustomersPage() {
  return (
    <div className="p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#1d2327]">Customers</h1>
        <div className="flex items-center space-x-2 bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold">
          <Users className="w-3.5 h-3.5" />
          <span>142 Registered</span>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-[#c3c4c7] shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-[#f0f0f1]">
          <h2 className="font-bold text-[#1d2327] text-sm">Patron List</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#f6f7f7] border-b border-[#e0e0e0]">
              <tr>
                {['Name', 'Email', 'City', 'Orders', 'Total Spent', 'Joined'].map((h) => (
                  <th key={h} className="px-4 py-2.5 text-left text-xs font-semibold text-neutral-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f1]">
              {MOCK_CUSTOMERS.map((c) => (
                <tr key={c.email} className="hover:bg-[#f6f7f7] transition">
                  <td className="px-4 py-3 font-semibold text-[#1d2327]">{c.name}</td>
                  <td className="px-4 py-3 text-neutral-500">{c.email}</td>
                  <td className="px-4 py-3 text-neutral-500">{c.city}</td>
                  <td className="px-4 py-3 font-bold text-[#2271b1]">{c.orders}</td>
                  <td className="px-4 py-3 font-bold text-[#1d2327]">PKR {c.spent.toLocaleString()}</td>
                  <td className="px-4 py-3 text-neutral-400 text-xs">{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
