"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import ProductCard, { type Product } from "./ProductCard";

function useCountdown(targetHour: number) {
  const getTimeLeft = () => {
    const now = new Date();
    const target = new Date();
    target.setHours(targetHour, 0, 0, 0);
    if (target <= now) target.setDate(target.getDate() + 1);
    const diff = target.getTime() - now.getTime();
    return {
      h: Math.floor(diff / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };

  const [time, setTime] = useState(getTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTime(getTimeLeft()), 1000);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return time;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ y: -8, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.25 }}
        className="bg-ebay-red text-white text-xl md:text-2xl font-black w-12 md:w-14 h-12 md:h-14 rounded-lg flex items-center justify-center shadow-md"
        suppressHydrationWarning
      >
        {String(value).padStart(2, "0")}
      </motion.div>
      <span className="text-xs text-gray-500 mt-1 font-medium uppercase tracking-wide">{label}</span>
    </div>
  );
}

interface DealsOfTheDayProps {
  products: Product[];
  loading: boolean;
}

export default function DealsOfTheDay({ products, loading }: DealsOfTheDayProps) {
  const time = useCountdown(23);
  const dealProducts = products.filter((p) => p.discount >= 15).slice(0, 4);

  return (
    <section className="py-10 px-4 bg-white border-b border-ebay-border" aria-labelledby="deals-heading">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex items-center gap-4">
            <h2 id="deals-heading" className="text-xl md:text-2xl font-bold text-gray-900">
              Deals of the Day
            </h2>
            <span className="bg-ebay-red text-white text-xs font-black px-2 py-1 rounded">
              DAILY DEAL
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-gray-600">Ends in:</span>
            <div className="flex items-center gap-2">
              <CountdownUnit value={time.h} label="hrs" />
              <span className="text-ebay-red font-black text-xl mb-4">:</span>
              <CountdownUnit value={time.m} label="min" />
              <span className="text-ebay-red font-black text-xl mb-4">:</span>
              <CountdownUnit value={time.s} label="sec" />
            </div>
          </div>
        </motion.div>

        {/* Products grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton rounded-xl h-80" />
            ))}
          </div>
        ) : dealProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dealProducts.map((product, i) => (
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
        ) : (
          <div className="text-center py-8 text-gray-400">No deals available right now.</div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-6 text-center"
        >
          <Link href="/marketplace">
            <motion.button
              whileHover={{ scale: 1.03, backgroundColor: "#004fa0" }}
              whileTap={{ scale: 0.97 }}
              className="px-8 py-3 bg-ebay-blue text-white rounded-full text-sm font-bold transition-all"
            >
              See All Daily Deals
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
