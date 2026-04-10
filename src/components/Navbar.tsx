"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";

const categories = [
  "Electronics", "Fashion", "Home & Garden", "Collectibles",
  "Sports", "Motors", "Toys", "Books", "Music", "Art",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [cartCount, setCartCount] = useState(0);
  const [watchlistCount, setWatchlistCount] = useState(0);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const categoryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (categoryRef.current && !categoryRef.current.contains(e.target as Node)) {
        setCategoryOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Listen for cart/watchlist updates from product cards
  useEffect(() => {
    const handleCartUpdate = (e: CustomEvent) => setCartCount(e.detail);
    const handleWatchlistUpdate = (e: CustomEvent) => setWatchlistCount(e.detail);
    window.addEventListener("cartUpdate" as never, handleCartUpdate as never);
    window.addEventListener("watchlistUpdate" as never, handleWatchlistUpdate as never);
    return () => {
      window.removeEventListener("cartUpdate" as never, handleCartUpdate as never);
      window.removeEventListener("watchlistUpdate" as never, handleWatchlistUpdate as never);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/marketplace?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className={`sticky top-0 z-50 transition-shadow duration-200 ${scrolled ? "shadow-nav" : ""}`}>
      {/* Top bar */}
      <div className="bg-white border-b border-ebay-border">
        <div className="max-w-7xl mx-auto px-4">
          {/* Upper row */}
          <div className="flex items-center gap-4 py-2">
            {/* eBay Logo */}
            <Link href="/" className="flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.03 }}
                className="text-3xl font-black tracking-tight select-none"
                aria-label="eBay homepage"
              >
                <span className="text-ebay-red">e</span>
                <span className="text-ebay-blue">B</span>
                <span className="text-ebay-yellow">a</span>
                <span className="text-ebay-green">y</span>
              </motion.div>
            </Link>

            {/* Search bar */}
            <form
              onSubmit={handleSearch}
              className="flex flex-1 max-w-3xl border-2 border-ebay-blue rounded-full overflow-hidden"
              role="search"
            >
              {/* Category dropdown */}
              <div className="relative flex-shrink-0" ref={categoryRef}>
                <button
                  type="button"
                  onClick={() => setCategoryOpen(!categoryOpen)}
                  className="h-full px-3 text-xs font-medium text-gray-600 bg-gray-100 border-r border-gray-300 hover:bg-gray-200 transition-colors flex items-center gap-1 whitespace-nowrap"
                  aria-expanded={categoryOpen}
                  aria-haspopup="listbox"
                >
                  <span className="hidden sm:inline">{selectedCategory}</span>
                  <span className="sm:hidden">All</span>
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <AnimatePresence>
                  {categoryOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50 py-1"
                      role="listbox"
                    >
                      {["All Categories", ...categories].map((cat) => (
                        <li key={cat}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={selectedCategory === cat}
                            onClick={() => { setSelectedCategory(cat); setCategoryOpen(false); }}
                            className={`w-full text-left px-4 py-2 text-sm hover:bg-ebay-blue-light transition-colors ${
                              selectedCategory === cat ? "text-ebay-blue font-semibold bg-ebay-blue-light" : "text-gray-700"
                            }`}
                          >
                            {cat}
                          </button>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for anything"
                className="flex-1 px-4 py-2.5 text-sm text-gray-800 bg-white focus:outline-none"
                aria-label="Search eBay"
              />
              <motion.button
                type="submit"
                whileHover={{ backgroundColor: "#004fa0" }}
                whileTap={{ scale: 0.97 }}
                className="bg-ebay-blue text-white px-6 py-2.5 text-sm font-semibold transition-colors"
                aria-label="Search"
              >
                Search
              </motion.button>
            </form>

            {/* Quick action links */}
            <nav className="hidden lg:flex items-center gap-5 flex-shrink-0 ml-2" aria-label="Quick links">
              <Link href="/marketplace" className="text-sm text-gray-700 hover:text-ebay-blue hover:underline transition-colors whitespace-nowrap">
                Daily Deals
              </Link>
              <Link href="#" className="text-sm text-gray-700 hover:text-ebay-blue hover:underline transition-colors whitespace-nowrap">
                Help &amp; Contact
              </Link>
              <Link href="#" className="text-sm text-gray-700 hover:text-ebay-blue hover:underline transition-colors whitespace-nowrap font-medium">
                Sell
              </Link>
              <Link href="#" className="relative text-sm text-gray-700 hover:text-ebay-blue transition-colors">
                <span className="flex items-center gap-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  <span>Watchlist</span>
                  {watchlistCount > 0 && (
                    <motion.span
                      key={watchlistCount}
                      initial={{ scale: 1.4 }}
                      animate={{ scale: 1 }}
                      className="bg-ebay-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold"
                    >
                      {watchlistCount}
                    </motion.span>
                  )}
                </span>
              </Link>
              <Link href="#" className="relative text-sm text-gray-700 hover:text-ebay-blue transition-colors">
                <span className="flex items-center gap-1">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  <span>Cart</span>
                  {cartCount > 0 && (
                    <motion.span
                      key={cartCount}
                      initial={{ scale: 1.4 }}
                      animate={{ scale: 1 }}
                      className="bg-ebay-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </span>
              </Link>
            </nav>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-gray-600 hover:text-ebay-blue transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {menuOpen
                  ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                }
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Secondary category rail */}
      <div className="bg-white border-b border-ebay-border hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide py-1" aria-label="Shop by category">
            {["Electronics", "Fashion", "Home & Garden", "Collectibles", "Sports", "Motors", "Toys & Hobbies", "Music", "Books", "Art & Crafts", "Business & Industrial"].map((cat) => (
              <Link
                key={cat}
                href={`/marketplace?category=${encodeURIComponent(cat)}`}
                className="flex-shrink-0 px-3 py-1.5 text-xs font-medium text-gray-700 hover:text-ebay-blue hover:bg-ebay-blue-light rounded transition-colors whitespace-nowrap"
              >
                {cat}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-ebay-border overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-3 space-y-2">
              {["Daily Deals", "Sell", "Help & Contact"].map((item) => (
                <Link
                  key={item}
                  href={item === "Daily Deals" ? "/marketplace" : "#"}
                  className="block py-2 text-sm font-medium text-gray-700 hover:text-ebay-blue border-b border-gray-100 transition-colors"
                  onClick={() => setMenuOpen(false)}
                >
                  {item}
                </Link>
              ))}
              <div className="flex gap-4 pt-1">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href={`/marketplace?category=${encodeURIComponent(cat)}`}
                    className="text-xs text-gray-600 hover:text-ebay-blue transition-colors"
                    onClick={() => setMenuOpen(false)}
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

