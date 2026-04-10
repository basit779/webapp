"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Footer() {
  const columns = [
    {
      heading: "Buy",
      links: ["Registration", "eBay Money Back Guarantee", "Bidding & buying help", "Stores", "eBay for Charity"],
    },
    {
      heading: "Sell",
      links: ["Start selling", "Learn to sell", "Affiliates", "Seller Center", "Business sellers"],
    },
    {
      heading: "Tools & Apps",
      links: ["Developers", "Security Center", "eBay official time", "Preview new features", "Site map"],
    },
    {
      heading: "Stay Connected",
      links: ["eBay's Blogs", "eBay for Android", "eBay for iPhone", "eBay for iPad", "Follow us"],
    },
    {
      heading: "About eBay",
      links: ["Company info", "News", "Investors", "Careers", "Government relations"],
    },
    {
      heading: "Help & Contact",
      links: ["Help Center", "Resolution Center", "Seller Information Center", "Contact us", "Accessibility"],
    },
  ];

  return (
    <footer className="bg-white border-t border-ebay-border" role="contentinfo">
      {/* Main columns */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 mb-8"
        >
          {columns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-3">{col.heading}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-xs text-gray-600 hover:text-ebay-blue hover:underline transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-ebay-border pt-6">
          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-6">
            {[
              { icon: "🔒", text: "Secure SSL" },
              { icon: "💳", text: "Safe Checkout" },
              { icon: "🛡️", text: "Buyer Protection" },
              { icon: "🚚", text: "Fast Shipping" },
              { icon: "↩️", text: "Easy Returns" },
            ].map((badge) => (
              <div key={badge.text} className="flex items-center gap-1.5 text-xs text-gray-500">
                <span aria-hidden="true">{badge.icon}</span>
                <span>{badge.text}</span>
              </div>
            ))}
          </div>

          {/* eBay branding */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex-shrink-0" aria-label="eBay homepage">
              <div className="text-2xl font-black select-none">
                <span className="text-ebay-red">e</span>
                <span className="text-ebay-blue">B</span>
                <span className="text-ebay-yellow">a</span>
                <span className="text-ebay-green">y</span>
              </div>
            </Link>

            <p className="text-xs text-gray-500 text-center">
              Copyright © 1995–{new Date().getFullYear()} eBay Inc. All Rights Reserved.{" "}
              <a href="#" className="hover:underline">Accessibility</a>
              {", "}
              <a href="#" className="hover:underline">User Agreement</a>
              {", "}
              <a href="#" className="hover:underline">Privacy</a>
              {", "}
              <a href="#" className="hover:underline">Cookies</a>
            </p>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {["twitter", "facebook", "instagram", "youtube"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={`eBay on ${s}`}
                  className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-500 hover:text-ebay-blue hover:border-ebay-blue transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
