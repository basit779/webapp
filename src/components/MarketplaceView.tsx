"use client";
import { useState, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams } from "next/navigation";
import ProductCard, { type Product } from "./ProductCard";

const categories = ["All", "Electronics", "Fashion", "Home", "Collectibles", "Sports", "Motors", "Toys", "Books", "Music", "Art"];

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("q") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products);
        setFiltered(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = [...products];
    if (activeCategory !== "All") {
      result = result.filter((p) =>
        p.category.toLowerCase().includes(activeCategory.toLowerCase())
      );
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "price-low") result.sort((a, b) => (a.isBuyNow ? a.price : a.currentBid) - (b.isBuyNow ? b.price : b.currentBid));
    if (sortBy === "price-high") result.sort((a, b) => (b.isBuyNow ? b.price : b.currentBid) - (a.isBuyNow ? a.price : a.currentBid));
    if (sortBy === "top-rated") result.sort((a, b) => b.rating - a.rating);
    if (sortBy === "ending") result = result.filter((p) => !p.isBuyNow).sort((a, b) => a.endsIn.localeCompare(b.endsIn));
    if (sortBy === "discount") result.sort((a, b) => b.discount - a.discount);
    setFiltered(result);
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-4 pb-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="py-6 border-b border-ebay-border mb-6"
      >
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">All Categories</h1>
        <p className="text-sm text-gray-500">
          {filtered.length.toLocaleString()} result{filtered.length !== 1 ? "s" : ""}
          {searchQuery && <span> for &ldquo;<strong>{searchQuery}</strong>&rdquo;</span>}
          {activeCategory !== "All" && <span> in <strong>{activeCategory}</strong></span>}
        </p>
      </motion.div>

      {/* Filters row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="flex flex-col md:flex-row gap-3 mb-6"
      >
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search within results..."
            className="w-full border border-ebay-border rounded-full pl-9 pr-4 py-2.5 text-sm text-gray-800 focus:outline-none focus:border-ebay-blue transition-colors"
            aria-label="Search products"
          />
        </div>

        <div className="flex items-center gap-3">
          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-ebay-border rounded-full px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-ebay-blue bg-white cursor-pointer"
            aria-label="Sort by"
          >
            <option value="featured">Best Match</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="top-rated">Top Rated</option>
            <option value="ending">Ending Soonest</option>
            <option value="discount">Best Discount</option>
          </select>

          {/* View mode */}
          <div className="hidden md:flex border border-ebay-border rounded-full overflow-hidden">
            <button
              onClick={() => setViewMode("grid")}
              className={`px-3 py-2.5 transition-colors ${viewMode === "grid" ? "bg-ebay-blue text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
              aria-label="Grid view"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zM5 11a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zM11 5a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zM11 13a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
              </svg>
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-2.5 transition-colors ${viewMode === "list" ? "bg-ebay-blue text-white" : "bg-white text-gray-500 hover:bg-gray-50"}`}
              aria-label="List view"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        </div>
      </motion.div>

      {/* Category chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="flex flex-wrap gap-2 mb-8"
        role="navigation"
        aria-label="Filter by category"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              activeCategory === cat
                ? "bg-ebay-blue text-white border-ebay-blue"
                : "bg-white text-gray-600 border-ebay-border hover:border-ebay-blue hover:text-ebay-blue"
            }`}
            aria-pressed={activeCategory === cat}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Products */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="skeleton rounded-xl h-80" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-5xl mb-4">🔍</div>
          <p className="text-xl font-semibold text-gray-700 mb-2">No results found</p>
          <p className="text-sm text-gray-500 mb-6">Try adjusting your search or filters</p>
          <button
            onClick={() => { setSearchQuery(""); setActiveCategory("All"); setSortBy("featured"); }}
            className="px-6 py-2.5 bg-ebay-blue text-white rounded-full text-sm font-semibold hover:bg-ebay-blue-dark transition-colors"
          >
            Clear all filters
          </button>
        </motion.div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeCategory}-${sortBy}-${viewMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className={viewMode === "grid"
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              : "flex flex-col gap-3"
            }
          >
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: Math.min(i * 0.05, 0.4) }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

export default function MarketplaceView() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map((i) => <div key={i} className="skeleton rounded-xl h-80" />)}
        </div>
      </div>
    }>
      <MarketplaceContent />
    </Suspense>
  );
}

