"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import { Order } from "@/lib/redis";
import type { BranchConfig } from "@/lib/branches";
import { formatIDR } from "@/lib/utils";
import { format, subDays, isAfter, isBefore, startOfDay, endOfDay, subMonths, startOfMonth, endOfMonth, isWithinInterval, parseISO } from "date-fns";
import { id as idLocale } from "date-fns/locale";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Calendar, Store, TrendingUp, TrendingDown, ShoppingBag, Truck, Download, Printer, ChevronsLeft, ChevronLeft, ChevronRight, ChevronsRight, PackageOpen, ChevronDown, ChevronUp, FileSpreadsheet, FileText } from "lucide-react";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface PendapatanClientProps {
  initialOrders: Order[];
  branches: BranchConfig[];
  activeProductsCount: number;
  totalProductsCount: number;
  fixedBranchId?: string;
}

type OrderType = "ONLINE" | "POS";

interface UnifiedOrder {
  id: string;
  type: OrderType;
  date: Date;
  netIncome: number;
  xenditFee: number;
  discountAmount: number;
  orderFees: number; // For Potongan Biaya (Xendit + Discount)
  totalAmount: number;
  branch: string;
  originalOrder: Order;
}

type DateFilter = 'TODAY' | 'LAST_7_DAYS' | 'THIS_MONTH' | 'ALL_TIME' | 'CUSTOM';

