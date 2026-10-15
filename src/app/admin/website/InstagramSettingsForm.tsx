"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Trash2, GripVertical, Image as ImageIcon } from "lucide-react";
import Image from "next/image";
import { uploadImageToImgBB } from "@/app/admin/menu/actions";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

type InstagramPost = {
  id: string;
  imageUrl: string;
  color: string;
  order: number;
};

export default function InstagramSettingsForm() {
  const [posts, setPosts] = useState<InstagramPost[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadingSlotIndex, setUploadingSlotIndex] = useState<number | null>(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);
  const [cropperSource, setCropperSource] = useState<string | null>(null);
  const [cropperFileName, setCropperFileName] = useState("instagram-post.jpg");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag and drop state
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [dragOverEmptyIndex, setDragOverEmptyIndex] = useState<number | null>(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("/api/settings/instagram");
      const data = await res.json();
      setPosts(data);
    } catch (error) {
      console.error("Error fetching Instagram posts:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmptySlotClick = (slotIndex: number) => {
    if (isUploading) return;
    setUploadingSlotIndex(slotIndex);
    fileInputRef.current?.click();
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setUploadingSlotIndex(null);
      return;
    }

    setCropperFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setCropperSource(reader.result as string);
      setIsCropperOpen(true);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleCropComplete = async (croppedBlob: Blob, croppedFile: File) => {
    setIsCropperOpen(false);
    setCropperSource(null);
    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", croppedFile);
      const finalImageUrl = await uploadImageToImgBB(formData);

      const res = await fetch("/api/settings/instagram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          imageUrl: finalImageUrl, 
          color: "#F4FBF7" 
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to upload photo to Instagram feed");
      }

      await fetchPosts();
    } catch (error: any) {
      console.error("Error uploading Instagram post:", error);
      alert(error.message || "Failed to upload image. Please verify file size.");
    } finally {
      setIsUploading(false);
      setUploadingSlotIndex(null);
    }
  };

  const handleCropCancel = () => {
    setIsCropperOpen(false);
    setCropperSource(null);
    setUploadingSlotIndex(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this photo from the grid?")) return;
    try {
      const res = await fetch(`/api/settings/instagram/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        fetchPosts();
      }
    } catch (error) {
      console.error("Error deleting post:", error);
    }
  };

  // Reorder handling
  const handleDropOnPost = async (targetIndex: number) => {
    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const reordered = [...posts];
    const [moved] = reordered.splice(draggedIndex, 1);
    reordered.splice(targetIndex, 0, moved);

    const updated = reordered.map((p, idx) => ({ ...p, order: idx }));
    setPosts(updated);
    setDraggedIndex(null);
    setDragOverIndex(null);

    try {
      await fetch("/api/settings/instagram", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          posts: updated.map((p) => ({ id: p.id, order: p.order })),
        }),
      });
    } catch (err) {
      console.error("Failed to persist post order:", err);
    }
  };

  const handleDropOnEmpty = async () => {
    if (draggedIndex === null) return;
    const targetIndex = posts.length - 1;
    if (draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDragOverEmptyIndex(null);
      return;
    }

    const reordered = [...posts];
    const [moved] = reordered.splice(draggedIndex, 1);
    reordered.push(moved);

    const updated = reordered.map((p, idx) => ({ ...p, order: idx }));
    setPosts(updated);
    setDraggedIndex(null);
    setDragOverEmptyIndex(null);

    try {
      await fetch("/api/settings/instagram", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          posts: updated.map((p) => ({ id: p.id, order: p.order })),
        }),
      });
    } catch (err) {
      console.error("Failed to persist post order:", err);
    }
  };

  if (isLoading) return <div className="p-8 text-center text-gray-500">Loading Instagram gallery settings...</div>;

  return (
    <div className="bg-white p-6 sm:p-8 rounded-[2rem] shadow-sm border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-emerald-50 text-[#007042]">
          <ImageIcon size={20} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-[#1E3932]">Instagram Gallery Feed</h2>
          <p className="text-sm text-gray-500">
            Drag and hold the 6-dot grip handle to reorder images. Click an empty slot to upload a square roastery photo.
          </p>
        </div>
      </div>

      {/* Hidden File Input for Upload */}
      <input 
        type="file" 
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* 3x3 Grid Layout */}
      <div className="grid gap-3 md:gap-4 mb-6 max-w-lg mx-auto" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        {posts.map((post, index) => {
          const isBeingDragged = draggedIndex === index;
          const isTargeted = dragOverIndex === index;

          return (
            <div 
              key={post.id} 
              draggable
              onDragStart={(e) => {
                setDraggedIndex(index);
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", index.toString());
              }}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
                if (dragOverIndex !== index) {
                  setDragOverIndex(index);
                }
              }}
              onDragLeave={() => {
                if (dragOverIndex === index) {
                  setDragOverIndex(null);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                handleDropOnPost(index);
              }}
              onDragEnd={() => {
                setDraggedIndex(null);
                setDragOverIndex(null);
              }}
              className={`relative aspect-square rounded-2xl overflow-hidden group shadow-sm border transition-all duration-200 select-none ${
                isBeingDragged ? "opacity-30 scale-95 border-[#007042]" : ""
              } ${
                isTargeted ? "ring-2 ring-[#007042] border-[#007042] scale-105" : "border-gray-200"
              }`} 
              style={{ background: post.color }}
            >
              <Image 
                src={post.imageUrl} 
                alt="IG Post" 
                fill 
                className="object-cover pointer-events-none" 
              />
              
              {/* Hover Overlay with Delete Button */}
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  type="button"
                  draggable={false}
                  onDragStart={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(post.id);
                  }}
                  className="p-3 bg-white text-red-600 rounded-full hover:bg-red-50 transition-transform transform hover:scale-110 shadow-lg cursor-pointer"
                  title="Delete image"
                >
                  <Trash2 size={20} />
                </button>
              </div>

              {/* Index Label */}
              <div className="absolute top-2 left-2 px-2 py-0.5 bg-black/60 text-white text-xs font-bold rounded-md backdrop-blur-sm pointer-events-none z-10 shadow-sm">
                {index + 1}
              </div>

              {/* Drag Handle (Always Visible 6-Dot Handle) */}
              <div 
                className="absolute top-2 right-2 p-1.5 bg-black/60 hover:bg-black/80 active:scale-95 rounded-lg text-white shadow-md cursor-grab active:cursor-grabbing backdrop-blur-md transition-all z-20 flex items-center justify-center"
                title="Drag to rearrange position"
              >
                <GripVertical size={16} />
              </div>
            </div>
          );
        })}
        
        {/* Clickable Empty Slots up to 9 */}
        {Array.from({ length: Math.max(0, 9 - posts.length) }).map((_, i) => {
          const slotNumber = posts.length + i + 1;
          const isSlotUploading = isUploading && uploadingSlotIndex === i;
          const isSlotTargeted = dragOverEmptyIndex === i;

          return (
            <button
              key={`empty-${i}`}
              type="button"
              onClick={() => handleEmptySlotClick(i)}
              disabled={isUploading}
              onDragOver={(e) => {
                if (draggedIndex !== null) {
                  e.preventDefault();
                  e.dataTransfer.dropEffect = "move";
                  setDragOverEmptyIndex(i);
                }
              }}
              onDragLeave={() => {
                if (dragOverEmptyIndex === i) {
                  setDragOverEmptyIndex(null);
                }
              }}
              onDrop={(e) => {
                e.preventDefault();
                handleDropOnEmpty();
              }}
              className={`aspect-square rounded-2xl border-2 border-dashed flex flex-col items-center justify-center transition-all group ${
                isSlotUploading
                  ? "border-[#007042] bg-emerald-50/20 cursor-wait"
                  : isSlotTargeted
                  ? "border-[#007042] ring-2 ring-[#007042]/40 bg-emerald-50/30 scale-105"
                  : "border-gray-200 hover:border-[#007042] bg-gray-50/70 hover:bg-emerald-50/20 cursor-pointer"
              }`}
            >
              {isSlotUploading ? (
                <>
                  <span className="w-6 h-6 border-2 border-[#007042] border-t-transparent rounded-full animate-spin mb-1.5" />
                  <span className="text-[11px] font-semibold text-[#007042]">Uploading...</span>
                </>
              ) : (
                <>
                  <div className="w-9 h-9 rounded-full bg-white shadow-sm border border-gray-100 flex items-center justify-center text-gray-400 group-hover:text-[#007042] group-hover:scale-110 transition-all mb-1">
                    <Plus size={18} />
                  </div>
                  <span className="text-xs font-semibold text-gray-500 group-hover:text-[#007042] transition-colors">
                    Slot {slotNumber}
                  </span>
                  <span className="text-[10px] text-gray-400 group-hover:text-[#007042]/80 transition-colors">
                    Click to upload
                  </span>
                </>
              )}
            </button>
          );
        })}
      </div>

      {posts.length >= 9 && (
        <p className="text-xs text-amber-700 text-center mt-3 font-semibold">
          Grid full (9/9 photos). Delete a photo if you want to upload a new one.
        </p>
      )}

      {/* Image Cropper Modal (1:1 Ratio for Instagram Post) */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageSrc={cropperSource}
        fileName={cropperFileName}
        aspectRatio={1}
        aspectRatioLabel="1:1 (Square)"
        title="Adjust Instagram Photo (1:1)"
        onCropComplete={handleCropComplete}
        onCancel={handleCropCancel}
      />
    </div>
  );
}
