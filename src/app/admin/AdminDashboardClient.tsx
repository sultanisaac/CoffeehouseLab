"use client";

import { useState, useMemo } from "react";
import { formatIDR } from "@/lib/utils";
import { TrendingUp, Store, Clock, Award, Activity, ReceiptText, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";
import type { Order, Product, DynamicCategory } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts";
import { format } from "date-fns";
import { enGB } from "date-fns/locale";

interface Props {
  allOrders: Order[];
  activeProductsCount: number;
  totalProductsCount: number;
  branches: BranchConfig[];
  products: Product[];
  categories: DynamicCategory[];
}

type TimeRange = "today" | "7" | "14" | "30" | "90" | "ALL" | "CUSTOM";

export default function AdminDashboardClient({ allOrders, activeProductsCount, totalProductsCount, branches, products, categories }: Props) {
  const [timeRange, setTimeRange] = useState<TimeRange>("today");
  const [selectedBranch, setSelectedBranch] = useState<string>("ALL");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [chartMetric, setChartMetric] = useState<"quantity" | "revenue">("quantity");
  
  const [customStartDate, setCustomStartDate] = useState<string>('');
  const [customEndDate, setCustomEndDate] = useState<string>('');
  
  const [topSellersPage, setTopSellersPage] = useState(1);
  const topSellersPerPage = 5;
  
  const [liveActivityPage, setLiveActivityPage] = useState(1);
  const liveActivityPerPage = 6;

  // Filter by time range and branch
  const now = new Date().getTime();
  const filteredOrders = allOrders.filter((order) => {
    // Time filter
    let timeMatch = true;
    if (timeRange !== "ALL") {
      const orderTime = new Date(order.createdAt).getTime();
      const daysDiff = (now - orderTime) / (1000 * 3600 * 24);
      
      if (timeRange === "today") {
        const today = new Date();
        const orderDate = new Date(order.createdAt);
        timeMatch = 
          orderDate.getDate() === today.getDate() && 
          orderDate.getMonth() === today.getMonth() && 
          orderDate.getFullYear() === today.getFullYear();
      } else if (timeRange === "CUSTOM") {
        const start = customStartDate ? new Date(customStartDate).getTime() : 0;
        const end = customEndDate ? new Date(customEndDate).setHours(23, 59, 59, 999) : Infinity;
        timeMatch = orderTime >= start && orderTime <= end;
      } else {
        timeMatch = daysDiff <= parseInt(timeRange);
      }
    }

    let branchMatch = true;
    if (selectedBranch !== "ALL") {
      branchMatch = order.branch === selectedBranch;
    }

    return timeMatch && branchMatch;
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

  const { categorySales, productSales } = useMemo(() => {
    const productCategoryMap: Record<string, string> = {};
    products.forEach((p) => {
      productCategoryMap[p.id] = p.category;
    });

    const catSales: Record<string, { qty: number; rev: number }> = {};
    const prodSales: Record<string, Record<string, { name: string; qty: number; rev: number }>> = {};

    paidOrders.forEach((order) => {
      order.items.forEach((item) => {
        const catId = productCategoryMap[item.productId] || "UNCATEGORIZED";
        if (!catSales[catId]) catSales[catId] = { qty: 0, rev: 0 };
        if (!prodSales[catId]) prodSales[catId] = {};
        if (!prodSales[catId][item.productId]) {
          prodSales[catId][item.productId] = { name: item.productName, qty: 0, rev: 0 };
        }

        catSales[catId].qty += item.quantity;
        catSales[catId].rev += item.quantity * item.unitPrice;
        
        prodSales[catId][item.productId].qty += item.quantity;
        prodSales[catId][item.productId].rev += item.quantity * item.unitPrice;
      });
    });

    return { categorySales: catSales, productSales: prodSales };
  }, [paidOrders, products]);

  const pieData = useMemo(() => {
    return Object.entries(categorySales).map(([catId, data]) => {
      const catInfo = categories.find((c) => c.id === catId);
      return {
        id: catId,
        name: catInfo ? catInfo.name : "Other Offerings",
        emoji: catInfo ? catInfo.emoji : "☕",
        value: chartMetric === "quantity" ? data.qty : data.rev,
      };
    }).filter(d => d.value > 0);
  }, [categorySales, categories, chartMetric]);

  const pieTotal = useMemo(() => {
    return pieData.reduce((acc, curr) => acc + curr.value, 0);
  }, [pieData]);

  const dailyData = useMemo(() => {
    const grouped: Record<string, { dateStr: string; dateObj: Date; online: number; pos: number; custom: number; total: number; fees: number; orderCount: number }> = {};

    paidOrders.forEach((o) => {
      const dateKey = format(o.createdAt, "yyyy-MM-dd");
      if (!grouped[dateKey]) {
        grouped[dateKey] = {
          dateStr: format(o.createdAt, "dd MMM", { locale: enGB }),
          dateObj: new Date(o.createdAt),
          online: 0,
          pos: 0,
          custom: 0,
          total: 0,
          fees: 0,
          orderCount: 0,
        };
      }
      
      const isCash = (o as any).isPosOrder && !o.xenditInvoiceId;
      const xenditFee = isCash ? 0 : o.totalAmount * 0.00784;
      const orderFees = xenditFee;
      const netIncome = o.totalAmount - orderFees;

      if ((o as any).isPosOrder) grouped[dateKey].pos += netIncome;
      else grouped[dateKey].online += netIncome;

      grouped[dateKey].total += netIncome;
      grouped[dateKey].fees += orderFees;
      grouped[dateKey].orderCount += 1;
    });

    return Object.values(grouped).sort((a, b) => a.dateObj.getTime() - b.dateObj.getTime());
  }, [paidOrders]);

  const branchComparisonData = useMemo(() => {
    const grouped: Record<string, { branchName: string; netIncome: number; fees: number }> = {};
    
    branches.forEach(b => {
      grouped[b.id] = { branchName: b.name, netIncome: 0, fees: 0 };
    });

    paidOrders.forEach((o) => {
      const bId = o.branch || "Flagship Lab";
      if (!grouped[bId]) {
         const bInfo = branches.find(b => b.id === bId);
         grouped[bId] = { branchName: bInfo ? bInfo.name : bId, netIncome: 0, fees: 0 };
      }
      const isCash = (o as any).isPosOrder && !o.xenditInvoiceId;
      const xenditFee = isCash ? 0 : o.totalAmount * 0.00784;
      const orderFees = xenditFee;
      const netIncome = o.totalAmount - orderFees;

      grouped[bId].netIncome += netIncome;
      grouped[bId].fees += orderFees;
    });

    return Object.values(grouped);
  }, [paidOrders, branches]);

  const sourceData = useMemo(() => {
    let onlineIncome = 0;
    let posIncome = 0;
    let cancelledIncome = 0;

    filteredOrders.forEach((o) => {
      const isCash = (o as any).isPosOrder && !o.xenditInvoiceId;
      const xenditFee = isCash ? 0 : o.totalAmount * 0.00784;
      const orderFees = xenditFee;
      const netIncome = o.totalAmount - orderFees;

      if (o.status === "CANCELLED") {
        cancelledIncome += o.totalAmount;
      } else if (o.status === "PAID" || o.status === "DELIVERED" || o.status === "PROCESSING") {
        if ((o as any).isPosOrder) {
          posIncome += netIncome;
        } else {
          onlineIncome += netIncome;
        }
      }
    });

    return [
      { name: 'Online Storefront', value: onlineIncome, color: '#007042' },
      { name: 'Sanctuary POS', value: posIncome, color: '#1E3932' },
      { name: 'Cancelled Orders', value: cancelledIncome, color: '#7A003C' },
    ].filter(d => d.value > 0);
  }, [filteredOrders]);

  const allTopSellingProducts = useMemo(() => {
    const prodMap: Record<string, { id: string; name: string; qty: number; rev: number; image?: string }> = {};
    
    paidOrders.forEach((order) => {
      order.items.forEach((item) => {
        if (!prodMap[item.productId]) {
          const productInfo = products.find(p => p.id === item.productId);
          prodMap[item.productId] = {
            id: item.productId,
            name: item.productName,
            qty: 0,
            rev: 0,
            image: productInfo?.imageUrl,
          };
        }
        prodMap[item.productId].qty += item.quantity;
        prodMap[item.productId].rev += item.quantity * item.unitPrice;
      });
    });

    return Object.values(prodMap)
      .sort((a, b) => b.qty - a.qty);
  }, [paidOrders, products]);

  const topSellersTotalPages = Math.ceil(allTopSellingProducts.length / topSellersPerPage);
  
  const paginatedTopSellers = useMemo(() => {
    const start = (topSellersPage - 1) * topSellersPerPage;
    return allTopSellingProducts.slice(start, start + topSellersPerPage);
  }, [allTopSellingProducts, topSellersPage]);

  const peakHoursData = useMemo(() => {
    const hoursCount: Record<string, number> = {};
    for (let i = 7; i <= 23; i++) {
      hoursCount[`${i.toString().padStart(2, '0')}:00`] = 0;
    }

    paidOrders.forEach((o) => {
      const date = new Date(o.createdAt);
      const hourKey = `${date.getHours().toString().padStart(2, '0')}:00`;
      if (hoursCount[hourKey] !== undefined) {
        hoursCount[hourKey] += 1;
      }
    });

    return Object.entries(hoursCount)
      .map(([hour, count]) => ({ hour, orders: count }));
  }, [paidOrders]);

  const allRecentOrders = useMemo(() => {
    return [...filteredOrders]
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [filteredOrders]);

  const liveActivityTotalPages = Math.ceil(allRecentOrders.length / liveActivityPerPage);

  const paginatedRecentOrders = useMemo(() => {
    const start = (liveActivityPage - 1) * liveActivityPerPage;
    return allRecentOrders.slice(start, start + liveActivityPerPage);
  }, [allRecentOrders, liveActivityPage]);

  const renderPagination = (currentPage: number, totalPages: number, setPage: (p: number) => void) => {
    if (totalPages <= 1) return null;

    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = startPage + maxVisiblePages - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    const pages = Array.from({ length: endPage - startPage + 1 }, (_, i) => startPage + i);

    return (
      <div className="pt-4 mt-auto border-t border-gray-100 flex items-center justify-center gap-1">
        <button onClick={() => setPage(1)} disabled={currentPage === 1} className="w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-colors text-gray-500 hover:bg-gray-100 disabled:opacity-50">
          <ChevronsLeft size={16} />
        </button>
        <button onClick={() => setPage(currentPage - 1)} disabled={currentPage === 1} className="w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-colors text-gray-500 hover:bg-gray-100 disabled:opacity-50">
          <ChevronLeft size={16} />
        </button>
        {pages.map(page => (
          <button
            key={page}
            onClick={() => setPage(page)}
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-700 transition-colors ${
              currentPage === page
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        ))}
        <button onClick={() => setPage(currentPage + 1)} disabled={currentPage === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-colors text-gray-500 hover:bg-gray-100 disabled:opacity-50">
          <ChevronRight size={16} />
        </button>
        <button onClick={() => setPage(totalPages)} disabled={currentPage === totalPages} className="w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-colors text-gray-500 hover:bg-gray-100 disabled:opacity-50">
          <ChevronsRight size={16} />
        </button>
      </div>
    );
  };

  const COLORS = ['#007042', '#1E3932', '#D2A049', '#8D644B', '#5CA61F', '#B15B11', '#7A003C'];

  return (
    <div className="space-y-8">
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-800 text-[#1E3932] tracking-tight">Concierge Overview</h1>
          <p className="text-xs text-gray-500 font-500 mt-0.5">Real-time roastery operations, revenue metrics & order distribution</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            className="px-3.5 py-2.5 bg-white border border-[#EDEEEE] rounded-xl text-sm font-600 outline-none text-[#1E3932] shadow-sm focus:border-[#007042] focus:ring-1 focus:ring-[#007042]"
          >
            <option value="ALL">All Branches & Sanctuaries</option>
            {branches.map((b) => (
              <option key={b.id} value={b.id}>{b.name}</option>
            ))}
          </select>

          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as TimeRange)}
            className="px-3.5 py-2.5 bg-white border border-[#EDEEEE] rounded-xl text-sm font-600 outline-none text-[#1E3932] shadow-sm focus:border-[#007042] focus:ring-1 focus:ring-[#007042]"
          >
            <option value="today">Today</option>
            <option value="7">Last 7 Days</option>
            <option value="14">Last 14 Days</option>
            <option value="30">Last 30 Days</option>
            <option value="90">Last 90 Days</option>
            <option value="ALL">All Time</option>
            <option value="CUSTOM">Custom Range</option>
          </select>

          {timeRange === 'CUSTOM' && (
            <div className="flex items-center gap-2 bg-white border border-[#EDEEEE] rounded-xl px-3 py-1 shadow-sm">
              <input 
                type="date" 
                value={customStartDate}
                onChange={(e) => setCustomStartDate(e.target.value)}
                className="py-1 text-xs font-600 text-[#1E3932] outline-none bg-transparent"
              />
              <span className="text-gray-400 text-xs">-</span>
              <input 
                type="date" 
                value={customEndDate}
                onChange={(e) => setCustomEndDate(e.target.value)}
                className="py-1 text-xs font-600 text-[#1E3932] outline-none bg-transparent"
              />
            </div>
          )}
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EDEEEE] flex flex-col justify-between h-34 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#007042]/5 rounded-full pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-xs font-700 uppercase tracking-wider text-[#007042]">Net Revenue</h3>
            <span className="w-2 h-2 rounded-full bg-[#007042]" />
          </div>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#1E3932] tracking-tight">{formatIDR(totalRevenue)}</p>
            <p className="text-[11px] text-gray-400 font-500 mt-1">Excludes payment gateway fees</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EDEEEE] flex flex-col justify-between h-34 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#7A003C]/5 rounded-full pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-xs font-700 uppercase tracking-wider text-[#7A003C]">Gateway Fees</h3>
            <span className="w-2 h-2 rounded-full bg-[#7A003C]" />
          </div>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#7A003C] tracking-tight">{formatIDR(totalFees)}</p>
            <p className="text-[11px] text-gray-400 font-500 mt-1">Xendit / QRIS deductions</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EDEEEE] flex flex-col justify-between h-34 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-[#D2A049]/10 rounded-full pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-xs font-700 uppercase tracking-wider text-[#D2A049]">Total Orders</h3>
            <span className="w-2 h-2 rounded-full bg-[#D2A049]" />
          </div>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#1E3932] tracking-tight">{filteredOrders.length}</p>
            <p className="text-[11px] text-gray-400 font-500 mt-1">Combined online & POS orders</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EDEEEE] flex flex-col justify-between h-34 relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-20 h-20 bg-gray-100 rounded-full pointer-events-none" />
          <div className="flex items-center justify-between z-10">
            <h3 className="text-xs font-700 uppercase tracking-wider text-gray-500">Active Offerings</h3>
            <span className="w-2 h-2 rounded-full bg-gray-400" />
          </div>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#1E3932] tracking-tight">
              {activeProductsCount} <span className="text-sm font-600 text-gray-400">/ {totalProductsCount}</span>
            </p>
            <p className="text-[11px] text-gray-400 font-500 mt-1">Crafted beverages & pairings</p>
          </div>
        </div>
      </div>

      {/* Daily Revenue Trend Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-[#EDEEEE]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-800 text-[#1E3932]">Daily Revenue Analytics</h3>
            <p className="text-xs text-gray-500 font-500">Net revenue progression and fee deductions over time</p>
          </div>
        </div>
        
        {dailyData.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[350px]">
            <div className="flex-1 w-full h-[300px] lg:h-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDEEEE" />
                  <XAxis 
                    dataKey="dateStr" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#666666' }} 
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#666666' }} 
                    tickFormatter={(val) => `Rp ${val / 1000}k`} 
                  />
                  <Tooltip 
                    cursor={{ stroke: '#EDEEEE', strokeWidth: 2 }}
                    contentStyle={{ borderRadius: '14px', border: '1px solid #EDEEEE', boxShadow: '0 8px 24px rgba(0, 112, 66, 0.08)' }}
                    formatter={(value: any, name: any) => [formatIDR(Number(value)), name === 'total' ? 'Net Revenue' : 'Gateway Fees']}
                    labelStyle={{ fontWeight: 'bold', color: '#1E3932', marginBottom: '4px' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '13px' }} />
                  
                  <Line type="monotone" dataKey="total" name="Net Revenue" stroke="#007042" strokeWidth={3} dot={{ r: 4, fill: '#007042' }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="fees" name="Gateway Fees" stroke="#7A003C" strokeWidth={2.5} dot={{ r: 3, fill: '#7A003C' }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-full lg:w-1/3 h-[250px] lg:h-full flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-[#EDEEEE] pt-6 lg:pt-0 lg:pl-6">
              {selectedBranch === "ALL" ? (
                <>
                  <h4 className="text-xs font-700 uppercase tracking-wider text-gray-500 mb-2">Branch Performance Comparison</h4>
                  {branchComparisonData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={branchComparisonData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDEEEE" />
                        <XAxis dataKey="branchName" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666666' }} dy={10} />
                        <YAxis hide={true} />
                        <Tooltip 
                          cursor={{ fill: '#F7F7F7' }}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #EDEEEE', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)' }}
                          formatter={(value: any, name: any) => [formatIDR(Number(value)), name === 'netIncome' ? 'Net Revenue' : 'Gateway Fees']}
                          labelStyle={{ fontWeight: 'bold', color: '#1E3932', marginBottom: '4px' }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                        <Bar dataKey="netIncome" name="Net Revenue" fill="#007042" radius={[6, 6, 0, 0]} maxBarSize={30} />
                        <Bar dataKey="fees" name="Gateway Fees" fill="#7A003C" radius={[6, 6, 0, 0]} maxBarSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-gray-400 text-sm mt-10">No branch data available</p>
                  )}
                </>
              ) : (
                <>
                  <h4 className="text-xs font-700 uppercase tracking-wider text-gray-500 mb-2">Revenue Channels</h4>
                  {sourceData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={sourceData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDEEEE" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666666' }} dy={10} />
                        <YAxis hide={true} />
                        <Tooltip 
                          cursor={{ fill: '#F7F7F7' }}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #EDEEEE', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)' }}
                          formatter={(value: any) => [formatIDR(Number(value)), 'Net Revenue']}
                          labelStyle={{ fontWeight: 'bold', color: '#1E3932', marginBottom: '4px' }}
                        />
                        <Bar dataKey="value" name="Net Revenue" radius={[6, 6, 0, 0]} maxBarSize={40}>
                          {sourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-gray-400 text-sm mt-10">No revenue channel data available</p>
                  )}
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="h-[300px] w-full flex items-center justify-center bg-[#F7F7F7] rounded-xl border border-dashed border-[#EDEEEE]">
            <p className="text-gray-500 font-500 text-sm">No revenue records found for this period.</p>
          </div>
        )}
      </div>

      {/* Category Sales Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#EDEEEE] p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
          <div>
            <h3 className="text-lg font-800 text-[#1E3932]">Sales by Beverage & Offering Category</h3>
            <p className="text-xs text-gray-500 font-500">Distribution across roasts, manual brews, and bakery pairings</p>
          </div>
          <div className="flex bg-[#F7F7F7] p-1 rounded-xl border border-[#EDEEEE]">
            <button
              onClick={() => setChartMetric("quantity")}
              className={`px-4 py-1.5 text-xs font-700 rounded-lg transition-all ${
                chartMetric === "quantity" ? "bg-white text-[#007042] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Quantity Sold
            </button>
            <button
              onClick={() => setChartMetric("revenue")}
              className={`px-4 py-1.5 text-xs font-700 rounded-lg transition-all ${
                chartMetric === "revenue" ? "bg-white text-[#007042] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Total Revenue
            </button>
          </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Pie Chart */}
          <div className="w-full lg:w-1/2 h-[350px]">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    outerRadius={110}
                    dataKey="value"
                    onClick={(data: any) => setSelectedCategory(selectedCategory === data.id ? null : data.id)}
                    className="cursor-pointer outline-none"
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[index % COLORS.length]} 
                        className={`transition-all duration-300 hover:brightness-110 hover:scale-105 origin-center ${selectedCategory && selectedCategory !== entry.id ? 'opacity-30' : 'opacity-100'}`}
                        style={{ transformBox: 'fill-box' }}
                      />
                    ))}
                  </Pie>
                  <Tooltip 
                    formatter={(value: any) => chartMetric === "revenue" ? formatIDR(Number(value)) : `${value} items`}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #EDEEEE', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)' }}
                  />
                  <Legend 
                    iconType="circle" 
                    verticalAlign="bottom" 
                    formatter={(value, entry: any) => (
                      <span 
                        className={`cursor-pointer hover:text-[#007042] text-xs font-600 transition-colors ${selectedCategory && selectedCategory !== entry.payload.id ? 'opacity-30' : ''}`}
                        onClick={() => setSelectedCategory(selectedCategory === entry.payload.id ? null : entry.payload.id)}
                      >
                        {entry.payload.emoji} {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-[#F7F7F7] rounded-xl border border-dashed border-[#EDEEEE]">
                <p className="text-gray-500 font-500 text-sm">No sales records recorded yet.</p>
              </div>
            )}
          </div>

          {/* Breakdown List */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#EDEEEE]">
              <h4 className="font-700 text-[#1E3932] text-sm">
                {selectedCategory 
                  ? `Category Breakdown: ${categories.find(c => c.id === selectedCategory)?.name || 'Other Offerings'} (${pieTotal > 0 ? ((pieData.find(d => d.id === selectedCategory)?.value || 0) / pieTotal * 100).toFixed(1) : 0}% of Total)`
                  : "Select a Category on the Chart"
                }
              </h4>
              {selectedCategory && (
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="text-xs text-[#007042] font-700 hover:underline"
                >
                  Close Breakdown
                </button>
              )}
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 max-h-[300px]">
              {selectedCategory ? (
                productSales[selectedCategory] && Object.keys(productSales[selectedCategory]).length > 0 ? (
                  <div className="space-y-2.5">
                    {Object.values(productSales[selectedCategory])
                      .sort((a, b) => chartMetric === "quantity" ? b.qty - a.qty : b.rev - a.rev)
                      .map((prod, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-[#F7F7F7] rounded-xl hover:bg-[#007042]/5 transition-colors border border-transparent hover:border-[#007042]/20">
                          <div className="flex items-center gap-3">
                            <span className="w-5 text-center font-800 text-[#007042] text-xs">#{idx + 1}</span>
                            <p className="font-600 text-[#1E3932] text-sm">{prod.name}</p>
                          </div>
                          <div className="text-right">
                            {chartMetric === "quantity" ? (
                              <span className="text-xs font-700 bg-white text-[#007042] px-2.5 py-1 rounded-lg border border-[#EDEEEE]">
                                {prod.qty} sold
                              </span>
                            ) : (
                              <span className="text-sm font-700 text-[#1E3932]">
                                {formatIDR(prod.rev)}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 py-6 text-center">No offerings in this category.</p>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-[#F7F7F7] rounded-xl border border-dashed border-[#EDEEEE]">
                  <TrendingUp size={28} className="mb-2 text-[#007042] opacity-40" />
                  <p className="text-xs font-600 text-gray-500">Click any pie segment above<br/>to inspect individual offering performance.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Top Sellers & Live Activity Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Top Sellers Leaderboard */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-[#EDEEEE] p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#007042]/10 flex items-center justify-center text-[#007042]">
              <Award size={20} />
            </div>
            <div>
              <h3 className="text-lg font-800 text-[#1E3932]">Top Crafted Brews & Offerings</h3>
              <p className="text-xs text-gray-500 font-500">Most frequently ordered coffee, beverages & bakery pairings</p>
            </div>
          </div>

          <div className="flex-1">
            {paginatedTopSellers.length > 0 ? (
              <div className="space-y-3">
                {paginatedTopSellers.map((prod, idx) => (
                  <div key={prod.id} className="flex items-center justify-between p-3.5 rounded-xl border border-[#EDEEEE] hover:border-[#007042]/40 hover:bg-[#007042]/5 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-6 font-800 text-gray-300 group-hover:text-[#007042] transition-colors text-sm">
                        #{(topSellersPage - 1) * topSellersPerPage + idx + 1}
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-gray-100 border border-[#EDEEEE] overflow-hidden flex-shrink-0 relative">
                        {prod.image ? (
                          <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Store size={18} />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-700 text-[#1E3932] text-sm">{prod.name}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{formatIDR(prod.rev)} revenue</p>
                      </div>
                    </div>
                    <div className="bg-[#007042]/10 text-[#007042] px-3 py-1.5 rounded-full font-700 text-xs border border-[#007042]/20">
                      {prod.qty} sold
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-[#F7F7F7] rounded-xl border border-dashed border-[#EDEEEE]">
                <p className="text-sm font-500">No sales records available yet.</p>
              </div>
            )}
          </div>
          
          {renderPagination(topSellersPage, topSellersTotalPages, setTopSellersPage)}
        </div>

        {/* Live Transaction Feed */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#EDEEEE] p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#007042]/10 flex items-center justify-center text-[#007042]">
              <Activity size={20} />
            </div>
            <div>
              <h3 className="text-lg font-800 text-[#1E3932]">Live Transactions</h3>
              <p className="text-xs text-gray-500 font-500">Real-time order activity feed</p>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            {paginatedRecentOrders.length > 0 ? (
              paginatedRecentOrders.map(order => {
                const isPaid = order.status === "PAID" || order.status === "DELIVERED" || order.status === "PROCESSING";
                const isCancelled = order.status === "CANCELLED";
                return (
                  <div key={order.id} className="flex items-start gap-3 p-3 rounded-xl border border-[#EDEEEE] hover:bg-gray-50 transition-colors">
                    <div className="mt-0.5 text-gray-400">
                      <ReceiptText size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <p className="font-700 text-sm text-[#1E3932] line-clamp-1">{order.customerName}</p>
                        <p className="font-800 text-sm text-[#1E3932]">{formatIDR(order.totalAmount)}</p>
                      </div>
                      <div className="flex justify-between items-center mt-1">
                        <span className="text-[11px] text-gray-500 flex items-center gap-1 font-500">
                          <Clock size={10} /> 
                          {format(new Date(order.createdAt), "HH:mm")}
                        </span>
                        <span className={`text-[10px] font-700 px-2.5 py-0.5 rounded-full ${
                          isPaid ? "bg-[#007042]/10 text-[#007042]" : 
                          isCancelled ? "bg-[#7A003C]/10 text-[#7A003C]" : "bg-[#E6A513]/15 text-[#B15B11]"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-[#F7F7F7] rounded-xl border border-dashed border-[#EDEEEE]">
                <p className="text-sm font-500">No transactions recorded yet.</p>
              </div>
            )}
          </div>
          
          {renderPagination(liveActivityPage, liveActivityTotalPages, setLiveActivityPage)}
        </div>

      </div>

      {/* Peak Sanctuary Hours Chart */}
      <div className="bg-white rounded-2xl shadow-sm border border-[#EDEEEE] p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#D2A049]/15 flex items-center justify-center text-[#B15B11]">
            <Clock size={20} />
          </div>
          <div>
            <h3 className="text-lg font-800 text-[#1E3932]">Peak Sanctuary Hours</h3>
            <p className="text-xs text-gray-500 font-500">Order volume distribution across roastery operating hours</p>
          </div>
        </div>
        <div className="h-[250px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakHoursData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDEEEE" />
              <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666666' }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#666666' }} />
              <Tooltip 
                cursor={{ fill: '#F7F7F7' }}
                contentStyle={{ borderRadius: '12px', border: '1px solid #EDEEEE', boxShadow: '0 4px 12px rgba(0, 0, 0, 0.06)' }}
                formatter={(value: any) => [`${value} orders`, 'Order Volume']}
                labelStyle={{ fontWeight: 'bold', color: '#1E3932', marginBottom: '4px' }}
              />
              <Bar dataKey="orders" name="Orders" fill="#007042" radius={[6, 6, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
