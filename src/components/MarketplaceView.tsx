"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import ProductCard from "./ProductCard";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  currentBid: number;
  category: string;
  seller: string;
  endsIn: string;
  color: string;
  bids: number;
  rating: number;
}

const categories = ["All", "Electronics", "Collectibles", "Art", "Vehicles"];

export default function MarketplaceView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filtered, setFiltered] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");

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
      result = result.filter((p) => p.category === activeCategory);
    }
    if (searchQuery) {
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (sortBy === "price-low") result.sort((a, b) => a.currentBid - b.currentBid);
    if (sortBy === "price-high") result.sort((a, b) => b.currentBid - a.currentBid);
    if (sortBy === "bids") result.sort((a, b) => b.bids - a.bids);
    if (sortBy === "ending") result.sort((a, b) => a.endsIn.localeCompare(b.endsIn));
    setFiltered(result);
  }, [products, activeCategory, searchQuery, sortBy]);

  return (
    <div className="max-w-7xl mx-auto px-6 pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <h1 className="text-4xl md:text-5xl font-black text-white mb-2">
          <span className="text-gradient">Marketplace</span>
        </h1>
        <p className="text-gray-400">
          {filtered.length} item{filtered.length !== 1 ? "s" : ""} available
        </p>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="flex flex-col md:flex-row gap-4 mb-10"
      >
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items..."
            className="w-full glass rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-indigo-500 border border-transparent transition-colors"
          />
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="glass rounded-xl px-4 py-3 text-white text-sm focus:outline-none border-0 bg-transparent cursor-pointer"
        >
          <option value="featured" className="bg-gray-900">Featured</option>
          <option value="price-low" className="bg-gray-900">Price: Low to High</option>
          <option value="price-high" className="bg-gray-900">Price: High to Low</option>
          <option value="bids" className="bg-gray-900">Most Bids</option>
          <option value="ending" className="bg-gray-900">Ending Soon</option>
        </select>
      </motion.div>

      {/* Category Filter */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap gap-2 mb-10"
      >
        {categories.map((cat) => (
          <motion.button
            key={cat}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
              activeCategory === cat
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/30"
                : "glass text-gray-300 hover:text-white"
            }`}
          >
            {cat}
          </motion.button>
        ))}
      </motion.div>

      {/* Products Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="glass rounded-3xl h-96 animate-pulse" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20 text-gray-500"
        >
          <div className="text-6xl mb-4">🔍</div>
          <p className="text-xl">No items found</p>
          <p className="text-sm mt-2">Try adjusting your search or filters</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
