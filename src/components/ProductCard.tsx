"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  currentBid: number;
  category: string;
  seller: string;
  sellerRating: number;
  endsIn: string;
  image: string;
  color: string;
  bids: number;
  rating: number;
  reviews: number;
  shipping: string;
  condition: string;
  isBuyNow: boolean;
  discount: number;
  isWatched: boolean;
  isTrending: boolean;
}

interface ProductCardProps {
  product: Product;
  onCartUpdate?: (count: number) => void;
  onWatchlistUpdate?: (count: number) => void;
}

let globalCartCount = 0;
let globalWatchlistCount = 0;

const categoryEmojis: Record<string, string> = {
  Electronics: "💻",
  Fashion: "👟",
  Home: "🏡",
  Collectibles: "🃏",
  Sports: "⚽",
  Motors: "🚗",
  Toys: "🎮",
  Music: "🎸",
  Books: "📚",
  Art: "🎨",
};

const categoryGradients: Record<string, string> = {
  Electronics: "linear-gradient(135deg, #e8f4fd 0%, #bfdbfe 100%)",
  Fashion: "linear-gradient(135deg, #fff7ed 0%, #fed7aa 100%)",
  Home: "linear-gradient(135deg, #f0fdf4 0%, #bbf7d0 100%)",
  Collectibles: "linear-gradient(135deg, #fdf4ff 0%, #e9d5ff 100%)",
  Sports: "linear-gradient(135deg, #f0fdf4 0%, #86efac 100%)",
  Motors: "linear-gradient(135deg, #fff1f2 0%, #fecdd3 100%)",
  Toys: "linear-gradient(135deg, #eff6ff 0%, #bfdbfe 100%)",
  Music: "linear-gradient(135deg, #fefce8 0%, #fef08a 100%)",
  Books: "linear-gradient(135deg, #fef9c3 0%, #fde68a 100%)",
  Art: "linear-gradient(135deg, #fdf2f8 0%, #fbcfe8 100%)",
};

