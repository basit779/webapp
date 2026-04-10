"use client";
import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const banners = [
  {
    id: 1,
    tag: "Limited Time Deal",
    title: "Up to 40% off Electronics",
    subtitle: "Shop the latest iPhones, laptops, TVs and more from top brands.",
    cta: "Shop Electronics",
    ctaLink: "/marketplace?category=Electronics",
    secondaryCta: "See all deals",
    bgFrom: "#e8f4fd",
    bgTo: "#dbeafe",
    accent: "#0064d2",
    badge: "SALE",
  },
  {
    id: 2,
    tag: "Top Picks",
    title: "Sneakers & Streetwear",
    subtitle: "Find rare kicks and fashion drops — Nike, Jordan, Adidas and more.",
    cta: "Shop Fashion",
    ctaLink: "/marketplace?category=Fashion",
    secondaryCta: "Browse all fashion",
    bgFrom: "#fff7ed",
    bgTo: "#fef3c7",
    accent: "#d97706",
    badge: "HOT",
  },
  {
    id: 3,
    tag: "Collectibles & Rare Finds",
    title: "Pokémon, LEGO & More",
    subtitle: "Bid on graded cards, sealed sets, and vintage toys from trusted sellers.",
    cta: "Shop Collectibles",
    ctaLink: "/marketplace?category=Collectibles",
    secondaryCta: "View all auctions",
    bgFrom: "#f0fdf4",
    bgTo: "#dcfce7",
    accent: "#16a34a",
    badge: "TRENDING",
  },
  {
    id: 4,
    tag: "Home & Garden",
    title: "Transform Your Space",
    subtitle: "Dyson, Nespresso, Instant Pot and hundreds of top home brands at great prices.",
    cta: "Shop Home",
    ctaLink: "/marketplace?category=Home",
    secondaryCta: "See all home deals",
    bgFrom: "#fdf4ff",
    bgTo: "#ede9fe",
    accent: "#7c3aed",
    badge: "NEW",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % banners.length);
  }, []);

  const prev = () => setCurrent((c) => (c - 1 + banners.length) % banners.length);

  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [autoplay, next]);

  const banner = banners[current];

  return (
    <section
      className="relative overflow-hidden"
      aria-label="Featured promotions"
      onMouseEnter={() => setAutoplay(false)}
      onMouseLeave={() => setAutoplay(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={banner.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
          style={{
            background: `linear-gradient(135deg, ${banner.bgFrom} 0%, ${banner.bgTo} 100%)`,
          }}
        >
          <div className="max-w-7xl mx-auto px-4 py-10 md:py-16">
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Text content */}
              <div className="flex-1 max-w-xl">
                <motion.div
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <span
                    className="inline-block text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
                    style={{ backgroundColor: banner.accent + "20", color: banner.accent }}
                  >
                    {banner.tag}
                  </span>
                  <h1 className="text-3xl md:text-5xl font-black text-gray-900 leading-tight mb-4">
                    {banner.title}
                  </h1>
                  <p className="text-base md:text-lg text-gray-600 mb-8 leading-relaxed">
                    {banner.subtitle}
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link href={banner.ctaLink}>
                      <motion.button
                        whileHover={{ scale: 1.04, boxShadow: `0 8px 20px ${banner.accent}40` }}
                        whileTap={{ scale: 0.97 }}
                        className="px-7 py-3 rounded-full font-bold text-white text-sm transition-all"
                        style={{ backgroundColor: banner.accent }}
                      >
                        {banner.cta}
                      </motion.button>
                    </Link>
                    <Link href="/marketplace">
                      <motion.button
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="px-7 py-3 rounded-full font-semibold text-sm border-2 transition-all bg-white"
                        style={{ borderColor: banner.accent, color: banner.accent }}
                      >
                        {banner.secondaryCta}
                      </motion.button>
                    </Link>
                  </div>
                </motion.div>
              </div>

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex-1 relative max-w-md md:max-w-lg w-full"
              >
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <div
                    className="w-full h-56 md:h-72 flex items-center justify-center text-8xl"
                    style={{
                      background: `linear-gradient(135deg, ${banner.bgFrom}, ${banner.bgTo})`,
                      border: `2px solid ${banner.accent}20`,
                    }}
                  >
                    <span aria-hidden="true">
                      {banner.id === 1 ? "💻" : banner.id === 2 ? "👟" : banner.id === 3 ? "🃏" : "🏡"}
                    </span>
                  </div>
                  <div
                    className="absolute top-4 right-4 text-white text-xs font-black px-3 py-1.5 rounded-full shadow-lg"
                    style={{ backgroundColor: banner.accent }}
                  >
                    {banner.badge}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full shadow-md flex items-center justify-center transition-all hover:shadow-lg z-10"
        aria-label="Previous banner"
      >
        <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 hover:bg-white rounded-full shadow-md flex items-center justify-center transition-all hover:shadow-lg z-10"
        aria-label="Next banner"
      >
        <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current ? "w-6 bg-ebay-blue" : "w-2 bg-gray-400/60 hover:bg-gray-500"
            }`}
            aria-label={`Go to banner ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}

