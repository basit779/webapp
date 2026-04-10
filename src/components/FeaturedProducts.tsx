"use client";
import { useEffect, useState } from "react";
import DealsOfTheDay from "./DealsOfTheDay";
import TrendingProducts from "./TrendingProducts";
import { type Product } from "./ProductCard";

export default function FeaturedProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((data) => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <DealsOfTheDay products={products} loading={loading} />
      <TrendingProducts products={products} loading={loading} />
    </>
  );
}

