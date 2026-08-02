'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Printer, CheckCircle, Clock, Truck, ShieldCheck, FileText, X } from 'lucide-react';
import { getOrdersStore, Order } from '@/lib/data';

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedInvoice, setSelectedInvoice] = useState<Order | null>(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    setOrders([...getOrdersStore()]);
  };

  const handleStatusChange = async (orderId: string, newStatus: Order['status']) => {
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        loadOrders();
      }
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
            ORDER PROCESSING & LUXURY INVOICES
          </h1>
        </div>

        <div className="text-xs font-mono text-neutral-400">
          <span>Active Queue: <strong>{orders.length} Orders</strong></span>
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-6">
        {orders.map((ord) => (
          <div key={ord.id} className="bg-neutral-900 border border-neutral-800 p-6 rounded-lg space-y-4 shadow-xl">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center pb-4 border-b border-neutral-800 gap-4">
              <div>
                <span className="font-serif text-lg font-bold text-white uppercase block">
                  ORDER #{ord.orderNumber}
                </span>
                <span className="text-xs text-neutral-400 font-mono">Placed on: {ord.createdAt}</span>
              </div>

              {/* Status Update Selector */}
              <div className="flex items-center space-x-3">
                <span className="text-xs uppercase tracking-wider text-neutral-400 font-mono">Update Status:</span>
                <select
                  value={ord.status}
                  onChange={(e) => handleStatusChange(ord.id, e.target.value as any)}
                  className="bg-black border border-neutral-700 text-white text-xs px-3 py-1.5 uppercase font-bold rounded focus:outline-none focus:border-white"
                >
                  <option value="Pending">Pending</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                </select>

                <button
                  onClick={() => setSelectedInvoice(ord)}
                  className="bg-white text-black px-4 py-1.5 text-xs font-bold uppercase tracking-wider hover:bg-neutral-200 transition flex items-center space-x-1"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Generate Invoice</span>
                </button>
              </div>
            </div>

            {/* Customer Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-sans bg-black p-4 rounded border border-neutral-800/80">
              <div>
                <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">Customer</span>
                <span className="font-semibold text-white block">{ord.customerName}</span>
                <span className="text-neutral-400">{ord.customerEmail}</span>
              </div>

              <div>
                <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">Delivery Phone & City</span>
                <span className="font-semibold text-white block">{ord.customerPhone}</span>
                <span className="text-neutral-400">{ord.city} — {ord.address}</span>
              </div>

              <div>
                <span className="text-neutral-500 uppercase tracking-wider block text-[10px]">Payment Method & Total</span>
                <span className="font-semibold text-white block">{ord.paymentMethod}</span>
                <span className="font-bold text-emerald-400 text-sm">PKR {ord.total.toLocaleString()}</span>
              </div>
            </div>

            {/* Items List */}
            <div className="space-y-2">
              <span className="text-[10px] uppercase tracking-widest text-neutral-400 block font-mono">ORDERED ITEMS:</span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ord.items.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 bg-neutral-950 p-3 rounded border border-neutral-800 text-xs">
                    <div className="flex-1">
                      <h5 className="font-serif font-bold text-white uppercase">{item.title}</h5>
                      <p className="text-[10px] text-neutral-400">Size: {item.size} | Color: {item.color} | Qty: {item.quantity}</p>
                      {item.customNote && <p className="text-[10px] text-emerald-400 italic">Note: {item.customNote}</p>}
                    </div>
                    <span className="font-semibold text-white">PKR {(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Printable Invoice Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-white text-black p-8 rounded shadow-2xl relative space-y-6 font-sans">
            <button
              onClick={() => setSelectedInvoice(null)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-black p-2"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Invoice Header */}
            <div className="flex justify-between items-start border-b border-neutral-300 pb-6">
              <div>
                <h2 className="font-serif text-3xl font-bold tracking-[0.2em] uppercase">ZEBQUIL WEAR</h2>
                <span className="text-[10px] tracking-[0.4em] uppercase text-neutral-600 block">HAUTE COUTURE INVOICE</span>
              </div>
              <div className="text-right text-xs">
                <span className="font-bold text-sm block">INVOICE #{selectedInvoice.orderNumber}</span>
                <span className="text-neutral-600">Date: {selectedInvoice.createdAt}</span>
              </div>
            </div>

            {/* Bill To Info */}
            <div className="grid grid-cols-2 gap-6 text-xs border-b border-neutral-300 pb-6">
              <div>
                <h4 className="font-bold uppercase tracking-wider text-neutral-500 mb-1">Customer Details</h4>
                <p className="font-bold">{selectedInvoice.customerName}</p>
                <p>{selectedInvoice.customerEmail}</p>
                <p>{selectedInvoice.customerPhone}</p>
              </div>

              <div>
                <h4 className="font-bold uppercase tracking-wider text-neutral-500 mb-1">Shipping Address</h4>
                <p>{selectedInvoice.address}</p>
                <p>{selectedInvoice.city}, Pakistan</p>
                <p><strong>Payment:</strong> {selectedInvoice.paymentMethod}</p>
              </div>
            </div>

            {/* Line Items Table */}
            <table className="w-full text-left text-xs">
              <thead className="border-b border-neutral-300 font-bold uppercase tracking-wider text-neutral-600">
                <tr>
                  <th className="py-2">Item Description</th>
                  <th className="py-2">Size</th>
                  <th className="py-2 text-center">Qty</th>
                  <th className="py-2 text-right">Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200">
                {selectedInvoice.items.map((item, i) => (
                  <tr key={i}>
                    <td className="py-2.5 font-bold uppercase">{item.title}</td>
                    <td className="py-2.5">{item.size}</td>
                    <td className="py-2.5 text-center">{item.quantity}</td>
                    <td className="py-2.5 text-right">PKR {(item.price * item.quantity).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="border-t border-neutral-400 pt-4 flex justify-between items-center text-sm font-bold">
              <span>Total Amount Payable (COD)</span>
              <span className="text-base">PKR {selectedInvoice.total.toLocaleString()}</span>
            </div>

            {/* Print Action */}
            <div className="pt-4 flex justify-end space-x-3 print:hidden">
              <button
                onClick={() => window.print()}
                className="bg-black text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-neutral-800 transition flex items-center space-x-1"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Receipt</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
