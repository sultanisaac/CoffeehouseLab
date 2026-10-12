"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { ZoomIn, ZoomOut, RotateCw, Check, X, RefreshCw, Crop as CropIcon } from "lucide-react";

interface ImageCropperModalProps {
  isOpen: boolean;
  imageSrc: string | null;
  fileName?: string;
  aspectRatio?: number; // width / height (e.g., 1 for 1:1, 4/5 (0.8) for 4:5)
  aspectRatioLabel?: string; // e.g. "1:1 (Persegi)"
  title?: string;
  onCropComplete: (croppedBlob: Blob, croppedFile: File) => void;
  onCancel: () => void;
}

export default function ImageCropperModal({
  isOpen,
  imageSrc,
  fileName = "cropped-image.jpg",
  aspectRatio = 1,
  aspectRatioLabel = "1:1",
  title = "Sesuaikan Posisi & Ukuran Gambar",
  onCropComplete,
  onCancel,
}: ImageCropperModalProps) {
  const [naturalSize, setNaturalSize] = useState<{ width: number; height: number } | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0); // 0, 90, 180, 270
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const pinchStartRef = useRef<{ dist: number; zoom: number } | null>(null);
  const activePointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const imageElementRef = useRef<HTMLImageElement | null>(null);

  // Crop frame dimensions in UI (responsive for mobile screens)
  const [viewportDims, setViewportDims] = useState<{ width: number; height: number }>({ width: 320, height: 320 });

  // Calculate viewport size based on screen size and aspectRatio
  useEffect(() => {
    const updateViewport = () => {
      const isMobile = window.innerWidth < 640;
      const maxBoxWidth = isMobile ? Math.min(window.innerWidth - 64, 300) : 340;
      const maxBoxHeight = isMobile ? 320 : 360;

      let w = maxBoxWidth;
      let h = w / aspectRatio;

      if (h > maxBoxHeight) {
        h = maxBoxHeight;
        w = h * aspectRatio;
      }

      setViewportDims({ width: Math.round(w), height: Math.round(h) });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, [aspectRatio]);

  // Load natural dimensions of the image
  useEffect(() => {
    if (!imageSrc || !isOpen) {
      setNaturalSize(null);
      setZoom(1);
      setRotation(0);
      setPan({ x: 0, y: 0 });
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;
    img.onload = () => {
      setNaturalSize({ width: img.naturalWidth, height: img.naturalHeight });
      imageElementRef.current = img;
      setZoom(1);
      setRotation(0);
      setPan({ x: 0, y: 0 });
    };
  }, [imageSrc, isOpen]);

  // Dimensions of the image to initially cover the crop box
  const getBaseDisplaySize = useCallback(() => {
    if (!naturalSize) return { width: 0, height: 0 };
    const { width: nw, height: nh } = naturalSize;
    const isRotated90 = rotation === 90 || rotation === 270;
    const currentW = isRotated90 ? nh : nw;
    const currentH = isRotated90 ? nw : nh;

    // Scale to cover the viewport
    const scale = Math.max(viewportDims.width / currentW, viewportDims.height / currentH);
    return {
      width: nw * scale,
      height: nh * scale,
    };
  }, [naturalSize, rotation, viewportDims]);

  // Clamping pan offsets to prevent empty space inside crop frame
  const clampPan = useCallback(
    (newPan: { x: number; y: number }, currentZoom: number, currentRotation: number) => {
      if (!naturalSize) return newPan;
      const base = getBaseDisplaySize();
      const isRotated90 = currentRotation === 90 || currentRotation === 270;
      const renderedEffectiveW = (isRotated90 ? base.height : base.width) * currentZoom;
      const renderedEffectiveH = (isRotated90 ? base.width : base.height) * currentZoom;

      const maxPanX = Math.max(0, (renderedEffectiveW - viewportDims.width) / 2);
      const maxPanY = Math.max(0, (renderedEffectiveH - viewportDims.height) / 2);

      return {
        x: Math.max(-maxPanX, Math.min(maxPanX, newPan.x)),
        y: Math.max(-maxPanY, Math.min(maxPanY, newPan.y)),
      };
    },
    [naturalSize, getBaseDisplaySize, viewportDims]
  );

  // Handle zoom changes and adjust pan bounds accordingly
  const handleZoomChange = (newZoom: number) => {
    const clampedZoom = Math.max(1, Math.min(4, newZoom));
    setZoom(clampedZoom);
    setPan((prev) => clampPan(prev, clampedZoom, rotation));
  };

  // Rotate 90 degrees clockwise
  const handleRotate = () => {
    const nextRotation = (rotation + 90) % 360;
    setRotation(nextRotation);
    setPan((prev) => clampPan({ x: 0, y: 0 }, zoom, nextRotation));
  };

  // Reset to default
  const handleReset = () => {
    setZoom(1);
    setRotation(0);
    setPan({ x: 0, y: 0 });
  };

  // Pointer event handlers for drag / pan
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        panX: pan.x,
        panY: pan.y,
      };
    } else if (activePointersRef.current.size === 2) {
      // Start pinch zoom
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      pinchStartRef.current = { dist, zoom };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!activePointersRef.current.has(e.pointerId)) return;
    activePointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (activePointersRef.current.size === 2 && pinchStartRef.current) {
      // Pinch to zoom
      const pts = Array.from(activePointersRef.current.values());
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const ratio = dist / pinchStartRef.current.dist;
      handleZoomChange(pinchStartRef.current.zoom * ratio);
    } else if (activePointersRef.current.size === 1 && dragStartRef.current) {
      const dx = e.clientX - dragStartRef.current.x;
      const dy = e.clientY - dragStartRef.current.y;
      const targetPan = {
        x: dragStartRef.current.panX + dx,
        y: dragStartRef.current.panY + dy,
      };
      setPan(clampPan(targetPan, zoom, rotation));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    activePointersRef.current.delete(e.pointerId);
    if (activePointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (activePointersRef.current.size === 0) {
      setIsDragging(false);
      dragStartRef.current = null;
    }
  };

  // Wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomStep = 0.15;
    if (e.deltaY < 0) {
      handleZoomChange(zoom + zoomStep);
    } else {
      handleZoomChange(zoom - zoomStep);
    }
  };

  // Perform the crop on Canvas and export
  const handleCrop = async () => {
    if (!naturalSize || !imageElementRef.current) return;
    setIsProcessing(true);

    try {
      const img = imageElementRef.current;
      const base = getBaseDisplaySize();

      // Output resolution: high quality (up to 1200px width)
      const targetWidth = Math.min(1200, Math.max(600, Math.round(viewportDims.width * 3)));
      const targetHeight = Math.round(targetWidth / aspectRatio);

      const canvas = document.createElement("canvas");
      canvas.width = targetWidth;
      canvas.height = targetHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Gagal menginisialisasi canvas");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";

      // White fill background for safety
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(0, 0, targetWidth, targetHeight);

      // Scale factor from UI viewport to target canvas
      const canvasScale = targetWidth / viewportDims.width;

      ctx.save();
      // Move origin to canvas center
      ctx.translate(targetWidth / 2, targetHeight / 2);
      // Move by clamped pan
      ctx.translate(pan.x * canvasScale, pan.y * canvasScale);
      // Rotate
      ctx.rotate((rotation * Math.PI) / 180);

      // Draw the image centered
      const drawWidth = base.width * zoom * canvasScale;
      const drawHeight = base.height * zoom * canvasScale;
      ctx.drawImage(img, -drawWidth / 2, -drawHeight / 2, drawWidth, drawHeight);
      ctx.restore();

      // Convert to blob and file
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            setIsProcessing(false);
            return;
          }
          const cleanName = fileName.replace(/\.[^/.]+$/, "") + ".jpg";
          const croppedFile = new File([blob], cleanName, { type: "image/jpeg" });
          onCropComplete(blob, croppedFile);
          setIsProcessing(false);
        },
        "image/jpeg",
        0.92
      );
    } catch (err) {
      console.error("Crop error:", err);
      setIsProcessing(false);
    }
  };

  if (!isOpen || !imageSrc) return null;

  const baseDisplay = getBaseDisplaySize();

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onCancel}
    >
      <div
        className="bg-[#241c19] text-white rounded-3xl w-full max-w-md flex flex-col shadow-2xl border border-white/10 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#C8A36E]/20 text-[#C8A36E] flex items-center justify-center">
              <CropIcon size={18} />
            </div>
            <div>
              <h3 className="font-700 text-sm sm:text-base text-white">{title}</h3>
              <p className="text-[11px] text-gray-400">
                Rasio: <span className="text-[#C8A36E] font-600">{aspectRatioLabel}</span> • Geser & atur zoom
              </p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white flex items-center justify-center transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Crop Viewport */}
        <div className="p-4 sm:p-6 flex flex-col items-center justify-center select-none bg-black/40">
          <div
            className="relative overflow-hidden cursor-grab active:cursor-grabbing touch-none rounded-2xl"
            style={{
              width: `${viewportDims.width}px`,
              height: `${viewportDims.height}px`,
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onWheel={handleWheel}
          >
            {/* The Image */}
            {naturalSize && (
              <img
                src={imageSrc}
                alt="Crop preview"
                draggable={false}
                className="absolute pointer-events-none select-none max-w-none transition-transform duration-75 ease-out"
                style={{
                  width: `${baseDisplay.width * zoom}px`,
                  height: `${baseDisplay.height * zoom}px`,
                  left: "50%",
                  top: "50%",
                  transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px)) rotate(${rotation}deg)`,
                }}
              />
            )}

            {/* Subtle Rule-of-Thirds Grid (like WhatsApp / Instagram) */}
            <div
              className={`absolute inset-0 pointer-events-none grid grid-cols-3 grid-rows-3 transition-opacity duration-200 ${
                isDragging ? "opacity-70" : "opacity-35"
              }`}
            >
              <div className="border-r border-b border-white/25"></div>
              <div className="border-r border-b border-white/25"></div>
              <div className="border-b border-white/25"></div>
              <div className="border-r border-b border-white/25"></div>
              <div className="border-r border-b border-white/25"></div>
              <div className="border-b border-white/25"></div>
              <div className="border-r border-white/25"></div>
              <div className="border-r border-white/25"></div>
              <div></div>
            </div>

            {/* Frame Border with Corner Guides */}
            <div className="absolute inset-0 border-2 border-white/80 rounded-2xl pointer-events-none shadow-[0_0_0_9999px_rgba(0,0,0,0.55)]"></div>
          </div>

          <p className="text-[11px] text-gray-400 mt-2 flex items-center gap-1">
            <span>💡</span> Geser gambar untuk memposisikan bagian yang ingin ditampilkan
          </p>
        </div>

        {/* Controls: Zoom & Rotate */}
        <div className="px-5 py-3 border-t border-white/10 bg-[#1e1715] flex flex-col gap-3">
          {/* Zoom Slider */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleZoomChange(zoom - 0.2)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
              title="Perkecil"
            >
              <ZoomOut size={16} />
            </button>
            <input
              type="range"
              min="1"
              max="3"
              step="0.05"
              value={zoom}
              onChange={(e) => handleZoomChange(parseFloat(e.target.value))}
              className="flex-1 accent-[#C8A36E] h-1.5 bg-white/20 rounded-lg cursor-pointer"
            />
            <button
              type="button"
              onClick={() => handleZoomChange(zoom + 0.2)}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors"
              title="Perbesar"
            >
              <ZoomIn size={16} />
            </button>

            {/* Rotate Button */}
            <button
              type="button"
              onClick={handleRotate}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[#C8A36E] hover:text-[#e4be88] transition-colors ml-1"
              title="Putar 90°"
            >
              <RotateCw size={16} />
            </button>

            {/* Reset Button */}
            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-gray-400 hover:text-white transition-colors"
              title="Reset Posisi & Zoom"
            >
              <RefreshCw size={14} />
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="p-4 sm:p-5 border-t border-white/10 bg-[#241c19] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isProcessing}
            className="px-4 py-2 rounded-xl border border-white/20 text-gray-300 hover:text-white hover:bg-white/10 text-xs sm:text-sm font-600 transition-colors"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleCrop}
            disabled={isProcessing || !naturalSize}
            className="px-5 py-2.5 rounded-xl bg-[#C8A36E] hover:bg-[#b08f60] text-white text-xs sm:text-sm font-700 flex items-center gap-2 shadow-lg shadow-[#C8A36E]/20 transition-all disabled:opacity-50"
          >
            {isProcessing ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Memproses...
              </>
            ) : (
              <>
                <Check size={16} />
                Gunakan Gambar
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
