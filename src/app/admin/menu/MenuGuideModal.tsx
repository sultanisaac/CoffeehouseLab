"use client";

import { useState, useEffect } from "react";
import {
  X,
  BookOpen,
  Printer,
  Package,
  Layers,
  Sparkles,
  ShoppingBag,
  CheckCircle2,
  AlertTriangle,
  ArrowUpDown,
  Tag,
  Coffee,
} from "lucide-react";

interface MenuGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MenuGuideModal({ isOpen, onClose }: MenuGuideModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "packaging" | "categories" | "toppings" | "products" | "tips"
  >("overview");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintFullGuide = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Please allow popups to print the guide document.");
      return;
    }

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Menu Operations Guide - Coffeehouse Lab</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
          @page { size: A4; margin: 16mm; }
          body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #1E3932;
            line-height: 1.5;
            background: #fff;
            margin: 0;
            padding: 20px;
          }
          h1, h2, h3 { color: #1E3932; margin-top: 24px; margin-bottom: 8px; }
          h1 { font-size: 24px; border-bottom: 2px solid #007042; padding-bottom: 8px; }
          h2 { font-size: 18px; color: #007042; border-left: 4px solid #007042; padding-left: 8px; }
          h3 { font-size: 15px; }
          p, li { font-size: 13px; color: #2D3748; }
          .header-box {
            background: #F4FBF7;
            padding: 16px;
            border-radius: 8px;
            border: 1px solid #C7EAD8;
            margin-bottom: 20px;
          }
          .badge {
            display: inline-block;
            background: #007042;
            color: #fff;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 700;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 12px 0;
            font-size: 12px;
          }
          th, td {
            border: 1px solid #E2E8F0;
            padding: 8px 10px;
            text-align: left;
          }
          th { background: #F4FBF7; font-weight: 700; color: #1E3932; }
          .step-box {
            background: #FAFAFA;
            border: 1px solid #E2E8F0;
            border-radius: 6px;
            padding: 10px 14px;
            margin: 8px 0;
            page-break-inside: avoid;
          }
          .warning-box {
            background: #FEF2F2;
            border-left: 4px solid #DC2626;
            padding: 10px 14px;
            margin: 10px 0;
            font-size: 12px;
            color: #991B1B;
          }
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header-box">
          <span class="badge">ADMIN OPERATIONAL SOP</span>
          <h1 style="margin-top: 8px; margin-bottom: 4px;">Menu Catalog Management Guide (/admin/menu)</h1>
          <p style="margin: 0; font-weight: 600;">Coffeehouse Lab — Roastery & Artisan Slow Bar</p>
        </div>

        <h2>1. Tasting Box Packaging Surcharge</h2>
        <div class="step-box">
          <p><strong>Purpose:</strong> Sets the extra packaging fee per box when patrons order Custom Tasting / Bulk Boxes (up to 4 items per box).</p>
          <ol>
            <li>Locate the <strong>"Custom Tasting Box Packaging Fee"</strong> card at the top of the menu page.</li>
            <li>Enter the numeric amount in the <strong>Rp</strong> input field (e.g. <code>5000</code>).</li>
            <li>Click <strong>Save Packaging Fee</strong>.</li>
          </ol>
        </div>

        <h2>2. Category Management (Structure & Hierarchy)</h2>
        <div class="step-box">
          <ul>
            <li><strong>Add Category:</strong> Open "Manage Categories", enter the title and an emoji badge, then click "+ Add Category".</li>
            <li><strong>Reorder (Drag & Drop):</strong> Drag the grip icon on the left of any category up or down. Changes synchronize live to the customer menu and POS.</li>
            <li><strong>Edit:</strong> Click the pencil icon to rename or update the emoji.</li>
            <li><strong>Delete:</strong> Click the trash icon. <em>Ensure no active menu items use this category before deleting!</em></li>
          </ul>
        </div>

        <h2>3. Modifiers & Add-ons (Dairy, Syrups & Roasts)</h2>
        <div class="step-box">
          <ul>
            <li><strong>Add Modifier:</strong> Open "Manage Add-ons", specify name, emoji, and price surcharge in IDR (0 if complimentary), then save.</li>
            <li><strong>Edit:</strong> Click the pencil icon to update title, emoji, or pricing.</li>
            <li><strong>Delete:</strong> Remove modifier permanently.</li>
          </ul>
        </div>

        <h2>4. Product Management (Creation, Roasts & Live Availability)</h2>
        <div class="step-box">
          <ol>
            <li><strong>New Item:</strong> Click "+ Add Product". Provide Product Name, Selling Price, Base Price (optional for sale display), Category, and Description.</li>
            <li><strong>Photography:</strong> Upload 1:1 square coffee photography (auto-hosted on cloud storage).</li>
            <li><strong>Connect Modifiers:</strong> Select compatible modifiers (Oat milk, vanilla syrup, single-origin shot). Toggle availability per modifier: <em>✓ Available</em> or <em>❌ Sold Out</em>.</li>
            <li><strong>Featured Item:</strong> Toggle "Feature on Homepage 🌟" to spotlight top roasts or signature drinks.</li>
            <li><strong>One-Click Stock Toggle:</strong> On any product card, toggle the status button between "Available" and "Sold Out" instantly without opening the edit modal.</li>
          </ol>
        </div>

        <div class="warning-box">
          <strong>Notice:</strong> Deleting a product is irreversible. If an item is temporarily unavailable or waiting for fresh coffee beans, switch its status to <strong>"Sold Out"</strong> instead of deleting it.
        </div>

        <script>
          window.onload = function() {
            window.print();
          };
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gradient-to-r from-[#F4FBF7] to-white flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#1E3932] text-[#D2A049] flex items-center justify-center shadow-md">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E3932] flex items-center gap-2">
                Menu Operations Guide
                <span className="text-[10px] font-bold uppercase bg-[#007042]/10 text-[#007042] px-2 py-0.5 rounded-full">
                  Coffeehouse Lab SOP
                </span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Standard operating procedures for managing the roastery & artisan catalog
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintFullGuide}
              className="bg-white hover:bg-emerald-50 text-[#1E3932] border border-emerald-200/80 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold shadow-sm transition-all flex items-center gap-1.5"
              title="Print standard guide or export as PDF"
            >
              <Printer size={16} className="text-[#007042]" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-[#FAF7F2] border-b border-gray-100 px-4 sm:px-6 flex gap-2 overflow-x-auto no-scrollbar shrink-0 py-2.5">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "overview"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Sparkles size={14} className={activeTab === "overview" ? "text-[#D2A049]" : "text-emerald-700"} />
            Overview
          </button>
          <button
            onClick={() => setActiveTab("packaging")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "packaging"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Package size={14} className={activeTab === "packaging" ? "text-[#D2A049]" : "text-emerald-700"} />
            Packaging Fee
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "categories"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Layers size={14} className={activeTab === "categories" ? "text-[#D2A049]" : "text-emerald-700"} />
            Categories
          </button>
          <button
            onClick={() => setActiveTab("toppings")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "toppings"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Tag size={14} className={activeTab === "toppings" ? "text-[#D2A049]" : "text-emerald-700"} />
            Modifiers & Add-ons
          </button>
          <button
            onClick={() => setActiveTab("products")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "products"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <ShoppingBag size={14} className={activeTab === "products" ? "text-[#D2A049]" : "text-emerald-700"} />
            Products & Roasts
          </button>
          <button
            onClick={() => setActiveTab("tips")}
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "tips"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Coffee size={14} className={activeTab === "tips" ? "text-[#D2A049]" : "text-emerald-700"} />
            Barista SOP & Tips
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-[#1E3932]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-[#F4FBF7] border border-[#C7EAD8] p-4 rounded-2xl">
                <h3 className="font-bold text-sm sm:text-base text-[#1E3932] flex items-center gap-2">
                  ☕ Welcome to Coffeehouse Lab Menu Management
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1.5 leading-relaxed">
                  This console is the central control point for your coffee roastery catalog, artisan drinks, and kitchen items.
                  Any modification (pricing, sold-out toggles, new seasonal beans) will <strong>reflect in real-time</strong> across the patron web ordering app and the staff POS.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-sm text-[#1E3932] mb-3">Key Sections & Controls:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-bold text-xs text-[#007042] uppercase">1. Quick Actions</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Instantly launch modals for <strong>Manage Categories</strong>, <strong>Manage Add-ons</strong>, and <strong>+ Add Product</strong>.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-bold text-xs text-[#007042] uppercase">2. Tasting Box Packaging</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Configure custom packaging fees for bundle packs and Tasting Boxes.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-bold text-xs text-[#007042] uppercase">3. Filters & Real-time Search</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Quickly locate items by roast, category, price order, or availability status.
                    </p>
                  </div>
                  <div className="p-3.5 bg-gray-50 rounded-xl border border-gray-100">
                    <span className="font-bold text-xs text-[#007042] uppercase">4. Interactive Product Cards</span>
                    <p className="text-xs text-gray-600 mt-1">
                      Preview high-res photography, star badges, discount cross-outs, modifiers, and one-click availability toggles.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PACKAGING */}
          {activeTab === "packaging" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="flex items-start gap-3 bg-[#F4FBF7] p-4 rounded-2xl border border-[#C7EAD8]">
                <Package className="text-[#007042] shrink-0 mt-0.5" size={24} />
                <div>
                  <h3 className="font-bold text-sm sm:text-base text-[#1E3932]">
                    Custom Tasting Box Packaging Fee
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 mt-1">
                    Supplementary packaging fee applied when patrons create custom gift or tasting flights. Holds up to <strong>4 items per box</strong>.
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-xs uppercase tracking-wider text-gray-500">How to Update:</h4>
                <div className="bg-gray-50 border border-gray-200/70 p-4 rounded-2xl space-y-3 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3932] text-white flex items-center justify-center font-bold text-xs shrink-0">1</span>
                    <p>Find the <strong>"Custom Tasting Box Packaging Fee"</strong> card positioned above the menu grid.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3932] text-white flex items-center justify-center font-bold text-xs shrink-0">2</span>
                    <p>Enter the integer amount next to the <strong>Rp</strong> prefix (e.g. <code>5000</code> for five thousand IDR).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-[#1E3932] text-white flex items-center justify-center font-bold text-xs shrink-0">3</span>
                    <p>Click <strong>Save Packaging Fee</strong>. The database synchronizes the rate across all active orders.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CATEGORIES */}
          {activeTab === "categories" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-sm sm:text-base text-[#1E3932] flex items-center gap-2">
                  <Layers className="text-[#007042]" size={18} />
                  Category Organization & Ordering
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Categories classify items on patron interfaces and POS terminals (e.g., ☕ Espresso Bar, 🧪 Slow Bar / V60, 🥐 Artisanal Pastries, 🍵 Tea & Botanicals).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-bold text-[#1E3932] flex items-center gap-1.5">
                    <span className="text-base">➕</span> Add Category
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Click <strong>Manage Categories</strong>. Provide the category label and an emoji representation (e.g. <em>Cold Brew</em> with <em>🧊</em>). Save to activate.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-bold text-[#1E3932] flex items-center gap-1.5">
                    <ArrowUpDown size={16} className="text-[#007042]" /> Drag & Drop Hierarchy
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Grab the drag handle icon (<code className="font-mono text-gray-400">⋮⋮</code>) and slide categories up or down. Tab order refreshes automatically for patrons.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-bold text-[#1E3932] flex items-center gap-1.5">
                    <span className="text-base">✏️</span> Edit Category
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Click the edit pencil on any category row to adjust names or emoji iconography.
                  </p>
                </div>

                <div className="bg-white p-4 rounded-2xl border border-red-100 shadow-sm space-y-2">
                  <h4 className="font-bold text-red-700 flex items-center gap-1.5">
                    <AlertTriangle size={16} className="text-red-500" /> Safe Deletion
                  </h4>
                  <p className="text-gray-600 text-xs leading-relaxed">
                    Click the trash icon to remove. Make sure no menu items are currently assigned to this category before deleting.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: TOPPINGS */}
          {activeTab === "toppings" && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-sm sm:text-base text-[#1E3932] flex items-center gap-2">
                  <Tag className="text-[#007042]" size={18} />
                  Modifiers, Dairy & Add-ons
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Modifiers allow patrons to tailor their coffee and beverage orders (e.g. 🥛 Oat Milk +8k, ☕ Extra Espresso Shot +5k, 🍯 Lavender Syrup +4k).
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2 text-xs sm:text-sm">
                  <h4 className="font-bold text-[#1E3932]">How to Configure Modifiers:</h4>
                  <ol className="list-decimal list-inside space-y-1.5 text-gray-600">
                    <li>Click the <strong>Manage Add-ons</strong> button.</li>
                    <li>Enter the <strong>Modifier Name</strong> (e.g. <em>Almond Milk</em>).</li>
                    <li>Add a descriptive <strong>Emoji</strong> (e.g. <em>🥛</em>).</li>
                    <li>Specify the <strong>Price in IDR</strong> (e.g. <code>8000</code>). Enter <code>0</code> for complimentary choices.</li>
                    <li>Click <strong>+ Add Modifier</strong>. It can now be linked to any eligible beverages or foods.</li>
                  </ol>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: PRODUCTS */}
          {activeTab === "products" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-[#F4FBF7] p-4 rounded-2xl border border-[#C7EAD8]">
                <h3 className="font-bold text-sm sm:text-base text-[#1E3932] flex items-center gap-2">
                  <ShoppingBag className="text-[#007042]" size={18} />
                  Products & Coffee Roasts
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 mt-1">
                  Creation, photography, pricing discounts, modifier linkages, and live stock controls.
                </p>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-bold text-[#1E3932] text-sm">1. Adding a New Item</h4>
                  <ul className="space-y-1.5 text-gray-600 list-disc list-inside">
                    <li>Click the green <strong>+ Add Product</strong> button.</li>
                    <li><strong>Name & Price:</strong> Specify the roast name and final retail price in IDR.</li>
                    <li><strong>Original Price (Optional):</strong> Enter the original price to display a promotional strike-through tag.</li>
                    <li><strong>Photography:</strong> Upload clean 1:1 square photos.</li>
                    <li><strong>Feature on Homepage 🌟:</strong> Check this option to spotlight this bean or roast on the primary showcase.</li>
                  </ul>
                </div>

                <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-200/70 space-y-2">
                  <h4 className="font-bold text-[#1E3932] text-sm flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-[#007042]" />
                    2. Smart Modifiers & Modifier Availability
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    Within the product editor, click modifier pills to link them. Once enabled, configure item-level availability:
                  </p>
                  <div className="flex gap-2 items-center pt-1">
                    <span className="bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full text-xs font-bold">✓ Available</span>
                    <span className="text-gray-400">or</span>
                    <span className="bg-red-100 text-red-700 px-2.5 py-1 rounded-full text-xs font-bold">❌ Sold Out</span>
                  </div>
                  <p className="text-gray-500 text-[11px] mt-1">
                    If dairy alternatives or flavor syrups run out during a shift, toggle to <strong>❌ Sold Out</strong> to prevent orders.
                  </p>
                </div>

                <div className="p-4 bg-white rounded-2xl border border-gray-200 shadow-sm space-y-2">
                  <h4 className="font-bold text-[#1E3932] text-sm">3. Instant Availability Toggle (1-Click)</h4>
                  <p className="text-gray-600 leading-relaxed">
                    No need to open the edit form. On any catalog card, click the status button directly:
                  </p>
                  <p className="font-semibold text-gray-700">
                    Clicking <span className="text-red-700 bg-red-50 px-2 py-0.5 rounded">Sold Out</span> greys out the item with a SOLD OUT watermark. Click <span className="text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">Available</span> to re-enable it immediately.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: TIPS */}
          {activeTab === "tips" && (
            <div className="space-y-4 animate-in fade-in duration-150 text-xs sm:text-sm">
              <div className="bg-[#FAF7F2] p-4 rounded-2xl border border-gray-200">
                <h3 className="font-bold text-sm sm:text-base text-[#1E3932] flex items-center gap-2">
                  <Coffee className="text-[#007042]" size={18} />
                  Barista & Shift Lead Standard Routine
                </h3>
                <p className="text-xs text-gray-600 mt-1">
                  Daily best practices for opening, rush hours, and inventory changeovers.
                </p>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-bold text-[#1E3932]">☀️ Morning Shift (Opening & Calibration):</h4>
                  <p className="text-gray-600 mt-1">
                    Calibrate grinders and check roastery batches. Filter by <strong>Status: Sold Out</strong> to review items disabled yesterday, and re-enable items with fresh bean stock ready for service.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-bold text-[#1E3932]">🕒 Peak Rush Hours:</h4>
                  <p className="text-gray-600 mt-1">
                    If single-origin beans or bakery treats sell out mid-shift, instantly toggle the <strong>Sold Out</strong> button on the product card to prevent customer order backlogs.
                  </p>
                </div>

                <div className="p-3.5 bg-white rounded-xl border border-gray-200">
                  <h4 className="font-bold text-[#1E3932]">📸 Bean & Drink Photography Standards:</h4>
                  <p className="text-gray-600 mt-1">
                    Use high-resolution 1:1 square images under natural roastery lighting with minimal distraction to spotlight crema, latte art, or roast texture.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-gray-100 bg-gray-50 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
          <p className="text-[11px] text-gray-500 text-center sm:text-left">
            💡 <em>Click <strong>Print / Save PDF</strong> above to download an operational SOP sheet.</em>
          </p>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2 rounded-xl bg-[#007042] text-white font-bold text-xs hover:bg-[#1E3932] transition-colors"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
