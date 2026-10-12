"use client";

import { useState, useMemo } from "react";
import { formatIDR } from "@/lib/utils";
import { TrendingUp, Store, Clock, Award, Activity, ReceiptText, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight } from "lucide-react";
import type { Order, Product, DynamicCategory } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";
import OrderDetailsModal from "@/components/admin/OrderDetailsModal";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, LineChart, Line, BarChart, Bar, CartesianGrid, XAxis, YAxis } from "recharts";
import { format } from "date-fns";
import { id as idLocale } from "date-fns/locale";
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

    // Branch filter (assume online/public orders might not have a branch, or treat them as "Online")
    // Wait, let's just check `order.branch`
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

  const newOrdersCount = filteredOrders.filter((o) => o.status === "PAID").length;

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
        name: catInfo ? catInfo.name : "Lainnya",
        emoji: catInfo ? catInfo.emoji : "📦",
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
          dateStr: format(o.createdAt, "dd MMM", { locale: idLocale }),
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
      const bId = o.branch || "Pusat";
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
        cancelledIncome += o.totalAmount; // Using totalAmount to show the full potential revenue lost
      } else if (o.status === "PAID" || o.status === "DELIVERED" || o.status === "PROCESSING") {
        if ((o as any).isPosOrder) {
          posIncome += netIncome;
        } else {
          onlineIncome += netIncome;
        }
      }
    });

    return [
      { name: 'Online Order', value: onlineIncome, color: '#C8A36E' },
      { name: 'Kasir (POS)', value: posIncome, color: '#362321' },
      { name: 'Pesanan Dibatalkan', value: cancelledIncome, color: '#ef4444' }, // red-500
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
    for (let i = 8; i <= 22; i++) { // Typical bakery hours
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
            className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-600 transition-colors ${
              currentPage === page
                ? "bg-[#C8A36E] text-white"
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

  const COLORS = ['#C8A36E', '#362321', '#E5E7EB', '#FCD34D', '#10B981', '#3B82F6', '#EF4444'];
  return (
    <div>
      {/* Header & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <h1 className="text-2xl font-700 text-[#362321]">Dashboard Overview</h1>
            <div className="flex items-center gap-3">
              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 outline-none text-[#362321]"
              >
                <option value="ALL">Semua Cabang</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value as TimeRange)}
                className="px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 outline-none text-[#362321]"
              >
                <option value="today">Hari Ini</option>
                <option value="7">7 Hari</option>
                <option value="14">14 Hari</option>
                <option value="30">30 Hari</option>
                <option value="90">90 Hari</option>
                <option value="ALL">Semua Waktu</option>
                <option value="CUSTOM">Custom Range</option>
              </select>
              {timeRange === 'CUSTOM' && (
                <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-xl px-2 shadow-sm">
                  <input 
                    type="date" 
                    value={customStartDate}
                    onChange={(e) => setCustomStartDate(e.target.value)}
                    className="py-2 text-sm font-500 text-gray-700 outline-none bg-transparent"
                  />
                  <span className="text-gray-400">-</span>
                  <input 
                    type="date" 
                    value={customEndDate}
                    onChange={(e) => setCustomEndDate(e.target.value)}
                    className="py-2 text-sm font-500 text-gray-700 outline-none bg-transparent"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-[#F0FFF4] p-6 rounded-2xl shadow-sm border border-green-100 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-100 rounded-full opacity-50"></div>
              <h3 className="text-green-800 font-600 text-sm z-10">Total Pendapatan Bersih</h3>
              <div className="flex items-center gap-2 z-10">
                <p className="text-3xl font-800 text-[#16a34a]">{formatIDR(totalRevenue)}</p>
              </div>
            </div>
            <div className="bg-[#FEF2F2] p-6 rounded-2xl shadow-sm border border-red-100 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-100 rounded-full opacity-50"></div>
              <h3 className="text-red-800 font-600 text-sm z-10">Total Potongan Biaya</h3>
              <div className="flex items-center gap-2 z-10">
                <p className="text-3xl font-800 text-[#dc2626]">{formatIDR(totalFees)}</p>
              </div>
            </div>
            <div className="bg-[#F3F4F6] p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-gray-200 rounded-full opacity-50"></div>
              <h3 className="text-gray-800 font-600 text-sm z-10">Total Pesanan</h3>
              <div className="flex items-center gap-2 z-10">
                <p className="text-3xl font-800 text-gray-700">{filteredOrders.length}</p>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between h-32 relative overflow-hidden">
              <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#F8F3E8] rounded-full opacity-50"></div>
              <h3 className="text-gray-500 font-500 text-sm z-10">Produk Aktif</h3>
              <p className="text-3xl font-800 text-[#362321]">{activeProductsCount} <span className="text-sm font-500 text-gray-400">/ {totalProductsCount}</span></p>
            </div>
          </div>

      {/* Grafik Pendapatan Harian Section */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
        <h3 className="text-lg font-700 text-[#362321] mb-6">Grafik Pendapatan Harian</h3>
        
        {dailyData.length > 0 ? (
          <div className="flex flex-col lg:flex-row gap-6 h-auto lg:h-[350px]">
            <div className="flex-1 w-full h-[300px] lg:h-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis 
                    dataKey="dateStr" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#6B7280' }} 
                    dy={10} 
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 12, fill: '#6B7280' }} 
                    tickFormatter={(val) => `Rp ${val / 1000}k`} 
                  />
                  <Tooltip 
                    cursor={{ stroke: '#E5E7EB', strokeWidth: 2, fill: 'transparent' }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                    formatter={(value: any, name: any) => [formatIDR(Number(value)), name === 'total' ? 'Total Pendapatan Bersih' : 'Total Potongan Biaya']}
                    labelStyle={{ fontWeight: 'bold', color: '#374151', marginBottom: '4px' }}
                  />
                  <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                  
                  <Line type="monotone" dataKey="total" name="Total Pendapatan Bersih" stroke="#16a34a" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="fees" name="Total Potongan Biaya" stroke="#dc2626" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="w-full lg:w-1/3 h-[250px] lg:h-full flex flex-col items-center justify-center border-t lg:border-t-0 lg:border-l border-gray-100 pt-6 lg:pt-0 lg:pl-6">
              {selectedBranch === "ALL" ? (
                <>
                  <h4 className="text-sm font-700 text-gray-500 mb-2">Perbandingan Cabang</h4>
                  {branchComparisonData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={branchComparisonData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="branchName" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} dy={10} />
                        <YAxis hide={true} />
                        <Tooltip 
                          cursor={{ fill: '#F3F4F6' }}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                          formatter={(value: any, name: any) => [formatIDR(Number(value)), name === 'netIncome' ? 'Pendapatan Bersih' : 'Potongan Biaya']}
                          labelStyle={{ fontWeight: 'bold', color: '#374151', marginBottom: '4px' }}
                        />
                        <Legend iconType="circle" wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }} />
                        <Bar dataKey="netIncome" name="Pendapatan Bersih" fill="#16a34a" radius={[4, 4, 0, 0]} maxBarSize={30} />
                        <Bar dataKey="fees" name="Potongan Biaya" fill="#dc2626" radius={[4, 4, 0, 0]} maxBarSize={30} />
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-gray-400 text-sm mt-10">Data tidak tersedia</p>
                  )}
                </>
              ) : (
                <>
                  <h4 className="text-sm font-700 text-gray-500 mb-2">Sumber Pendapatan</h4>
                  {sourceData.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={sourceData} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} dy={10} />
                        <YAxis hide={true} />
                        <Tooltip 
                          cursor={{ fill: '#F3F4F6' }}
                          contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                          formatter={(value: any) => [formatIDR(Number(value)), 'Pendapatan Bersih']}
                          labelStyle={{ fontWeight: 'bold', color: '#374151', marginBottom: '4px' }}
                        />
                        <Bar dataKey="value" name="Pendapatan Bersih" radius={[4, 4, 0, 0]} maxBarSize={40}>
                          {sourceData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  ) : (
                    <p className="text-gray-400 text-sm mt-10">Data tidak tersedia</p>
                  )}
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="h-[350px] w-full flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
            <p className="text-gray-500 font-500">Tidak ada data pendapatan untuk periode ini.</p>
          </div>
        )}
      </div>

      {/* Category Sales Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-4">
          <h3 className="text-lg font-700 text-[#362321]">Penjualan per Kategori</h3>
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setChartMetric("quantity")}
              className={`px-4 py-1.5 text-sm font-600 rounded-md transition-all ${
                chartMetric === "quantity" ? "bg-white text-[#C8A36E] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Kuantitas
            </button>
            <button
              onClick={() => setChartMetric("revenue")}
              className={`px-4 py-1.5 text-sm font-600 rounded-md transition-all ${
                chartMetric === "revenue" ? "bg-white text-[#C8A36E] shadow-sm" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              Pendapatan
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
                    formatter={(value: any) => chartMetric === "revenue" ? formatIDR(Number(value)) : `${value} item`}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Legend 
                    iconType="circle" 
                    verticalAlign="bottom" 
                    formatter={(value, entry: any) => (
                      <span 
                        className={`cursor-pointer hover:text-[#C8A36E] transition-colors ${selectedCategory && selectedCategory !== entry.payload.id ? 'opacity-30' : ''}`}
                        onClick={() => setSelectedCategory(selectedCategory === entry.payload.id ? null : entry.payload.id)}
                      >
                        {entry.payload.emoji} {value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full w-full flex items-center justify-center bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-gray-500 font-500">Tidak ada data penjualan.</p>
              </div>
            )}
          </div>

          {/* Breakdown List */}
          <div className="w-full lg:w-1/2 flex flex-col">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-100">
              <h4 className="font-700 text-[#362321]">
                {selectedCategory 
                  ? `Rincian: ${categories.find(c => c.id === selectedCategory)?.name || 'Lainnya'} (${pieTotal > 0 ? ((pieData.find(d => d.id === selectedCategory)?.value || 0) / pieTotal * 100).toFixed(1) : 0}% dari Total)`
                  : "Pilih Kategori pada Grafik"
                }
              </h4>
              {selectedCategory && (
                <button 
                  onClick={() => setSelectedCategory(null)}
                  className="text-xs text-[#C8A36E] font-600 hover:underline"
                >
                  Tutup Rincian
                </button>
              )}
            </div>
            
            <div className="flex-1 overflow-y-auto pr-2 max-h-[300px]">
              {selectedCategory ? (
                productSales[selectedCategory] && Object.keys(productSales[selectedCategory]).length > 0 ? (
                  <div className="space-y-3">
                    {Object.values(productSales[selectedCategory])
                      .sort((a, b) => chartMetric === "quantity" ? b.qty - a.qty : b.rev - a.rev)
                      .map((prod, idx) => (
                        <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-[#F8F3E8] transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="w-5 text-center font-800 text-[#C8A36E] text-xs">#{idx + 1}</span>
                            <p className="font-600 text-[#362321] text-sm">{prod.name}</p>
                          </div>
                          <div className="text-right">
                            {chartMetric === "quantity" ? (
                              <span className="text-xs font-700 bg-white text-[#C8A36E] px-2 py-1 rounded-lg border border-gray-100">
                                {prod.qty} terjual
                              </span>
                            ) : (
                              <span className="text-sm font-700 text-[#362321]">
                                {formatIDR(prod.rev)}
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 py-4 text-center">Tidak ada produk dalam kategori ini.</p>
                )
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                  <TrendingUp size={32} className="mb-3 opacity-20" />
                  <p className="text-sm font-500">Klik salah satu bagian pada grafik pie<br/>untuk melihat rincian produk.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* New Premium Sections: Top Sellers & Live Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
        
        {/* Top Sellers Leaderboard */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-[#FFFBEB] flex items-center justify-center text-[#C8A36E]">
              <Award size={20} />
            </div>
            <div>
              <h3 className="text-lg font-700 text-[#362321]">Produk Terlaris</h3>
              <p className="text-xs text-gray-500 font-500">Top 5 produk paling sering dibeli</p>
            </div>
          </div>

          <div className="flex-1">
            {paginatedTopSellers.length > 0 ? (
              <div className="space-y-4">
                {paginatedTopSellers.map((prod, idx) => (
                  <div key={prod.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-50 hover:border-[#C8A36E]/30 hover:bg-[#FFFBEB]/30 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-6 font-800 text-gray-300 group-hover:text-[#C8A36E] transition-colors">
                        #{(topSellersPage - 1) * topSellersPerPage + idx + 1}
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 overflow-hidden flex-shrink-0">
                        {prod.image ? (
                          <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400">
                            <Store size={18} />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-600 text-[#362321]">{prod.name}</p>
                        <p className="text-xs text-gray-500">{formatIDR(prod.rev)} pendapatan</p>
                      </div>
                    </div>
                    <div className="bg-[#FFFBEB] text-[#C8A36E] px-3 py-1.5 rounded-lg font-700 text-sm border border-[#C8A36E]/20">
                      {prod.qty} terjual
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-sm font-500">Belum ada data penjualan.</p>
              </div>
            )}
          </div>
          
          {renderPagination(topSellersPage, topSellersTotalPages, setTopSellersPage)}
        </div>

        {/* Live Transaction Feed */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-500">
              <Activity size={20} />
            </div>
            <div>
              <h3 className="text-lg font-700 text-[#362321]">Aktivitas Live</h3>
              <p className="text-xs text-gray-500 font-500">Transaksi terbaru</p>
            </div>
          </div>

          <div className="flex-1 space-y-4">
            {paginatedRecentOrders.length > 0 ? (
              paginatedRecentOrders.map(order => {
                const isPaid = order.status === "PAID" || order.status === "DELIVERED" || order.status === "PROCESSING";
                const isCancelled = order.status === "CANCELLED";
                return (
                  <div key={order.id} className="flex items-start gap-3 p-3 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors">
                    <div className="mt-0.5 text-gray-400">
                      <ReceiptText size={16} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                         <p className="font-600 text-sm text-[#362321] line-clamp-1">{order.customerName}</p>
                         <p className="font-700 text-sm text-[#362321]">{formatIDR(order.totalAmount)}</p>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[11px] text-gray-500 flex items-center gap-1">
                          <Clock size={10} /> 
                          {format(new Date(order.createdAt), "HH:mm")}
                        </span>
                        <span className={`text-[10px] font-700 px-2 py-0.5 rounded-full ${
                          isPaid ? "bg-green-100 text-green-700" : 
                          isCancelled ? "bg-red-100 text-red-700" : "bg-yellow-100 text-yellow-700"
                        }`}>
                          {order.status}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })
            ) : (
               <div className="h-full flex flex-col items-center justify-center text-center text-gray-400 py-10 bg-gray-50 rounded-xl border border-dashed border-gray-200">
                <p className="text-sm font-500">Belum ada transaksi.</p>
              </div>
            )}
          </div>
          
          {renderPagination(liveActivityPage, liveActivityTotalPages, setLiveActivityPage)}
        </div>

      </div>

      {/* Peak Hours Chart */}
      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
         <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-500">
              <Clock size={20} />
            </div>
            <div>
              <h3 className="text-lg font-700 text-[#362321]">Jam Sibuk (Peak Hours)</h3>
              <p className="text-xs text-gray-500 font-500">Distribusi pesanan berdasarkan jam operasional</p>
            </div>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={peakHoursData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#6B7280' }} />
                <Tooltip 
                  cursor={{ fill: '#F3F4F6' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #E5E7EB', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                  formatter={(value: any) => [`${value} pesanan`, 'Total Pesanan']}
                  labelStyle={{ fontWeight: 'bold', color: '#374151', marginBottom: '4px' }}
                />
                <Bar dataKey="orders" name="Pesanan" fill="#362321" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
      </div>

    </div>
  );
}
