import React from 'react';
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription } from "@/app/components/ui/dialog";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Maximize2, Image as ImageIcon } from "lucide-react";

interface ImageModalProps extends React.HTMLAttributes<HTMLElement> {
  src: string;
  alt: string;
  label: string;
  aspectRatio?: string;
  className?: string;
  mode?: 'thumbnail' | 'button';
}

const ImageModalTrigger = React.forwardRef<HTMLButtonElement | HTMLDivElement, ImageModalProps>(
  ({ mode, aspectRatio, className, src, alt, label, ...props }, ref) => {
    if (mode === 'thumbnail') {
      return (
        <div 
            ref={ref as React.Ref<HTMLDivElement>}
            {...props}
            className={`relative ${aspectRatio} rounded-lg overflow-hidden border border-[#E6D0C3] bg-white shadow-sm group cursor-pointer w-full ${className} hover:ring-2 hover:ring-[#D96D49] hover:ring-offset-1 transition-all`}
        >
            <ImageWithFallback src={src} alt={alt} className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105" />
            
            {/* Gradient Overlay - Always visible at bottom to ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 transition-opacity" />
            
            {/* Content - Always visible */}
            <div className="absolute inset-x-0 bottom-0 p-2 flex items-center justify-between text-white">
                <span className="text-[10px] font-medium truncate mr-1 shadow-black/50 text-shadow-sm">{label}</span>
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-1.5 shadow-sm hover:bg-white/30 transition-colors">
                  <Maximize2 className="w-3 h-3" />
                </div>
            </div>
        </div>
      );
    }

    return (
        <button 
            ref={ref as React.Ref<HTMLButtonElement>}
            {...props}
            className={`group flex items-center gap-2 px-3 py-2 text-xs font-medium text-[#5D4037] bg-white border border-[#E6D0C3] rounded-lg shadow-sm hover:bg-[#FFF0E5] hover:border-[#D96D49] transition-all w-full ${className}`}
        >
            <div className="p-1.5 bg-[#FDF6F0] rounded-md group-hover:bg-white transition-colors">
                <ImageIcon className="w-3.5 h-3.5 text-[#D96D49]" />
            </div>
            <span className="truncate">{label}</span>
            <Maximize2 className="w-3 h-3 text-[#8D6E63] ml-auto opacity-50 group-hover:opacity-100" />
        </button>
    );
  }
);
ImageModalTrigger.displayName = "ImageModalTrigger";

export function ImageModal({ src, alt, label, aspectRatio = "aspect-[4/5]", className = "", mode = 'thumbnail' }: ImageModalProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <ImageModalTrigger 
            src={src} 
            alt={alt} 
            label={label} 
            aspectRatio={aspectRatio} 
            className={className} 
            mode={mode} 
        />
      </DialogTrigger>
      <DialogContent className="max-w-[95vw] w-auto p-0 bg-transparent border-none shadow-none flex items-center justify-center outline-none" aria-describedby={undefined}>
        <DialogTitle className="sr-only">{alt}</DialogTitle>
        <DialogDescription className="sr-only">{alt} - Detail View</DialogDescription>
        <div className="relative flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
             <div className="relative rounded-lg overflow-hidden border border-white/20 shadow-2xl bg-black/20 backdrop-blur-sm">
                <ImageWithFallback src={src} alt={alt} className="max-h-[90vh] w-auto max-w-full object-contain" />
             </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
