"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import ProductCard, { type Product } from "./ProductCard";

interface TrendingProductsProps {
  products: Product[];
  loading: boolean;
}

export default function TrendingProducts({ products, loading }: TrendingProductsProps) {
  const trending = products.filter((p) => p.isTrending).slice(0, 4);
  const topRated = products
    .filter((p) => !p.isTrending)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  return (
    <section className="py-10 px-4 bg-ebay-bg border-b border-ebay-border" aria-labelledby="trending-heading">
      <div className="max-w-7xl mx-auto">
        {/* Trending now */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-6"
        >
          <div className="flex items-center gap-3">
            <h2 id="trending-heading" className="text-xl md:text-2xl font-bold text-gray-900">
              Trending Now
            </h2>
            <span className="text-lg" aria-hidden="true">🔥</span>
          </div>
          <Link href="/marketplace" className="text-sm text-ebay-blue hover:underline font-medium">
            View all →
          </Link>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton rounded-xl h-80" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {(trending.length >= 4 ? trending : products.slice(0, 4)).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        {/* Recommended for you */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-between mb-6"
        >
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Top Rated</h2>
          <Link href="/marketplace" className="text-sm text-ebay-blue hover:underline font-medium">
            View all →
          </Link>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton rounded-xl h-80" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {(topRated.length >= 4 ? topRated : products.slice(4, 8)).map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8 text-center"
        >
          <Link href="/marketplace">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 border-2 border-ebay-blue text-ebay-blue rounded-full text-sm font-bold hover:bg-ebay-blue hover:text-white transition-all"
            >
              Browse All Listings
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
