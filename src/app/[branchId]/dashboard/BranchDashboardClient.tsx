"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Bell } from "lucide-react";
import type { Order } from "@/lib/redis";
import { formatIDR } from "@/lib/utils";
import OrderDetailsModal from "@/components/admin/OrderDetailsModal";
import { confirmOrderPickup, confirmOrderPayment, cancelOrder } from "@/app/actions/orders";
import { useBranchContext } from "../BranchContext";

type TimeRange = "today" | "7" | "14" | "30" | "90" | "ALL";

export default function BranchDashboardClient() {
  const { branch, liveOrders } = useBranchContext();
  const [timeRange, setTimeRange] = useState<TimeRange>("today");
  const [showCancelledOrders, setShowCancelledOrders] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  // ── Dashboard Computations ─────────────────────────────────────────────────
  const now = new Date().getTime();
  const filteredOrders = liveOrders.filter((order) => {
    if (timeRange === "ALL") return true;
    const orderTime = new Date(order.createdAt).getTime();
    const daysDiff = (now - orderTime) / (1000 * 3600 * 24);
    
    if (timeRange === "today") {
      const today = new Date();
      const orderDate = new Date(order.createdAt);
      return orderDate.getDate() === today.getDate() && 
             orderDate.getMonth() === today.getMonth() && 
             orderDate.getFullYear() === today.getFullYear();
    }
    
    return daysDiff <= parseInt(timeRange);
  });

  const paidOrders = filteredOrders.filter(
    (o) => o.status === "PAID" || o.status === "DELIVERED" || o.status === "PROCESSING"
  );

  let totalRevenue = 0;
  let totalFees = 0;

  paidOrders.forEach((o) => {
    const isCash = (o as any).isPosOrder && !o.xenditInvoiceId;
    const xenditFee = isCash ? 0 : o.totalAmount * 0.00784;
    const orderFees = xenditFee;
    
    totalFees += orderFees;
    totalRevenue += (o.totalAmount - orderFees);
  });

  const ITEMS_PER_PAGE = 6;
  const pendingOrders = filteredOrders.filter(o => o.status === "PENDING" && !o.xenditInvoiceId);
  const waitingOrders = filteredOrders.filter(o => o.status === "PAID" || o.status === "PROCESSING");
  const completedOrders = filteredOrders.filter(o => o.status === "DELIVERED");
  const cancelledOrders = filteredOrders.filter(o => o.status === "CANCELLED" && !o.xenditInvoiceId);

  const paginatedCompletedOrders = completedOrders.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  // ── Notifications Logic ──────────────────────────────────────────────────
  const [activeAlert, setActiveAlert] = useState<"PENDING" | "WAITING" | "COMPLETED" | null>(null);
  
  const playNotificationSound = useCallback(() => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, audioCtx.currentTime); 
      oscillator.frequency.exponentialRampToValueAtTime(440, audioCtx.currentTime + 0.5);
      
      gainNode.gain.setValueAtTime(0.5, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      console.error("Audio playback failed", e);
    }
  }, []);

  const prevCounts = useRef({ pending: pendingOrders.length, waiting: waitingOrders.length, completed: completedOrders.length });
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    const currentPending = pendingOrders.length;
    const currentWaiting = waitingOrders.length;
    const currentCompleted = completedOrders.length;

    const increased = {
      pending: currentPending > prevCounts.current.pending,
      waiting: currentWaiting > prevCounts.current.waiting,
      completed: currentCompleted > prevCounts.current.completed,
    };

    let alertType: "PENDING" | "WAITING" | "COMPLETED" | null = null;
    if (increased.pending) alertType = "PENDING";
    else if (increased.waiting) alertType = "WAITING";
    else if (increased.completed) alertType = "COMPLETED";

    if (alertType) {
      playNotificationSound();
      setActiveAlert(alertType);
      const timer = setTimeout(() => setActiveAlert(null), 3000);
      
      prevCounts.current = { pending: currentPending, waiting: currentWaiting, completed: currentCompleted };
      return () => clearTimeout(timer);
    } else {
      prevCounts.current = { pending: currentPending, waiting: currentWaiting, completed: currentCompleted };
    }
  }, [pendingOrders.length, waitingOrders.length, completedOrders.length, playNotificationSound]);

  const OrderListSection = ({ title, orders, emptyMessage, showAction = false, isAlerting = false }: { title: string, orders: Order[], emptyMessage: string, showAction?: boolean, isAlerting?: boolean }) => (
    <div className={`bg-white rounded-2xl shadow-sm border ${isAlerting ? 'border-amber-400' : 'border-gray-100'} p-6 mb-6 transition-colors duration-500`}>
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-700 text-[#1E3932] flex items-center gap-2">
          {title} 
          <span className="text-sm font-normal text-gray-500 ml-1">({orders.length})</span>
          {isAlerting && <Bell className="animate-bounce text-amber-500 ml-2" size={20} />}
        </h3>
      </div>
      
      {orders.length === 0 ? (
        <div className="text-center py-8">
          <span className="text-3xl mb-3 block">📋</span>
          <p className="text-sm text-gray-500">{emptyMessage}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order, index) => (
            <div key={order.id} className="w-full flex flex-col p-4 rounded-xl border border-gray-100 hover:border-[#007042] transition-all gap-4 bg-white shadow-xs">
              <button
                onClick={() => setSelectedOrder(order)}
                className="w-full text-left flex flex-row items-start justify-between gap-4"
              >
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <span className="font-700 text-gray-400 w-6 text-center shrink-0">#{index + 1}</span>
                  <div className="min-w-0">
                    <p className="font-600 text-[#1E3932] flex items-center gap-2 flex-wrap">
                      <span className="truncate">{order.customerName}</span>
                      {(order as any).isPosOrder && (
                        <span className="px-1.5 py-0.5 rounded text-[10px] font-700 bg-gray-100 text-gray-600 shrink-0">POS</span>
                      )}
                    </p>
                    <p className="text-xs text-gray-500 uppercase tracking-wider mt-1 truncate">
                      {order.orderNumber || order.id} • {new Date(order.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                    </p>
                    <div className="mt-2 space-y-1">
                      {order.items?.map((item, i) => (
                        <div key={i} className="text-xs text-gray-600">
                          <span className="font-600">{item.quantity}x {item.productName}</span>
                          {item.selectedToppings && item.selectedToppings.length > 0 && (
                            <span className="text-gray-400">
                              {item.productId === 'bulk-box' 
                                ? ` [Selection: ${item.selectedToppings.join(', ')}]` 
                                : ` (+ ${item.selectedToppings.join(', ')})`}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="text-right shrink-0 pl-2">
                  <p className="font-700 text-[#1E3932]">{formatIDR(order.totalAmount)}</p>
                  <span className={`inline-block mt-1 text-[10px] font-700 px-2 py-0.5 rounded-full ${
                    order.status === "PAID" ? "bg-amber-100 text-amber-800" :
                    order.status === "PROCESSING" ? "bg-blue-100 text-blue-700" :
                    order.status === "DELIVERED" ? "bg-emerald-100 text-emerald-800" :
                    order.status === "PENDING" ? "bg-red-100 text-red-700" :
                    "bg-gray-100 text-gray-600"
                  }`}>
                    {order.status === "PENDING" ? "UNPAID" : 
                     order.status === "PAID" ? "READY FOR PICKUP" : 
                     order.status === "DELIVERED" ? "COMPLETED" : 
                     order.status === "PROCESSING" ? "PREPARING" : order.status}
                  </span>
                </div>
              </button>
              
              {showAction && order.status === "PENDING" && (
                <div className="flex items-center gap-2 pt-3 border-t border-gray-100 w-full">
                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      await confirmOrderPayment(order.id, branch.id);
                    }}
                    className="flex-1 px-3 py-2 bg-[#007042] hover:bg-[#1E3932] text-white font-700 rounded-lg text-sm transition-colors text-center truncate shadow-xs"
                  >
                    Accept Payment
                  </button>
                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      if (confirm("Are you sure you want to cancel this order?")) {
                        await cancelOrder(order.id, branch.id);
                      }
                    }}
                    className="flex-1 px-3 py-2 bg-red-100 hover:bg-red-200 text-red-600 font-700 rounded-lg text-sm transition-colors text-center truncate"
                  >
                    Cancel Order
                  </button>
                </div>
              )}
              {showAction && (order.status === "PAID" || order.status === "PROCESSING") && (
                <div className="pt-3 border-t border-gray-100 w-full">
                  <button
                    onClick={async (e) => {
                      e.stopPropagation();
                      await confirmOrderPickup(order.id, branch.id);
                    }}
                    className="w-full px-4 py-2 bg-[#007042] hover:bg-[#1E3932] text-white font-700 rounded-lg text-sm transition-colors text-center truncate shadow-xs"
                  >
                    Mark as Fulfilled / Picked Up
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-8 bg-[#F5F7FB]">
      <div className="w-full max-w-none">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-800 text-[#1E3932]">Sanctuary Orders Queue</h1>
            <p className="text-sm text-gray-500">Live order status, kitchen prep, and fulfillment tracking</p>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
            <button 
              onClick={() => setShowCancelledOrders(!showCancelledOrders)}
              className={`px-3.5 py-2 border rounded-xl text-sm font-600 outline-none transition-colors ${showCancelledOrders ? 'bg-red-50 border-red-200 text-red-600' : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'}`}
            >
              {showCancelledOrders ? "Back to Active Queue" : "Show Cancelled Orders"}
            </button>
            <select
              value={timeRange}
              onChange={(e) => {
                setTimeRange(e.target.value as TimeRange);
                setCurrentPage(1);
              }}
              className="px-3.5 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 outline-none text-[#1E3932] focus:border-[#007042]"
            >
              <option value="today">Today</option>
              <option value="7">Last 7 Days</option>
              <option value="14">Last 14 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
              <option value="ALL">All Time</option>
            </select>
          </div>
        </div>

        {/* Orders Queue Board */}
        {showCancelledOrders ? (
          <div className="grid grid-cols-1 gap-6">
            <OrderListSection title="Cancelled Orders" orders={cancelledOrders} emptyMessage="No cancelled orders found." />
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Column 1: Unpaid Orders */}
            <div>
              <OrderListSection 
                title="Unpaid Orders" 
                orders={pendingOrders} 
                emptyMessage="No unpaid orders at this time." 
                showAction={true} 
                isAlerting={activeAlert === "PENDING"} 
              />
            </div>
            
            {/* Column 2: Preparation & Pickup Queue */}
            <div>
              <OrderListSection 
                title="Queue to Prepare & Pickup" 
                orders={waitingOrders} 
                emptyMessage="No orders awaiting preparation or pickup." 
                showAction={true} 
                isAlerting={activeAlert === "WAITING"} 
              />
            </div>

            {/* Column 3: Fulfillment History */}
            <div className={`bg-white rounded-2xl shadow-sm border ${activeAlert === "COMPLETED" ? 'border-amber-400' : 'border-gray-100'} p-6 h-fit transition-colors duration-500`}>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-700 text-[#1E3932] flex items-center gap-2">
                  Fulfillment History (Completed)
                  <span className="text-sm font-normal text-gray-500 ml-1">({completedOrders.length})</span>
                  {activeAlert === "COMPLETED" && <Bell className="animate-bounce text-amber-500 ml-2" size={20} />}
                </h3>
              </div>
              
              {paginatedCompletedOrders.length === 0 ? (
                <div className="text-center py-12">
                  <span className="text-4xl mb-3 block">☕</span>
                  <p className="text-sm text-gray-500">No completed transactions found for this period.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {paginatedCompletedOrders.map((order, index) => (
                    <button
                      key={order.id}
                      onClick={() => setSelectedOrder(order)}
                      className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-[#007042] hover:shadow-sm transition-all gap-4 bg-white"
                    >
                      <div className="flex items-start sm:items-center gap-3">
                        <span className="font-700 text-gray-400 w-6 text-center shrink-0">#{((currentPage - 1) * ITEMS_PER_PAGE) + index + 1}</span>
                        <div>
                          <p className={`font-600 text-[#1E3932] flex items-center gap-2 ${order.status === 'CANCELLED' ? 'text-gray-400 line-through' : ''}`}>
                            {order.customerName}
                            {(order as any).isPosOrder && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-700 bg-gray-100 text-gray-600">POS</span>
                            )}
                          </p>
                          <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                            {order.orderNumber || order.id} • {new Date(order.createdAt).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}
                          </p>
                          <div className="mt-2 space-y-1">
                            {order.items?.map((item, i) => (
                              <div key={i} className="text-xs text-gray-600">
                                <span className="font-600">{item.quantity}x {item.productName}</span>
                                {item.selectedToppings && item.selectedToppings.length > 0 && (
                                  <span className="text-gray-400">
                                    {item.productId === 'bulk-box' 
                                      ? ` [Selection: ${item.selectedToppings.join(', ')}]` 
                                      : ` (+ ${item.selectedToppings.join(', ')})`}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <p className={`font-700 text-[#1E3932] ${order.status === 'CANCELLED' ? 'text-gray-400 line-through' : ''}`}>{formatIDR(order.totalAmount)}</p>
                        <span className={`inline-block mt-1 text-[10px] font-700 px-2 py-0.5 rounded-full ${
                          order.status === "PAID" ? "bg-amber-100 text-amber-800" :
                          order.status === "PROCESSING" ? "bg-blue-100 text-blue-700" :
                          order.status === "DELIVERED" ? "bg-emerald-100 text-emerald-800" :
                          order.status === "CANCELLED" ? "bg-red-100 text-red-700" :
                          order.status === "PENDING" ? "bg-red-100 text-red-700" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {order.status === "CANCELLED" ? "CANCELLED" : "COMPLETED"}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <OrderDetailsModal order={selectedOrder} branchName={branch.name} onClose={() => setSelectedOrder(null)} />
    </div>
  );
}