export default function PendapatanClient({
  initialOrders,
  branches,
  activeProductsCount,
  totalProductsCount,
  fixedBranchId,
}: PendapatanClientProps) {
  const [branchFilter, setBranchFilter] = useState<string>(fixedBranchId || "ALL");
  const [dateFilter, setDateFilter] = useState<DateFilter>('LAST_7_DAYS');
  const [customStartDate, setCustomStartDate] = useState<string>('');
  const [customEndDate, setCustomEndDate] = useState<string>('');
  
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 10;

  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [exportMenuOpen, setExportMenuOpen] = useState(false);
  const exportMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (exportMenuRef.current && !exportMenuRef.current.contains(event.target as Node)) {
        setExportMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
    setExpandedRow(null);
  }, [branchFilter, dateFilter, customStartDate, customEndDate]);

  // 1. Process and unify all valid orders
  const unifiedOrders = useMemo(() => {
    const validOrders: UnifiedOrder[] = [];

    initialOrders.forEach((order) => {
      if (order.status !== "PAID" && order.status !== "DELIVERED" && order.status !== "PROCESSING") return;
      
      const isCash = order.isPosOrder && !order.xenditInvoiceId;
      const xenditFee = isCash ? 0 : order.totalAmount * 0.00784;
      const discountAmount = order.discountAmount || 0;
      const netIncome = order.totalAmount - xenditFee;


      validOrders.push({
        id: order.id,
        type: order.isPosOrder ? "POS" : "ONLINE",
        date: new Date(order.createdAt),
        netIncome: netIncome,
        xenditFee: xenditFee,
        discountAmount: discountAmount,
        orderFees: xenditFee + discountAmount,
        totalAmount: order.totalAmount,
        branch: order.branch || "Pusat",
        originalOrder: order,
      });
    });

    return validOrders;
  }, [initialOrders]);

  // Date Range Helpers
  const getDateRange = (filter: DateFilter, referenceDate = new Date()) => {
    switch (filter) {
      case 'TODAY':
        return { start: startOfDay(referenceDate), end: endOfDay(referenceDate) };
      case 'LAST_7_DAYS':
        return { start: startOfDay(subDays(referenceDate, 6)), end: endOfDay(referenceDate) };
      case 'THIS_MONTH':
        return { start: startOfMonth(referenceDate), end: endOfDay(referenceDate) };
      case 'CUSTOM':
        return { 
          start: customStartDate ? startOfDay(parseISO(customStartDate)) : startOfDay(referenceDate), 
          end: customEndDate ? endOfDay(parseISO(customEndDate)) : endOfDay(referenceDate) 
        };
      case 'ALL_TIME':
      default:
        return { start: new Date(2000, 0, 1), end: endOfDay(referenceDate) };
    }
  };

  const getPreviousDateRange = (filter: DateFilter, currentRange: { start: Date, end: Date }) => {
    switch (filter) {
      case 'TODAY':
        return { start: startOfDay(subDays(currentRange.start, 1)), end: endOfDay(subDays(currentRange.start, 1)) };
      case 'LAST_7_DAYS':
        return { start: startOfDay(subDays(currentRange.start, 7)), end: endOfDay(subDays(currentRange.start, 1)) };
      case 'THIS_MONTH':
        return { start: startOfMonth(subMonths(currentRange.start, 1)), end: endOfMonth(subMonths(currentRange.start, 1)) };
      case 'CUSTOM':
        // For custom range, compare with the exact same length of time previously
        const diffTime = Math.abs(currentRange.end.getTime() - currentRange.start.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return { start: startOfDay(subDays(currentRange.start, diffDays)), end: endOfDay(subDays(currentRange.start, 1)) };
      case 'ALL_TIME':
        return null;
    }
  };

  const currentRange = useMemo(() => getDateRange(dateFilter), [dateFilter, customStartDate, customEndDate]);
  const previousRange = useMemo(() => getPreviousDateRange(dateFilter, currentRange), [dateFilter, currentRange]);

  // 2. Filter by Branch and Date (Current Period)
  const currentPeriodOrders = useMemo(() => {
    return unifiedOrders.filter((o) => {
      const isBranchMatch = branchFilter === "ALL" || o.branch === branchFilter;
      const isDateMatch = isWithinInterval(o.date, currentRange);
      return isBranchMatch && isDateMatch;
    });
  }, [unifiedOrders, branchFilter, currentRange]);

  // 3. Filter by Branch and Date (Previous Period)
  const previousPeriodOrders = useMemo(() => {
    if (!previousRange) return [];
    return unifiedOrders.filter((o) => {
      const isBranchMatch = branchFilter === "ALL" || o.branch === branchFilter;
      const isDateMatch = isWithinInterval(o.date, previousRange);
      return isBranchMatch && isDateMatch;
    });
  }, [unifiedOrders, branchFilter, previousRange]);

  // Helper to calculate KPIs from an order list
  const calculateKPIs = (orders: UnifiedOrder[]) => {
    let totalIncome = 0;
    let totalFees = 0;
    let totalDiscount = 0;
    let totalXendit = 0;
    let onlineCount = 0;
    let posCount = 0;
    let onlineIncome = 0;
    let posIncome = 0;

    orders.forEach((o) => {
      totalIncome += o.netIncome;
      totalFees += o.orderFees;
      totalDiscount += o.discountAmount;
      totalXendit += o.xenditFee;
      if (o.type === "ONLINE") {
        onlineCount++;
        onlineIncome += o.netIncome;
      }
      if (o.type === "POS") {
        posCount++;
        posIncome += o.netIncome;
      }
    });

    return {
      totalIncome,
      totalFees,
      totalDiscount,
      totalXendit,
      totalOrders: orders.length,
      onlineCount,
      posCount,
      onlineIncome,
      posIncome,
    };
  };

  const currentKPIs = useMemo(() => calculateKPIs(currentPeriodOrders), [currentPeriodOrders]);
  const previousKPIs = useMemo(() => calculateKPIs(previousPeriodOrders), [previousPeriodOrders]);

  // Calculate percentage change
  const getGrowth = (current: number, previous: number) => {
    if (previous === 0) return current > 0 ? 100 : 0;
    return ((current - previous) / previous) * 100;
  };

  // 4. Calculate Top Products
  const topProducts = useMemo(() => {
    const productSales: Record<string, { name: string, quantity: number, revenue: number }> = {};
    currentPeriodOrders.forEach(o => {
      o.originalOrder.items?.forEach(item => {
        if (!productSales[item.productId]) {
          productSales[item.productId] = { name: item.productName, quantity: 0, revenue: 0 };
        }
        productSales[item.productId].quantity += item.quantity;
        productSales[item.productId].revenue += (item.quantity * item.unitPrice);
      });
    });
    return Object.values(productSales)
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);
  }, [currentPeriodOrders]);

  // 5. Group by Day for Chart and Table
  const dailyData = useMemo(() => {
    const grouped: Record<string, { 
      dateStr: string; dateObj: Date; online: number; pos: number; total: number; fees: number; orderCount: number; transactions: UnifiedOrder[] 
    }> = {};

    currentPeriodOrders.forEach((o) => {
      const dateKey = format(o.date, "yyyy-MM-dd");
      if (!grouped[dateKey]) {
        grouped[dateKey] = {
          dateStr: format(o.date, "dd MMM", { locale: idLocale }),
          dateObj: startOfDay(o.date),
          online: 0, pos: 0, total: 0, fees: 0, orderCount: 0,
          transactions: []
        };
      }

      if (o.type === "ONLINE") grouped[dateKey].online += o.netIncome;
      if (o.type === "POS") grouped[dateKey].pos += o.netIncome;
      
      grouped[dateKey].total += o.netIncome;
      grouped[dateKey].fees += o.orderFees;
      grouped[dateKey].orderCount += 1;
      grouped[dateKey].transactions.push(o);
    });

    return Object.values(grouped);
  }, [currentPeriodOrders]);

  // Sorting
  const sortedData = useMemo(() => {
    const sortableItems = [...dailyData];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue: any = a[sortConfig.key as keyof typeof a];
        let bValue: any = b[sortConfig.key as keyof typeof b];
        
        if (sortConfig.key === 'dateStr') {
          aValue = a.dateObj.getTime();
          bValue = b.dateObj.getTime();
        }

        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    } else {
      // Default sort is descending by date
      sortableItems.sort((a, b) => b.dateObj.getTime() - a.dateObj.getTime());
    }
    return sortableItems;
  }, [dailyData, sortConfig]);

  const totalPages = Math.ceil(sortedData.length / rowsPerPage);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, currentPage]);

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const SortIcon = ({ columnKey }: { columnKey: string }) => {
    if (sortConfig?.key !== columnKey) return <ChevronDown size={14} className="inline ml-1 opacity-20" />;
    return sortConfig.direction === 'asc' ? <ChevronUp size={14} className="inline ml-1" /> : <ChevronDown size={14} className="inline ml-1" />;
  };

  // Chart Data format
  const pieData = [
    { name: 'Online', value: currentKPIs.onlineIncome, color: '#C8A36E' },
    { name: 'POS', value: currentKPIs.posIncome, color: '#4B5563' },
  ].filter(d => d.value > 0);

  const GrowthIndicator = ({ current, previous, isCurrency = false }: { current: number, previous: number, isCurrency?: boolean }) => {
    if (dateFilter === 'ALL_TIME') return null;
    const growth = getGrowth(current, previous);
    const isPositive = growth >= 0;
    const colorClass = isPositive ? "text-green-600 bg-green-100" : "text-red-600 bg-red-100";
    const Icon = isPositive ? TrendingUp : TrendingDown;
    
    return (
      <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs font-600 w-fit mt-2 ${colorClass}`}>
        <Icon size={12} />
        <span>{Math.abs(growth).toFixed(1)}%</span>
        <span className="font-400 opacity-70 ml-1">vs periode sblm</span>
      </div>
    );
  };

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
      <div className="p-4 border-t border-gray-100 flex items-center justify-center gap-1">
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

  const getExportData = () => {
    return sortedData.map(d => ({
      "Tanggal": format(d.dateObj, "dd MMM yyyy", { locale: idLocale }),
      "Jumlah Pesanan": d.orderCount,
      "Pendapatan Online (Rp)": d.online,
      "Pendapatan POS (Rp)": d.pos,
      "Total Bersih (Rp)": d.total
    }));
  };

  const handleExportCSV = () => {
    if (dailyData.length === 0) return;
    const headers = ["Tanggal", "Jumlah Pesanan", "Pendapatan Online", "Pendapatan POS", "Total Pendapatan Bersih"];
    const rows = sortedData.map(d => [
      format(d.dateObj, "dd MMM yyyy", { locale: idLocale }),
      d.orderCount, d.online, d.pos, d.total
    ]);
    const csvContent = [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `laporan_pendapatan_${branchFilter}_${format(new Date(), "yyyyMMdd")}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setExportMenuOpen(false);
  };

  const handleExportExcel = () => {
    if (dailyData.length === 0) return;
    const worksheet = XLSX.utils.json_to_sheet(getExportData());
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Pendapatan");
    XLSX.writeFile(workbook, `laporan_pendapatan_${branchFilter}_${format(new Date(), "yyyyMMdd")}.xlsx`);
    setExportMenuOpen(false);
  };

  const handleExportPDF = () => {
    if (dailyData.length === 0) return;
    const doc = new jsPDF();
    const branchName = branchFilter === 'ALL' ? 'Semua Cabang' : branches.find(b => b.id === branchFilter)?.name;
    
    doc.setFontSize(16);
    doc.text(`Laporan Pendapatan - ${branchName}`, 14, 15);
    doc.setFontSize(10);
    doc.text(`Periode: ${format(currentRange.start, 'dd MMM yyyy')} - ${format(currentRange.end, 'dd MMM yyyy')}`, 14, 22);

    autoTable(doc, {
      startY: 28,
      head: [['Tanggal', 'Jml Pesanan', 'Online', 'POS', 'Total Bersih']],
      body: sortedData.map(d => [
        format(d.dateObj, "dd MMM yyyy", { locale: idLocale }),
        d.orderCount,
        formatIDR(d.online),
        formatIDR(d.pos),
        formatIDR(d.total)
      ]),
      foot: [['TOTAL', currentKPIs.totalOrders, formatIDR(currentKPIs.onlineIncome), formatIDR(currentKPIs.posIncome), formatIDR(currentKPIs.totalIncome)]],
      theme: 'grid',
      footStyles: { fillColor: [200, 163, 110], textColor: 255, fontStyle: 'bold' }
    });
    
    doc.save(`laporan_pendapatan_${branchFilter}_${format(new Date(), "yyyyMMdd")}.pdf`);
    setExportMenuOpen(false);
  };


  return (
    <div className="space-y-6 pb-20">
      {/* Header & Filters */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-800 text-[#362321]">Laporan Pendapatan</h1>
          <p className="text-sm text-gray-500">Pantau performa penjualan dari semua cabang.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          {/* Export Dropdown */}
          <div className="relative" ref={exportMenuRef}>
            <button
              onClick={() => setExportMenuOpen(!exportMenuOpen)}
              disabled={dailyData.length === 0}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 text-[#362321] hover:bg-gray-50 focus:ring-2 focus:ring-[#C8A36E] outline-none shadow-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Download size={16} className="text-gray-500" />
              <span>Export</span>
            </button>
            
            {exportMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden z-50">
                <button onClick={handleExportCSV} className="w-full text-left px-4 py-3 text-sm font-500 text-gray-700 hover:bg-gray-50 flex items-center gap-2">
                  <FileText size={16} className="text-gray-400" /> Export CSV
                </button>
                <button onClick={handleExportExcel} className="w-full text-left px-4 py-3 text-sm font-500 text-gray-700 hover:bg-gray-50 flex items-center gap-2 border-t border-gray-50">
                  <FileSpreadsheet size={16} className="text-green-600" /> Export Excel
                </button>
                <button onClick={handleExportPDF} className="w-full text-left px-4 py-3 text-sm font-500 text-gray-700 hover:bg-gray-50 flex items-center gap-2 border-t border-gray-50">
                  <FileText size={16} className="text-red-500" /> Export PDF
                </button>
              </div>
            )}
          </div>

          {/* Date Filter */}
          <div className="flex gap-2">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={16} className="text-gray-400" />
              </div>
              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value as DateFilter)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 text-[#362321] focus:ring-2 focus:ring-[#C8A36E] outline-none shadow-sm appearance-none"
              >
                <option value="TODAY">Hari Ini</option>
                <option value="LAST_7_DAYS">7 Hari Terakhir</option>
                <option value="THIS_MONTH">Bulan Ini</option>
                <option value="ALL_TIME">Semua Waktu</option>
                <option value="CUSTOM">Custom Range</option>
              </select>
            </div>
            
            {dateFilter === 'CUSTOM' && (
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
          
          {/* Branch Filter */}
          {!fixedBranchId && (
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Store size={16} className="text-gray-400" />
              </div>
              <select
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="pl-10 pr-8 py-2 bg-white border border-gray-200 rounded-xl text-sm font-600 text-[#362321] focus:ring-2 focus:ring-[#C8A36E] outline-none shadow-sm appearance-none"
              >
                <option value="ALL">Semua Cabang</option>
                {branches.map((b) => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
            </div>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#F0FFF4] p-6 rounded-2xl shadow-sm border border-green-100 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-100 rounded-full opacity-50"></div>
          <h3 className="text-green-800 font-600 text-sm z-10">Total Pendapatan Bersih</h3>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#16a34a]">{formatIDR(currentKPIs.totalIncome)}</p>
            <GrowthIndicator current={currentKPIs.totalIncome} previous={previousKPIs.totalIncome} isCurrency />
          </div>
        </div>
        <div className="bg-[#FEF2F2] p-6 rounded-2xl shadow-sm border border-red-100 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-100 rounded-full opacity-50"></div>
          <h3 className="text-red-800 font-600 text-sm z-10">Total Potongan Biaya</h3>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-[#dc2626]">{formatIDR(currentKPIs.totalFees)}</p>
            <div className="mt-2 text-xs text-red-700 bg-red-50 p-2 rounded-lg border border-red-100">
              <div className="flex justify-between"><span>Diskon:</span> <span>{formatIDR(currentKPIs.totalDiscount)}</span></div>
              <div className="flex justify-between mt-1"><span>Biaya Xendit:</span> <span>{formatIDR(currentKPIs.totalXendit)}</span></div>
            </div>
          </div>
        </div>
        <div className="bg-[#F3F4F6] p-6 rounded-2xl shadow-sm border border-gray-200 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-gray-200 rounded-full opacity-50"></div>
          <h3 className="text-gray-800 font-600 text-sm z-10">Total Pesanan</h3>
          <div className="z-10 mt-2">
            <p className="text-3xl font-800 text-gray-700">{currentKPIs.totalOrders}</p>
            <GrowthIndicator current={currentKPIs.totalOrders} previous={previousKPIs.totalOrders} />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-[#F8F3E8] rounded-full opacity-50"></div>
          <h3 className="text-gray-500 font-500 text-sm z-10">Produk Aktif</h3>
          <p className="text-3xl font-800 text-[#362321] mt-2">{activeProductsCount} <span className="text-sm font-500 text-gray-400">/ {totalProductsCount}</span></p>
        </div>
      </div>


      {/* Table Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-700 text-[#362321]">Rincian Harian</h3>
        </div>
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 text-xs uppercase text-gray-500 font-700 tracking-wider">
                <th onClick={() => handleSort('dateStr')} className="px-6 py-4 border-b border-gray-100 cursor-pointer hover:bg-gray-100 select-none">
                  Tanggal <SortIcon columnKey="dateStr" />
                </th>
                <th onClick={() => handleSort('orderCount')} className="px-6 py-4 border-b border-gray-100 text-center cursor-pointer hover:bg-gray-100 select-none">
                  Jml Pesanan <SortIcon columnKey="orderCount" />
                </th>
                <th onClick={() => handleSort('online')} className="px-6 py-4 border-b border-gray-100 text-right cursor-pointer hover:bg-gray-100 select-none">
                  Online <SortIcon columnKey="online" />
                </th>
                <th onClick={() => handleSort('pos')} className="px-6 py-4 border-b border-gray-100 text-right cursor-pointer hover:bg-gray-100 select-none">
                  Penjualan POS <SortIcon columnKey="pos" />
                </th>
                <th onClick={() => handleSort('total')} className="px-6 py-4 border-b border-gray-100 text-right cursor-pointer hover:bg-gray-100 select-none">
                  Total Pendapatan <SortIcon columnKey="total" />
                </th>
              </tr>
            </thead>
            <tbody className="text-sm font-500 text-[#362321]">
              {paginatedData.length > 0 ? (
                paginatedData.map((row) => (
                  <React.Fragment key={row.dateStr}>
                    <tr 
                      onClick={() => setExpandedRow(expandedRow === row.dateStr ? null : row.dateStr)}
                      className={`hover:bg-gray-50 transition-colors border-b border-gray-50 cursor-pointer ${expandedRow === row.dateStr ? 'bg-gray-50' : ''}`}
                    >
                      <td className="px-6 py-4 flex items-center gap-2">
                        {expandedRow === row.dateStr ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
                        {format(row.dateObj, "EEEE, dd MMM yyyy", { locale: idLocale })}
                      </td>
                      <td className="px-6 py-4 text-center">{row.orderCount}</td>
                      <td className="px-6 py-4 text-right text-gray-500">{row.online > 0 ? formatIDR(row.online) : '-'}</td>
                      <td className="px-6 py-4 text-right font-500 text-[#362321]">{formatIDR(row.pos)}</td>
                      <td className="px-6 py-4 text-right font-700 text-[#C8A36E]">{formatIDR(row.total)}</td>
                    </tr>
                    {/* Expandable Sub-table for Transactions */}
                    {expandedRow === row.dateStr && (
                      <tr className="bg-gray-50/50 border-b border-gray-100">
                        <td colSpan={5} className="px-10 py-6">
                          <h4 className="text-sm font-700 text-gray-700 mb-3 border-b border-gray-200 pb-2">Transaksi pada {format(row.dateObj, "dd MMM yyyy", { locale: idLocale })}</h4>
                          {row.transactions.length > 0 ? (
                            <table className="w-full text-xs text-left">
                              <thead className="text-gray-500">
                                <tr>
                                  <th className="py-2">Waktu</th>
                                  <th className="py-2">Tipe</th>
                                  {!fixedBranchId && <th className="py-2">Cabang</th>}
                                  <th className="py-2">Pelanggan</th>
                                  <th className="py-2 text-right">Potongan</th>
                                  <th className="py-2 text-right">Total Bersih</th>
                                </tr>
                              </thead>
                              <tbody>
                                {row.transactions.sort((a,b) => b.date.getTime() - a.date.getTime()).map(txn => (
                                  <tr key={txn.id} className="border-b border-gray-100 last:border-0 hover:bg-white">
                                    <td className="py-2">{format(txn.date, "HH:mm")}</td>
                                    <td className="py-2">
                                      <span className={`px-2 py-1 rounded-full font-600 text-[10px] ${txn.type === 'ONLINE' ? 'bg-blue-50 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                                        {txn.type}
                                      </span>
                                    </td>
                                    {!fixedBranchId && (
                                      <td className="py-2">
                                        {branches.find(b => b.id === txn.branch)?.name || txn.branch}
                                      </td>
                                    )}
                                    <td className="py-2">{txn.originalOrder.customerName}</td>
                                    <td className="py-2 text-right text-red-500">{txn.orderFees > 0 ? formatIDR(txn.orderFees) : '-'}</td>
                                    <td className="py-2 text-right font-600">{formatIDR(txn.netIncome)}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          ) : (
                            <p className="text-gray-500 text-sm">Tidak ada transaksi detail.</p>
                          )}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">Belum ada transaksi.</td>
                </tr>
              )}
            </tbody>
            {/* Table Footer Summary */}
            {dailyData.length > 0 && (
              <tfoot className="bg-gray-50 font-700 text-[#362321] border-t border-gray-200">
                <tr>
                  <td className="px-6 py-4 text-right">TOTAL (Periode Ini):</td>
                  <td className="px-6 py-4 text-center">{currentKPIs.totalOrders}</td>
                  <td className="px-6 py-4 text-right text-gray-600">{formatIDR(currentKPIs.onlineIncome)}</td>
                  <td className="px-6 py-4 text-right text-gray-600">{formatIDR(currentKPIs.posIncome)}</td>
                  <td className="px-6 py-4 text-right font-700 text-[#C8A36E]">{formatIDR(currentKPIs.totalIncome)}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>

        {/* Pagination Controls */}
        {renderPagination(currentPage, totalPages, setCurrentPage)}
      </div>
    </div>
  );
}
