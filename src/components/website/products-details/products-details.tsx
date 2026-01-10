"use client";

// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";
// import { useProductsStore } from "@/store/products-store";
import {
  ArrowLeft,
  // ArrowRight, Loader2
} from "lucide-react"; // Loader icon add kiya
// import { useParams, useRouter } from "next/navigation";
// import { useEffect, useState } from "react";

export default function ProductDetailsPage() {
  // const params = useParams();
  // const router = useRouter();

  // Zustand store se data nikala
  // const { getProductDetails, productDetailsLoading, productDeatilsData } = useProductsStore();
  // const [selectedImage, setSelectedImage] = useState(0);

  // useEffect(() => {
  //   const id = Array.isArray(params.id) ? params.id[0] : params.id;
  //   if (id) {
  //     getProductDetails({ product_id: id });
  //   }
  // }, [params.id, getProductDetails]);

  // 1. Loading State: Jab API call ho rahi ho
  // if (productDetailsLoading) {
  //   return (
  //     <div className="h-screen flex flex-col items-center justify-center bg-[#FDFBF7]">
  //       <Loader2 className="w-10 h-10 animate-spin text-stone-400 mb-4" />
  //       <p className="text-stone-600 font-serif">Fetching Vastra Collection...</p>
  //     </div>
  //   );
  // }

  // 2. Error/Not Found State: Agar data na mile
  // if (!productDeatilsData) {
  //   return (
  //     <div className="h-screen flex flex-col items-center justify-center bg-stone-50 gap-4">
  //       <h2 className="text-2xl font-serif text-stone-800">Product Not Found</h2>
  //       <Button onClick={() => router.back()} variant="outline">
  //         Go Back
  //       </Button>
  //     </div>
  //   );
  // }

  // Related products ab API se aa rahe hain (aapki store logic ke hisaab se)
  // const relatedProducts = productDeatilsData.related_products || [];

  return (
    <div className="min-h-screen bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          // onClick={() => router.back()}
          className="group flex items-center text-stone-500 hover:text-stone-900 transition-colors"
        >
          <div className="bg-white p-2 rounded-full border border-stone-200 mr-3 group-hover:border-stone-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </div>
          <span className="font-medium">Back to Collection</span>
        </button>
      </div>

      {/* <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          <div className="space-y-6">
            <div className="aspect-[3/4] w-full overflow-hidden rounded-2xl bg-stone-200 relative group shadow-sm">
              <img
                
                src={productDeatilsData.images?.[selectedImage] || "/placeholder.png"}
                alt={productDeatilsData.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>

            <div className="grid grid-cols-4 gap-4">
              {productDeatilsData.images?.map((img: string, idx: number) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx
                      ? "border-stone-900 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          
          <div className="flex flex-col">
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-serif text-stone-900 mb-4 leading-tight">
                  {productDeatilsData.name}
                </h1>
                
                {productDeatilsData.price && (
                  <p className="text-2xl text-stone-700">₹{productDeatilsData.price}</p>
                )}
              </div>

              <Separator className="bg-stone-200" />

              <p className="text-stone-600 leading-relaxed text-lg font-light">
                {productDeatilsData.description}
              </p>

              
              <Button className="w-full py-6 text-lg bg-stone-900 hover:bg-stone-800">
                Inquire Now
              </Button>
            </div>
          </div>
        </div>

        
        {relatedProducts.length > 0 && (
          <div className="mt-24">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-serif text-stone-900">Complete the Look</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((p: any) => (
                <div
                  key={p.id}
                  onClick={() => router.push(`/productsdetails/${p.id}`)}
                  className="cursor-pointer group"
                >
                  <div className="aspect-[3/4] bg-stone-200 rounded-xl overflow-hidden mb-3">
                    <img
                      src={p.images?.[0] || "/placeholder.png"}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <h3 className="font-medium text-stone-900 truncate">{p.name}</h3>
                  <p className="text-stone-500">₹{p.price}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main> */}
    </div>
  );
}
