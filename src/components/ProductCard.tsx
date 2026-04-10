"use client";
import { useState, useRef, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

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

function ProductShape({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.3} floatIntensity={0.6}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.8, 1]} />
        <MeshDistortMaterial
          color={color}
          attach="material"
          distort={0.2}
          speed={3}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.2}
        />
      </mesh>
    </Float>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const [bidding, setBidding] = useState(false);
  const [buying, setBuying] = useState(false);
  const [bidAmount, setBidAmount] = useState("");
  const [toast, setToast] = useState<{ message: string; success: boolean } | null>(null);
  const [currentBid, setCurrentBid] = useState(product.currentBid);
  const [bidCount, setBidCount] = useState(product.bids);

  const showToast = (message: string, success: boolean) => {
    setToast({ message, success });
    setTimeout(() => setToast(null), 3500);
  };

  const handleBid = async () => {
    const amount = parseFloat(bidAmount);
    if (!amount) return showToast("Please enter a valid bid amount", false);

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
        showToast(data.message, true);
      } else {
        showToast(data.error, false);
      }
    } catch {
      showToast("Failed to place bid. Try again.", false);
    }
  };

  const handleBuy = async () => {
    setBuying(true);
    try {
      const res = await fetch(`/api/products/${product.id}/buy`, { method: "POST" });
      const data = await res.json();
      if (res.ok) {
        showToast(`🎉 ${data.message} Order #${data.orderId}`, true);
      } else {
        showToast(data.error, false);
      }
    } catch {
      showToast("Purchase failed. Try again.", false);
    } finally {
      setBuying(false);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl overflow-hidden group relative"
    >
      {/* Toast notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className={`absolute top-4 left-4 right-4 z-20 rounded-xl px-4 py-2 text-sm font-medium text-center ${
              toast.success ? "bg-emerald-500/90 text-white" : "bg-red-500/90 text-white"
            }`}
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D Canvas */}
      <div className="h-52 relative overflow-hidden" style={{ background: `radial-gradient(ellipse at center, ${product.color}20 0%, transparent 70%)` }}>
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }} gl={{ antialias: true, alpha: true }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <pointLight position={[3, 3, 3]} intensity={2} color={product.color} />
            <pointLight position={[-3, -3, -3]} intensity={0.5} color="#ffffff" />
            <ProductShape color={product.color} />
          </Suspense>
        </Canvas>

        {/* Badge */}
        <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-xs font-semibold text-white">
          {product.category}
        </div>
        <div className="absolute top-3 left-3 flex items-center space-x-1 glass rounded-full px-3 py-1 text-xs text-orange-400">
          <span>🔥</span>
          <span>{bidCount} bids</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-white">{product.name}</h3>
          <div className="flex items-center text-yellow-400 text-sm">
            <span>★</span>
            <span className="ml-1 text-gray-300">{product.rating}</span>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="flex justify-between items-center mb-4">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">Current Bid</p>
            <p className="text-2xl font-black" style={{ color: product.color }}>
              ${currentBid.toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-500 uppercase tracking-wide">Ends In</p>
            <p className="text-sm font-semibold text-orange-400">{product.endsIn}</p>
          </div>
        </div>

        <div className="text-xs text-gray-500 mb-4">
          Sold by <span className="text-indigo-400 font-medium">{product.seller}</span>
        </div>

        {/* Action Buttons */}
        {!bidding ? (
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setBidding(true)}
              className="flex-1 py-2.5 rounded-xl font-semibold text-sm transition-all"
              style={{
                background: `linear-gradient(135deg, ${product.color}40, ${product.color}20)`,
                border: `1px solid ${product.color}60`,
                color: product.color,
              }}
            >
              Place Bid
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleBuy}
              disabled={buying}
              className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl font-semibold text-sm text-white transition-all disabled:opacity-50"
            >
              {buying ? "Buying..." : "Buy Now"}
            </motion.button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-2"
          >
            <input
              type="number"
              value={bidAmount}
              onChange={(e) => setBidAmount(e.target.value)}
              placeholder={`Min: $${(currentBid + 1).toLocaleString()}`}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 transition-colors"
              autoFocus
            />
            <div className="flex space-x-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBid}
                className="flex-1 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 rounded-xl font-semibold text-sm text-white"
              >
                Confirm Bid
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setBidding(false); setBidAmount(""); }}
                className="flex-1 py-2.5 glass rounded-xl font-semibold text-sm text-gray-300"
              >
                Cancel
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
