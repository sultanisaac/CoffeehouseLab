"use client";

import { useState, useRef } from "react";
import { Save, UploadCloud, X, Link as LinkIcon, Trash2 } from "lucide-react";
import type { GlobalSettings, PromoPopupSettings } from "@/lib/redis";
import { useRouter } from "next/navigation";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

interface Props {
  initialSettings: GlobalSettings;
}

export default function PromoPopupSettingsForm({ initialSettings }: Props) {
  const [settings, setSettings] = useState<PromoPopupSettings>({
    isActive: false,
    title: "",
    description: "",
    buttonText: "Order Now",
    buttonUrl: "/book",
    imageUrl: "",
    ...(initialSettings.promoPopup || {}),
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("promo-flyer.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setSettings((prev) => ({ ...prev, [name]: checked }));
    } else {
      setSettings((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setCropperFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCropComplete = (croppedBlob: Blob, croppedFile: File) => {
    setImageFile(croppedFile);
    const newPreview = URL.createObjectURL(croppedBlob);
    setImagePreview(newPreview);
    setSettings((prev) => ({ ...prev, imageUrl: "" }));
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    setSettings((prev) => ({ ...prev, imageUrl: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage({ text: "", type: "" });

    try {
      let finalImageUrl = settings.imageUrl || "";

      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);
        finalImageUrl = await uploadImageToImgBB(formData);
      }

      const res = await fetch("/api/settings/global", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          promoPopup: { 
            ...settings, 
            buttonText: settings.buttonText?.trim() || "Order Now",
            buttonUrl: settings.buttonUrl?.trim() || "/book",
            imageUrl: finalImageUrl 
          },
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to save popup settings");
      }

      setMessage({ text: "Promotional Pop-up settings successfully saved!", type: "success" });
      router.refresh();
      
      setTimeout(() => setMessage({ text: "", type: "" }), 3000);
    } catch (error: any) {
      setMessage({ text: error.message, type: "error" });
    } finally {
      setIsLoading(false);
    }
  };

  const currentImageUrl = imagePreview || settings.imageUrl;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-sm border border-gray-100 mb-8 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-xl font-bold text-[#1E3932]">Promotional Pop-up Settings</h2>
          <p className="text-sm text-gray-500 mt-1">
            Live interactive preview below. This modal displays when patrons visit the website.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          {message.text && (
            <span className={`text-sm font-semibold ${message.type === 'error' ? 'text-red-500' : 'text-emerald-700'}`}>
              {message.text}
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isLoading}
            className="flex items-center gap-2 bg-[#007042] hover:bg-[#1E3932] text-white px-6 py-2.5 rounded-xl font-bold transition-colors disabled:opacity-50 shadow-md"
          >
            <Save size={18} />
            {isLoading ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {/* Settings Header */}
        <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-[#1E3932] text-sm">Pop-up Status</h3>
            <p className="text-xs text-gray-500 mt-0.5">Show this modal to visitors on the public storefront.</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              name="isActive"
              checked={settings.isActive}
              onChange={handleChange}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#007042]"></div>
          </label>
        </div>

        {/* Action Button & Destination Settings */}
        <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50 flex flex-col gap-4">
          <div>
            <h3 className="font-bold text-[#1E3932] text-sm flex items-center gap-2">
              <LinkIcon size={16} className="text-[#007042]" />
              Action Button & Target Route
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Customize call-to-action button copy and where patrons are navigated upon clicking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
            <div>
              <label className="block text-xs font-semibold text-[#1E3932] mb-1.5">
                Button Text
              </label>
              <input
                type="text"
                name="buttonText"
                value={settings.buttonText}
                onChange={handleChange}
                placeholder="Order Now"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#007042] text-sm text-[#1E3932]"
              />
              <p className="text-[11px] text-gray-400 mt-1">e.g. Order Now, Explore Menu, View Tasting Box</p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1E3932] mb-1.5">
                Target Route / URL
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <LinkIcon size={14} />
                </div>
                <input
                  type="text"
                  name="buttonUrl"
                  value={settings.buttonUrl || ""}
                  onChange={handleChange}
                  placeholder="/book"
                  className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#007042] text-sm text-[#1E3932]"
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                e.g. <code className="bg-gray-200 px-1 py-0.5 rounded text-[10px]">/book</code>, <code className="bg-gray-200 px-1 py-0.5 rounded text-[10px]">/career</code>, or <code className="bg-gray-200 px-1 py-0.5 rounded text-[10px]">https://wa.me/...</code>
              </p>
            </div>
          </div>
        </div>

        {/* Live Preview Environment */}
        <div className="bg-[#1a1a1a] p-8 sm:p-12 rounded-[2.5rem] relative flex items-center justify-center overflow-hidden border border-gray-800">
          <div className="absolute inset-0 bg-black/40 pointer-events-none"></div>
          
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden relative z-10 transition-transform hover:scale-[1.02] duration-300">
            <button
              disabled
              className="absolute top-4 right-4 z-20 p-2 bg-black/20 text-white rounded-full backdrop-blur-md cursor-not-allowed opacity-70"
            >
              <X size={20} />
            </button>

            {/* Image Section */}
            <div className="w-full relative bg-gray-100 flex justify-center items-center overflow-hidden group min-h-[180px]">
              {currentImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img 
                  src={currentImageUrl} 
                  alt={settings.title}
                  className="w-full h-auto max-h-[50vh] object-contain transition-transform group-hover:scale-105 duration-200"
                />
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  className="py-16 px-4 text-gray-400 flex flex-col items-center gap-2 cursor-pointer w-full hover:bg-gray-200/50 transition-colors"
                >
                  <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 group-hover:text-[#007042]">
                    <UploadCloud size={24} />
                  </div>
                  <span className="text-sm font-semibold text-gray-600">Select Promo Flyer</span>
                  <span className="text-[11px] text-gray-400">JPG/PNG format • Auto-cropped to 4:5 ratio</span>
                </div>
              )}
              
              <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />

              {/* Hover Overlay with Action Buttons */}
              {currentImageUrl && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-30 p-4">
                  <button 
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isLoading}
                    className="bg-white text-gray-800 px-4 py-2.5 rounded-xl font-semibold text-xs sm:text-sm flex items-center gap-2 hover:bg-gray-100 transition-all shadow-lg cursor-pointer"
                  >
                    <UploadCloud size={16} className="text-[#007042]" />
                    Change Flyer
                  </button>
                  <button 
                    type="button"
                    onClick={handleRemoveImage}
                    className="bg-red-600 hover:bg-red-700 text-white p-2.5 sm:px-4 sm:py-2.5 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-1.5 transition-all shadow-lg cursor-pointer"
                    title="Remove flyer image"
                  >
                    <Trash2 size={16} />
                    <span className="hidden sm:inline">Delete Flyer</span>
                  </button>
                </div>
              )}
            </div>

            {/* Content Section */}
            <div className="p-5 sm:p-6 text-center flex flex-col gap-2">
              <input
                type="text"
                name="title"
                value={settings.title}
                onChange={handleChange}
                placeholder="Pop-up Title (e.g. 20% Off Tasting Box)"
                className="text-2xl font-extrabold text-[#1E3932] leading-tight mt-1 text-center bg-transparent border-b-2 border-transparent hover:border-gray-200 focus:border-[#007042] outline-none transition-colors w-full px-2 py-1 placeholder:text-gray-300"
              />
              
              <textarea
                name="description"
                value={settings.description}
                onChange={handleChange}
                placeholder="Short promo summary or offer terms..."
                rows={3}
                className="text-gray-600 text-sm leading-relaxed mb-1 text-center bg-transparent border-2 border-transparent hover:border-gray-100 focus:border-[#007042] rounded-xl outline-none transition-colors w-full p-2 resize-none placeholder:text-gray-300"
              />
              
              <div className="mt-2 relative group">
                <input
                  type="text"
                  name="buttonText"
                  value={settings.buttonText}
                  onChange={handleChange}
                  placeholder="Button Text (e.g. Order Now)"
                  className="w-full text-center py-3 text-base text-white font-bold rounded-xl shadow-lg cursor-text z-10 relative bg-[#007042] border-none outline-none placeholder:text-white/60"
                />
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/30 rounded-xl pointer-events-none transition-colors z-20"></div>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 mt-1">
                <LinkIcon size={12} className="text-[#007042]" />
                <span>Navigates to: <span className="font-semibold text-gray-600">{settings.buttonUrl?.trim() || "/book"}</span></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Cropper Modal (4:5 Ratio for Promo Popup) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={4 / 5}
        aspectRatioLabel="4:5 (Promo Flyer)"
        title="Adjust Promo Flyer (4:5)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
