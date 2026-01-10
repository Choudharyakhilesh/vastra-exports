import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { X, Layers, Hash } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTopLoader } from "nextjs-toploader";
import { useState } from "react";

// Swiper Imports
import { Swiper as SwiperReact, SwiperSlide } from "swiper/react";
import { Autoplay, Thumbs, FreeMode, Navigation } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/thumbs";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import { IProducts } from "@/store/products-store";

interface QuickViewModalProps {
  product: IProducts | null;
  open: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, open, onClose }: QuickViewModalProps) {
  const { start } = useTopLoader();
  const router = useRouter();
  const [
    thumbsSwiper,
    // setThumbsSwiper
  ] = useState<SwiperType | null>(null);

  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-white border-0 rounded-2xl gap-0">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 p-2 bg-white/80 backdrop-blur-md rounded-full hover:bg-white transition-colors shadow-sm"
        >
          <X className="h-4 w-4 text-stone-500" />
        </button>

        <div className="grid md:grid-cols-2 h-[600px]">
          {/* Left Side: Main Image (Ab ye poore area mein dikhegi) */}
          <div className="h-full bg-stone-50 relative">
            <SwiperReact
              modules={[Autoplay, Thumbs, Navigation]}
              thumbs={{
                swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
              }}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              className="h-full w-full"
            >
              {product.images.map((img, index) => (
                <SwiperSlide key={index}>
                  <img
                    src={img}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </SwiperSlide>
              ))}
            </SwiperReact>
          </div>

          {/* Right Side: Details + Thumbnails (Blank space yahan use ho jayega) */}
          <div className="p-3 flex flex-col h-full overflow-y-auto custom-scrollbar bg-white">
            <div className="flex-1">
              <Badge variant="outline" className="mb-3 text-primary border-secondary">
                {product.category_name}
              </Badge>
              <h2 className="text-2xl font-bold text-stone-900 mb-2">{product.title}</h2>

              <div className="flex items-center gap-6 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-stone-100 rounded-lg">
                    <Layers className="h-3 w-3 text-stone-600" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs tracking-wider text-stone-400 font-bold">
                      Fabric:
                    </span>
                    <span className="text-xs font-semibold text-stone-800">
                      {product.fabric || "Premium Cotton"}
                    </span>
                  </div>
                </div>

                <div className="h-8 w-[1px] bg-stone-200" />

                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-stone-100 rounded-lg">
                    <Hash className="h-3 w-3 text-stone-600" />
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="text-[10px] tracking-wider text-stone-400 font-bold">
                      Style Code:
                    </span>
                    <span className="text-sm font-mono font-bold text-primary">
                      #{product.style_code || "VX-2024"}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-stone-600 text-sm leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Thumbnails shifted to this "Blank Space" */}
              <div className="mb-2">
                <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-3">
                  Product Gallery
                </p>
                <div className="grid grid-cols-3 gap-3">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        // thumbnail click pe main slider change karna ho to yahan logic aa sakta hai
                      }}
                      className="relative aspect-square rounded-xl overflow-hidden border border-stone-200 hover:border-stone-900 transition"
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 mt-auto">
              <Button
                variant="default"
                className="w-full text-base font-semibold shadow-lg shadow-stone-200"
                onClick={() => {
                  start();
                  router.push(`/productsdetails/${product.id}`);
                }}
              >
                View Full Details
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>

      <style jsx global>{`
        .thumbs-swiper .swiper-slide-thumb-active {
          border-color: #1c1917 !important;
          transform: scale(0.95);
        }
        .thumbs-swiper .swiper-slide {
          opacity: 0.5;
          transition: all 0.3s ease;
        }
        .thumbs-swiper .swiper-slide-thumb-active {
          opacity: 1;
        }
      `}</style>
    </Dialog>
  );
}
