"use client";

import { useEffect } from "react";
import { X, Printer } from "lucide-react";
import { formatIDR } from "@/lib/utils";
import { printReceipt } from "@/lib/printUtils";
import type { Order } from "@/lib/redis";

interface OrderDetailsModalProps {
  order: Order | null;
  branchName?: string;
  onClose: () => void;
}

export default function OrderDetailsModal({ order, branchName, onClose }: OrderDetailsModalProps) {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          <div>
            <h3 className="font-700 text-[#362321]">Detail Transaksi</h3>
            <p className="text-xs text-gray-400 font-mono mt-0.5">{order.orderNumber || order.id}</p>
            {branchName && <p className="text-xs text-[#C8A36E] font-600 mt-1">Cabang: {branchName}</p>}
          </div>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => printReceipt(order, branchName ? `FreeNow - ${branchName}` : "FreeNow Bakery & Ice Cream")} 
              className="p-2 rounded-full hover:bg-gray-100 text-gray-500 hover:text-[#C8A36E] transition-colors"
              title="Print Receipt"
            >
              <Printer size={20} />
            </button>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 transition-colors">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-5 flex-1 overflow-y-auto space-y-6">
          {/* Customer Info */}
          <div>
            <h4 className="text-xs font-700 text-gray-400 uppercase tracking-wider mb-2">Informasi Pembeli</h4>
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-100 space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Nama</span>
                <span className="text-sm font-600 text-[#362321]">{order.customerName}</span>
              </div>
              {order.customerWhatsapp && (
                <div className="flex justify-between">
                  <span className="text-sm text-gray-500">No. HP/WA</span>
                  <span className="text-sm font-600 text-[#362321]">{order.customerWhatsapp}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Status</span>
                <span className={`text-[10px] font-700 px-2 py-0.5 rounded-full ${
                  order.status === "PAID" ? "bg-yellow-100 text-yellow-700" :
                  order.status === "PROCESSING" ? "bg-blue-100 text-blue-700" :
                  order.status === "DELIVERED" ? "bg-green-100 text-green-700" :
                  "bg-gray-100 text-gray-600"
                }`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-500">Waktu</span>
                <span className="text-sm font-500 text-[#362321]">{new Date(order.createdAt).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</span>
              </div>
            </div>
          </div>

          {/* Items */}
          <div>
            <h4 className="text-xs font-700 text-gray-400 uppercase tracking-wider mb-2">Rincian Pembelian</h4>
            <div className="space-y-3">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex justify-between">
                  <div className="flex-1 pr-4">
                    <p className="text-sm font-600 text-[#362321]">
                      {item.quantity}x {item.productName}
                    </p>
                    {item.selectedToppings && item.selectedToppings.length > 0 && (
                      <div className="mt-1">
                        {item.productId === "bulk-box" ? (
                          <div className="flex flex-col gap-1">
                            <span className="text-xs font-700 text-[#362321]">Isi Box:</span>
                            {item.selectedToppings.map((top, tIdx) => (
                              <p key={tIdx} className="text-xs text-gray-500 ml-2">• {top}</p>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-gray-500">
                            + {item.selectedToppings.join(', ')}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-600 text-[#362321]">{formatIDR(item.unitPrice * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Totals */}
          <div className="border-t border-gray-100 pt-4 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-600 text-[#362321]">{formatIDR(order.subtotal)}</span>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-200">
              <span className="font-700 text-[#362321]">Total Bayar (Pembeli)</span>
              <span className="font-800 text-lg text-[#362321]">{formatIDR(order.totalAmount)}</span>
            </div>
            
            {/* Fees */}
            {(() => {
              const isCash = (order as any).isPosOrder && !order.xenditInvoiceId;
              const xenditFee = isCash ? 0 : order.totalAmount * 0.00784;

              return (
                <>
                  {!isCash && (
                    <div className="flex justify-between items-center text-sm text-red-500 pt-2">
                      <span>Biaya Layanan (Xendit)</span>
                      <span className="font-600">-{formatIDR(xenditFee)}</span>
                    </div>
                  )}
                  {/* Clean Money */}
                  <div className="flex justify-between items-center pt-2 border-t border-dashed border-gray-200 bg-[#F0FFF4] -mx-5 px-5 pb-4 mt-2">
                    <span className="font-700 text-[#15803d]">Pendapatan Bersih</span>
                    <span className="font-900 text-xl text-[#16a34a]">{formatIDR(order.totalAmount - xenditFee)}</span>
                  </div>
                </>
              );
            })()}
          </div>
          
          {(order as any).orderNotes && (
            <div className="bg-orange-50 p-3 rounded-xl border border-orange-100">
              <p className="text-xs font-700 text-orange-800 mb-1">Catatan Pesanan:</p>
              <p className="text-sm text-orange-900">{String((order as any).orderNotes)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
