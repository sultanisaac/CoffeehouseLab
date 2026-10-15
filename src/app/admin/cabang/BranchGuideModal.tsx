"use client";

import { useState, useEffect } from "react";
import {
  X,
  BookOpen,
  Printer,
  Building2,
  Image as ImageIcon,
  KeyRound,
  ShieldAlert,
  Sparkles,
  MapPin,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Globe,
  ExternalLink,
} from "lucide-react";

interface BranchGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BranchGuideModal({ isOpen, onClose }: BranchGuideModalProps) {
  const [activeTab, setActiveTab] = useState<
    "overview" | "login_access" | "media" | "store_info" | "pos_security"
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
        <title>Branch & Sanctuary Operations Guide - Coffeehouse Lab</title>
        <style>
          @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
          @page { size: A4; margin: 15mm; }
          body {
            font-family: 'Plus Jakarta Sans', sans-serif;
            color: #1E3932;
            line-height: 1.5;
            background: #fff;
            margin: 0;
            padding: 16px;
          }
          h1, h2, h3 { color: #1E3932; margin-top: 20px; margin-bottom: 6px; }
          h1 { font-size: 22px; border-bottom: 2px solid #007042; padding-bottom: 6px; }
          h2 { font-size: 16px; color: #007042; border-left: 4px solid #007042; padding-left: 8px; margin-top: 16px; }
          h3 { font-size: 14px; }
          p, li { font-size: 12px; color: #2D3748; }
          .header-box {
            background: #F4FBF7;
            padding: 14px 18px;
            border-radius: 8px;
            border: 1px solid #C7EAD8;
            margin-bottom: 16px;
          }
          .badge {
            display: inline-block;
            background: #007042;
            color: #fff;
            padding: 3px 8px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: 700;
          }
          .alert-critical {
            background: #FEF2F2;
            border-left: 4px solid #DC2626;
            padding: 10px 14px;
            margin: 12px 0;
            border-radius: 4px;
            font-size: 12px;
          }
          .alert-critical strong { color: #991B1B; }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 10px 0;
            font-size: 11px;
          }
          th, td {
            border: 1px solid #E2E8F0;
            padding: 7px 9px;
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
          @media print {
            body { padding: 0; }
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="header-box">
          <span class="badge">MULTI-SANCTUARY OPERATIONAL SOP</span>
          <h1 style="margin-top: 8px; margin-bottom: 4px;">Sanctuary & Branch Management Guide (/admin/cabang)</h1>
          <p style="margin: 0; font-weight: 600;">Coffeehouse Lab — Roasteries & Slow Bar Sanctuaries</p>
        </div>

        <div class="alert-critical">
          <strong>IMPORTANT: Staff & Cashier Access Protocol:</strong><br/>
          To maintain roastery minimalism, public customer headers contain no staff login link. Branch staff accessing their respective POS register must <strong>navigate directly to <code>/login</code> in the browser</strong> (e.g. <code>https://coffeehouselab.com/login</code>) and enter their branch credentials. The system automatically launches their branch POS.
        </div>

        <h2>1. Adding a New Sanctuary (Creation Workflow)</h2>
        <div class="step-box">
          <ol>
            <li>Click <strong>"+ Add New Branch"</strong> in the top-right of <code>/admin/cabang</code>.</li>
            <li>A unique Branch ID is automatically generated (e.g. <code>branch_1712...</code>).</li>
            <li>Upload 1 Primary Storefront Photo (Landscape 16:9).</li>
            <li>Upload up to 4 interior ambiance photos to the gallery slots.</li>
            <li>Provide Sanctuary Name, public URL Slug (<code>/branches/[slug]</code>), Operating Hours, Full Address, and Google Maps Link.</li>
            <li>Configure Amenities (pick from roastery presets or add custom tags).</li>
            <li>Set Cashier Credentials: <strong>Cashier Login ID</strong> and <strong>Cashier Password</strong>.</li>
            <li>Click <strong>"Save Changes"</strong> to initialize the sanctuary live.</li>
          </ol>
        </div>

        <h2>2. Media & Photography Standards</h2>
        <div class="step-box">
          <ul>
            <li><strong>1 Primary Storefront (Required):</strong> Shown on sanctuary cards and public page headers (16:9 ratio, recommended 1200x675 px).</li>
            <li><strong>4 Gallery Slots (Max 4 Photos):</strong> Espresso machine bar, slow bar cupping tables, bean roaster, and seating areas. Each slot features an independent delete button <code>✕</code>.</li>
            <li><strong>Signature Feature Photo:</strong> Optional spotlight image highlighting unique sanctuary elements (e.g. Slow Bar V60 Flight Station).</li>
          </ul>
        </div>

        <h2>3. Roastery Amenities</h2>
        <div class="step-box">
          <ul>
            <li><strong>Quick Presets:</strong> Click <code>+</code> on presets such as <em>Slow Bar, Espresso Bar, Cold Brew on Tap, Free Wi-Fi, AC Co-Working, Outdoor Garden, Prayer Room, Power Outlets</em>.</li>
            <li><strong>Custom Amenities:</strong> Type custom roastery features and press Enter.</li>
            <li><strong>Remove:</strong> Click <code>✕</code> on any active badge.</li>
          </ul>
        </div>

        <h2>4. Cashier POS Accounts & Security</h2>
        <div class="step-box">
          <ul>
            <li><strong>Cashier Login ID:</strong> Unique identifier used by shift baristas at <code>/login</code> (e.g. <code>sunu_bar</code> or <code>perintis_pos</code>).</li>
            <li><strong>Cashier Password:</strong> Operational register access key (default: <code>cabang123</code>).</li>
            <li><strong>Internal Contacts:</strong> Store Lead Name, Phone, and Active Barista Count.</li>
          </ul>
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
              <Building2 size={20} />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#1E3932] flex items-center gap-2">
                Sanctuary & Branch Guide
                <span className="text-[10px] font-bold uppercase bg-[#007042]/10 text-[#007042] px-2 py-0.5 rounded-full">
                  Admin & POS Guide
                </span>
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">
                Standard operating guide for multi-sanctuary profiles, photography, amenities, and POS accounts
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
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "overview"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <Sparkles size={14} className={activeTab === "overview" ? "text-[#D2A049]" : "text-emerald-700"} />
            Overview & Layout
          </button>
          <button
            onClick={() => setActiveTab("login_access")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "login_access"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <KeyRound size={14} className={activeTab === "login_access" ? "text-white" : "text-[#007042]"} />
            Staff POS Login (/login)
          </button>
          <button
            onClick={() => setActiveTab("media")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "media"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <ImageIcon size={14} className={activeTab === "media" ? "text-[#D2A049]" : "text-emerald-700"} />
            Photography & Media
          </button>
          <button
            onClick={() => setActiveTab("store_info")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "store_info"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <MapPin size={14} className={activeTab === "store_info" ? "text-[#D2A049]" : "text-emerald-700"} />
            Location & Amenities
          </button>
          <button
            onClick={() => setActiveTab("pos_security")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all shrink-0 flex items-center gap-1.5 ${
              activeTab === "pos_security"
                ? "bg-[#007042] text-white shadow-sm"
                : "bg-white text-gray-600 hover:bg-emerald-50/60 border border-gray-200/70"
            }`}
          >
            <ShieldAlert size={14} className={activeTab === "pos_security" ? "text-[#D2A049]" : "text-emerald-700"} />
            Security & Accounts
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 space-y-6 text-[#1E3932]">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-[#F4FBF7] p-4 rounded-2xl border border-[#C7EAD8] flex items-start gap-3">
                <Sparkles className="text-[#007042] shrink-0 mt-0.5" size={20} />
                <div className="text-xs text-[#1E3932] leading-relaxed">
                  <strong>Multi-Sanctuary Command Center:</strong> Manage roastery locations, gallery photography, WhatsApp contact numbers, Google Maps integrations, amenities, and cashier POS access per sanctuary.
                </div>
              </div>

              <div>
                <h3 className="font-bold text-sm mb-3 text-[#1E3932] uppercase tracking-wider flex items-center gap-2">
                  <Building2 size={16} className="text-[#007042]" />
                  Sanctuary Card Structure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <span className="text-xs font-bold text-[#1E3932] block">Primary Photography & Status</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Displays a 16:9 landscape storefront, live status badge (<strong>🟢 Active Now</strong> or <strong>⏳ Coming Soon</strong>), and sanctuary color accents.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <span className="text-xs font-bold text-[#1E3932] block">Specialty Feature (Something Special)</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Spotlights unique offerings (e.g. <em>Single-Origin Pour Over Bar</em> or <em>Open Roastery Cupping Room</em>).
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <span className="text-xs font-bold text-[#1E3932] block">Quick Actions & Navigation</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Direct buttons for <strong>Dashboard & Settings</strong> (opens <code>/admin/cabang/[slug]</code>), <strong>Quick Edit</strong>, and <strong>Web Preview</strong>.
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-2">
                    <span className="text-xs font-bold text-[#1E3932] block">Gallery Counter</span>
                    <p className="text-xs text-gray-600 leading-relaxed">
                      Monitors how many interior ambiance photos are actively uploaded out of the 4 available slots.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <h4 className="font-bold text-xs text-[#1E3932] flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-[#007042]" />
                  Standard Workflow to Add a New Branch:
                </h4>
                <ol className="text-xs text-gray-600 space-y-2 list-decimal list-inside leading-relaxed">
                  <li>Click <strong>"+ Add New Branch"</strong> at the top right of <code>/admin/cabang</code>.</li>
                  <li>Upload 1 Storefront Photo (Landscape 16:9).</li>
                  <li>Upload up to 4 ambiance photos in the gallery slots.</li>
                  <li>Enter Branch Name, URL Slug (e.g. <code>sunu</code>), Address, Hours, and Maps URL.</li>
                  <li>Select Roastery Amenities (Wi-Fi, Pour-Over Bar, Outdoor, etc.).</li>
                  <li>Assign Cashier <strong>Login ID</strong> and <strong>Password</strong> for POS access.</li>
                  <li>Click <strong>"Save Changes"</strong> to publish live.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: STAFF POS LOGIN */}
          {activeTab === "login_access" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-emerald-50/50 p-4 rounded-2xl border-2 border-emerald-200 flex items-start gap-3">
                <KeyRound className="text-[#007042] shrink-0 mt-0.5" size={24} />
                <div className="text-xs text-[#1E3932] leading-relaxed space-y-1.5">
                  <strong className="text-sm font-bold text-[#007042] block">
                    Staff & Barista POS Access Protocol
                  </strong>
                  <p>
                    The Coffeehouse Lab customer interface intentionally excludes staff login buttons to preserve brand aesthetics. Shift leads and baristas access the register by entering <strong><code>/login</code></strong> directly into the URL bar.
                  </p>
                </div>
              </div>

              <div className="bg-gray-50 p-5 rounded-2xl border border-gray-200 space-y-4">
                <h4 className="font-bold text-sm text-[#1E3932] flex items-center gap-2">
                  <ExternalLink size={16} className="text-[#007042]" />
                  How Branch Staff Log In:
                </h4>

                <div className="p-3 bg-white rounded-xl border border-gray-200 font-mono text-xs text-[#007042] flex items-center gap-2">
                  <Globe size={16} className="text-gray-400 shrink-0" />
                  <span>Enter in browser URL: <strong>https://coffeehouselab.com/login</strong></span>
                </div>

                <ol className="text-xs text-gray-700 space-y-3 list-decimal list-inside leading-relaxed">
                  <li>
                    <strong>Open Browser:</strong> Launch Chrome, Safari, or Edge on the cashier iPad / POS terminal.
                  </li>
                  <li>
                    <strong>Navigate to URL:</strong> Type <code>/login</code> after the store domain and press <strong>Enter</strong>.
                  </li>
                  <li>
                    <strong>Enter Cashier Credentials:</strong>
                    <ul className="list-disc list-inside pl-4 mt-1 text-gray-600 space-y-1">
                      <li><strong>Username / ID:</strong> Branch Login ID configured in settings (e.g. <code>sunu_bar</code> or <code>perintis_pos</code>).</li>
                      <li><strong>Password:</strong> Cashier register password (default: <code>cabang123</code>).</li>
                    </ul>
                  </li>
                  <li>
                    <strong>Auto-Routing to Branch POS:</strong> The system identifies branch credentials and immediately routes the barista to their designated <strong>Branch POS Register</strong> (<code>/[branchId]</code>).
                  </li>
                </ol>
              </div>

              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
                <strong>Role Separation:</strong> Cashier accounts cannot view admin-only settings (such as global catalog creation, pricing changes, or other branch revenues). Their interface is dedicated to local orders, bar queues, and branch shift reconciliations.
              </div>
            </div>
          )}

          {/* TAB 3: MEDIA & GALLERY */}
          {activeTab === "media" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 text-xs text-gray-700 leading-relaxed">
                Coffeehouse Lab features direct cloud image uploads with automatic cropping.
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#007042] text-white flex items-center justify-center text-xs font-bold">
                    1
                  </span>
                  <h4 className="font-bold text-xs text-[#1E3932] uppercase tracking-wider">
                    Storefront Photo (Landscape 16:9) — Required
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Appears as the hero cover across sanctuary listings and the header of public branch pages.
                </p>
                <ul className="text-xs text-gray-600 space-y-1.5 list-disc list-inside pl-2">
                  <li>Supported formats: <strong>JPG, PNG, WebP</strong>.</li>
                  <li>Recommended resolution: <strong>1200 x 675 px</strong> (16:9).</li>
                  <li>Click <code>✕</code> on the preview to replace with a new photograph.</li>
                </ul>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-gray-200 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#D2A049] text-white flex items-center justify-center text-xs font-bold">
                    4
                  </span>
                  <h4 className="font-bold text-xs text-[#1E3932] uppercase tracking-wider">
                    Ambiance Gallery Slots — Maximum 4 Photos
                  </h4>
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  Highlights espresso bar setups, seating lounges, cold drip towers, or cupping areas.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-gray-600">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong>Independent Upload Slots:</strong> 4 discrete photo upload slots (Slot 1 through 4).
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong>Individual Removal:</strong> Delete or update single photos without affecting other gallery items.
                  </div>
                </div>
              </div>

              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
                <h4 className="font-bold text-xs text-[#007042] flex items-center gap-2">
                  <Sparkles size={16} className="text-[#007042]" />
                  Signature Roastery Spotlight Photo
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed">
                  Showcase signature roasters, cupping tables, or specialty cold brew taps.
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: STORE INFO & AMENITIES */}
          {activeTab === "store_info" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <h3 className="font-bold text-xs mb-3 text-[#1E3932] uppercase tracking-wider flex items-center gap-2">
                  <MapPin size={16} className="text-[#007042]" />
                  Sanctuary Profile Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Name & Public URL Slug</strong>
                    <span className="text-gray-600">
                      Official branch name and SEO slug (e.g. <code>sunu</code> produces <code>/branches/sunu</code>).
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Outlet Status</strong>
                    <span className="text-gray-600">
                      Toggle between <strong>🟢 Active Now</strong> and <strong>⏳ Coming Soon</strong>.
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Hours & WhatsApp Direct</strong>
                    <span className="text-gray-600">
                      Schedule format (e.g. <em>07:00 – 22:00 WITA</em>) and international WhatsApp contact.
                    </span>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Google Maps & Brand Color</strong>
                    <span className="text-gray-600">
                      Direct navigational link and custom hex color accent.
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xs mb-3 text-[#1E3932] uppercase tracking-wider flex items-center gap-2">
                  <Clock size={16} className="text-[#007042]" />
                  Amenities Management
                </h3>
                <div className="space-y-3 text-xs text-gray-600">
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block mb-1">1. Quick Presets:</strong>
                    Click <code>+</code> on preconfigured tags (such as <em>Slow Bar, Espresso Bar, Pour Over, Free Wi-Fi, AC Co-Working, Outdoor Garden</em>) to add instantly.
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block mb-1">2. Custom Roastery Amenities:</strong>
                    Type new tags in the text box and press Enter or click <strong>+ Add</strong>.
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block mb-1">3. Removing Amenities:</strong>
                    Click <code>✕</code> on any active badge.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: POS SECURITY & CRUD DELETION */}
          {activeTab === "pos_security" && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                <h4 className="font-bold text-xs text-[#1E3932] uppercase tracking-wider flex items-center gap-2">
                  <KeyRound size={16} className="text-[#007042]" />
                  Branch Cashier POS Credentials
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Cashier Login ID</strong>
                    <span className="text-gray-600">Login ID used by baristas at <code>/login</code> (e.g. <code>sunu_bar</code>).</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Cashier Password</strong>
                    <span className="text-gray-600">Register access password maintained securely by shift leads.</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Store Manager Name</strong>
                    <span className="text-gray-600">Point of contact for operational queries.</span>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-gray-200">
                    <strong className="text-[#1E3932] block">Phone & Active Staff</strong>
                    <span className="text-gray-600">Emergency contact and registered barista staff count.</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-red-50 rounded-2xl border border-red-200 space-y-3">
                <h4 className="font-bold text-xs text-red-900 uppercase tracking-wider flex items-center gap-2">
                  <AlertTriangle size={16} className="text-red-600" />
                  Branch Deletion Protocol
                </h4>
                <p className="text-xs text-red-950 leading-relaxed">
                  Deleting a branch permanently removes its profile, POS login credentials, and public storefront page.
                </p>
                <ol className="text-xs text-red-900 space-y-1.5 list-decimal list-inside pl-2">
                  <li>Ensure no active orders or open cashier shifts exist for this branch.</li>
                  <li>Click the red <strong>Trash</strong> icon on the branch card.</li>
                  <li>Confirm browser dialog: <em>"Are you sure you want to delete this branch?"</em>.</li>
                  <li>Data is permanently unlinked from the database.</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 shrink-0">
          <span className="font-medium">Coffeehouse Lab — Multi-Sanctuary Operations</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#007042] hover:bg-[#1E3932] text-white font-bold rounded-xl transition-colors shadow-xs"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
}
