"use client";
import { motion } from "framer-motion";
import Link from "next/link";

const categories = [
  {
    name: "Electronics",
    icon: "💻",
    color: "#e8f4fd",
    textColor: "#0064d2",
    items: "2.4M+ items",
    href: "/marketplace?category=Electronics",
  },
  {
    name: "Fashion",
    icon: "👟",
    color: "#fff7ed",
    textColor: "#d97706",
    items: "5.1M+ items",
    href: "/marketplace?category=Fashion",
  },
  {
    name: "Home & Garden",
    icon: "🏡",
    color: "#f0fdf4",
    textColor: "#16a34a",
    items: "3.8M+ items",
    href: "/marketplace?category=Home",
  },
  {
    name: "Collectibles",
    icon: "🃏",
    color: "#fdf4ff",
    textColor: "#9333ea",
    items: "1.2M+ items",
    href: "/marketplace?category=Collectibles",
  },
  {
    name: "Sports",
    icon: "⚽",
    color: "#f0fdf4",
    textColor: "#15803d",
    items: "980K+ items",
    href: "/marketplace?category=Sports",
  },
  {
    name: "Motors",
    icon: "🚗",
    color: "#fff1f2",
    textColor: "#e53238",
    items: "420K+ items",
    href: "/marketplace?category=Motors",
  },
  {
    name: "Toys & Hobbies",
    icon: "🎮",
    color: "#eff6ff",
    textColor: "#2563eb",
    items: "1.7M+ items",
    href: "/marketplace?category=Toys",
  },
  {
    name: "Music",
    icon: "🎸",
    color: "#fefce8",
    textColor: "#ca8a04",
    items: "310K+ items",
    href: "/marketplace?category=Music",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function CategoryGrid() {
  return (
    <section className="py-10 px-4 bg-white border-b border-ebay-border">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900">Shop by Category</h2>
          <Link
            href="/marketplace"
            className="text-sm text-ebay-blue hover:underline font-medium"
          >
            See all categories →
          </Link>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3"
        >
          {categories.map((cat) => (
            <motion.div key={cat.name} variants={itemVariants}>
              <Link href={cat.href}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 6px 16px rgba(0,0,0,0.1)" }}
                  whileTap={{ scale: 0.97 }}
                  className="rounded-xl p-4 text-center cursor-pointer transition-shadow"
                  style={{ backgroundColor: cat.color }}
                >
                  <div className="text-3xl mb-2" aria-hidden="true">{cat.icon}</div>
                  <p className="text-xs font-bold leading-tight mb-1" style={{ color: cat.textColor }}>
                    {cat.name}
                  </p>
                  <p className="text-xs text-gray-500">{cat.items}</p>
                </motion.div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
