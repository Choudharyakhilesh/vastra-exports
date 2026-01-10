"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IProducts, useProductsStore } from "@/store/products-store";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { QuickViewModal } from "./QuickViewModal";

export function AllProductList() {
  const [selectedProduct, setSelectedProduct] = useState<IProducts | null>(null);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const {
    getAllProductsList,
    allProductsListData,
    // allProductsListLoading,
    getProductCategory,
    allCategoryListData,
  } = useProductsStore();

  useEffect(() => {
    getAllProductsList();
    getProductCategory();
  }, [getAllProductsList, getProductCategory]);

  console.log("allProductsListData", allProductsListData);
  console.log("allCategoryListData", allCategoryListData);

  const categories = useMemo(() => {
    if (!allCategoryListData || allCategoryListData?.length === 0) {
      return ["All"];
    }

    return ["All", ...allCategoryListData.map((cat) => cat.name)];
  }, [allCategoryListData]);

  const handleQuickView = (product: IProducts) => {
    setSelectedProduct(product);
    setIsQuickViewOpen(true);
  };

  // Logic: Search aur Category dono ek saath handle honge
  const filteredProducts =
    allProductsListData?.filter((product) => {
      const matchesSearch = product.title?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        activeCategory === "All" || product.category_name === activeCategory;

      return matchesSearch && matchesCategory;
    }) || [];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 bg-[#FCFAF8] min-h-screen">
      {/* --- Premium Header --- */}
      <header className="mb-16 text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-5xl font-serif text-stone-900 mb-4 tracking-tight">
            The <span className=" text-primary font-light">Full</span> Catalog
          </h1>
          <p className="text-stone-500 max-w-xl mx-auto text-md font-light tracking-wide">
            Discover our entire range of hand-crafted elegance, curated for the modern woman.
          </p>
        </motion.div>

        {/* --- Search & Filter Bar --- */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between pt-8 border-t border-stone-200">
          {/* Categories Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap border ${
                  activeCategory === cat
                    ? "bg-stone-900 text-white border-stone-900 shadow-lg"
                    : "bg-white text-stone-500 border-stone-100 hover:border-stone-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72 group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 group-focus-within:text-stone-900 transition-colors" />
            <Input
              placeholder="Search designs..."
              className="pl-10 rounded-full border-stone-200 focus-visible:ring-stone-900 bg-white/50 backdrop-blur-sm shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <X
                className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 cursor-pointer"
                onClick={() => setSearchQuery("")}
              />
            )}
          </div>
        </div>
      </header>

      {/* --- Product Grid with Animations --- */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3"
      >
        <AnimatePresence mode="popLayout">
          {filteredProducts.map((product) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
            >
              <ProductCard product={product} onQuickView={handleQuickView} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* --- Empty State --- */}
      {filteredProducts.length === 0 && (
        <div className="py-40 text-center space-y-4">
          <div className="w-20 h-20 bg-stone-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Search className="w-8 h-8 text-stone-300" />
          </div>
          <h3 className="text-2xl font-serif text-stone-900">No matches found</h3>
          <p className="text-stone-500">Try adjusting your search or category filters.</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
            className="rounded-full border-stone-900 text-stone-900"
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Quick View Modal */}
      <QuickViewModal
        product={selectedProduct}
        open={isQuickViewOpen}
        onClose={() => setIsQuickViewOpen(false)}
      />
    </div>
  );
}
