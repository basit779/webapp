"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-black text-gradient mb-3">NeoBay</div>
            <p className="text-gray-400 text-sm max-w-xs">
              The most visually stunning e-commerce marketplace. Bid, buy, and discover extraordinary items.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Marketplace</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Browse All", "Hot Auctions", "New Listings", "Ending Soon"].map((l) => (
                <li key={l}><Link href="/marketplace" className="hover:text-white transition-colors">{l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm uppercase tracking-wide">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["About", "Careers", "Privacy", "Terms"].map((l) => (
                <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© 2024 NeoBay. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built with ❤️ and Three.js</p>
        </div>
      </div>
    </footer>
  );
}