export default function ProductCard({ product }: ProductCardProps) {
  const [watched, setWatched] = useState(product.isWatched);
  const [inCart, setInCart] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);
  const [currentBid, setCurrentBid] = useState(product.currentBid);
  const [bidCount, setBidCount] = useState(product.bids);
  const [bidding, setBidding] = useState(false);
  const [bidAmount, setBidAmount] = useState("");
  const [imgError, setImgError] = useState(false);

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleWatchlist = () => {
    const next = !watched;
    setWatched(next);
    if (next) {
      globalWatchlistCount++;
      showToast("Added to Watchlist", "info");
    } else {
      globalWatchlistCount = Math.max(0, globalWatchlistCount - 1);
      showToast("Removed from Watchlist", "info");
    }
    window.dispatchEvent(new CustomEvent("watchlistUpdate", { detail: globalWatchlistCount }));
  };

  const handleAddToCart = async () => {
    if (inCart) return;
    try {
      const res = await fetch(`/api/products/${product.id}/buy`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        setInCart(true);
        globalCartCount++;
        showToast("Added to cart!", "success");
        window.dispatchEvent(new CustomEvent("cartUpdate", { detail: globalCartCount }));
      } else {
        showToast(data.error || "Could not add to cart", "error");
      }
    } catch {
      showToast("Could not add to cart. Try again.", "error");
    }
  };

  const handleBid = async () => {
    const amount = parseFloat(bidAmount);
    const minBid = currentBid > 0 ? currentBid + 1 : product.price;
    if (!amount || amount < minBid) {
      return showToast(`Minimum bid: $${minBid.toLocaleString()}`, "error");
    }
    try {
      const res = await fetch(`/api/products/${product.id}/bid`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bidAmount: amount }),
      });
      const data = await res.json();
      if (res.ok) {
        setCurrentBid(amount);
        setBidCount((c) => c + 1);
        setBidding(false);
        setBidAmount("");
        showToast("Bid placed successfully! 🎉", "success");
      } else {
        showToast(data.error || "Bid failed", "error");
      }
    } catch {
      showToast("Bid failed. Try again.", "error");
    }
  };

  const displayPrice = product.isBuyNow ? product.price : currentBid;
  const hasDiscount = product.discount > 0 && product.originalPrice > 0;

  const toastColors = {
    success: "bg-green-600",
    info: "bg-ebay-blue",
    error: "bg-red-500",
  };

  return (
    <motion.article
      whileHover={{ y: -4, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-xl border border-ebay-border overflow-hidden relative flex flex-col"
    >
      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`absolute top-2 left-2 right-2 z-30 rounded-lg px-3 py-2 text-white text-xs font-semibold text-center shadow-lg ${toastColors[toast.type]}`}
            role="alert"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image area */}
      <div className="relative overflow-hidden aspect-[4/3]">
        {imgError ? (
          // Beautiful gradient fallback with category emoji
          <div
            className="w-full h-full flex flex-col items-center justify-center"
            style={{ background: categoryGradients[product.category] || "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)" }}
          >
            <span className="text-5xl mb-2" aria-hidden="true">
              {categoryEmojis[product.category] || "🛍️"}
            </span>
            <span className="text-xs font-semibold text-gray-500">{product.category}</span>
          </div>
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {hasDiscount && (
            <span className="badge-deal">{product.discount}% OFF</span>
          )}
          {product.isTrending && !hasDiscount && (
            <span className="badge-new">Trending</span>
          )}
          {!product.isBuyNow && (
            <span className="bg-orange-500 text-white text-xs font-bold px-2 py-0.5 rounded">
              Auction
            </span>
          )}
        </div>

        {/* Watchlist heart */}
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleWatchlist}
          className="absolute top-2 right-2 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow transition-all"
          aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
        >
          <svg
            className="w-4 h-4 transition-colors"
            fill={watched ? "#e53238" : "none"}
            stroke={watched ? "#e53238" : "#666"}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </motion.button>
      </div>

      {/* Card body */}
      <div className="p-3 flex flex-col flex-1">
        {/* Category & condition */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="text-xs text-gray-500">{product.condition}</span>
          <span className="text-gray-300">·</span>
          <span className="text-xs text-gray-500">{product.category}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-2 line-clamp-2" title={product.name}>
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-2">
          <div className="flex" aria-label={`Rating: ${product.rating} out of 5`}>
            {[1,2,3,4,5].map((star) => (
              <svg key={star} className="w-3 h-3" fill={star <= Math.round(product.rating) ? "#f5af02" : "#e5e5e5"} viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-xs text-gray-500">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Pricing */}
        <div className="mb-2">
          {product.isBuyNow ? (
            <div>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-black text-gray-900">
                  ${displayPrice.toLocaleString()}
                </span>
                {hasDiscount && (
                  <span className="text-sm text-gray-400 line-through">
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-xs font-medium text-green-600 mt-0.5">Buy It Now</p>
            </div>
          ) : (
            <div>
              <div className="flex items-baseline gap-1.5">
                <span className="text-base font-bold text-gray-700 text-xs">Current bid:</span>
                <span className="text-lg font-black text-gray-900">
                  ${currentBid > 0 ? currentBid.toLocaleString() : product.price.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs text-orange-600 font-semibold">{bidCount} bids</span>
                <span className="text-gray-300">·</span>
                <span className="text-xs text-orange-600 font-semibold">⏱ {product.endsIn}</span>
              </div>
            </div>
          )}
        </div>

        {/* Shipping */}
        <p className="text-xs text-green-600 font-medium mb-3">
          {product.shipping}
        </p>

        {/* Seller */}
        <p className="text-xs text-gray-500 mb-3">
          Seller: <span className="text-ebay-blue font-medium">{product.seller}</span>
          {product.sellerRating >= 99 && (
            <span className="ml-1 text-green-600 font-semibold">★ Top Rated</span>
          )}
        </p>

        {/* Action buttons */}
        <div className="mt-auto">
          {product.isBuyNow ? (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              disabled={inCart}
              className={`w-full py-2.5 rounded-full text-sm font-bold transition-all ${
                inCart
                  ? "bg-green-100 text-green-700 border border-green-300"
                  : "bg-ebay-blue hover:bg-ebay-blue-dark text-white"
              }`}
            >
              {inCart ? "✓ Added to Cart" : "Add to Cart"}
            </motion.button>
          ) : !bidding ? (
            <div className="flex gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setBidding(true)}
                className="flex-1 py-2.5 border-2 border-ebay-blue text-ebay-blue rounded-full text-sm font-bold hover:bg-ebay-blue hover:text-white transition-all"
              >
                Place Bid
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                disabled={inCart}
                className={`flex-1 py-2.5 rounded-full text-sm font-bold transition-all ${
                  inCart
                    ? "bg-green-100 text-green-700"
                    : "bg-ebay-blue hover:bg-ebay-blue-dark text-white"
                }`}
              >
                {inCart ? "✓ Added" : "Buy Now"}
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2"
            >
              <input
                type="number"
                value={bidAmount}
                onChange={(e) => setBidAmount(e.target.value)}
                placeholder={`Min $${(currentBid > 0 ? currentBid + 1 : product.price).toLocaleString()}`}
                className="w-full border-2 border-ebay-blue rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-blue-600"
                autoFocus
              />
              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleBid}
                  className="flex-1 py-2 bg-ebay-blue text-white rounded-full text-sm font-bold"
                >
                  Confirm Bid
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => { setBidding(false); setBidAmount(""); }}
                  className="flex-1 py-2 border border-gray-300 text-gray-600 rounded-full text-sm font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.article>
  );
}

